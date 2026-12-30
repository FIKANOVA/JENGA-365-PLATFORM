import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('@/lib/db/schema', async () => {
  const { boolean, pgTable, text } = await import('drizzle-orm/pg-core')
  return {
    users: pgTable('users', { id: text('id'), status: text('status'), ndaSigned: boolean('nda_signed') }),
    ndaSignatures: { id: 'id', userId: 'user_id' },
  }
})

vi.mock('@/lib/db', () => ({
  db: {
    insert: vi.fn(),
    update: vi.fn(),
    query: {
        users: { findFirst: vi.fn() }
    }
  },
}))

const mockCookieDelete = vi.fn()

vi.mock('next/headers', () => ({
  headers: vi.fn().mockResolvedValue(new Headers()),
  cookies: vi.fn().mockImplementation(async () => ({ delete: mockCookieDelete })),
}))

vi.mock('@/lib/auth/config', () => ({
  auth: {
    api: { getSession: vi.fn().mockResolvedValue({ user: { id: 'u-1' } }) },
  },
}))

vi.mock('@/lib/notifications/service', () => ({
  createNotification: vi.fn().mockResolvedValue(true),
}))

import { signNDA } from '@/lib/actions/nda'
import { db } from '@/lib/db'
import { createNotification } from '@/lib/notifications/service'
import { PgDialect } from 'drizzle-orm/pg-core'
import { DatabaseSync } from 'node:sqlite'

const dialect = new PgDialect()

function setupDb(role: 'Mentee' | 'Mentor' | 'CorporatePartner' | 'SuperAdmin' = 'Mentee') {
  vi.mocked(db.query.users.findFirst).mockResolvedValue({ role, emailVerified: false } as never)
  const values = vi.fn().mockResolvedValue([{ id: 'nda-1' }])
  vi.mocked(db.insert).mockReturnValue({ values } as any)

  const set = vi.fn().mockReturnValue({ where: vi.fn().mockResolvedValue([{ id: 'u-1' }]) })
  vi.mocked(db.update).mockReturnValue({ set } as any)

  return { values, set }
}

async function statusAfterSigning(status: string, ndaSigned: boolean, role: 'Mentee' | 'Mentor') {
  const { set } = setupDb(role)
  await signNDA({
    signatureName: 'Jane Doe', ndaVersion: '2.0', role,
    additionalDeclarations: [true], documentHash: 'hash456',
  })

  const expression = dialect.sqlToQuery(set.mock.calls[0][0].status)
  const testDb = new DatabaseSync(':memory:')
  try {
    testDb.exec('CREATE TABLE users (status TEXT, nda_signed INTEGER)')
    testDb.prepare('INSERT INTO users (status, nda_signed) VALUES (?, ?)').run(status, Number(ndaSigned))
    testDb.prepare(`UPDATE users SET status = ${expression.sql}`).run({ $1: expression.params[0] })
    return testDb.prepare('SELECT status FROM users').get()?.status
  } finally {
    testDb.close()
  }
}

describe('signNDA', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('throws Unauthorized when session is null', async () => {
    const { auth } = await import('@/lib/auth/config')
    vi.mocked(auth.api.getSession).mockResolvedValueOnce(null as any)

    const payload = {
        signatureName: "John Doe",
        ndaVersion: "1.0",
        role: "Mentee" as const,
        additionalDeclarations: [true, true],
        documentHash: "hash123",
    }
    await expect(signNDA(payload)).rejects.toThrow("Unauthorized")
  })

  it('throws validation error on invalid payload', async () => {
    const payload = {
        signatureName: "J", // too short
        ndaVersion: "", // empty
        role: "InvalidRole" as any,
        additionalDeclarations: [true, false], // not all true
        documentHash: "",
    }
    await expect(signNDA(payload)).rejects.toThrow()
  })

  it('successfully signs NDA for Mentee and returns correct redirect', async () => {
    const { values, set } = setupDb()

    const payload = {
        signatureName: "John Doe",
        ndaVersion: "1.0",
        role: "Mentee" as const,
        additionalDeclarations: [true],
        documentHash: "hash123",
    }

    const result = await signNDA(payload)

    expect(db.insert).toHaveBeenCalledOnce()
    expect(values.mock.calls[0][0].userId).toBe('u-1')
    expect(values.mock.calls[0][0].signatureName).toBe('John Doe')

    expect(db.update).toHaveBeenCalledOnce()
    expect(set.mock.calls[0][0].ndaSigned).toBe(true)
    const statusUpdate = dialect.sqlToQuery(set.mock.calls[0][0].status)
    expect(statusUpdate.sql).toBe('CASE WHEN "users"."status" = \'pending\' AND "users"."nda_signed" = false AND $1 = \'Mentee\' THEN \'active\' ELSE "users"."status" END')
    expect(statusUpdate.params).toEqual(['Mentee'])

    expect(mockCookieDelete).toHaveBeenCalledWith('__Secure-better-auth.session_data')
    expect(mockCookieDelete).toHaveBeenCalledWith('better-auth.session_data')

    expect(createNotification).toHaveBeenCalledOnce()
    expect(result).toEqual({ success: true, redirectTo: '/check-email' })
  })

  it('successfully signs NDA for Mentor and returns correct redirect', async () => {
    const { set } = setupDb('Mentor')

    const payload = {
        signatureName: "Jane Doe",
        ndaVersion: "1.0",
        role: "Mentor" as const,
        additionalDeclarations: [true],
        documentHash: "hash123",
    }

    const result = await signNDA(payload)

    expect(dialect.sqlToQuery(set.mock.calls[0][0].status).params).toEqual(['Mentor'])
    expect(result).toEqual({ success: true, redirectTo: '/pending-approval?role=Mentor' })
  })

  it('successfully signs NDA for CorporatePartner and returns correct redirect', async () => {
    const { set } = setupDb('CorporatePartner')

    const payload = {
        signatureName: "Corp User",
        ndaVersion: "1.0",
        role: "CorporatePartner" as const,
        additionalDeclarations: [true],
        documentHash: "hash123",
    }

    const result = await signNDA(payload)

    expect(result).toEqual({ success: true, redirectTo: '/pending-approval?role=Corporate Partner' })
  })

  it('uses the stored role when the request claims SuperAdmin', async () => {
    const { values } = setupDb('Mentor')
    const result = await signNDA({
      signatureName: 'Jane Doe', ndaVersion: '1.0', role: 'SuperAdmin',
      additionalDeclarations: [true], documentHash: 'hash123',
    })
    expect(values.mock.calls[0][0].roleAtSigning).toBe('Mentor')
    expect(result.redirectTo).toBe('/pending-approval?role=Mentor')
  })

  it.each([
    ['pending', false, 'Mentee', 'active'],
    ['pending', false, 'Mentor', 'pending'],
    ['active', true, 'Mentee', 'active'],
    ['approved', true, 'Mentee', 'approved'],
    ['suspended', true, 'Mentee', 'suspended'],
    ['suspended', false, 'Mentee', 'suspended'],
  ] as const)('keeps the right status for %s (signed: %s, role: %s)', async (status, ndaSigned, role, expected) => {
    expect(await statusAfterSigning(status, ndaSigned, role)).toBe(expected)
  })
})
