import React from "react";
import { RiArrowRightUpLine, RiDownloadLine } from "@remixicon/react";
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
const projectSlugs = ["hopwise", "hydro", "micro-interactions", "gitme"];

const visibleSkillCount = 4;
const skillGroups = [
    {
        name: "Android & Mobile",
        skills: [
            "Kotlin", "Java", "Jetpack Compose", "XML / Views", "Android SDK", "Android Studio",
            "Material 3", "Navigation 3", "ViewModel", "Activities / Fragments / Lifecycle",
            "Glance Widgets", "MapLibre", "Geofencing",
        ],
    },
    {
        name: "Architecture, Data & Async",
        skills: [
            "MVVM", "Clean Architecture", "Coroutines & Flow", "Hilt (DI)", "Room", "DataStore",
            "WorkManager", "Retrofit", "REST APIs", "JSON", "Kotlin Serialization",
            "Firebase (Auth, Firestore)", "Supabase",
        ],
    },
    {
        name: "Testing & Engineering",
        skills: [
            "Unit Testing (JUnit, kotlinx-coroutines-test)", "Roborazzi Screenshot Testing",
            "Git", "GitHub Actions (CI/CD)", "Agile / Code Reviews", "TypeScript", "Vue.js", "Next.js",
        ],
    },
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

export default async function Home() {
    const [content, projects] = await Promise.all([
        reader.singletons.home.readOrThrow(),
        Promise.all(
            projectSlugs.map(async (slug) => {
                const entry = await reader.collections.projects.readOrThrow(slug);
                return { slug, ...entry, summary: (await entry.summary()).node };
            }),
        ),
    ]);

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
                                <article
                                    className="relative flex size-full items-end rounded-4xl bg-size-[100%_100%,50%_auto] data-[cover=true]:bg-size-[100%_100%,100%_auto] motion-safe:data-[cover=true]:hover:bg-size-[100%_100%,105%_auto] bg-center bg-no-repeat p-5 text-white motion-safe:transition-[background-size] motion-safe:duration-500 lg:p-7"
                                    style={{
                                        backgroundImage: [
                                            "linear-gradient(to top, rgb(0 0 0 / 72%), rgb(0 0 0 / 38%) 16%, rgb(0 0 0 / 10%) 32%, transparent 46%)",
                                            cover || icon ? `url(${JSON.stringify(cover || icon)})` : "none",
                                        ].join(", "),
                                        backgroundColor: cover ? undefined : "#334155",
                                    }}
                                    data-cover={cover ? "true" : "false"}
                                >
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
                    <li className="aspect-3/4 w-[min(76vw,26rem)] shrink-0 snap-start">
                        <a
                            href={content.emailUrl ?? undefined}
                            draggable={false}
                            className="flex size-full flex-col justify-end rounded-4xl bg-[#22236c] bg-[url(/images/invitation-sky.svg)] bg-cover bg-center p-5 text-white lg:p-7"
                        >
                            <span className="flex items-end justify-between gap-3 text-3xl leading-tight font-medium tracking-tight lg:text-4xl">
                                <span className="text-balance">Let&apos;s build an app together</span>
                                <RiArrowRightUpLine aria-hidden="true" className="size-9 shrink-0 rounded-full bg-white/20 p-1.5" />
                            </span>
                        </a>
                    </li>
                </AppCarousel>
            )}
            {content.githubUrl && (
                <a
                    href={content.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-auto mt-12 block w-fit rounded-full bg-current/5 px-8 py-4 text-lg font-medium transition-colors hover:bg-current/10 md:mt-16 md:px-10 md:py-5 md:text-xl"
                >
                    View more on GitHub
                </a>
            )}

            <section aria-labelledby="skills-heading" className="mx-auto mt-28 max-w-7xl md:mt-44">
                <h2
                    id="skills-heading"
                    className="mb-8 text-[clamp(5rem,12vw,11rem)] leading-[0.95] font-medium tracking-[-0.075em] md:mb-14"
                >
                    Skills
                </h2>
                <dl className="border-b border-current/20">
                    {skillGroups.map(({ name, skills }, index) => (
                        <div
                            key={name}
                            className="grid gap-4 border-t border-current/20 py-7 md:grid-cols-[26%_1fr] md:gap-8 md:py-10"
                        >
                            <dt className="flex items-baseline gap-3 text-base font-medium tracking-tight md:pt-2 lg:text-lg">
                                <span aria-hidden="true" className="font-mono text-xs tracking-normal opacity-60">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                {name}
                            </dt>
                            <dd className="min-w-0 wrap-anywhere text-[clamp(1.65rem,3.5vw,3.5rem)] leading-[1.2] font-medium tracking-[-0.045em]">
                                <ul className="inline">
                                    {skills.slice(0, visibleSkillCount).map(skill => (
                                        <li key={skill} className="inline not-last:after:text-current/40 not-last:after:content-[',_']">
                                            {skill}
                                        </li>
                                    ))}
                                </ul>{" "}
                                {skills.length > visibleSkillCount && (
                                    <ProjectSheet title={name} hiddenCount={skills.length - visibleSkillCount}>
                                        <ul className="flex flex-wrap justify-center gap-2">
                                            {skills.map(skill => (
                                                <li key={skill} className="rounded-3xl bg-current/5 px-4 py-2 font-medium">
                                                    {skill}
                                                </li>
                                            ))}
                                        </ul>
                                    </ProjectSheet>
                                )}
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section aria-labelledby="contact-cta-heading">
                <AppCarousel label="Contact">
                    {(
                        [
                            {
                                label: "GitHub",
                                url: content.githubUrl,
                                sticker: "/images/stickers/github.svg",
                                tilt: -10,
                                color: "from-[#e6deff] to-[#c3aff8]",
                            },
                            {
                                label: "LinkedIn",
                                url: content.linkedinUrl,
                                sticker: "/images/stickers/linkedin.svg",
                                tilt: 8,
                                color: "from-[#d8f2ff] to-[#98ccff]",
                            },
                            {
                                label: "Email",
                                url: content.emailUrl,
                                sticker: "/images/stickers/email.svg",
                                tilt: -5,
                                color: "from-[#ffe5c7] to-[#ffae94]",
                            },
                            {
                                label: "Download CV",
                                url: "/Klaudjo_Shkurta_Android_Resume.pdf",
                                sticker: "/images/stickers/cv.svg",
                                tilt: 9,
                                color: "from-[#e3f8c3] to-[#ade4c2]",
                            },
                        ] as const
                    ).map(
                        ({ label, url, sticker, tilt, color }) =>
                            url && (
                                <li key={label} className="aspect-3/4 w-[min(76vw,26rem)] shrink-0 snap-start">
                                    <a
                                        draggable={false}
                                        href={url}
                                        download={url.endsWith(".pdf") || undefined}
                                        className={`group/profile relative isolate flex size-full flex-col overflow-hidden rounded-4xl bg-linear-to-b p-5 text-[#191927] lg:p-7 ${color}`}
                                        style={{ "--tilt": `${tilt}deg` } as React.CSSProperties}
                                    >
                                        <span className="m-auto aspect-square w-[55%] rounded-full bg-white/20 shadow-[0_0_0_1.5rem_#ffffff26,0_0_0_3rem_#ffffff1a,0_0_0_4.5rem_#ffffff12]">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={sticker} draggable={false}
                                                alt=""
                                                className="sticker size-full object-contain group-hover/profile:scale-110 group-hover/profile:rotate-0 group-focus-visible/profile:scale-110 group-focus-visible/profile:rotate-0 motion-reduce:transition-none"
                                            />
                                        </span>
                                        <span className="relative flex items-center justify-between gap-3 text-xl font-medium tracking-tight lg:text-2xl">
                                            {label}
                                            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/60">
                                                {url.endsWith(".pdf") ? (
                                                    <RiDownloadLine size={18} aria-hidden="true" />
                                                ) : (
                                                    <RiArrowRightUpLine size={18} aria-hidden="true" />
                                                )}
                                            </span>
                                        </span>
                                    </a>
                                </li>
                            ),
                    )}
                </AppCarousel>
                <h2
                    id="contact-cta-heading"
                    className="mx-auto mt-12 max-w-[23ch] text-center md:mt-16 text-balance text-[clamp(2rem,4.6vw,4.5rem)] leading-[1.08] font-medium tracking-[-0.05em]"
                >
                    {content.contactHeading ||
                        "I enjoy building new things and improving what already exists."}
                </h2>
            </section>
        </main>
    );
}
