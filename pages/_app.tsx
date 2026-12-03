import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Analytics } from "@vercel/analytics/react";
import Layout from "@/components/layouts/main";
import ThemeProvider from "@/components/theme-provider";
import { fontVariablesCss } from "@/lib/fonts";

function Website({ Component, pageProps, router }: AppProps) {
    return (
        <ThemeProvider>
            <style jsx global>
                {fontVariablesCss}
            </style>
            <Layout router={router}>
                <Component {...pageProps} key={router.route} />
                <Analytics />
            </Layout>
        </ThemeProvider>
    );
}

export default Website;
