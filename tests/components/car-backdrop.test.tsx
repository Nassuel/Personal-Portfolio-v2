import { existsSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import CarBackdrop from "@/components/car/car-backdrop";
import { prefersStill } from "@/lib/motion";

vi.mock("@/lib/motion", () => ({ prefersStill: vi.fn() }));

const pauseButton = () =>
    screen.queryByRole("button", { name: "Pause background video" });
const playButton = () =>
    screen.queryByRole("button", { name: "Play background video" });
const video = () => document.querySelector("video")!;

beforeEach(() => {
    vi.mocked(prefersStill).mockReturnValue(false);
});
afterEach(() => {
    vi.restoreAllMocks();
});

describe("CarBackdrop", () => {
    it("starts by itself, and can be paused and resumed", async () => {
        render(<CarBackdrop />);
        await userEvent.click(pauseButton()!);
        expect(pauseButton()).toBeNull();
        await userEvent.click(playButton()!);
        expect(pauseButton()).toBeInTheDocument();
    });

    it("waits for the visitor when they prefer stillness", async () => {
        vi.mocked(prefersStill).mockReturnValue(true);
        render(<CarBackdrop />);
        expect(pauseButton()).toBeNull();
        expect(video()).toHaveAttribute("preload", "none");
        expect(video().getAttribute("poster")).toMatch(/one1-backdrop\.webp$/);
        await userEvent.click(playButton()!);
        expect(pauseButton()).toBeInTheDocument();
    });

    it("offers to play when the browser refuses to autoplay", async () => {
        vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(
            new DOMException("refused", "NotAllowedError")
        );
        render(<CarBackdrop />);
        expect(playButton()).toBeInTheDocument();
    });

    it("is silent, loops, and is hidden from assistive technology", () => {
        render(<CarBackdrop />);
        expect(video().muted).toBe(true);
        expect(video().loop).toBe(true);
        expect(screen.getByTestId("car-backdrop")).toHaveAttribute(
            "aria-hidden",
            "true"
        );
    });

    it("offers WebM first, then MP4, and both files exist", () => {
        render(<CarBackdrop />);
        const sources = [...video().querySelectorAll("source")];
        expect(sources.map(source => source.type)).toEqual([
            "video/webm",
            "video/mp4"
        ]);
        for (const source of sources)
            expect(existsSync(`public${source.getAttribute("src")}`)).toBe(
                true
            );
    });
});
