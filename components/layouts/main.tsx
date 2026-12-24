import type { ReactNode } from "react";
import Head from "next/head";
import type { NextRouter } from "next/router";
import CarBackdrop from "@/components/car/car-backdrop";
import { hasCarBackdrop } from "@/lib/backdrop";
import Footer from "../footer";
import NavBar from "../navbar";

interface MainProps {
    children: ReactNode;
    router: Pick<NextRouter, "asPath" | "pathname">;
}

const Main = ({ children, router }: MainProps) => {
    const showsCar = hasCarBackdrop(router.pathname);

    return (
        <main className="flex min-h-screen flex-col">
            <Head>
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
                <meta
                    name="description"
                    content="Nassuel Valera Cuevas: work history, client and personal projects, and a chord chart converter."
                />
                <meta name="author" content="Nassuel Valera Cuevas" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <link
                    rel="shortcut icon"
                    href="/favicon.ico"
                    type="image/x-icon"
                />
                <meta property="og:site_name" content="Nassuel Valera Cuevas" />
                <meta
                    property="og:title"
                    content="Nassuel Valera Cuevas"
                    key="og:title"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:image"
                    content="https://www.nassuel.com/card.jpg"
                />
                <title>Nassuel Valera Cuevas</title>
            </Head>

            {showsCar && <CarBackdrop />}
            <NavBar path={router.asPath} />

            <div className="mx-auto w-full max-w-5xl flex-1 px-4 pt-24 sm:px-8">
                {children}
            </div>

            <Footer creditsCar={showsCar} />
        </main>
    );
};

export default Main;
