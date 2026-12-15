import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/(marketing)/page";

describe("founder homepage", () => {
    it("renders the two pillars without a sample event when the CMS is unavailable", async () => {
        const html = renderToStaticMarkup(await HomePage());
        expect(html).toContain("Environmental Sustainability");
        expect(html).toContain("Youth Empowerment");
        expect(html).not.toContain("Total Athlete Summit");
    });

    it("leaves event listings to the events page", async () => {
        const html = renderToStaticMarkup(await HomePage());
        expect(html).toContain("Sports for Change");
        expect(html).not.toContain("Verified event");
    });
});
