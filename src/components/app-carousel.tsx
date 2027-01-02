"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function AppCarousel({ children, label = "Apps" }: { children: ReactNode; label?: string }) {
    const list = useRef<HTMLUListElement>(null);
    const drag = useRef<{ id: number; x: number; left: number } | null>(null);
    const dragged = useRef(false);
    const [canGoBack, setCanGoBack] = useState(false);
    const [canGoForward, setCanGoForward] = useState(false);

    useEffect(() => {
        const row = list.current!;
        function measure() {
            const end = row.scrollWidth - row.clientWidth;
            setCanGoBack(row.scrollLeft > 1);
            setCanGoForward(row.scrollLeft < end - 1);
        }
        const observer = new ResizeObserver(measure);
        observer.observe(row);
        observer.observe(row.children[0]);
        row.addEventListener("scroll", measure);
        return () => {
            observer.disconnect();
            row.removeEventListener("scroll", measure);
        };
    }, [children]);

    function finishDrag(id: number) {
        if (drag.current?.id !== id) return;
        drag.current = null;
        list.current!.style.removeProperty("scroll-snap-type");
        delete list.current!.dataset.dragging;
    }

    function move(direction: number) {
        const row = list.current!;
        const first = row.children[0].getBoundingClientRect().left;
        const stops = Array.from(row.children, item => item.getBoundingClientRect().left - first);
        if (direction < 0) stops.reverse();
        const left = stops.find(stop => direction * (stop - row.scrollLeft) > 1);
        row.scrollTo({ left: left ?? (direction > 0 ? row.scrollWidth : 0) });
    }

    return (
        <section aria-label={label} aria-roledescription="carousel" className="relative mt-32 md:mt-48">
            <ul
                ref={list}
                tabIndex={0}
                aria-label={`Browse ${label.toLowerCase()}`}
                onPointerDown={event => {
                    dragged.current = false;
                    if (event.pointerType !== "mouse" || event.button !== 0) return;
                    const target = event.target as Element;
                    if (target.closest("dialog")) return;
                    // Capture on the original target so a normal click still opens the card.
                    target.setPointerCapture(event.pointerId);
                    drag.current = { id: event.pointerId, x: event.clientX, left: event.currentTarget.scrollLeft };
                }}
                onPointerMove={event => {
                    const start = drag.current;
                    if (start?.id !== event.pointerId) return;
                    const distance = start.x - event.clientX;
                    if (!dragged.current && Math.abs(distance) < 6) return;
                    const row = event.currentTarget;
                    dragged.current = true;
                    row.dataset.dragging = "true";
                    row.style.scrollSnapType = "none";
                    row.scrollTo({ left: start.left + distance, behavior: "instant" });
                }}
                onPointerUp={event => finishDrag(event.pointerId)}
                onPointerCancel={event => finishDrag(event.pointerId)}
                onLostPointerCapture={event => finishDrag(event.pointerId)}
                onClickCapture={event => {
                    if (dragged.current && event.detail > 0) {
                        event.preventDefault();
                        event.stopPropagation();
                    }
                }}
                onKeyDown={event => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                        event.preventDefault();
                        move(event.key === "ArrowRight" ? 1 : -1);
                    }
                }}
                className="-mx-6 flex cursor-grab snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 py-2 select-none motion-safe:scroll-smooth md:gap-5 [scrollbar-width:none] [&_article>button]:cursor-grab data-dragging:cursor-grabbing data-dragging:[&_article>button]:cursor-grabbing"
            >
                {children}
            </ul>
            {[-1, 1].map(direction => (
                <button
                    key={direction}
                    type="button"
                    aria-label={`${direction < 0 ? "Previous" : "Next"} card in ${label}`}
                    disabled={direction < 0 ? !canGoBack : !canGoForward}
                    onClick={() => move(direction)}
                    className={`absolute top-1/2 z-20 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-zinc-900 shadow-md transition-colors hover:bg-white disabled:hidden ${direction < 0 ? "-left-3" : "-right-3"}`}
                >
                    {direction < 0
                        ? <ArrowLeft size={20} aria-hidden="true" />
                        : <ArrowRight size={20} aria-hidden="true" />}
                </button>
            ))}
        </section>
    );
}
