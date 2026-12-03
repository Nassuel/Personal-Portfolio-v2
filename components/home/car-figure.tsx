import dynamic from "next/dynamic";
import Image from "next/image";
import TextLink from "@/components/text-link";
import { modelSpec } from "@/lib/home/model-spec";
import poster from "@/public/images/home/koenigsegg-poster.png";

const alt =
    "A cerulean Koenigsegg One:1 hypercar, seen from the front three-quarter angle";

/* three.js only loads in the browser and only on this page. */
const ModelViewer = dynamic(() => import("@/components/model-viewer"), {
    ssr: false,
    loading: () => (
        <Image
            src={poster}
            alt={alt}
            placeholder="blur"
            fill
            priority
            sizes="(min-width: 1024px) 960px, 100vw"
            className="object-contain"
        />
    )
});

const number = new Intl.NumberFormat("en-US");

const readouts = [
    { label: "Triangles", value: number.format(modelSpec.triangles) },
    { label: "Vertices", value: number.format(modelSpec.vertices) },
    { label: "Meshes", value: number.format(modelSpec.meshes) },
    { label: "Materials", value: number.format(modelSpec.materials) },
    {
        label: "File size",
        value: `${(modelSpec.bytes / 1024 ** 2).toFixed(1)} MB`
    },
    { label: "Paint", value: modelSpec.paint, swatch: modelSpec.paint }
];

const CarFigure = () => (
    <figure className="my-10">
        <div className="relative aspect-[3/2] w-full border border-border bg-card md:aspect-[2/1]">
            <ModelViewer src="/koenigsegg-one.glb" poster={poster} alt={alt} />
        </div>
        <dl className="grid grid-cols-2 border-x border-b border-border sm:grid-cols-3 lg:grid-cols-6">
            {readouts.map(({ label, value, swatch }) => (
                <div
                    key={label}
                    className="border-t border-border px-3 py-2.5 lg:border-t-0 lg:not-first:border-l"
                >
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="data mt-0.5 flex items-center gap-2 text-[0.95rem]">
                        {swatch && (
                            <span
                                aria-hidden
                                className="size-3 border border-foreground/30"
                                style={{ backgroundColor: swatch }}
                            />
                        )}
                        {value}
                    </dd>
                </div>
            ))}
        </dl>
        <figcaption className="mt-3 max-w-prose text-sm text-muted-foreground">
            Koenigsegg One:1, drag to turn. The model is recoloured to cerulean
            when it is built for the web. Model by{" "}
            <TextLink href="https://sketchfab.com/3d-models/koenigsegg-one1-9ed5d043a4194fb9a24cbaa27282d78f">
                zjafar889
            </TextLink>
            ,{" "}
            <TextLink href="https://creativecommons.org/licenses/by/4.0/">
                CC BY 4.0
            </TextLink>
            .
        </figcaption>
    </figure>
);

export default CarFigure;
