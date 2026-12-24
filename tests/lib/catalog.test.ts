import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
    categoryHeadings,
    groupProjects,
    projectHref
} from "@/lib/projects/catalog";
import { safeExternalHref, safeInternalHref } from "@/lib/links";
import { projects } from "@/lib/projects/data";

const item = (
    slug: string,
    category: "academic" | "personal" | "freelance"
) => ({
    slug,
    category
});

describe("groupProjects", () => {
    const input = [
        item("a1", "academic"),
        item("f1", "freelance"),
        item("a2", "academic"),
        item("p1", "personal")
    ];

    it("returns groups in the requested category order", () => {
        const groups = groupProjects(input, ["personal", "academic"]);
        expect(groups.map(group => group.category)).toEqual([
            "personal",
            "academic"
        ]);
    });

    it("keeps input order inside a group and labels it", () => {
        const [academic] = groupProjects(input, ["academic"]);
        expect(academic.heading).toBe(categoryHeadings.academic);
        expect(academic.projects.map(project => project.slug)).toEqual([
            "a1",
            "a2"
        ]);
    });

    it("drops a requested category that has no projects", () => {
        expect(
            groupProjects([item("a1", "academic")], ["personal", "academic"])
        ).toHaveLength(1);
    });

    it("leaves out projects whose category was not requested", () => {
        const groups = groupProjects(input, ["freelance"]);
        expect(
            groups.flatMap(group => group.projects.map(project => project.slug))
        ).toEqual(["f1"]);
    });
});

describe("projectHref", () => {
    it("links a project with a safe https url", () => {
        expect(projectHref({ url: "https://example.com" })).toBe(
            "https://example.com/"
        );
    });

    it("does not link a project with neither a page nor a url", () => {
        expect(projectHref({})).toBeNull();
    });

    it("links a project to its own page", () => {
        expect(projectHref({ page: "/personal-projects/demo" })).toBe(
            "/personal-projects/demo"
        );
    });

    it("prefers the page over the live site", () => {
        expect(projectHref({ page: "/demo", url: "https://example.com" })).toBe(
            "/demo"
        );
    });

    it("falls back to the live site when the page is unusable", () => {
        expect(
            projectHref({ page: "//evil.example", url: "https://example.com" })
        ).toBe("https://example.com/");
    });

    it("does not accept a path as a url", () => {
        expect(projectHref({ url: "/demo" })).toBeNull();
    });

    it("does not accept an absolute address as a page", () => {
        expect(projectHref({ page: "https://example.com" })).toBeNull();
    });
});

describe("project data", () => {
    it("only lists project pages that exist and pass the link policy", () => {
        const pages = projects.flatMap(({ page }) => page ?? []);
        expect(pages).toContain("/personal-projects/one1-render");
        for (const page of pages) {
            expect(safeInternalHref(page)).toBe(page);
            expect(existsSync(`pages${page}.tsx`)).toBe(true);
        }
    });

    it("gives every project a unique slug", () => {
        const slugs = projects.map(project => project.slug);
        expect(new Set(slugs).size).toBe(slugs.length);
    });

    it("only lists live sites that pass the link policy", () => {
        for (const project of projects) {
            if (project.url !== undefined)
                expect(safeExternalHref(project.url)).not.toBeNull();
        }
    });
});
