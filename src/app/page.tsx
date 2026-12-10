import React from "react";
import type { Metadata } from "next";
import Markdoc from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config";
import Header from "@/components/header";
import { InlineScript } from "@/components/inline-script";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import {
    RiAndroidLine,
    RiArrowRightUpLine,
    RiGooglePlayLine,
    RiMagicLine,
} from "@remixicon/react";

const reader = createReader(process.cwd(), config);

const PROJECT_SLOTS = 6;

// Hand-placed feel for the sticker sheet: each slot gets its own tilt, vertical nudge and size (% of the slot).
const STICKER_LAYOUT = [
    { tilt: -9, offset: 0, size: 64 },
    { tilt: 7, offset: 18, size: 56 },
    { tilt: -4, offset: -6, size: 68 },
    { tilt: 10, offset: 12, size: 58 },
    { tilt: -6, offset: -4, size: 66 },
    { tilt: 5, offset: 16, size: 60 },
];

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

function HeroPill({
    icon: Icon,
    color,
    children,
}: {
    icon: React.ElementType;
    color: string;
    children: React.ReactNode;
}) {
    return (
        <span className="mx-0.5 inline-flex items-center gap-2.5 rounded-[0.6em] bg-[#f6f6f6] py-0.5 pr-[0.35em] pl-[0.2em] align-middle leading-[1.3] whitespace-nowrap text-[#111] group-data-[theme=dark]:bg-white/6 group-data-[theme=dark]:text-[#f2f2f2] group-data-[theme=system]:dark:bg-white/6 group-data-[theme=system]:dark:text-[#f2f2f2] max-[600px]:gap-1.5">
            <span
                className="inline-flex size-[0.95em] shrink-0 items-center justify-center rounded-[40%] text-[#111] [&>svg]:size-[0.62em]"
                style={{ backgroundColor: color }}
            >
                <Icon aria-hidden="true" />
            </span>
            {children}
        </span>
    );
}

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
                <p className="mb-7.75 text-lg leading-6">{content.name}</p>
                <h1
                    id="headline"
                    className="mx-auto max-w-160 text-[44px] leading-[1.75] font-medium tracking-[-0.9px] text-[#7a7a7a] group-data-[theme=dark]:text-[#8a8a8a] group-data-[theme=system]:dark:text-[#8a8a8a] max-[600px]:max-w-90 max-[600px]:text-[28px] max-[600px]:tracking-[-0.5px]"
                >
                    I build <HeroPill icon={RiAndroidLine} color="#f5f163">Android</HeroPill>{" "}
                    apps, craft <HeroPill icon={RiMagicLine} color="#ec6cf2">Compose</HeroPill>{" "}
                    UIs and ship them to{" "}
                    <HeroPill icon={RiGooglePlayLine} color="#f26a3d">Google Play</HeroPill>
                </h1>
            </section>

            <section
                aria-label="About"
                className="mx-auto mt-48 max-w-160 text-center text-balance text-[44px] leading-14 font-medium tracking-[-0.9px] text-[#1b1b1b] group-data-[theme=dark]:text-[#e4e4e4] group-data-[theme=system]:dark:text-[#e4e4e4] max-[600px]:mt-32 max-[600px]:text-[32px] max-[600px]:leading-10.5 max-[600px]:tracking-[-0.6px]"
            >
                <p>
                    After 7+ years building for the web, I bring the same care for
                    design systems, accessibility and speed to Android.
                </p>
            </section>

            {projects.length > 0 && (
                <section aria-labelledby="projects-heading" className="mt-48 max-w-129 mx-auto max-[600px]:mt-32">
                    <h2
                        id="projects-heading"
                        className="mb-10 text-center text-balance text-[44px] leading-14 font-medium tracking-[-0.9px] text-[#1b1b1b] group-data-[theme=dark]:text-[#e4e4e4] group-data-[theme=system]:dark:text-[#e4e4e4] max-[600px]:mb-8 max-[600px]:text-[32px] max-[600px]:leading-10.5 max-[600px]:tracking-[-0.6px]"
                    >
                        Apps I’ve shipped, and a few on the way.
                    </h2>
                    <ul className="grid grid-cols-3 gap-x-2 gap-y-4 max-[600px]:grid-cols-2">
                        {Array.from({ length: PROJECT_SLOTS }, (_, index) => {
                            const project = projects[index];
                            const { tilt, offset, size } =
                                STICKER_LAYOUT[index % STICKER_LAYOUT.length];
                            const slotStyle = {
                                "--tilt": `${tilt}deg`,
                                "--sticker-size": `${size}%`,
                                translate: `0 ${offset}px`,
                            } as React.CSSProperties;

                            if (!project) {
                                return (
                                    <li
                                        key={`empty-${index}`}
                                        aria-hidden="true"
                                        className="flex aspect-square items-center justify-center"
                                        style={slotStyle}
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src="/images/stickers/question-mark.svg"
                                            alt=""
                                            className="sticker aspect-square w-[44%] object-contain group-data-[theme=dark]:opacity-75 group-data-[theme=system]:dark:opacity-75"
                                        />
                                    </li>
                                );
                            }

                            const { slug, title, url, icon, summary } = project;

                            return (
                                <li key={slug} style={slotStyle}>
                                    <article className="group/card relative flex aspect-square flex-col items-center justify-center">
                                        {icon ? (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                src={icon}
                                                alt=""
                                                className="sticker aspect-square w-(--sticker-size) object-contain group-hover/card:scale-108 group-hover/card:rotate-0 group-focus-within/card:scale-108 group-focus-within/card:rotate-0"
                                            />
                                        ) : (
                                            <span
                                                aria-hidden="true"
                                                className="sticker flex aspect-square w-(--sticker-size) items-center justify-center rounded-[28%] border-4 border-white bg-[#f3f3f3] shadow-[0_6px_14px_rgb(0_0_0/0.18)] text-3xl font-medium text-[#1b1b1b] group-hover/card:scale-108 group-hover/card:rotate-0 group-focus-within/card:scale-108 group-focus-within/card:rotate-0"
                                            >
                                                {title.charAt(0)}
                                            </span>
                                        )}
                                        <h3 className="absolute bottom-0 translate-y-1 text-xs font-medium opacity-0 transition duration-200 group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-within/card:translate-y-0 group-focus-within/card:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
                                            {url ? (
                                                <a
                                                    href={url}
                                                    className="inline-flex items-center gap-1 after:absolute after:inset-0"
                                                >
                                                    {title}
                                                    <RiArrowRightUpLine
                                                        size={12}
                                                        aria-hidden="true"
                                                    />
                                                </a>
                                            ) : (
                                                title
                                            )}
                                        </h3>
                                        <div className="sr-only">
                                            {Markdoc.renderers.react(
                                                Markdoc.transform(summary.children),
                                                React,
                                            )}
                                        </div>
                                    </article>
                                </li>
                            );
                        })}
                    </ul>
                </section>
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
                                url: "/Klaudjo_Shkurta_Resume.pdf",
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
