import type { ReactNode } from "react";
import NextLink from "next/link";
import { isInternalHref } from "@/lib/links";
import { cn } from "@/lib/utils";

interface TextLinkProps {
    href: string;
    children: ReactNode;
    className?: string;
}

const linkClassName =
    "text-signal underline underline-offset-4 hover:decoration-2";

const TextLink = ({ href, children, className }: TextLinkProps) =>
    isInternalHref(href) ? (
        <NextLink href={href} className={cn(linkClassName, className)}>
            {children}
        </NextLink>
    ) : (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(linkClassName, className)}
        >
            {children}
        </a>
    );

export default TextLink;
