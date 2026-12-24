import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/* The video's highlights are capped near 0.72 of white (see CLAUDE.md); this leaves room for codec overshoot. */
const VIDEO_PEAK = 0.85;
const WCAG_AA = 4.5;

const css = readFileSync("styles/globals.css", "utf8");

const themeTokens = (selector: string) => {
    const block = css.split(`\n${selector} {`)[1].split("\n}")[0];
    return Object.fromEntries(
        [...block.matchAll(/--([\w-]+): ([^;]+);/g)].map(match => [
            match[1],
            match[2]
        ])
    );
};

const channels = (hex: string) =>
    [1, 3, 5].map(at => parseInt(hex.slice(at, at + 2), 16) / 255);

/** WCAG 2 relative luminance of sRGB channels in 0..1. */
const luminance = (rgb: number[]) => {
    const [r, g, b] = rgb.map(c =>
        c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    );
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: number[], b: number[]) => {
    const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
    return (light + 0.05) / (dark + 0.05);
};

describe("text over the background video", () => {
    describe.each([":root", ".dark"])("in %s", selector => {
        const tokens = themeTokens(selector);
        const scrim = Number(tokens["scrim-thin"]);

        it.each(["foreground", "muted-foreground", "signal"])(
            "keeps %s readable over the darkest and brightest video at the scrim's thinnest",
            token => {
                const brightest =
                    VIDEO_PEAK * Number(tokens["backdrop-brightness"]);
                for (const video of [0, brightest]) {
                    const behind = channels(tokens.background).map(
                        c => c * scrim + video * (1 - scrim)
                    );
                    expect(
                        contrast(channels(tokens[token]), behind)
                    ).toBeGreaterThanOrEqual(WCAG_AA);
                }
            }
        );

        it("never thins past the thin end", () => {
            expect(Number(tokens["scrim-thick"])).toBeGreaterThan(scrim);
        });
    });
});
