import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

describe("FIK-10: Workspace and package configuration", () => {
    const rootDir = path.resolve(__dirname, "../../..");

    it("pnpm-workspace.yaml defines approved builds with boolean values", () => {
        const workspacePath = path.join(rootDir, "pnpm-workspace.yaml");
        expect(fs.existsSync(workspacePath)).toBe(true);

        const content = fs.readFileSync(workspacePath, "utf-8");
        expect(content).not.toContain("set this to true or false");
        expect(content).toContain("core-js: true");
        expect(content).toContain("esbuild: true");
        expect(content).toContain("sharp: true");
    });

    it("package.json engines and scripts meet baseline standards", () => {
        const pkgPath = path.join(rootDir, "package.json");
        expect(fs.existsSync(pkgPath)).toBe(true);

        const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
        expect(pkg.engines?.node).toBe("24.x");
        expect(pkg.scripts?.test).toBe("vitest run");
        expect(pkg.scripts?.betterleaks).toBeDefined();
        expect(pkg.scripts?.deslop).toBeDefined();
    });
});
