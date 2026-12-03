import NextLink from "next/link";
import type { NavItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";

interface NavLinkProps {
    item: NavItem;
    active: boolean;
}

const NavLink = ({ item, active }: NavLinkProps) => (
    <NextLink
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={cn(
            "relative px-3 py-1.5 text-sm no-underline",
            active
                ? "font-medium text-foreground"
                : "text-muted-foreground hover:text-foreground"
        )}
    >
        {item.label}
        {active && (
            <span
                aria-hidden
                className="absolute right-3 -bottom-0.5 left-3 h-0.5 bg-signal"
            />
        )}
    </NextLink>
);

export default NavLink;
