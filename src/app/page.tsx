import React from "react";
import type { Metadata } from "next";
import Markdoc from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config";
import Header from "@/components/header";
import { InlineScript } from "@/components/inline-script";
import ProjectSheet from "@/components/project-sheet";
import { THEME_STORAGE_KEY } from "@/lib/theme";

const reader = createReader(process.cwd(), config);

const PROJECT_SLOTS = 6;

// Hand-placed feel for the sticker sheet: each slot gets its own tilt, vertical nudge and size (% of the slot).
const STICKER_LAYOUT = [
    { tilt: -9, offset: 0, size: 78 },
    { tilt: 7, offset: 18, size: 56 },
    { tilt: -4, offset: -6, size: 68 },
    { tilt: 10, offset: 12, size: 58 },
    { tilt: -6, offset: -4, size: 66 },
    { tilt: 5, offset: 16, size: 60 },
];

const title = "Klaudjo Shkurta | Android Developer";
const description =
    "Klaudjo Shkurta is an Android developer in Athens building native apps with Kotlin and Jetpack Compose. Hopwise is live on Google Play.";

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
        creator: "@ShkurtaKlaudjo",
    },
};

function SkillList({ skills }: { skills: readonly string[] }) {
    return (
        <ul className="mt-5 flex flex-wrap justify-center gap-2">
            {skills.map((skill) => (
                <li
                    key={skill}
                    className="rounded-full bg-white px-3.5 py-1.5 text-sm leading-5 text-[#1b1b1b] group-data-[theme=dark]:bg-white/6 group-data-[theme=dark]:text-[#f2f2f2] group-data-[theme=system]:dark:bg-white/6 group-data-[theme=system]:dark:text-[#f2f2f2]"
                >
                    {skill}
                </li>
            ))}
        </ul>
    );
}

