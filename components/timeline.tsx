import type { ReactNode } from "react";

interface TimelineEntryProps {
    period: ReactNode;
    children: ReactNode;
}

export const TimelineEntry = ({ period, children }: TimelineEntryProps) => (
    <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-border py-2.5 first:pt-0 last:border-b-0 md:grid-cols-[8rem_1fr]">
        <span className="data pt-0.5 text-sm text-muted-foreground">
            {period}
        </span>
        <div>{children}</div>
    </div>
);
