import React from "react";
import type { Metadata } from "next";
import Markdoc from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config";
import Header from "@/components/header";
import { InlineScript } from "@/components/inline-script";
import ProjectSheet from "@/components/project-sheet";
import AppCarousel from "@/components/app-carousel";
import { THEME_STORAGE_KEY } from "@/lib/theme";

const reader = createReader(process.cwd(), config);

const title = "Klaudjo Shkurta | Native Android Developer";
const description = "Klaudjo Shkurta is a software engineer in Athens building native Android apps with Kotlin, Jetpack Compose, Coroutines, Room, and Hilt.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        url: "/",
        siteName: "Klaudjo Shkurta",
        title,
        description,
    },
    twitter: {
        card: "summary",
        title,
        description,
    },
};

export default async function Home() {
    const [content, projectEntries] = await Promise.all([
        reader.singletons.home.readOrThrow(),
        reader.collections.projects.all(),
    ]);

    const projects = await Promise.all(
        projectEntries.map(async ({ slug, entry }) => ({
            slug,
            ...entry,
            summary: (await entry.summary()).node,
        })),
    );

    return (
        <main
            className="group min-h-screen bg-linear-to-b from-[#f8f8f8] to-[#ededed] to-65% px-6 pt-9.75 pb-24 max-[600px]:pb-16 text-[#303030] data-[theme=dark]:scheme-dark data-[theme=dark]:from-[#191919] data-[theme=dark]:to-[#101010] data-[theme=dark]:text-[#cecece] data-[theme=system]:dark:scheme-dark data-[theme=system]:dark:from-[#191919] data-[theme=system]:dark:to-[#101010] data-[theme=system]:dark:text-[#cecece] max-[600px]:pt-6 **:focus-visible:outline-2 **:focus-visible:outline-offset-[5px] **:focus-visible:outline-[#898989]"
            data-theme="system"
            // The inline script below may swap the theme before React hydrates; keep the DOM's value.
            suppressHydrationWarning
        >
            {/* Apply the saved theme before first paint, so there's no flash of the wrong one. */}
            <InlineScript
                html={`(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.currentScript.parentElement.setAttribute("data-theme",t)}catch(e){}})()`}
            />
            <Header />

            <section
                className="mx-auto mt-56.25 text-center max-[600px]:mt-28.75 text-[#1b1b1b] group-data-[theme=dark]:text-[#e4e4e4] group-data-[theme=system]:dark:text-[#e4e4e4]"
                aria-labelledby="headline"
            >
                <h1
                    id="headline"
                    className="mx-auto max-w-300 text-balance text-[clamp(2rem,min(13vw,6vw_+_1.75rem),7.5rem)] leading-[1.04] font-medium tracking-[-0.055em]"
                >
                    I build android apps for everyday annoyances.
                </h1>
            </section>

            {projects.length > 0 && (
                <AppCarousel>
                        {projects.map(({ slug, title, cover, url, linkLabel, icon, wordmark, wordmarkDark, summary }) => (
                            <li key={slug} className="aspect-3/4 w-[min(76vw,26rem)] shrink-0 snap-start">
                                <article className="group/card relative flex size-full items-end rounded-4xl bg-slate-700 p-5 text-white lg:p-7">
                                    <div className="absolute inset-0 overflow-hidden rounded-4xl">
                                        {(cover || icon) && (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                src={cover || icon || undefined}
                                                alt=""
                                                className={cover
                                                    ? "size-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover/card:scale-105"
                                                    : "mx-auto h-4/5 w-1/2 object-contain"}
                                            />
                                        )}
                                        <div className="absolute inset-0 bg-linear-to-t from-black/75 to-transparent to-40%" />
                                    </div>
                                    <span aria-hidden="true" className="absolute right-5 bottom-5 grid size-9 place-items-center rounded-full bg-white/20 text-2xl lg:right-7 lg:bottom-7">+</span>
                                    <ProjectSheet
                                        headingClassName="relative flex min-h-9 items-center pr-11 text-xl leading-tight font-medium tracking-tight lg:text-2xl"
                                        title={title}
                                        url={url}
                                        linkLabel={linkLabel}
                                        icon={icon}
                                        wordmark={wordmark}
                                        wordmarkDark={wordmarkDark}
                                    >
                                        {summary.children.length > 0
                                            ? Markdoc.renderers.react(Markdoc.transform(summary.children), React)
                                            : undefined}
                                    </ProjectSheet>
                                </article>
                            </li>
                        ))}
                </AppCarousel>
            )}

            <section
                aria-labelledby="contact-cta-heading"
                className="mx-auto mt-48 max-w-175 text-center max-[600px]:mt-32"
            >
                <h2
                    id="contact-cta-heading"
                    className="mx-auto max-w-120 text-[44px] leading-14 font-medium tracking-[-0.9px] text-[#1b1b1b] group-data-[theme=dark]:text-[#e4e4e4] group-data-[theme=system]:dark:text-[#e4e4e4] max-[600px]:text-[32px] max-[600px]:leading-10.5 max-[600px]:tracking-[-0.6px]"
                >
                    {content.contactHeading ||
                        "I enjoy building new things and improving what already exists."}
                </h2>
                <p className="mt-6 text-sm leading-6 text-[#898989] group-data-[theme=dark]:text-[#808080] group-data-[theme=system]:dark:text-[#808080]">
                    Say hello, whether you have a project in mind or just
                    want to connect.
                </p>
                <nav aria-label="Contact" className="mt-8 flex justify-center gap-5">
                    {(
                        [
                            {
                                label: "GitHub",
                                url: content.githubUrl,
                                sticker: "/images/stickers/github.svg",
                                tilt: -10,
                            },
                            {
                                label: "LinkedIn",
                                url: content.linkedinUrl,
                                sticker: "/images/stickers/linkedin.svg",
                                tilt: 8,
                            },
                            {
                                label: "Email",
                                url: content.emailUrl,
                                sticker: "/images/stickers/email.svg",
                                tilt: -5,
                            },
                            {
                                label: "Download CV",
                                url: "/Klaudjo_Shkurta_Android_Resume.pdf",
                                sticker: "/images/stickers/cv.svg",
                                tilt: 9,
                            },
                        ] as const
                    ).map(
                        ({ label, url, sticker, tilt }) =>
                            url && (
                                <a
                                    key={label}
                                    href={url}
                                    download={url.endsWith(".pdf") || undefined}
                                    aria-label={label}
                                    title={label}
                                    className="group/profile rounded-full"
                                    style={{ "--tilt": `${tilt}deg` } as React.CSSProperties}
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={sticker}
                                        alt=""
                                        className="sticker size-16 group-hover/profile:scale-110 group-hover/profile:rotate-0 group-focus-visible/profile:scale-110 group-focus-visible/profile:rotate-0 max-[600px]:size-14"
                                    />
                                </a>
                            ),
                    )}
                </nav>
            </section>
        </main>
    );
}
