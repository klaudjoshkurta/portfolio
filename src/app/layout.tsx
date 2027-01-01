import type { Metadata } from "next";
import { Geist_Mono, Google_Sans } from "next/font/google";
import "./globals.css";

const googleSans = Google_Sans({
    variable: "--font-google-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://klaudjoshkurta.com"),
    title: "Klaudjo Shkurta | Android Developer",
    description:
        "Klaudjo Shkurta is an Android developer in Athens building native apps with Kotlin and Jetpack Compose. Hopwise is live on Google Play.",
    authors: [{ name: "Klaudjo Shkurta" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${googleSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body>{children}</body>
        </html>
    );
}
