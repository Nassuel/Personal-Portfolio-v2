import Image from "next/image";
import CarViewer from "@/components/car/car-viewer";
import hero from "@/public/images/projects/one1-hero.webp";

const frameClassName =
    "relative aspect-video w-full overflow-hidden border border-border bg-card";
const captionClassName = "mt-2 text-sm text-muted-foreground";

/** The studio render beside the live home page model, stacked on phones. */
const RenderComparison = () => (
    <div className="grid gap-6 md:grid-cols-2 md:gap-4">
        <figure>
            <div className={frameClassName}>
                <Image
                    src={hero}
                    alt="Path-traced render of a cerulean Koenigsegg One:1 in a dark blue studio, seen from the front three-quarter angle"
                    placeholder="blur"
                    fill
                    priority
                    sizes="(min-width: 1024px) 472px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                />
            </div>
            <figcaption className={captionClassName}>
                Studio render, Blender Cycles.
            </figcaption>
        </figure>
        <figure>
            <div className={frameClassName}>
                <CarViewer />
            </div>
            <figcaption className={captionClassName}>
                Home page model, live in the browser. Drag to turn.
            </figcaption>
        </figure>
    </div>
);

export default RenderComparison;
