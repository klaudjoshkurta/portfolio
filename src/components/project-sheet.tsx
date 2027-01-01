"use client";

/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { RiArrowRightUpLine } from "@remixicon/react";

// One smooth, spring-like curve (fast start, long gentle settle) for every move, so
// opening, closing and snapping back all feel the same. The scrim fades on the same clock.
const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";
const ENTER_MS = 500;
const EXIT_MS = 320;
// Drag further than this, or flick faster than this (px/ms), and the sheet dismisses.
const DISMISS_DISTANCE = 120;
const DISMISS_VELOCITY = 0.6;
const MIN_FLICK_DISTANCE = 64;

type Props = {
    title: string;
    url?: string | null;
    /** Text of the button that opens `url`; defaults to "Open <title>". */
    linkLabel?: string | null;
    secondaryUrl?: string | null;
    /** Text of the button that opens `secondaryUrl`. */
    secondaryLinkLabel?: string | null;
    icon?: string | null;
    /** Logo with the app's name; replaces the icon and visible title at the top of the sheet. */
    wordmark?: string | null;
    /** Light-lettered wordmark for dark mode. */
    wordmarkDark?: string | null;
    /** Classes for the title shown under the sticker. */
    headingClassName?: string;
    /** The project's summary, rendered on the server. */
    children?: ReactNode;
};

/**
 * The project's title as a button that opens a modal bottom sheet, modelled on
 * Material 3's: it slides up over a scrim, has a drag handle, and is dismissed
 * by dragging it down, tapping the scrim, pressing Escape or the close button.
 */
