/** Chromium-only today, so TypeScript's DOM types leave it out. */
interface NavigatorWithConnection {
    connection?: { saveData?: boolean };
}

/**
 * Whether decorative video should wait for the visitor to start it.
 *
 * Spec: true when the visitor asks for reduced motion, or when the browser
 * reports data saver. A browser that does not report data saver counts as off.
 */
export function prefersStill(): boolean {
    const { connection } = navigator as NavigatorWithConnection;
    return (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        connection?.saveData === true
    );
}
