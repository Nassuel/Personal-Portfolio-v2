import { afterEach, describe, expect, it, vi } from "vitest";
import { prefersStill } from "@/lib/motion";

const visitor = (reducedMotion: boolean, connection?: object) => {
    vi.spyOn(window, "matchMedia").mockImplementation(
        query =>
            ({
                matches:
                    reducedMotion &&
                    query === "(prefers-reduced-motion: reduce)"
            }) as MediaQueryList
    );
    vi.stubGlobal("navigator", { connection });
};

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("prefersStill", () => {
    it.each([
        ["neither preference", false, { saveData: false }, false],
        ["reduced motion only", true, { saveData: false }, true],
        ["data saver only", false, { saveData: true }, true],
        ["no data saver support", false, undefined, false],
        ["a connection that omits data saver", false, {}, false]
    ])("with %s", (_case, reducedMotion, connection, expected) => {
        visitor(reducedMotion, connection);
        expect(prefersStill()).toBe(expected);
    });
});
