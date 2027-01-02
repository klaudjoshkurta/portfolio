"use client";

import { useLayoutEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

function readSavedTheme(): Theme | null {
    try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        return saved === "light" || saved === "dark" ? saved : null;
    } catch {
        return null;
    }
}

function saveTheme(theme: Theme) {
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
        // Storage can be unavailable (private mode, blocked cookies); the switch still works for this visit.
    }
}

/**
 * Switches the theme with a circular reveal that grows out of the toggle, using
 * the View Transitions API. Falls back to an instant switch where it isn't
 * supported or the visitor prefers reduced motion.
 */
function revealTheme(page: HTMLElement, theme: Theme, origin: DOMRect) {
    const apply = () => page.setAttribute("data-theme", theme);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduceMotion) {
        apply();
        return;
    }

    const x = origin.left + origin.width / 2;
    const y = origin.top + origin.height / 2;
    // Far enough to cover the farthest corner of the viewport.
    const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
    );

    const transition = document.startViewTransition(apply);
    transition.ready
        .then(() => {
            document.documentElement.animate(
                {
                    clipPath: [
                        `circle(0px at ${x}px ${y}px)`,
                        `circle(${radius}px at ${x}px ${y}px)`,
                    ],
                },
                {
                    duration: 650,
                    easing: "cubic-bezier(0.65, 0, 0.35, 1)",
                    pseudoElement: "::view-transition-new(root)",
                },
            );
        })
        .catch(() => {
            // The transition was skipped; the theme is already applied.
        });
}

// Shared by both stickers: tilt like the rest of the sticker sheet, straighten and grow on hover.
const sticker =
    "absolute inset-0 size-full transition-[rotate,scale,opacity] duration-300 ease-out group-hover/toggle:scale-110 group-hover/toggle:rotate-0 group-focus-visible/toggle:scale-110 group-focus-visible/toggle:rotate-0";

// Hidden state: spun away and shrunk, so switching themes swaps one sticker for the other.
const sunHidden =
    "group-data-[theme=dark]:pointer-events-none group-data-[theme=dark]:scale-50! group-data-[theme=dark]:-rotate-90! group-data-[theme=dark]:opacity-0 group-data-[theme=system]:dark:pointer-events-none group-data-[theme=system]:dark:scale-50! group-data-[theme=system]:dark:-rotate-90! group-data-[theme=system]:dark:opacity-0";
const moonShown =
    "group-data-[theme=dark]:scale-100 group-data-[theme=dark]:rotate-(--tilt) group-data-[theme=dark]:opacity-100 group-data-[theme=system]:dark:scale-100 group-data-[theme=system]:dark:rotate-(--tilt) group-data-[theme=system]:dark:opacity-100";

export default function ThemeToggle() {
    const buttonRef = useRef<HTMLButtonElement>(null);

    // The inline script in page.tsx applies the saved theme before paint. This
    // re-applies it if React resets the attribute (e.g. the dev-mode remount).
    useLayoutEffect(() => {
        const saved = readSavedTheme();
        const page = buttonRef.current?.closest("main");
        if (saved && page) page.setAttribute("data-theme", saved);
    }, []);

    return (
        <button
            ref={buttonRef}
            type="button"
            className="group/toggle relative size-11 cursor-pointer rounded-full"
            aria-label="Toggle light and dark theme"
            title="Toggle light and dark theme"
            onClick={(event) => {
                const page = event.currentTarget.closest("main");
                if (!page) return;

                const dark = page.dataset.theme === "system"
                    ? window.matchMedia("(prefers-color-scheme: dark)").matches
                    : page.dataset.theme === "dark";
                const next: Theme = dark ? "light" : "dark";

                saveTheme(next);
                revealTheme(page, next, event.currentTarget.getBoundingClientRect());
            }}
        >
            <Sun
                size={24}
                strokeWidth={1.75}
                aria-hidden="true"
                className={`${sticker} rotate-(--tilt) [--tilt:-10deg] ${sunHidden}`}
            />
            <Moon
                size={24}
                strokeWidth={1.75}
                aria-hidden="true"
                className={`${sticker} pointer-events-none rotate-90 scale-50 opacity-0 [--tilt:-12deg] ${moonShown} group-hover/toggle:scale-110! group-hover/toggle:rotate-0! group-focus-visible/toggle:scale-110! group-focus-visible/toggle:rotate-0!`}
            />
        </button>
    );
}
