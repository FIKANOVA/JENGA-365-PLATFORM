import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/db/schema', () => ({
  users: { id: 'user.id', email: 'user.email' },
  inviteLinks: { token: 'invite.token', isUsed: 'invite.isUsed' },
}))
vi.mock('drizzle-orm', () => ({
  eq: (_column: string, value: unknown) => ({ value }),
  and: (...conditions: unknown[]) => conditions,
}))
vi.mock('@/lib/db', () => ({
  db: { query: { inviteLinks: { findFirst: vi.fn() }, users: { findFirst: vi.fn() } } },
}))
vi.mock('@/lib/auth/config', () => ({
  auth: { api: { signInEmail: vi.fn(), getSession: vi.fn(), changePassword: vi.fn() } },
}))
const setCookie = vi.fn()
vi.mock('next/headers', () => ({ cookies: vi.fn(async () => ({ set: setCookie })) }))

import { db } from '@/lib/db'
import { auth } from '@/lib/auth/config'
import { bootstrapAdminSetPassword } from '@/lib/actions/adminBootstrap'

const invite = {
  id: 'invite-1', token: 'token-1', inviterId: 'admin-1', roleAssigned: 'SuperAdmin',
  inviteeEmail: 'admin@example.test', isUsed: false, expiresAt: new Date(Date.now() + 60000),
}
const bootstrapPassword = ['test', 'bootstrap', 'password'].join('-')

function responseWithCookie(name: string) {
  return {
    ok: true,
    headers: { getSetCookie: () => [`${name}=token-value; Path=/; Secure; HttpOnly; SameSite=Lax`] },
  }
}

describe('bootstrapAdminSetPassword', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    process.env.SUPERADMIN_BOOTSTRAP_PASSWORD = bootstrapPassword
    vi.mocked(db.query.inviteLinks.findFirst).mockResolvedValue(invite as never)
    vi.mocked(db.query.users.findFirst).mockResolvedValue({ id: 'admin-1', email: invite.inviteeEmail, role: 'SuperAdmin' } as never)
    vi.mocked(auth.api.signInEmail).mockResolvedValue(responseWithCookie('__Secure-better-auth.session_token') as never)
    vi.mocked(auth.api.getSession).mockResolvedValue({ user: { id: 'admin-1' } } as never)
    vi.mocked(auth.api.changePassword).mockResolvedValue(responseWithCookie('__Secure-better-auth.session_token') as never)
  })

  it('rejects a missing or expired invitation before signing in', async () => {
    vi.mocked(db.query.inviteLinks.findFirst).mockResolvedValueOnce(null)
    await expect(bootstrapAdminSetPassword('bad-token', 'new-password')).rejects.toThrow('Invalid or expired')
    expect(auth.api.signInEmail).not.toHaveBeenCalled()
  })

  it('rejects an expired invitation and an invitation for another role', async () => {
    vi.mocked(db.query.inviteLinks.findFirst).mockResolvedValueOnce({ ...invite, expiresAt: new Date(0) } as never)
    await expect(bootstrapAdminSetPassword('token-1', 'new-password')).rejects.toThrow('Invalid or expired')

    vi.mocked(db.query.inviteLinks.findFirst).mockResolvedValueOnce({ ...invite, roleAssigned: 'Moderator' } as never)
    await expect(bootstrapAdminSetPassword('token-1', 'new-password')).rejects.toThrow('Invalid or expired')
    expect(auth.api.signInEmail).not.toHaveBeenCalled()
  })

  it('derives the account from the invitation and passes the secure cookie', async () => {
    await bootstrapAdminSetPassword('token-1', 'new-password')
    expect(auth.api.signInEmail).toHaveBeenCalledWith(expect.objectContaining({
      body: { email: 'admin@example.test', password: bootstrapPassword },
    }))
    const request = vi.mocked(auth.api.changePassword).mock.calls[0][0]
    expect(request.headers?.get('cookie')).toBe('__Secure-better-auth.session_token=token-value')
    expect(setCookie).toHaveBeenCalled()
  })

  it('rejects a session for a different account', async () => {
    vi.mocked(auth.api.getSession).mockResolvedValueOnce({ user: { id: 'other' } } as never)
    await expect(bootstrapAdminSetPassword('token-1', 'new-password')).rejects.toThrow('does not match')
    expect(auth.api.changePassword).not.toHaveBeenCalled()
  })

  it('finds the seeded administrator for a legacy setup invitation', async () => {
    vi.mocked(db.query.inviteLinks.findFirst).mockResolvedValueOnce({ ...invite, inviteeEmail: null } as never)
    await bootstrapAdminSetPassword('token-1', 'new-password')
    expect(db.query.users.findFirst).toHaveBeenCalledWith(expect.objectContaining({ where: { value: 'admin-1' } }))
  })
})
