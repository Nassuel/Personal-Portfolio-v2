import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { modelSpec } from "@/lib/home/model-spec";

interface Gltf {
    meshes: {
        primitives: {
            indices?: number;
            attributes: { POSITION: number };
        }[];
    }[];
    materials: unknown[];
    accessors: { count: number }[];
}

const glb = readFileSync("public/koenigsegg-one.glb");
const jsonLength = glb.readUInt32LE(12);
const gltf: Gltf = JSON.parse(glb.subarray(20, 20 + jsonLength).toString());
const primitives = gltf.meshes.flatMap(mesh => mesh.primitives);

describe("modelSpec", () => {
    it("matches the file on disk", () => {
        expect(modelSpec.bytes).toBe(glb.length);
        expect(modelSpec.meshes).toBe(gltf.meshes.length);
        expect(modelSpec.materials).toBe(gltf.materials.length);
        expect(modelSpec.vertices).toBe(
            primitives.reduce(
                (sum, { attributes }) =>
                    sum + gltf.accessors[attributes.POSITION].count,
                0
            )
        );
        expect(modelSpec.triangles).toBe(
            primitives.reduce(
                (sum, { indices }) => sum + gltf.accessors[indices!].count / 3,
                0
            )
        );
    });
});
