import { socials } from "@/lib/data";

export interface SocialLink {
    network: string;
    label: string;
    href: string;
    opensNewTab: boolean;
}

export const socialLinks: readonly SocialLink[] = [
    {
        network: "GitHub",
        label: "@Nassuel",
        href: `https://${socials.github}`,
        opensNewTab: true
    },
    {
        network: "Instagram",
        label: "@godspeed.pictura",
        href: `https://${socials.ig}`,
        opensNewTab: true
    },
    {
        network: "LinkedIn",
        label: "Nassuel Valera Cuevas",
        href: `https://${socials.linkedin}`,
        opensNewTab: true
    },
    {
        network: "Email",
        label: socials.email,
        href: `mailto:${socials.email}`,
        opensNewTab: false
    }
];
