import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HeadingProps {
    children: ReactNode;
    className?: string;
}

export const PageTitle = ({ children, className }: HeadingProps) => (
    <h1
        className={cn(
            "mb-8 text-[clamp(1.75rem,4vw,2.25rem)] leading-tight font-semibold tracking-tight",
            className
        )}
    >
        {children}
    </h1>
);

export const SectionTitle = ({ children, className }: HeadingProps) => (
    <h2 className={cn("text-base leading-snug font-semibold", className)}>
        {children}
    </h2>
);