export default function ProjectSheet({ title, url, linkLabel, secondaryUrl, secondaryLinkLabel, icon, wordmark, wordmarkDark, headingClassName, children }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const scrimRef = useRef<HTMLDivElement>(null);
    const drag = useRef<{ startY: number; lastY: number; lastTime: number; velocity: number } | null>(null);
    const closeTimer = useRef<number | undefined>(undefined);

    /** Moves the sheet to `offset` (px, or "100%" for fully hidden) and fades the scrim to match. */
    const moveTo = (offset: number | "100%", duration: number) => {
        const panel = panelRef.current;
        const scrim = scrimRef.current;
        if (!panel || !scrim) return;
        const ms = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : duration;
        const transition = ms ? `${ms}ms ${EASE}` : "none";
        panel.style.transition = ms ? `transform ${transition}` : "none";
        scrim.style.transition = ms ? `opacity ${transition}` : "none";
        panel.style.transform = `translate3d(0, ${offset === "100%" ? offset : `${offset}px`}, 0)`;
        // The scrim lightens as the sheet is pulled down, and is gone when it's hidden.
        const height = panel.offsetHeight || 1;
        scrim.style.opacity =
            offset === "100%" ? "0" : String(Math.min(1, Math.max(0, 1 - offset / height)));
        return ms;
    };

    const open = () => {
        const dialog = dialogRef.current;
        const panel = panelRef.current;
        if (!dialog || !panel || dialog.open) return;
        window.clearTimeout(closeTimer.current);
        dialog.showModal();
        moveTo("100%", 0);
        // Commit the hidden start position before animating up from it.
        void panel.getBoundingClientRect();
        moveTo(0, ENTER_MS);
        // Focus the sheet itself rather than its first button, so no focus ring shows on open.
        panel.focus({ preventScroll: true });
        document.documentElement.style.overflow = "hidden";
    };

    const close = useCallback(() => {
        const dialog = dialogRef.current;
        if (!dialog || !dialog.open) return;
        const ms = moveTo("100%", EXIT_MS) ?? 0;
        closeTimer.current = window.setTimeout(() => {
            dialog.close();
            document.documentElement.style.overflow = "";
        }, ms);
    }, []);

    // Escape: play the exit animation instead of the dialog's instant close.
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const onCancel = (event: Event) => {
            event.preventDefault();
            close();
        };
        dialog.addEventListener("cancel", onCancel);
        return () => dialog.removeEventListener("cancel", onCancel);
    }, [close]);

    const onPointerDown = (event: React.PointerEvent) => {
        // Let buttons and links inside the sheet work normally.
        if ((event.target as HTMLElement).closest("a, button")) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { startY: event.clientY, lastY: event.clientY, lastTime: event.timeStamp, velocity: 0 };
    };

    const onPointerMove = (event: React.PointerEvent) => {
        const state = drag.current;
        if (!state) return;
        const elapsed = event.timeStamp - state.lastTime;
        if (elapsed > 0) state.velocity = (event.clientY - state.lastY) / elapsed;
        state.lastY = event.clientY;
        state.lastTime = event.timeStamp;
        const offset = event.clientY - state.startY;
        // Downward follows the finger; upward resists, like the platform sheet.
        moveTo(offset > 0 ? offset : offset / 6, 0);
    };

    const onPointerUp = (event: React.PointerEvent) => {
        const state = drag.current;
        drag.current = null;
        if (!state) return;
        const offset = event.clientY - state.startY;
        if (offset > DISMISS_DISTANCE || (offset > MIN_FLICK_DISTANCE && state.velocity > DISMISS_VELOCITY)) {
            close();
        } else {
            moveTo(0, ENTER_MS);
        }
    };

    const headingId = `project-sheet-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

    return (
        <>
            <h3 className={headingClassName}>{title}</h3>
            {/* Covers the whole slot, so clicking the sticker or its title opens the sheet. */}
            <button
                type="button"
                onClick={open}
                aria-haspopup="dialog"
                aria-label={title}
                className="absolute inset-0 z-10 cursor-pointer rounded-[28%]"
            />

            <dialog
                ref={dialogRef}
                aria-labelledby={headingId}
                className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent p-0 text-left text-base font-normal opacity-100 backdrop:bg-transparent"
            >
                {/* Scrim: tapping it dismisses the sheet. */}
                <div
                    ref={scrimRef}
                    aria-hidden="true"
                    onClick={close}
                    className="absolute inset-0 bg-black/40 opacity-0 will-change-[opacity]"
                />

                <div
                    ref={panelRef}
                    tabIndex={-1}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerUp}
                    className="absolute inset-x-0 bottom-0 mx-auto flex max-h-[85dvh] w-full max-w-160 touch-none flex-col will-change-transform rounded-t-[28px] outline-none! bg-[#f7f7f7] pb-[max(2rem,env(safe-area-inset-bottom))] text-[#1b1b1b] shadow-[0_-4px_24px_rgb(0_0_0/0.12)] select-none group-data-[theme=dark]:bg-[#202020] group-data-[theme=dark]:text-[#e4e4e4] group-data-[theme=system]:dark:bg-[#202020] group-data-[theme=system]:dark:text-[#e4e4e4]"
                >
                    {/* Drag handle */}
                    <div className="flex justify-center pt-4 pb-2 cursor-grab active:cursor-grabbing">
                        <span className="h-1 w-8 rounded-full bg-[#79747e]/40 group-data-[theme=dark]:bg-white/30 group-data-[theme=system]:dark:bg-white/30" />
                    </div>

                    <div className="flex flex-col items-center overflow-y-auto px-6 pt-4 text-center">
                        {wordmark ? (
                            // The wordmark spells the name, so the heading stays for screen readers only.
                            <>
                                <h2 id={headingId} className="sr-only">
                                    {title}
                                </h2>
                                <img
                                    src={wordmark}
                                    alt=""
                                    draggable={false}
                                    className={`mt-2 h-14 w-auto max-w-full object-contain max-[600px]:h-11 ${wordmarkDark ? "group-data-[theme=dark]:hidden group-data-[theme=system]:dark:hidden" : ""}`}
                                />
                                {wordmarkDark && (
                                    <img
                                        src={wordmarkDark}
                                        alt=""
                                        draggable={false}
                                        className="mt-2 hidden h-14 w-auto max-w-full object-contain group-data-[theme=dark]:block group-data-[theme=system]:dark:block max-[600px]:h-11"
                                    />
                                )}
                            </>
                        ) : (
                            <>
                                {icon && (
                                    <img
                                        src={icon}
                                        alt=""
                                        draggable={false}
                                        className="sticker size-24 object-contain [--tilt:-6deg]"
                                    />
                                )}
                                <h2
                                    id={headingId}
                                    className="mt-5 text-[28px] leading-9 font-medium tracking-[-0.5px]"
                                >
                                    {title}
                                </h2>
                            </>
                        )}
                        <div className="mt-4 max-w-110 text-[15px] leading-6 text-[#5e5e5e] group-data-[theme=dark]:text-[#a0a0a0] group-data-[theme=system]:dark:text-[#a0a0a0] [&_p+p]:mt-3">
                            {children ?? <p>More about this app soon.</p>}
                        </div>

                        <div className="mt-8 flex w-full max-w-110 flex-col gap-3">
                            {url ? (
                                <a
                                    href={url}
                                    className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-[#1b1b1b] px-6 text-sm font-medium text-white group-data-[theme=dark]:bg-[#e4e4e4] group-data-[theme=dark]:text-[#1b1b1b] group-data-[theme=system]:dark:bg-[#e4e4e4] group-data-[theme=system]:dark:text-[#1b1b1b]"
                                >
                                    {linkLabel || `Open ${title}`}
                                    <RiArrowRightUpLine size={16} aria-hidden="true" />
                                </a>
                            ) : (
                                <p className="inline-flex h-12 items-center justify-center rounded-full bg-black/5 px-6 text-sm font-medium text-[#5e5e5e] group-data-[theme=dark]:bg-white/8 group-data-[theme=dark]:text-[#a0a0a0] group-data-[theme=system]:dark:bg-white/8 group-data-[theme=system]:dark:text-[#a0a0a0]">
                                    Coming soon to Google Play
                                </p>
                            )}
                            {secondaryUrl && (
                                <a
                                    href={secondaryUrl}
                                    className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-black/5 px-6 text-sm font-medium text-[#1b1b1b] group-data-[theme=dark]:bg-white/8 group-data-[theme=dark]:text-[#e4e4e4] group-data-[theme=system]:dark:bg-white/8 group-data-[theme=system]:dark:text-[#e4e4e4]"
                                >
                                    {secondaryLinkLabel || `Open ${title}`}
                                    <RiArrowRightUpLine size={16} aria-hidden="true" />
                                </a>
                            )}
                            <button
                                type="button"
                                onClick={close}
                                className="h-12 cursor-pointer rounded-full text-sm font-medium"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </dialog>
        </>
    );
}