export default async function Home() {
    const [content, projectEntries, experienceEntries] = await Promise.all([
        reader.singletons.home.readOrThrow(),
        reader.collections.projects.all(),
        reader.collections.experience.all(),
    ]);

    const projects = (
        await Promise.all(
            projectEntries.map(async ({ slug, entry }) => ({
                slug,
                ...entry,
                summary: (await entry.summary()).node,
            })),
        )
    ).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

    const experiences = (
        await Promise.all(
            experienceEntries.map(async ({ slug, entry }) => ({
                slug,
                ...entry,
                summary: (await entry.summary()).node,
            })),
        )
    ).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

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
                    {content.headline}
                </h1>
            </section>

            <section
                aria-label="About"
                className="mx-auto mt-48 max-w-160 text-center text-balance max-[600px]:mt-32"
            >
                <p className="text-[44px] leading-14 font-medium tracking-[-0.9px] text-[#1b1b1b] group-data-[theme=dark]:text-[#e4e4e4] group-data-[theme=system]:dark:text-[#e4e4e4] max-[600px]:text-[32px] max-[600px]:leading-10.5 max-[600px]:tracking-[-0.6px]">
                    {content.about}
                </p>
                {content.aboutDetail && (
                    <p className="mx-auto mt-8 max-w-129 text-lg leading-7 text-[#5e5e5e] group-data-[theme=dark]:text-[#a0a0a0] group-data-[theme=system]:dark:text-[#a0a0a0] max-[600px]:text-base max-[600px]:leading-6.5">
                        {content.aboutDetail}
                    </p>
                )}
            </section>

            {projects.length > 0 && (
                <section aria-labelledby="projects-heading" className="mt-48 max-w-129 mx-auto max-[600px]:mt-32">
                    <h2
                        id="projects-heading"
                        className="mb-10 text-center text-balance text-[44px] leading-14 font-medium tracking-[-0.9px] text-[#1b1b1b] group-data-[theme=dark]:text-[#e4e4e4] group-data-[theme=system]:dark:text-[#e4e4e4] max-[600px]:mb-8 max-[600px]:text-[32px] max-[600px]:leading-10.5 max-[600px]:tracking-[-0.6px]"
                    >
                        {content.projectsHeading || "Apps I’ve shipped, and a few on the way."}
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

                            const {
                                slug,
                                title,
                                url,
                                linkLabel,
                                secondaryUrl,
                                secondaryLinkLabel,
                                icon,
                                wordmark,
                                wordmarkDark,
                                summary,
                            } = project;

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
                                        <ProjectSheet headingClassName="absolute bottom-0 translate-y-1 text-xs font-medium opacity-0 transition duration-200 group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-within/card:translate-y-0 group-focus-within/card:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100" title={title} url={url} linkLabel={linkLabel} secondaryUrl={secondaryUrl} secondaryLinkLabel={secondaryLinkLabel} icon={icon} wordmark={wordmark} wordmarkDark={wordmarkDark}>
                                            {summary.children.length > 0
                                                ? Markdoc.renderers.react(
                                                      Markdoc.transform(summary.children),
                                                      React,
                                                  )
                                                : undefined}
                                        </ProjectSheet>
                                    </article>
                                </li>
                            );
                        })}
                    </ul>
                    {content.recognition && (
                        <p className="mt-12 text-center text-lg leading-7 text-[#5e5e5e] group-data-[theme=dark]:text-[#a0a0a0] group-data-[theme=system]:dark:text-[#a0a0a0] max-[600px]:text-base max-[600px]:leading-6.5">
                            {content.recognition}
                        </p>
                    )}
                </section>
            )}

            {(content.androidSkills.length > 0 || content.webSkills.length > 0) && (
                <section
                    aria-labelledby="skills-heading"
                    className="mx-auto mt-48 max-w-160 text-center max-[600px]:mt-32"
                >
                    <h2
                        id="skills-heading"
                        className="text-balance text-[44px] leading-14 font-medium tracking-[-0.9px] text-[#1b1b1b] group-data-[theme=dark]:text-[#e4e4e4] group-data-[theme=system]:dark:text-[#e4e4e4] max-[600px]:text-[32px] max-[600px]:leading-10.5 max-[600px]:tracking-[-0.6px]"
                    >
                        Skills
                    </h2>
                    {content.androidSkills.length > 0 && (
                        <div className="mt-10">
                            <h3 className="text-sm font-medium tracking-wide text-[#898989] uppercase group-data-[theme=dark]:text-[#808080] group-data-[theme=system]:dark:text-[#808080]">
                                Android
                            </h3>
                            <SkillList skills={content.androidSkills} />
                        </div>
                    )}
                    {content.webSkills.length > 0 && (
                        <div className="mt-10">
                            <h3 className="text-sm font-medium tracking-wide text-[#898989] uppercase group-data-[theme=dark]:text-[#808080] group-data-[theme=system]:dark:text-[#808080]">
                                Also
                            </h3>
                            <SkillList skills={content.webSkills} />
                        </div>
                    )}
                </section>
            )}

            {experiences.length > 0 && (
                <section
                    aria-labelledby="experience-heading"
                    className="mx-auto mt-48 max-w-160 max-[600px]:mt-32"
                >
                    <h2
                        id="experience-heading"
                        className="text-center text-balance text-[44px] leading-14 font-medium tracking-[-0.9px] text-[#1b1b1b] group-data-[theme=dark]:text-[#e4e4e4] group-data-[theme=system]:dark:text-[#e4e4e4] max-[600px]:text-[32px] max-[600px]:leading-10.5 max-[600px]:tracking-[-0.6px]"
                    >
                        Experience
                    </h2>
                    <div className="mt-12 space-y-12">
                        {experiences.map((entry) => (
                            <article key={entry.slug}>
                                <h3 className="text-2xl font-medium tracking-[-0.4px] text-[#1b1b1b] group-data-[theme=dark]:text-[#e4e4e4] group-data-[theme=system]:dark:text-[#e4e4e4]">
                                    {entry.company}
                                </h3>
                                <p className="mt-1 text-sm leading-6 text-[#898989] group-data-[theme=dark]:text-[#808080] group-data-[theme=system]:dark:text-[#808080]">
                                    {entry.role} · {entry.dates}
                                    {entry.location ? ` · ${entry.location}` : ""}
                                </p>
                                <div className="mt-4 text-[15px] leading-6 text-[#5e5e5e] group-data-[theme=dark]:text-[#a0a0a0] group-data-[theme=system]:dark:text-[#a0a0a0] [&_li+li]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
                                    {Markdoc.renderers.react(
                                        Markdoc.transform(entry.summary.children),
                                        React,
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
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
                <nav aria-label="Contact" className="mt-8 flex flex-wrap justify-center gap-5">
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
                                label: "X",
                                url: content.xUrl,
                                sticker: "/images/stickers/x.svg",
                                tilt: -6,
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
