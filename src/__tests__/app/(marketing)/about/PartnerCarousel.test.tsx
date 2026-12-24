import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import PartnerCarousel, { SanityPartner } from "@/components/marketing/about/PartnerCarousel";
import { partnerType } from "@/sanity/schemaTypes/partnerType";
import { partnersQuery } from "@/lib/sanity/queries";

describe("FIK-13: Partner Assets Sanitization & Workflow", () => {
    describe("Sanity Schema and Queries", () => {
        it("partnerType schema defines isPublished field for draft control", () => {
            const fields = partnerType.fields as Array<{
                name: string;
                type: string;
                initialValue?: unknown;
            }>;
            const publishedField = fields.find((f) => f.name === "isPublished");

            expect(publishedField).toBeDefined();
            expect(publishedField?.type).toBe("boolean");
            expect(publishedField?.initialValue).toBe(true);
        });

        it("partnersQuery filters out unpublished draft partner records", () => {
            expect(partnersQuery).toContain("coalesce(isPublished, true) == true");
        });
    });

    describe("PartnerCarousel Component", () => {
        it("renders verified impact banner and no dummy corporate logos when partner list is empty", () => {
            render(<PartnerCarousel partners={[]} />);

            expect(screen.getByTestId("partner-impact-banner")).toBeInTheDocument();
            expect(screen.getByText("Institutional & Community Partners")).toBeInTheDocument();
            expect(screen.getByRole("link", { name: /become an impact partner/i })).toHaveAttribute(
                "href",
                "/register/partner"
            );

            // Assert no unverified dummy logos appear
            expect(screen.queryByAltText("Amazon")).not.toBeInTheDocument();
            expect(screen.queryByAltText("Google Cloud")).not.toBeInTheDocument();
            expect(screen.queryByAltText("Stripe")).not.toBeInTheDocument();
            expect(screen.queryByAltText("Microsoft")).not.toBeInTheDocument();
            expect(screen.queryByAltText("Spotify")).not.toBeInTheDocument();
        });

        it("strictly filters out dummy third-party Wikimedia SVG logos", () => {
            const dummyWikimediaPartners: SanityPartner[] = [
                {
                    _id: "dummy-1",
                    name: "Amazon",
                    logo: { asset: { url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" } },
                },
                {
                    _id: "dummy-2",
                    name: "Google Cloud",
                    logo: { asset: { url: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" } },
                },
            ];

            render(<PartnerCarousel partners={dummyWikimediaPartners} />);

            // Since all provided logos were Wikimedia placeholders, carousel should fallback to verified impact banner
            expect(screen.getByTestId("partner-impact-banner")).toBeInTheDocument();
            expect(screen.queryByTestId("partner-carousel")).not.toBeInTheDocument();
            expect(screen.queryByAltText("Amazon")).not.toBeInTheDocument();
            expect(screen.queryByAltText("Google Cloud")).not.toBeInTheDocument();
        });

        it("renders carousel when verified Sanity partners are provided", () => {
            const verifiedPartners: SanityPartner[] = [
                {
                    _id: "verified-1",
                    name: "ETCO-Kenya",
                    website: "https://www.etco-kenya.org/",
                    logo: {
                        asset: {
                            url: "https://cdn.sanity.io/images/juu4g4fy/production/6e0a7318a2ef9c37aefde0aaca465bec875e742c-500x500.png",
                        },
                    },
                },
            ];

            render(<PartnerCarousel partners={verifiedPartners} />);

            expect(screen.getByTestId("partner-carousel")).toBeInTheDocument();
            expect(screen.queryByTestId("partner-impact-banner")).not.toBeInTheDocument();

            const partnerLogos = screen.getAllByAltText("ETCO-Kenya");
            expect(partnerLogos.length).toBeGreaterThan(0);
        });
    });
});
