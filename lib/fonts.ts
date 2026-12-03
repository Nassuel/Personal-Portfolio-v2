import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

const plexSans = IBM_Plex_Sans({
    subsets: ["latin"],
    axes: ["wdth"],
    display: "swap"
});

const plexMono = IBM_Plex_Mono({
    subsets: ["latin"],
    weight: ["400", "500"],
    display: "swap"
});

/* Set on :root rather than a wrapper class so portalled UI (menus) inherits them. */
export const fontVariablesCss = `:root {
    --font-plex-sans: ${plexSans.style.fontFamily};
    --font-plex-mono: ${plexMono.style.fontFamily};
}`;
