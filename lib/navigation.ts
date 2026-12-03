export interface NavItem {
    href: string;
    label: string;
}

export const navItems: readonly NavItem[] = [
    { href: "/about", label: "About" },
    { href: "/freelancing", label: "Freelancing" },
    { href: "/personal-projects", label: "Personal projects" },
    { href: "/tools", label: "Tools" }
];
