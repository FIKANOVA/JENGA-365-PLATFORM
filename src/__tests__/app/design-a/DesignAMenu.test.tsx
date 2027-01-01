import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DesignAMenu } from "@/components/marketing/DesignAMenu";

describe("FIK-145 Design A menu", () => {
    it("opens a labelled menu and returns focus after Escape", () => {
        render(<DesignAMenu />);

        const trigger = screen.getByRole("button", { name: "Menu" });
        trigger.focus();
        fireEvent.click(trigger);

        expect(screen.getByRole("dialog", { name: "Jenga365 menu" })).toBeInTheDocument();
        expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");

        fireEvent.keyDown(document, { key: "Escape" });
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
        expect(trigger).toHaveFocus();
    });
});
