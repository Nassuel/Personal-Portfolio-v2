import { safeExternalHref, safeInternalHref } from "@/lib/links";

export type ProjectCategory = "academic" | "personal" | "freelance";

export interface Project {
    slug: string;
    title: string;
    summary: string;
    category: ProjectCategory;
    stack: readonly string[];
    /** Absolute URL of the live site. Omit when there is nothing public to link to. */
    url?: string;
    /** Path of the project's own page on this site. Takes precedence over `url`. */
    page?: string;
}

export interface ProjectGroup<P extends Pick<Project, "category">> {
    category: ProjectCategory;
    heading: string;
    projects: readonly P[];
}

export const categoryHeadings: Readonly<Record<ProjectCategory, string>> = {
    academic: "Academic work",
    personal: "Personal",
    freelance: "Client work"
};

/**
 * Groups projects under the requested categories.
 *
 * Spec:
 * - Groups come back in the order `categories` lists them.
 * - Projects keep their input order inside a group.
 * - A category with no projects yields no group.
 * - Projects whose category was not requested are left out.
 */
export function groupProjects<P extends Pick<Project, "category">>(
    projects: readonly P[],
    categories: readonly ProjectCategory[]
): ProjectGroup<P>[] {
    return categories
        .map(category => ({
            category,
            heading: categoryHeadings[category],
            projects: projects.filter(project => project.category === category)
        }))
        .filter(group => group.projects.length > 0);
}

/**
 * Spec:
 * - A project links to its own page when `page` passes `safeInternalHref`.
 * - Otherwise it links out, only when `url` passes `safeExternalHref`.
 * - Each field is held to its own policy: a path in `url` or an absolute
 *   address in `page` never links.
 */
export function projectHref(
    project: Pick<Project, "url" | "page">
): string | null {
    return safeInternalHref(project.page) ?? safeExternalHref(project.url);
}
