import dynamic from "next/dynamic";
import Image from "next/image";
import poster from "@/public/images/home/koenigsegg-poster.png";

const alt =
    "A cerulean Koenigsegg One:1 hypercar, seen from the front three-quarter angle";

/* three.js only loads in the browser and only on pages that show the car. */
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

/** The live One:1 model. Fills its parent, which must be positioned and sized. */
const CarViewer = () => (
    <ModelViewer src="/koenigsegg-one.glb" poster={poster} alt={alt} />
);

export default CarViewer;
