"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";

export default function AppCarousel({ children }: { children: ReactNode }) {
    const list = useRef<HTMLUListElement>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const row = list.current!;
        function measure() {
            const end = row.scrollWidth - row.clientWidth;
            setProgress(end <= 1 ? -1 : row.scrollLeft <= 1 ? 0 : row.scrollLeft >= end - 1 ? 1 : row.scrollLeft / end);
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

    function move(direction: number) {
        const row = list.current!;
        const first = row.children[0].getBoundingClientRect().left;
        const stops = Array.from(row.children, item => item.getBoundingClientRect().left - first);
        if (direction < 0) stops.reverse();
        const left = stops.find(stop => direction * (stop - row.scrollLeft) > 1);
        row.scrollTo({ left: left ?? (direction > 0 ? row.scrollWidth : 0) });
    }

    return (
        <section aria-label="Apps" aria-roledescription="carousel" className="mt-32 md:mt-48">
            <ul
                ref={list}
                tabIndex={0}
                aria-label="Browse apps"
                onKeyDown={event => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                        event.preventDefault();
                        move(event.key === "ArrowRight" ? 1 : -1);
                    }
                }}
                className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overscroll-x-contain px-6 py-2 motion-safe:scroll-smooth md:gap-5 [scrollbar-width:none]"
            >
                {children}
            </ul>
            {progress >= 0 && (
                <div className="mt-4 flex items-center gap-2">
                    <div aria-hidden="true" className="mr-5 h-1 grow rounded-full bg-current/10">
                        <div className="h-full w-1/5 rounded-full bg-current" style={{ transform: `translateX(${progress * 400}%)` }} />
                    </div>
                    {[-1, 1].map(direction => (
                        <button
                            key={direction}
                            type="button"
                            aria-label={direction < 0 ? "Previous app" : "Next app"}
                            disabled={progress === (direction < 0 ? 0 : 1)}
                            onClick={() => move(direction)}
                            className="grid size-12 cursor-pointer place-items-center rounded-full bg-current/10 transition-colors enabled:hover:bg-current/20 disabled:cursor-default disabled:opacity-30"
                        >
                            {direction < 0 ? <RiArrowLeftLine /> : <RiArrowRightLine />}
                        </button>
                    ))}
                </div>
            )}
        </section>
    );
}
