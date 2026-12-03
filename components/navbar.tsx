import { navItems } from "@/lib/navigation";
import Logo from "./logo";
import MobileMenu from "./nav/mobile-menu";
import NavLink from "./nav/nav-link";
import ThemeToggleButton from "./theme-toggle-button";

interface NavbarProps {
    path: string;
}

const isActive = (path: string, href: string) =>
    path === href || path.startsWith(`${href}/`);

const Navbar = ({ path }: NavbarProps) => (
    <nav className="fixed z-10 w-full border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2 sm:px-8">
            <Logo />
            <div className="hidden grow items-center gap-1 pl-6 md:flex">
                {navItems.map(item => (
                    <NavLink
                        key={item.href}
                        item={item}
                        active={isActive(path, item.href)}
                    />
                ))}
            </div>
            <div className="flex items-center justify-end gap-2">
                <ThemeToggleButton />
                <div className="md:hidden">
                    <MobileMenu items={navItems} />
                </div>
            </div>
        </div>
    </nav>
);

export default Navbar;
