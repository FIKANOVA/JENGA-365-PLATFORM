import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

describe("FIK-11: Multi-sport organizational positioning", () => {
    const rootDir = path.resolve(__dirname, "../../../..");

    it("About page metadata defines Jenga365 as a sports impact platform", () => {
        const aboutPageFile = path.join(rootDir, "src/app/(marketing)/about/page.tsx");
        const content = fs.readFileSync(aboutPageFile, "utf-8");
        expect(content).toContain("sports impact platform");
        expect(content).not.toContain("rugby impact platform");
    });

    it("OurPhilosophy mission statement uses power of sports rather than rugby", () => {
        const philosophyFile = path.join(rootDir, "src/components/marketing/about/OurPhilosophy.tsx");
        const content = fs.readFileSync(philosophyFile, "utf-8");
        expect(content).toContain("power of sports and structured mentorship");
        expect(content).not.toContain("power of rugby");
    });

    it("WhyJenga pillars reference professional sports skills and sporting culture", () => {
        const whyJengaFile = path.join(rootDir, "src/components/marketing/about/WhyJenga.tsx");
        const content = fs.readFileSync(whyJengaFile, "utf-8");
        expect(content).toContain("professional sports skills");
        expect(content).toContain("sporting culture");
        expect(content).not.toContain("professional rugby skills");
        expect(content).not.toContain("into rugby culture");
    });

    it("FAQ section frames athletic training rather than rugby-only training", () => {
        const faqFile = path.join(rootDir, "src/components/marketing/FAQSection.tsx");
        const content = fs.readFileSync(faqFile, "utf-8");
        expect(content).toContain("How does athletic training integrate with mentorship?");
        expect(content).toContain("sports training to teach discipline");
        expect(content).not.toContain("How does the rugby training integrate with mentorship?");
    });

    it("Contact and Resources pages refer to sports development", () => {
        const contactFile = path.join(rootDir, "src/app/(marketing)/contact/ContactClient.tsx");
        const contactContent = fs.readFileSync(contactFile, "utf-8");
        expect(contactContent).toContain("sports development initiatives");
        expect(contactContent).not.toContain("rugby development initiatives");

        const resourcesFile = path.join(rootDir, "src/app/(marketing)/resources/page.tsx");
        const resourcesContent = fs.readFileSync(resourcesFile, "utf-8");
        expect(resourcesContent).toContain("sports development");
        expect(resourcesContent).not.toContain("rugby development");
    });

    it("Preserves rugby where it refers to specific programs, clinics, and topic filters", () => {
        const impactFile = path.join(rootDir, "src/app/(marketing)/impact/page.tsx");
        const impactContent = fs.readFileSync(impactFile, "utf-8");
        expect(impactContent).toContain("Trees for Tries");
        expect(impactContent).toContain("rugby clinics");

        const filtersFile = path.join(rootDir, "src/components/marketing/resources/TopicFilters.tsx");
        const filtersContent = fs.readFileSync(filtersFile, "utf-8");
        expect(filtersContent).toContain('"Rugby"');
    });
});
