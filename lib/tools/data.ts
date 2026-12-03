export interface Tool {
    slug: string;
    title: string;
    summary: string;
    /** Internal route of the tool. */
    href: `/${string}`;
}

export const tools: readonly Tool[] = [
    {
        slug: "chord-converter",
        title: "Chord converter",
        summary:
            "Convert chord+lyric notation to Planning Center's bracket format in real time.",
        href: "/tools/chord-converter"
    }
];
