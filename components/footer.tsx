import TextLink from "./text-link";

const Footer = () => (
    <footer className="mx-auto mt-20 mb-10 w-full max-w-5xl px-4 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
            <p>
                © {new Date().getFullYear()} Nassuel Valera Cuevas · Lynnwood,
                WA
            </p>
            <p>
                Scaffolding by{" "}
                <TextLink href="https://www.craftz.dog">
                    Takuya Matsuyama
                </TextLink>
            </p>
        </div>
    </footer>
);

export default Footer;
