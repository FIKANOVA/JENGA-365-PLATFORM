import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FounderHome from "@/components/marketing/FounderHome";

describe("founder homepage", () => {
    it("leads with the two pillars and working guest destinations", () => {
        render(<FounderHome />);
        expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Environmental Sustainability and Youth Empowerment, Powered by Sports for Change.");
        expect(screen.getByRole("link", { name: /explore our pillars/i }).getAttribute("href")).toBe("/pillars");
        expect(screen.getByRole("link", { name: /become a partner/i }).getAttribute("href")).toBe("/partner");
        const pillars = screen.getByRole("region", { name: /practical action for people and place/i });
        expect(within(pillars).getByRole("link", { name: /environmental sustainability/i }).getAttribute("href")).toBe("/pillars#environment");
        expect(within(pillars).getByRole("link", { name: /youth empowerment/i }).getAttribute("href")).toBe("/pillars#youth");
    });

    it("includes the sport, process and four pathways without unapproved downloads or figures", () => {
        render(<FounderHome />);
        expect(screen.getByRole("heading", { name: "Sports for Change welcomes every discipline." })).toBeInTheDocument();
        const process = screen.getByRole("region", { name: "Learn. Apply. Scale." });
        for (const step of ["Learn", "Apply", "Scale"]) expect(within(process).getByRole("heading", { name: step })).toBeInTheDocument();
        const paths = ["youth", "mentors", "institutions", "sponsors"];
        for (const path of paths) expect(screen.getByRole("link", { name: new RegExp(path === "youth" ? "Youth and athletes" : path === "mentors" ? "Mentors and alumni" : path === "institutions" ? "Schools and sports organisations" : "Corporate and circularity partners") }).getAttribute("href")).toBe(`/get-involved#${path}`);
        expect(screen.queryByRole("link", { name: /download/i })).toBeNull();
    });
});
