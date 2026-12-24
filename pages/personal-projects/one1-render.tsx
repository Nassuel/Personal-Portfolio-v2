import Image from "next/image";
import CarCredit from "@/components/car/car-credit";
import { PageTitle } from "@/components/headings";
import Layout from "@/components/layouts/article";
import RenderComparison from "@/components/projects/render-comparison";
import Section from "@/components/section";
import { modelSpec } from "@/lib/home/model-spec";
import carbon from "@/public/images/projects/one1-carbon-highlight.webp";

const number = new Intl.NumberFormat("en-US");

/* Triangle count of the original model, git blob 9057d9f. */
const originalTriangles = 2623116;

const proseClassName = "max-w-prose space-y-3";

const One1Render = () => (
    <Layout title="Koenigsegg One:1 studio render">
        <PageTitle className="mb-4">Koenigsegg One:1 studio render</PageTitle>
        <p className="max-w-prose">
            A studio render of the car on the home page, made with Blender
            Cycles and driven by Python scripts. The style is based on the
            product renders on RevoZport&apos;s website.
        </p>
        <p className="data mt-2 mb-8 text-sm">
            <span className="sr-only">Built with: </span>
            Python, Blender Cycles (bpy), NumPy, OpenCV
        </p>

        <RenderComparison />
        <p className="mt-4 mb-10 max-w-prose text-sm text-muted-foreground">
            Model: &ldquo;Koenigsegg One:1&rdquo; by <CarCredit />, repainted
            and relit. Built with Claude, which wrote the render scripts.
        </p>

        <Section title="Lighting">
            <div className={proseClassName}>
                <p>
                    Glossy paint mostly shows what it reflects, so each of the
                    five area lights was placed by working out what a body panel
                    mirrors toward the camera. A 6.5 m strip draws the line
                    along the doors. A light on the back wall is what the hood
                    and roof reflect. A low, wide light keeps the wheels from
                    going black. The lights show in reflections but are hidden
                    from the camera.
                </p>
                <p>
                    The paint is a tinted metallic base ({modelSpec.paint}, the
                    same as the home page model) under a clear coat. The camera
                    has a 75 mm lens and sits 38 degrees off the nose, 1.15 m
                    high. The render used up to 160 samples per pixel, then a
                    denoiser.
                </p>
            </div>
        </Section>
        <Section title="Model detail">
            <p className={proseClassName}>
                The home page model has {number.format(modelSpec.triangles)}{" "}
                triangles, so it loads fast in a browser. The render uses the
                original, with {number.format(originalTriangles)}, about 5 times
                as many. Reflections follow surface normals, so a simplified
                mesh can show ripples that a matte finish would hide.
            </p>
        </Section>
        <Section title="Mirrored wheels">
            <div className={proseClassName}>
                <p>
                    The wheels on one side of the car rendered solid black. More
                    light did not help, and neither did flipping their normals.
                    Those parts were stored as mirrored copies with a negative
                    scale.
                </p>
                <p>
                    The fix was to bake the mirror into the vertices, drop the
                    stored normals, reverse the winding and rebuild the
                    smoothing. A test on a small stand-in model caught that the
                    first version of the fix left faces pointing inward.
                </p>
            </div>
        </Section>

        <figure className="my-10">
            <Image
                src={carbon}
                alt="The same car in pale silver, faded so that only its carbon fiber parts stand out"
                placeholder="blur"
                sizes="(min-width: 1024px) 960px, 100vw"
                className="h-auto w-full border border-border"
            />
            <figcaption className="mt-3 max-w-prose text-sm text-muted-foreground">
                Carbon highlight. The silver car is rendered once, then a black
                and white mask of the carbon material is rendered from the same
                camera. Everything outside the mask is blended 70% toward light
                grey. The mask covers every part that uses the material,
                including the wheel arch liners, and the weave is larger than on
                a real car so that it shows at this size.
            </figcaption>
        </figure>
    </Layout>
);

export default One1Render;
