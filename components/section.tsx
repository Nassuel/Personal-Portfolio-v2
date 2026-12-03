import type { ReactNode } from "react";
import { SectionTitle } from "@/components/headings";

interface SectionProps {
    title: string;
    children: ReactNode;
}

const Section = ({ title, children }: SectionProps) => (
    <section className="grid gap-x-8 gap-y-3 border-t border-border py-6 md:grid-cols-[11rem_1fr]">
        <SectionTitle>{title}</SectionTitle>
        <div>{children}</div>
    </section>
);

export default Section;
