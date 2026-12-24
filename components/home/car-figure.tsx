import CarCredit from "@/components/car/car-credit";
import CarViewer from "@/components/car/car-viewer";

const CarFigure = () => (
    <figure className="my-10">
        <div className="relative aspect-[3/2] w-full border border-border bg-card md:aspect-[2/1]">
            <CarViewer />
        </div>
        <figcaption className="mt-3 max-w-prose text-sm text-muted-foreground">
            Koenigsegg One:1, drag to turn. The model is recoloured to cerulean
            when it is built for the web. Model by <CarCredit />.
        </figcaption>
    </figure>
);

export default CarFigure;
