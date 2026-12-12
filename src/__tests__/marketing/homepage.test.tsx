import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import HomePage from "@/app/(marketing)/page";
import { fetchEvents } from "@/lib/sanity/queries";

vi.mock("@/lib/actions/marketing", () => ({ getGlobalImpactStats: async () => null }));
vi.mock("@/lib/sanity/queries", () => ({
    fetchEvents: vi.fn(),
    fetchArticles: async () => [],
    fetchSiteSettings: async () => null,
    fetchPartners: async () => [],
}));
vi.mock("@/components/marketing/EventsSection", () => ({
    default: ({ events }: { events: { title: string }[] }) => <div>{events[0]?.title}</div>,
}));

describe("homepage event feed", () => {
    beforeEach(() => vi.resetAllMocks());

    it("renders the guest homepage without sample events if the feed fails", async () => {
        vi.mocked(fetchEvents).mockRejectedValueOnce(new Error("CMS unavailable"));
        const html = renderToStaticMarkup(await HomePage());
        expect(html).toContain("Jenga365");
        expect(html).not.toContain("Total Athlete Summit");
    });

    it("renders events returned by the CMS", async () => {
        vi.mocked(fetchEvents).mockResolvedValueOnce([{ _id: "event-1", title: "Verified event" }]);
        const html = renderToStaticMarkup(await HomePage());
        expect(html).toContain("Verified event");
    });
});
