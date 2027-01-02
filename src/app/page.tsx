import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import Markdoc from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config";
import Header from "@/components/header";
import { InlineScript } from "@/components/inline-script";
import ProjectSheet from "@/components/project-sheet";
import Scene from "./scene";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import "./story.css";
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
            className="group story"
            data-theme="system"
            // The inline script below may swap the theme before React hydrates; keep the DOM's value.
            suppressHydrationWarning
        >
            {/* Apply the saved theme before first paint, so there's no flash of the wrong one. */}
            <InlineScript
                html={`(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.currentScript.parentElement.setAttribute("data-theme",t)}catch(e){}})()`}
            />
            <Header />
            <Scene>
                {projects.map(({slug, title, url, linkLabel, summary}, index) => (
                    <React.Fragment key={slug}>
                        <Image
                            className="app-screen"
                            src={`/images/projects/${slug}/screen.png`}
                            alt={`${title} home screen`}
                            width={1080}
                            height={2400}
                            sizes="(max-width: 760px) 62vw, (max-width: 1400px) 26vw, 364px"
                        />
                        <article className={slug}>
                            <h3>{title}</h3>
                            <p className="hook">{[
                                "A shopping list is only useful if I remember it at the shop.",
                                "I wanted to log a glass of water before I put it down.",
                                "Why does one tap feel better than another?",
                                "I wanted to see a year of small commits at a glance.",
                            ][index]}</p>
                            <div className="detail">{Markdoc.renderers.react(Markdoc.transform(summary.children), React)}</div>
                            {url && (
                                <a href={url}>
                                    {linkLabel || title}
                                    <ArrowUpRight size={18} aria-hidden="true" />
                                </a>
                            )}
                        </article>
                    </React.Fragment>
                ))}
                {content.githubUrl && (
                    <article className="github-card">
                        <h3>More on GitHub</h3>
                        <p>Explore my projects, experiments, and open-source work.</p>
                        <a href={content.githubUrl}>Visit my GitHub</a>
                    </article>
                )}
            </Scene>
            <section aria-labelledby="skills-heading" className="skills" id="skills">
                <h2
                    id="skills-heading"
                    className="mb-8 text-[clamp(5rem,12vw,11rem)] leading-[0.95] font-medium tracking-[-0.075em] md:mb-14"
                >
                    Skills
                </h2>
                <dl className="border-b border-current/20">
                    {skillGroups.map(({ name, skills }) => (
                        <div
                            key={name}
                            className="grid gap-4 border-t border-current/20 py-7 md:grid-cols-[26%_1fr] md:gap-8 md:py-10"
                        >
                            <dt className="text-base font-medium tracking-tight md:pt-2 lg:text-lg">{name}</dt>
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

            <section className="end" id="contact">
                <h2>What bugs <em>you?</em></h2>
                {content.emailUrl && (
                    <a className="go" href={content.emailUrl}>
                        Let’s build an app together
                        <ArrowUpRight aria-hidden="true" />
                    </a>
                )}
                <footer>
                    {content.githubUrl && <a href={content.githubUrl}>GitHub <ArrowUpRight aria-hidden="true" /></a>}
                    {content.linkedinUrl && <a href={content.linkedinUrl}>LinkedIn <ArrowUpRight aria-hidden="true" /></a>}
                    <a download href="/Klaudjo_Shkurta_Android_Resume.pdf">Download CV <ArrowDown aria-hidden="true" /></a>
                    <a href="#">Back to top <ArrowUp aria-hidden="true" /></a>
                </footer>
            </section>
        </main>
    );
}


