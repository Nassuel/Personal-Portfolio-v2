import TextLink from "@/components/text-link";
import type { Tool } from "@/lib/tools/data";

interface ToolListProps {
    tools: readonly Tool[];
}

const ToolList = ({ tools }: ToolListProps) => (
    <ul>
        {tools.map(({ slug, title, summary, href }) => (
            <li
                key={slug}
                className="border-b border-border py-4 first:pt-0 last:border-b-0 last:pb-0"
            >
                <h3 className="font-medium">
                    <TextLink href={href}>{title}</TextLink>
                </h3>
                <p className="mt-1 max-w-prose text-muted-foreground">
                    {summary}
                </p>
            </li>
        ))}
    </ul>
);

export default ToolList;
