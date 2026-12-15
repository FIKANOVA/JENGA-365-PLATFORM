import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import LeadershipGrid, { SanityTeamOfficial } from "@/components/marketing/about/LeadershipGrid";
import { teamOfficialType } from "@/sanity/schemaTypes/teamOfficialType";
import { teamOfficialsQuery } from "@/lib/sanity/queries";

describe("FIK-12: Leadership Presentation Restructuring", () => {
    describe("Sanity Schema and Queries", () => {
        it("teamOfficialType schema defines leadershipCategory field with board and management options", () => {
            const fields = teamOfficialType.fields as Array<{
                name: string;
                type: string;
                initialValue?: unknown;
                options?: { list?: Array<{ title: string; value: string }> };
            }>;
            const categoryField = fields.find((f) => f.name === "leadershipCategory");

            expect(categoryField).toBeDefined();
            expect(categoryField?.type).toBe("string");
            expect(categoryField?.initialValue).toBeUndefined();

            const optionValues = categoryField?.options?.list?.map((o) => o.value);
            expect(optionValues).toContain("board");
            expect(optionValues).toContain("management");
        });

        it("teamOfficialsQuery projects leadershipCategory in GROQ selection", () => {
            expect(teamOfficialsQuery).toContain("leadershipCategory");
        });
    });

    describe("LeadershipGrid Component", () => {
        it("renders empty state message when team roster is empty or undefined", () => {
            render(<LeadershipGrid team={[]} />);
            expect(screen.getByTestId("leadership-board-section")).toHaveTextContent("Board of Directors");
            expect(screen.getByTestId("leadership-management-section")).toHaveTextContent("Executive Administration");
        });

        it("cleanly partitions verified officials into Board and Management sections", () => {
            const mockTeam: SanityTeamOfficial[] = [
                {
                    _id: "official-1",
                    name: "Humphrey Kayange",
                    role: "BOARD CHAIR",
                    leadershipCategory: "board",
                },
                {
                    _id: "official-2",
                    name: "Jane Doe",
                    role: "MANAGING DIRECTOR",
                    leadershipCategory: "management",
                },
            ];

            render(<LeadershipGrid team={mockTeam} />);

            const boardSection = screen.getByTestId("leadership-board-section");
            const managementSection = screen.getByTestId("leadership-management-section");

            expect(boardSection).toHaveTextContent("Board of Directors");
            expect(boardSection).toHaveTextContent("Humphrey Kayange");
            expect(boardSection).not.toHaveTextContent("Jane Doe");

            expect(managementSection).toHaveTextContent("Executive Administration");
            expect(managementSection).toHaveTextContent("Jane Doe");
            expect(managementSection).not.toHaveTextContent("Humphrey Kayange");
        });

        it("does not assign legacy officials to a tier from their role text", () => {
            render(<LeadershipGrid team={[{ _id: "legacy", name: "Unreviewed person", role: "Board Trustee" }]} />);
            expect(screen.getByTestId("leadership-board-section")).not.toHaveTextContent("Unreviewed person");
            expect(screen.getByTestId("leadership-management-section")).not.toHaveTextContent("Unreviewed person");
        });

        it("renders placeholder note when one tier has zero members", () => {
            const mockTeam: SanityTeamOfficial[] = [
                {
                    _id: "official-mgmt-only",
                    name: "Kevin Otieno",
                    role: "Operations Lead",
                    leadershipCategory: "management",
                },
            ];

            render(<LeadershipGrid team={mockTeam} />);

            const boardSection = screen.getByTestId("leadership-board-section");
            expect(boardSection).toHaveTextContent("Board appointments in progress.");

            const managementSection = screen.getByTestId("leadership-management-section");
            expect(managementSection).toHaveTextContent("Kevin Otieno");
        });
    });
});
