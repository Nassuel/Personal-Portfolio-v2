import { describe, expect, it } from "vitest";
import { navItems } from "@/lib/navigation";

describe("navigation", () => {
    it("names every page in full, in order", () => {
        expect(navItems.map(item => [item.href, item.label])).toEqual([
            ["/about", "About"],
            ["/freelancing", "Freelancing"],
            ["/personal-projects", "Personal projects"],
            ["/tools", "Tools"]
        ]);
    });
});
