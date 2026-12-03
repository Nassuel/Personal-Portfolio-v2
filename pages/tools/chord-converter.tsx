import { PageTitle } from "@/components/headings";
import Layout from "@/components/layouts/article";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
    useChordConverter,
    type CopyState
} from "@/components/useChordConverter";
import { cn } from "@/lib/utils";

const COPY_LABEL: Record<CopyState, string> = {
    idle: "Copy",
    copied: "Copied ✓",
    error: "Failed ✗"
};

const COPY_TONE: Record<CopyState, string> = {
    idle: "",
    copied: "border-signal text-signal disabled:opacity-100",
    error: "border-destructive text-destructive disabled:opacity-100"
};

const FORMAT_EXAMPLES = [
    {
        caption: "Input: chord line above lyric line",
        sample: "G       Em        C         D\nAmazing grace how sweet the sound"
    },
    {
        caption: "Output: Planning Center format",
        sample: "[G]Amazing [Em]grace how [C]sweet the [D]sound"
    }
];

const panelLabelClassName = "text-sm font-medium";
const hintClassName = "mt-1 text-sm text-muted-foreground";

/* Spec: the output's line count and its chord count, one chord per "[". */
const outputReadout = (output: string) => {
    const lines = output === "" ? 0 : output.split("\n").length;
    const chords = output.split("[").length - 1;
    return `${lines} ${lines === 1 ? "line" : "lines"}, ${chords} ${chords === 1 ? "chord" : "chords"}`;
};

const ChordConverter = () => {
    const {
        input,
        output,
        copyState,
        setInput,
        handleCopy,
        handleClear,
        handleLoadSample
    } = useChordConverter();

    return (
        <Layout title="Chord Converter">
            <div>
                <PageTitle className="mb-2">Chord converter</PageTitle>
                <p className="mb-8 text-muted-foreground">
                    Paste chord and lyric notation. The output is formatted for
                    Planning Center&apos;s chord parser.
                </p>

                <div className="space-y-8">
                    <section
                        aria-labelledby="format-guide"
                        className="border border-border bg-card p-4 text-sm"
                    >
                        <h2
                            id="format-guide"
                            className={cn(panelLabelClassName, "mb-3")}
                        >
                            Format guide
                        </h2>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {FORMAT_EXAMPLES.map(({ caption, sample }) => (
                                <figure key={caption}>
                                    <figcaption className="mb-1 font-semibold">
                                        {caption}
                                    </figcaption>
                                    <pre className="data overflow-x-auto bg-muted p-2 text-xs whitespace-pre">
                                        {sample}
                                    </pre>
                                </figure>
                            ))}
                        </div>
                    </section>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label
                                    htmlFor="chord-input"
                                    className={panelLabelClassName}
                                >
                                    Input
                                </label>
                                <div className="flex gap-2">
                                    <Button
                                        size="xs"
                                        variant="ghost"
                                        onClick={handleLoadSample}
                                    >
                                        Sample
                                    </Button>
                                    <Button
                                        size="xs"
                                        variant="ghost"
                                        onClick={handleClear}
                                    >
                                        Clear
                                    </Button>
                                </div>
                            </div>
                            <Textarea
                                id="chord-input"
                                value={input}
                                onChange={event => setInput(event.target.value)}
                                placeholder={
                                    "Paste chord chart here:\n\nG       Em      C      D\nAmazing grace how sweet the sound"
                                }
                                rows={20}
                                spellCheck={false}
                                autoCorrect="off"
                                autoCapitalize="off"
                                className="data resize-y rounded-none border-border bg-card text-sm field-sizing-fixed md:text-sm"
                            />
                            <p className={hintClassName}>
                                Chord line above, lyric line below. Blank lines
                                are kept.
                            </p>
                        </div>

                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <h2
                                    id="chord-output"
                                    className={panelLabelClassName}
                                >
                                    Output
                                </h2>
                                <Button
                                    size="xs"
                                    variant="outline"
                                    onClick={handleCopy}
                                    disabled={!output || copyState !== "idle"}
                                    className={cn(
                                        "min-w-16",
                                        COPY_TONE[copyState]
                                    )}
                                >
                                    {COPY_LABEL[copyState]}
                                </Button>
                            </div>
                            <div
                                role="region"
                                aria-labelledby="chord-output"
                                className="data min-h-[460px] overflow-y-auto border border-border bg-card p-3 text-sm leading-loose break-words whitespace-pre-wrap"
                            >
                                {output || (
                                    <span className="text-muted-foreground">
                                        Output will appear here as you type…
                                    </span>
                                )}
                            </div>
                            <p
                                className={cn(
                                    hintClassName,
                                    "flex justify-between gap-4"
                                )}
                            >
                                <span>
                                    Paste directly into Planning Center&apos;s
                                    chord parser
                                </span>
                                <span className="data whitespace-nowrap">
                                    {outputReadout(output)}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default ChordConverter;
