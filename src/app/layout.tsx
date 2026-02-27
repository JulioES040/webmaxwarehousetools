import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
    title: "WebMAX | Transform Your Digital Future",
    description:
        "WebMAX delivers cutting-edge digital solutions that transform how businesses innovate, scale, and succeed in the modern digital landscape.",
    keywords: ["digital solutions", "innovation", "technology", "web development"],
    authors: [{ name: "WebMAX" }],
    openGraph: {
        title: "WebMAX | Transform Your Digital Future",
        description:
            "Cutting-edge digital solutions for modern businesses.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es" suppressHydrationWarning>
            <body>
                <ThemeProvider>
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
