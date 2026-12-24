/* Both already put the car itself front and centre. */
const pagesWithoutBackdrop: readonly string[] = [
    "/",
    "/personal-projects/one1-render"
];

/**
 * Whether the car video plays behind the page at a route.
 *
 * Spec: every route has it except the home page and the One:1 render page.
 */
export function hasCarBackdrop(pathname: string): boolean {
    return !pagesWithoutBackdrop.includes(pathname);
}
