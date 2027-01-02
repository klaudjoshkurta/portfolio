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
            <nav aria-label="Main">
                <strong>{content.name}</strong>
                <a href="#work">Work</a>
                <a href="#skills">Skills</a>
                <a href="#contact">Contact</a>
                <Header />
            </nav>
            <Scene />
            <section id="work" className="work" aria-labelledby="selected">
                <div className="chapter tag">
                    <h2 id="selected">The problems behind the projects</h2>
                    <span>01 — 04</span>
                </div>
                <div className="pieces">
                    {projects.map(({slug, title, cover, url, linkLabel, summary}, index) => (
                        <article key={slug}>
                            {cover && <div className="cover"><Image src={cover} alt="" fill unoptimized /></div>}
                            <div className="copy">
                                <small>0{index + 1} / {["Location", "Daily habits", "Motion", "Open source"][index]}</small>
                                <h3>{title}</h3>
                                <p className="hook">{["Right task. Wrong place.","The glass is empty. The log is too.","The animation is smooth. The tap still feels late.","Five hundred commits. Which days did I show up?"][index]}</p>
                                <div className="detail">{Markdoc.renderers.react(Markdoc.transform(summary.children), React)}</div>
                                {url && <a href={url}>{linkLabel || title} <i aria-hidden="true">↗</i></a>}
                            </div>
                        </article>
                    ))}
                </div>
                {content.githubUrl && <a className="go" href={content.githubUrl}>More on GitHub ↗</a>}
            </section>
            <section aria-labelledby="skills-heading" className="skills" id="skills">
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

            <section className="end" id="contact">
                <p className="tag">One more question</p>
                <h2>What bugs <em>you?</em></h2>
                {content.emailUrl && <a className="go" href={content.emailUrl}>Let’s build an app together <i>↗</i></a>}
                <footer>
                    {content.githubUrl && <a href={content.githubUrl}>GitHub ↗</a>}
                    {content.linkedinUrl && <a href={content.linkedinUrl}>LinkedIn ↗</a>}
                    <a download href="/Klaudjo_Shkurta_Android_Resume.pdf">Download CV ↓</a>
                    <a href="#">Back to top ↑</a>
                </footer>
            </section>
        </main>
    );
}

