import type { SocialLink } from "@/lib/home/socials";

interface SocialListProps {
    links: readonly SocialLink[];
}

const newTabProps = { target: "_blank", rel: "noopener noreferrer" } as const;

const SocialList = ({ links }: SocialListProps) => (
    <ul>
        {links.map(({ network, label, href, opensNewTab }) => (
            <li
                key={href}
                className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-border py-2.5 first:pt-0 last:border-b-0 md:grid-cols-[8rem_1fr]"
            >
                <span className="text-sm text-muted-foreground">{network}</span>
                <a
                    href={href}
                    {...(opensNewTab ? newTabProps : {})}
                    aria-label={
                        opensNewTab
                            ? `${network}, ${label} (opens in a new tab)`
                            : undefined
                    }
                    className="w-fit text-signal underline underline-offset-4 hover:decoration-2"
                >
                    {label}
                </a>
            </li>
        ))}
    </ul>
);

export default SocialList;
