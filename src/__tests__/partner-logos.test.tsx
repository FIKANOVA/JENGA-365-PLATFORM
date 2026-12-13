import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import PartnerCarousel from "@/components/marketing/about/PartnerCarousel";
import { partnersQuery } from "@/lib/sanity/queries";

vi.mock("@/lib/sanity/client", () => ({ urlFor: () => ({ height: () => ({ fit: () => ({ auto: () => ({ url: () => "/logo.png" }) }) }) }) }));

describe("public partner marks", () => {
    it("shows an invitation without invented partner names when empty", () => {
        render(<PartnerCarousel partners={[]} />);
        expect(screen.getByRole("link", { name: /partner with us/i }).getAttribute("href")).toBe("/contact");
        expect(screen.queryByRole("img")).toBeNull();
    });
    it("shows each supplied mark once", () => {
        render(<PartnerCarousel partners={[{ _id: "one", name: "Approved fixture", logo: { asset: { url: "/logo.png" } } }]} />);
        expect(screen.getAllByRole("img", { name: "Approved fixture" })).toHaveLength(1);
    });
    it("requires an explicit publication flag in the content query", () => {
        expect(partnersQuery).toContain("isPublished == true");
    });
});
