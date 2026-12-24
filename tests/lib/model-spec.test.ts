import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { modelSpec } from "@/lib/home/model-spec";

interface Gltf {
    meshes: {
        primitives: {
            indices: number;
        }[];
    }[];
    accessors: { count: number }[];
}

const glb = readFileSync("public/koenigsegg-one.glb");
const jsonLength = glb.readUInt32LE(12);
const gltf: Gltf = JSON.parse(glb.subarray(20, 20 + jsonLength).toString());
const primitives = gltf.meshes.flatMap(mesh => mesh.primitives);

describe("modelSpec", () => {
    it("counts the triangles in the file on disk", () => {
        expect(modelSpec.triangles).toBe(
            primitives.reduce(
                (sum, { indices }) => sum + gltf.accessors[indices].count / 3,
                0
            )
        );
    });
});
