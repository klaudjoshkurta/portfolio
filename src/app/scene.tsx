"use client";

import {Children, useRef, useState, type ReactNode} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const names = ["Hopwise", "Hydro", "Micro Interactions", "Gitme", "GitHub"];

export default function Scene({children}:{children:ReactNode}) {
    const [active,setActive]=useState(0);
    const track=useRef<HTMLDivElement>(null);
    function jump(i:number) {
        const slide=track.current?.children[i];
        slide?.scrollIntoView({block:"nearest",inline:"center"});
    }
    return <>
        <section className="scene">
            <h1>I build Android apps for everyday annoyances<em>.</em></h1>
        </section>
        <section className="work" aria-label="App reel">
            <div className="reel" ref={track} onScroll={event=>{
                const el=event.currentTarget;
                const step=(el.scrollWidth-el.clientWidth)/(names.length-1);
                if(step) setActive(Math.round(el.scrollLeft/step));
            }}>
                {Children.toArray(children).map((child,i)=>(
                    <div className="slide" key={names[i]}>
                        {child}
                    </div>
                ))}
            </div>
            <div className="controls">
                <button type="button" aria-label="Previous card" onClick={()=>jump((active+names.length-1)%names.length)}>
                    <ArrowLeft size={22} aria-hidden="true" />
                </button>
                <button type="button" aria-label="Next card" onClick={()=>jump((active+1)%names.length)}>
                    <ArrowRight size={22} aria-hidden="true" />
                </button>
            </div>
        </section>
    </>;
}
