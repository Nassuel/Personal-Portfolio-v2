import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import One1Render from "@/pages/personal-projects/one1-render";

vi.mock("@/components/model-viewer", () => ({
    default: ({ src }: { src: string }) => (
        <div data-testid="viewer" data-src={src} />
    )
}));

const heroAlt =
    "Path-traced render of a cerulean Koenigsegg One:1 in a dark blue studio, seen from the front three-quarter angle";
const carbonAlt =
    "The same car in pale silver, faded so that only its carbon fiber parts stand out";

/** True when `second` comes after `first` in reading order. */
const follows = (first: Element, second: Element) =>
    Boolean(
        first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING
    );

describe("One:1 studio render page", () => {
    beforeEach(() => {
        render(<One1Render />);
    });

    it("is titled after the project", () => {
        expect(document.title).toBe(
            "Koenigsegg One:1 studio render - Nassuel Valera Cuevas"
        );
        expect(
            screen.getByRole("heading", {
                level: 1,
                name: "Koenigsegg One:1 studio render"
            })
        ).toBeInTheDocument();
    });

    it("reads hero, live model, the three sections, then the carbon image", async () => {
        const viewer = await screen.findByTestId("viewer");
        expect(viewer).toHaveAttribute("data-src", "/koenigsegg-one.glb");
        const sections = screen.getAllByRole("heading", { level: 2 });
        expect(sections.map(h => h.textContent)).toEqual([
            "Lighting",
            "Model detail",
            "Mirrored wheels"
        ]);
        const order = [
            screen.getByRole("img", { name: heroAlt }),
            viewer,
            ...sections,
            screen.getByRole("img", { name: carbonAlt })
        ];
        for (let i = 1; i < order.length; i++)
            expect(follows(order[i - 1], order[i])).toBe(true);
    });

    it.each([
        ["hero", heroAlt, "one1-hero.webp"],
        ["carbon", carbonAlt, "one1-carbon-highlight.webp"]
    ])("serves the %s image through next/image as WebP", (_, alt, file) => {
        const src = screen.getByRole("img", { name: alt }).getAttribute("src")!;
        expect(src).toMatch(/^\/_next\/image\?/);
        expect(decodeURIComponent(src)).toContain(`images/projects/${file}`);
    });

    it("credits the model's author, its licence and Claude", () => {
        expect(screen.getByRole("link", { name: "zjafar889" })).toHaveAttribute(
            "href",
            "https://sketchfab.com/3d-models/koenigsegg-one1-9ed5d043a4194fb9a24cbaa27282d78f"
        );
        expect(screen.getByRole("link", { name: "CC BY 4.0" })).toHaveAttribute(
            "href",
            "https://creativecommons.org/licenses/by/4.0/"
        );
        expect(screen.getByText(/repainted and relit/)).toHaveTextContent(
            "Built with Claude, which wrote the render scripts."
        );
    });

    it("compares the two models' triangle counts", () => {
        const detail = screen.getByText(/loads fast in a browser/);
        expect(detail).toHaveTextContent("495,484");
        expect(detail).toHaveTextContent("2,623,116");
    });
});

describe("render files", () => {
    /* Offsets from the lossy WebP header, RFC 9649 section 2.5 and RFC 6386 9.1. */
    it.each(["one1-hero", "one1-carbon-highlight"])(
        "%s is a 1920 by 1080 WebP",
        name => {
            const file = readFileSync(`public/images/projects/${name}.webp`);
            expect(file.toString("latin1", 0, 4)).toBe("RIFF");
            expect(file.toString("latin1", 8, 16)).toBe("WEBPVP8 ");
            expect(file.readUInt16LE(26) & 0x3fff).toBe(1920);
            expect(file.readUInt16LE(28) & 0x3fff).toBe(1080);
        }
    );
});
