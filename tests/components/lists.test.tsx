import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectList from "@/components/projects/project-list";
import ToolList from "@/components/tools/tool-list";
import type { Project } from "@/lib/projects/catalog";
import { tools } from "@/lib/tools/data";

const project = (overrides: Partial<Project> = {}): Project => ({
    slug: "demo",
    title: "Demo",
    summary: "A demo project.",
    category: "academic",
    stack: ["Next.js", "TypeScript"],
    ...overrides
});

describe("ProjectList", () => {
    it("groups projects under category headings", () => {
        render(
            <ProjectList
                projects={[
                    project({ slug: "a", title: "A" }),
                    project({ slug: "b", title: "B" }),
                    project({ slug: "p", title: "P", category: "personal" })
                ]}
                categories={["academic", "personal"]}
            />
        );
        expect(
            screen.getAllByRole("heading", { level: 2 }).map(h => h.textContent)
        ).toEqual(["Academic work", "Personal"]);
        expect(screen.getAllByRole("list")[0].children).toHaveLength(2);
    });

    it("links a live project to its site in a new tab", () => {
        render(
            <ProjectList
                projects={[project({ url: "https://demo.example" })]}
                categories={["academic"]}
            />
        );
        const link = screen.getByRole("link", { name: "Demo" });
        expect(link).toHaveAttribute("href", "https://demo.example/");
        expect(link).toHaveAttribute("target", "_blank");
    });

    it("links a project with its own page in the same tab", () => {
        render(
            <ProjectList
                projects={[project({ page: "/personal-projects/demo" })]}
                categories={["academic"]}
            />
        );
        const link = screen.getByRole("link", { name: "Demo" });
        expect(link).toHaveAttribute("href", "/personal-projects/demo");
        expect(link).not.toHaveAttribute("target");
    });

    it("shows a project without a public site as plain text", () => {
        render(
            <ProjectList projects={[project()]} categories={["academic"]} />
        );
        expect(screen.queryByRole("link")).toBeNull();
        expect(
            screen.getByRole("heading", { level: 3, name: "Demo" })
        ).toBeInTheDocument();
        expect(screen.getByText("A demo project.")).toBeInTheDocument();
    });

    it("spells out the stack, and omits it when empty", () => {
        render(
            <ProjectList
                projects={[
                    project({ slug: "a", stack: ["C#", ".NET"] }),
                    project({ slug: "b", title: "Bare", stack: [] })
                ]}
                categories={["academic"]}
            />
        );
        const items = screen.getAllByRole("listitem");
        expect(within(items[0]).getByText("C#, .NET")).toBeInTheDocument();
        expect(within(items[1]).queryByText(/Built with/)).toBeNull();
    });
});

describe("ToolList", () => {
    it("links each tool with its summary", () => {
        render(<ToolList tools={tools} />);
        expect(
            screen.getByRole("link", { name: "Chord converter" })
        ).toHaveAttribute("href", "/tools/chord-converter");
        expect(screen.getByText(tools[0].summary)).toBeInTheDocument();
    });
});
