import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageTitle, SectionTitle } from "@/components/headings";
import RichText from "@/components/rich-text";
import Section from "@/components/section";
import TextLink from "@/components/text-link";
import { TimelineEntry } from "@/components/timeline";

describe("TextLink", () => {
    it("keeps an internal route in the app", () => {
        render(<TextLink href="/about">About</TextLink>);
        const link = screen.getByRole("link", { name: "About" });
        expect(link).toHaveAttribute("href", "/about");
        expect(link).not.toHaveAttribute("target");
    });

    it("opens an external site in a new tab without the opener", () => {
        render(
            <TextLink href="https://example.com" className="extra">
                Example
            </TextLink>
        );
        const link = screen.getByRole("link", { name: "Example" });
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
        expect(link).toHaveClass("extra");
    });
});

describe("RichText", () => {
    it("renders plain segments as text and link segments as links", () => {
        const { container } = render(
            <p>
                <RichText
                    segments={[
                        "Worked at ",
                        { text: "Acme", href: "https://acme.test" },
                        "."
                    ]}
                />
            </p>
        );
        expect(container).toHaveTextContent("Worked at Acme.");
        expect(screen.getByRole("link", { name: "Acme" })).toHaveAttribute(
            "href",
            "https://acme.test"
        );
    });
});

describe("headings", () => {
    it("titles a page with an h1", () => {
        render(<PageTitle className="extra">Freelancing</PageTitle>);
        expect(
            screen.getByRole("heading", { level: 1, name: "Freelancing" })
        ).toHaveClass("extra");
    });

    it("titles a section with an h2", () => {
        render(<SectionTitle>Bio</SectionTitle>);
        expect(
            screen.getByRole("heading", { level: 2, name: "Bio" })
        ).toBeInTheDocument();
    });

    it("keeps headings upright", () => {
        render(
            <>
                <PageTitle>Page</PageTitle>
                <SectionTitle>Section</SectionTitle>
            </>
        );
        for (const heading of screen.getAllByRole("heading"))
            expect(heading.className).not.toMatch(/italic/);
    });
});

describe("Section", () => {
    it("labels its content with a title", () => {
        render(<Section title="Contact">Inside</Section>);
        const region = screen.getByRole("heading", {
            name: "Contact"
        }).parentElement!;
        expect(region).toHaveTextContent("Inside");
    });
});

describe("TimelineEntry", () => {
    it("renders a row with its period", () => {
        render(<TimelineEntry period="2019">Software Engineer</TimelineEntry>);
        expect(screen.getByText("2019")).toBeInTheDocument();
        expect(screen.getByText("Software Engineer")).toBeInTheDocument();
    });
});
