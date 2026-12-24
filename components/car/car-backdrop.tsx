import { useEffect, useRef, useState } from "react";
import { IoPause, IoPlay } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { prefersStill } from "@/lib/motion";
import { cn } from "@/lib/utils";
import poster from "@/public/images/projects/one1-backdrop.webp";

/**
 * A silent loop of the One:1 behind the page, under a page-coloured scrim that
 * slowly breathes.
 *
 * Spec:
 * - It starts by itself unless `prefersStill`; until then the poster shows and
 *   the video is not downloaded.
 * - The button pauses and resumes the video and the scrim together, and always
 *   names what pressing it will do.
 * - If the browser refuses to autoplay, the poster stays and the button offers
 *   to play.
 */
const CarBackdrop = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = useState(false);

    const play = () => {
        /* Refused autoplay leaves the poster up, which is the fallback. */
        videoRef.current!.play().catch(() => {});
    };

    useEffect(() => {
        if (!prefersStill()) play();
    }, []);

    return (
        <>
            <div
                aria-hidden
                data-testid="car-backdrop"
                className="pointer-events-none fixed inset-0 -z-10"
            >
                <video
                    ref={videoRef}
                    poster={poster.src}
                    preload="none"
                    muted
                    loop
                    playsInline
                    tabIndex={-1}
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    className="size-full object-cover brightness-(--backdrop-brightness)"
                >
                    <source
                        src="/videos/one1-backdrop.webm"
                        type="video/webm"
                    />
                    <source src="/videos/one1-backdrop.mp4" type="video/mp4" />
                </video>
                <div
                    className={cn(
                        "absolute inset-0 animate-scrim bg-background",
                        !playing && "[animation-play-state:paused]"
                    )}
                />
            </div>
            <Button
                aria-label={
                    playing ? "Pause background video" : "Play background video"
                }
                variant="outline"
                size="icon-lg"
                className="fixed right-4 bottom-4 z-10 dark:bg-background"
                onClick={() => (playing ? videoRef.current!.pause() : play())}
            >
                {playing ? <IoPause /> : <IoPlay />}
            </Button>
        </>
    );
};

export default CarBackdrop;
