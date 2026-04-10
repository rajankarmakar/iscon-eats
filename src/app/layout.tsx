import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "./providers";

export const metadata: Metadata = {
    title: "ISKCON Eats — ISKCON Restaurant Directory Bangladesh",
    description: "Discover the best ISKCON restaurants across Bangladesh",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ClerkProvider>
            <html lang="en" suppressHydrationWarning>
                <head>
                    <meta
                        name="google-site-verification"
                        content="ERS55WGQ15-u-oK06dhVbAq-kr2UIJ78ty2BpY7Bbk0"
                    />
                    <link rel="icon" href="/favicon.png" />
                    <link
                        rel="preconnect"
                        href="https://fonts.googleapis.com"
                    />
                    <link
                        rel="preconnect"
                        href="https://fonts.gstatic.com"
                        crossOrigin="anonymous"
                    />
                    <link
                        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap"
                        rel="stylesheet"
                    />
                </head>
                <body>
                    <Providers>{children}</Providers>
                    <Analytics />
                </body>
            </html>
        </ClerkProvider>
    );
}
