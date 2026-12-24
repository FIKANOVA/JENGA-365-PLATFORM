import { describe, it, expect, vi, beforeEach } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

const push = vi.fn();
vi.mock("next/navigation", () => ({
    useParams: () => ({ token: "token-1" }),
    useRouter: () => ({ push }),
}));
vi.mock("@/lib/auth/client", () => ({
    signUp: { email: vi.fn().mockResolvedValue({ data: { user: { id: "user-1" } } }) },
}));
vi.mock("@/lib/actions/nda", () => ({
    signNDA: vi.fn().mockResolvedValue({ success: true, redirectTo: "/dashboard/moderator" }),
}));
vi.mock("@/lib/actions/auth", () => ({
    acceptStaffInvite: vi.fn(),
    validateAdminInvite: vi.fn().mockResolvedValue({
        success: true,
        data: { email: "invitee@example.test", role: "Moderator", moderationScope: "content" },
    }),
}));
vi.mock("@/components/shared/Logo", () => ({ default: () => null }));
vi.mock("@/components/shared/Turnstile", () => ({
    default: ({ onSuccess }: { onSuccess: (token: string) => void }) => (
        <button onClick={() => onSuccess("ok")}>Pass spam check</button>
    ),
}));

import ModeratorInvitePage from "@/app/(auth)/moderator-invite/[token]/page";
import { acceptStaffInvite } from "@/lib/actions/auth";
import { signNDA } from "@/lib/actions/nda";

async function submitInvite() {
    render(<ModeratorInvitePage />);
    fireEvent.change(await screen.findByLabelText("Full name"), { target: { value: "Ada Test" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "long-enough-value" } });
    fireEvent.click(screen.getByText("Pass spam check"));
    fireEvent.click(screen.getByText(/Continue to agreement/));
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.change(screen.getByLabelText("Digital signature"), { target: { value: "Ada Test" } });
    fireEvent.click(screen.getByText(/Accept role/));
}

describe("moderator invite page (FIK-246)", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("sends only the invite token, then signs the agreement and opens the dashboard", async () => {
        vi.mocked(acceptStaffInvite).mockResolvedValue({ success: true });
        await submitInvite();
        await waitFor(() => expect(push).toHaveBeenCalledWith("/dashboard/moderator"));
        expect(acceptStaffInvite).toHaveBeenCalledExactlyOnceWith("token-1");
    });

    it("stops with a message when the invite is refused", async () => {
        vi.mocked(acceptStaffInvite).mockResolvedValue({ success: false, error: "refused" });
        await submitInvite();
        expect(await screen.findByRole("alert")).toHaveTextContent("could not apply this invite");
        expect(signNDA).not.toHaveBeenCalled();
        expect(push).not.toHaveBeenCalled();
    });
});
