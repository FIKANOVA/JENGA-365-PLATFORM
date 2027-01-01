import { describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { renderToStaticMarkup } from "react-dom/server";
import { middleware } from "../../../middleware";
import PillarsPage, {
  metadata as pillarsMetadata,
} from "../../app/(marketing)/pillars/page";
import SportsPage, {
  metadata as sportsMetadata,
} from "../../app/(marketing)/sports-for-change/page";
import InvolvedPage, {
  metadata as involvedMetadata,
} from "../../app/(marketing)/get-involved/page";
import PartnerPage from "../../app/(marketing)/partner/page";

vi.mock("next/navigation", () => ({ permanentRedirect: vi.fn() }));

describe("FIK-151 guest journeys", () => {
  it.each([
    "/pillars",
    "/sports-for-change",
    "/get-involved",
    "/partner",
    "/events",
  ])("lets a signed-out visitor open %s", (path) => {
    const response = middleware(new NextRequest(`https://jenga365.org${path}`));
    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
  });

  it("keeps a private dashboard behind sign-in", () => {
    const response = middleware(
      new NextRequest("https://jenga365.org/dashboard"),
    );
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(
      "https://jenga365.org/login?next=%2Fdashboard",
    );
  });

  it("sends the old partner link to the sponsor track", async () => {
    const { permanentRedirect } = await import("next/navigation");
    PartnerPage();
    expect(permanentRedirect).toHaveBeenCalledWith("/get-involved#sponsors");
  });

  it.each([
    ["pillars", PillarsPage, pillarsMetadata, "Environmental Sustainability"],
    ["sports", SportsPage, sportsMetadata, "Every sport can take part"],
    ["get involved", InvolvedPage, involvedMetadata, "Choose how to take part"],
  ])("renders a labelled %s guest page", (_name, Page, metadata, heading) => {
    const html = renderToStaticMarkup(<Page />);
    expect(metadata.title).toContain("Jenga365");
    expect(metadata.description).toBeTruthy();
    expect(html).toContain(`<h1`);
    expect(html).toContain(heading);
    expect(html).toContain('href="/contact"');
  });
});
