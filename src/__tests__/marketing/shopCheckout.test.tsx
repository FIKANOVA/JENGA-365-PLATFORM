import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

const newTransaction = vi.fn();
const useSession = vi.fn();

vi.mock("@paystack/inline-js", () => ({
    default: class {
        newTransaction = newTransaction;
    },
}));
vi.mock("@/lib/auth/client", () => ({ useSession: () => useSession() }));
vi.mock("@/components/marketing/FinalCTAStrip", () => ({ default: () => null }));
vi.mock("@/components/shared/PageHero", () => ({ default: () => null }));
vi.mock("@/lib/cartContext", () => ({
    useCart: () => ({
        cartItems: [{ product: { _id: "tee", title: "Tee", price: 1500, stockCount: 3 }, quantity: 2 }],
        cartTotal: 3000,
        cartQuantity: 2,
        addToCart: vi.fn(),
        removeFromCart: vi.fn(),
        clearCart: vi.fn(),
    }),
}));

import ShopClient from "@/components/marketing/ShopClient";

function openCart() {
    render(<ShopClient initialProducts={[]} />);
    fireEvent.click(screen.getByLabelText("Open cart"));
}

describe("shop checkout (FIK-16)", () => {
    beforeEach(() => vi.clearAllMocks());

    it("asks a guest to sign in and offers no way to pay", () => {
        useSession.mockReturnValue({ data: null });
        openCart();

        expect(screen.getByRole("link", { name: "SIGN IN TO CHECK OUT" })).toHaveAttribute(
            "href",
            "/login?callbackUrl=/shop",
        );
        expect(screen.queryByRole("button", { name: "CHECKOUT WITH PAYSTACK" })).toBeNull();
        expect(screen.queryByPlaceholderText("your@email.com")).toBeNull();
    });

    it("starts a payment tied to the signed-in buyer", async () => {
        useSession.mockReturnValue({ data: { user: { id: "user-1", email: "buyer@example.test" } } });
        openCart();
        fireEvent.click(screen.getByRole("button", { name: "CHECKOUT WITH PAYSTACK" }));

        await waitFor(() => expect(newTransaction).toHaveBeenCalledTimes(1));
        expect(newTransaction).toHaveBeenCalledWith(
            expect.objectContaining({
                email: "buyer@example.test",
                amount: 300000,
                metadata: { userId: "user-1", type: "order", items: { tee: 2 } },
            }),
        );
    });
});
