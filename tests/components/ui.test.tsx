import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

describe("shadcn primitives", () => {
    it("renders a default primary button", () => {
        render(<Button>Go</Button>);
        expect(screen.getByRole("button", { name: "Go" })).toHaveClass(
            "bg-primary",
            "h-8"
        );
    });

    it("draws horizontal and vertical separators", () => {
        render(
            <>
                <Separator />
                <Separator orientation="vertical" />
            </>
        );
        const [horizontal, vertical] = screen.getAllByRole("separator", {
            hidden: true
        });
        expect(horizontal).toHaveAttribute("aria-orientation", "horizontal");
        expect(vertical).toHaveAttribute("aria-orientation", "vertical");
    });

    it("renders a textarea", () => {
        render(<Textarea aria-label="Notes" defaultValue="hi" />);
        expect(screen.getByRole("textbox", { name: "Notes" })).toHaveValue(
            "hi"
        );
    });
});
