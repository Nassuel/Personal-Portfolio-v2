import type { ReactNode } from "react";
import Head from "next/head";

interface LayoutProps {
    children: ReactNode;
    title?: string;
}

const Layout = ({ children, title }: LayoutProps) => (
    <article>
        {title && (
            <Head>
                <title>{`${title} - Nassuel Valera Cuevas`}</title>
                <meta
                    property="og:title"
                    content={`${title} - Nassuel Valera Cuevas`}
                    key="og:title"
                />
            </Head>
        )}
        {children}
    </article>
);

export default Layout;
