import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PartnerCarousel, { type SanityPartner } from "@/components/marketing/about/PartnerCarousel";
import { partnerType } from "@/sanity/schemaTypes/partnerType";
import { partnersQuery } from "@/lib/sanity/queries";

const approvedPartner = (id: string): SanityPartner => ({
    _id: id,
    name: `Partner ${id}`,
    approvedForPublic: true,
    logo: { asset: { url: `https://cdn.sanity.io/images/example/${id}.png` } },
});

describe("FIK-150: partner logo safety", () => {
    it("defaults new records to unpublished and requires explicit permission in the query", () => {
        const fields = partnerType.fields as Array<{ name: string; initialValue?: unknown }>;
        expect(fields.find((field) => field.name === "isPublished")?.initialValue).toBe(false);
        expect(fields.find((field) => field.name === "approvedForPublic")?.initialValue).toBe(false);
        expect(partnersQuery).toContain("isPublished == true");
        expect(partnersQuery).toContain("approvedForPublic == true");
        expect(partnersQuery).toContain("defined(permissionReference)");
        expect(partnersQuery).not.toContain("coalesce(isPublished, true)");
    });

    it("shows a guest-safe invitation when there are no approved marks", () => {
        render(<PartnerCarousel partners={[{ ...approvedPartner("old"), approvedForPublic: undefined }]} />);
        expect(screen.getByTestId("partner-impact-banner")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Become a partner" })).toHaveAttribute("href", "/contact");
        expect(screen.queryByAltText("Partner old")).not.toBeInTheDocument();
    });

    it("shows the invitation on CMS failure fallback", () => {
        render(<PartnerCarousel partners={[]} />);
        expect(screen.getByTestId("partner-impact-banner")).toBeInTheDocument();
    });

    it.each([1, 3])("shows %i approved marks once each", (count) => {
        const partners = Array.from({ length: count }, (_, index) => approvedPartner(String(index + 1)));
        render(<PartnerCarousel partners={[...partners, partners[0]]} />);
        expect(screen.getByTestId("partner-carousel")).toBeInTheDocument();
        expect(screen.getAllByRole("img")).toHaveLength(count);
        for (const partner of partners) {
            expect(screen.getAllByAltText(partner.name)).toHaveLength(1);
        }
    });

    it("rejects old placeholder artwork even if a record is marked approved", () => {
        render(<PartnerCarousel partners={[{
            ...approvedPartner("placeholder"),
            logo: { asset: { url: "https://upload.wikimedia.org/wikipedia/commons/example.svg" } },
        }]} />);
        expect(screen.getByTestId("partner-impact-banner")).toBeInTheDocument();
    });
});
