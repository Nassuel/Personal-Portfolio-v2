import { describe, expect, it } from "vitest";
import { hasCarBackdrop } from "@/lib/backdrop";

describe("hasCarBackdrop", () => {
    it.each([
        "/about",
        "/freelancing",
        "/personal-projects",
        "/tools",
        "/tools/chord-converter",
        "/404"
    ])("is on for %s", pathname => {
        expect(hasCarBackdrop(pathname)).toBe(true);
    });

    it.each(["/", "/personal-projects/one1-render"])(
        "is off for %s, which shows the car itself",
        pathname => {
            expect(hasCarBackdrop(pathname)).toBe(false);
        }
    );
});
