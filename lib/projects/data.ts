import type { Project } from "./catalog";

export const projects: readonly Project[] = [
    {
        slug: "contoso-crafts-supernova",
        title: "ContosoCrafts - SuperNova",
        summary:
            "A Blazor app hosted on Azure, built with a teammate for a graduate class.",
        category: "academic",
        stack: ["Blazor", "C#", "Azure"]
    },
    {
        slug: "hunterpie",
        title: "HunterPie v2.0",
        summary:
            "Features and bug fixes contributed to HunterPie, an open-source real-time game overlay for Monster Hunter, for graduate coursework.",
        category: "academic",
        stack: ["C#", ".NET"],
        url: "https://www.hunterpie.com"
    },
    {
        slug: "darkroom-utility",
        title: "Darkroom Utility",
        summary:
            "An image transformation service: send an image and an ordered list of flips, rotations and grayscale steps. Browsers upload straight to object storage, which sidesteps the serverless function size limit.",
        category: "academic",
        stack: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "sharp",
            "Vercel Blob"
        ],
        url: "https://5200-26sq-image-processor.vercel.app"
    },
    {
        slug: "global-address-registry",
        title: "Global Address Registry Address Lookup",
        summary:
            "Type part of an address in one of several countries and get ranked suggestions for complete, validated addresses. A prototype for CPSC-5200 Software Architecture & Design.",
        category: "academic",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
        url: "https://5200-global-address-api.vercel.app"
    },
    {
        slug: "kingdom-tools",
        title: "Kingdom Tools",
        summary: "AI-driven tools for churches and religious organizations.",
        category: "personal",
        stack: ["Next.js", "Tailwind CSS", "shadcn/ui", "Vercel"]
    },
    {
        slug: "one1-render",
        title: "Koenigsegg One:1 studio render",
        summary:
            "A studio render of the car on the home page, made with Blender Cycles and driven by Python scripts.",
        category: "personal",
        stack: ["Python", "Blender Cycles (bpy)", "NumPy", "OpenCV"],
        page: "/personal-projects/one1-render"
    },
    {
        slug: "gian-construction",
        title: "Gian Construction LLC",
        summary:
            "A website for a construction company, listing its services and contact information.",
        category: "freelance",
        stack: ["Next.js", "Tailwind CSS", "DaisyUI", "Vercel"],
        url: "https://gianconstruction.com"
    },
    {
        slug: "parents-for-safe-childcare",
        title: "Parents for Safe Childcare",
        summary:
            "A new website for the nonprofit Parents for Safe Childcare, built as a volunteer.",
        category: "freelance",
        stack: [],
        url: "https://www.parentsforsafechildcare.org"
    }
];
