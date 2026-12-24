import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import NotFound from "@/pages/404";
import About from "@/pages/about";
import Freelancing from "@/pages/freelancing";
import Home from "@/pages/index";
import PersonalProjects from "@/pages/personal-projects";
import Tools from "@/pages/tools";
import { certificationData, educationData, experiencesData } from "@/lib/data";
import { projects } from "@/lib/projects/data";

vi.mock("@/components/model-viewer", () => ({
    default: () => <div data-testid="viewer" />
}));

const headings = (level: number) =>
    screen.getAllByRole("heading", { level }).map(h => h.textContent);

describe("Home", () => {
    it("leads with the name and the car, then the data sections", async () => {
        render(<Home />);
        expect(headings(1)).toEqual(["Nassuel Valera Cuevas"]);
        expect(headings(2)).toEqual([
            "Work and education",
            "Volunteering",
            "Tools",
            "Contact"
        ]);
        expect(await screen.findByTestId("viewer")).toBeInTheDocument();
    });

    it("lists the roles in one line of text directly under the name", () => {
        render(<Home />);
        expect(
            screen.getByRole("heading", { level: 1 }).nextElementSibling
        ).toHaveTextContent(
            /^Developer, Musician, Audio Engineer, Photographer, Network Engineer$/
        );
    });

    it("lists the chord converter alongside the other sections", () => {
        render(<Home />);
        expect(
            screen.getByRole("link", { name: "Chord converter" })
        ).toHaveAttribute("href", "/tools/chord-converter");
    });
});

describe("About", () => {
    it("lists every role, degree and certification from the data", () => {
        render(<About />);
        expect(document.title).toBe("About - Nassuel Valera Cuevas");
        expect(headings(2)).toEqual([
            "Work experience",
            "Education",
            "Certifications"
        ]);
        for (const { title } of experiencesData)
            expect(
                screen.getAllByText(title, { exact: false }).length
            ).toBeGreaterThan(0);
        for (const { school } of educationData) {
            expect(
                screen.getAllByRole("link", { name: school }).length
            ).toBeGreaterThan(0);
        }
        for (const { name } of certificationData)
            expect(screen.getByRole("link", { name })).toBeInTheDocument();
    });

    it("mentions a minor only when the degree has one", () => {
        render(<About />);
        const withMinor = educationData.filter(degree => degree.minor !== "");
        const withoutMinor = educationData.filter(
            degree => degree.minor === ""
        );
        expect(withMinor.length).toBeGreaterThan(0);
        expect(withoutMinor.length).toBeGreaterThan(0);
        expect(screen.getAllByText(/Minor in/)).toHaveLength(withMinor.length);
    });
});

describe("project pages", () => {
    it("shows client work on Freelancing", () => {
        render(<Freelancing />);
        expect(document.title).toBe("Freelancing - Nassuel Valera Cuevas");
        expect(headings(1)).toEqual(["Freelancing"]);
        const freelance = projects.filter(
            project => project.category === "freelance"
        );
        for (const { title } of freelance)
            expect(screen.getByText(title)).toBeInTheDocument();
    });

    it("shows academic and personal work on Personal Projects", () => {
        render(<PersonalProjects />);
        expect(document.title).toBe(
            "Personal projects - Nassuel Valera Cuevas"
        );
        expect(headings(2)).toEqual(["Academic work", "Personal"]);
    });

    it("links the studio render to its own page, under Personal", () => {
        render(<PersonalProjects />);
        const personal = screen
            .getByRole("heading", { level: 2, name: "Personal" })
            .closest("section")!;
        expect(
            within(personal).getByRole("link", {
                name: "Koenigsegg One:1 studio render"
            })
        ).toHaveAttribute("href", "/personal-projects/one1-render");
    });
});

describe("Tools", () => {
    it("links to each tool", () => {
        render(<Tools />);
        expect(headings(1)).toEqual(["Tools"]);
        expect(
            screen.getByRole("link", { name: "Chord converter" })
        ).toBeInTheDocument();
    });
});

describe("NotFound", () => {
    it("says so and offers a way home", () => {
        render(<NotFound />);
        expect(headings(1)).toEqual(["Page not found"]);
        expect(screen.getByRole("link", { name: "home page" })).toHaveAttribute(
            "href",
            "/"
        );
    });
});
