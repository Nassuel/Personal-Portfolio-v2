/**
 * Measurements of public/koenigsegg-one.glb, read from its glTF header.
 *
 * Spec: `triangles` matches the file on disk, summing the index accessor counts
 * over every mesh primitive. `paint` is the colour `npm run optimize-model`
 * paints the `base_paint` material (see CLAUDE.md).
 */
export const modelSpec = {
    triangles: 495484,
    paint: "#007BA7"
} as const;
