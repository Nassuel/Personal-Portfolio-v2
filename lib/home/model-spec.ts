/**
 * Measurements of public/koenigsegg-one.glb, read from its glTF header.
 *
 * Spec: each figure matches the file on disk. `triangles` and `vertices` sum
 * the index and position accessor counts over every mesh primitive, `bytes` is
 * the file size, and `paint` is the colour `npm run optimize-model` paints the
 * `base_paint` material (see CLAUDE.md).
 */
export const modelSpec = {
    triangles: 495484,
    vertices: 605783,
    meshes: 54,
    materials: 19,
    bytes: 4607168,
    paint: "#007BA7"
} as const;
