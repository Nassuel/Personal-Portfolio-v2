import { describe, expect, it } from "vitest";
import { fontVariablesCss } from "@/lib/fonts";

describe("fontVariablesCss", () => {
    it("declares each font family as a variable on :root", () => {
        expect(fontVariablesCss).toMatch(/^:root \{/);
        expect(fontVariablesCss).toContain("--font-plex-sans: 'IBM Plex Sans'");
        expect(fontVariablesCss).toContain("--font-plex-mono: 'IBM Plex Mono'");
    });

    it("uses no other families", () => {
        expect(fontVariablesCss.match(/--font-/g)).toHaveLength(2);
    });
});
