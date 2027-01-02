"use client";

import {Children, useRef, useState, type ReactNode} from "react";

const names = ["Hopwise", "Hydro", "Micro Interactions", "Gitme"];

function Mark({index}: {index:number}) {
    return <svg viewBox="-150 -150 300 300" className="mark" aria-hidden="true">
        <g>
            {Array.from({length:32},(_,n)=>(
                <g key={n} transform={`rotate(${n*11.25})`}>
                    <rect x="-7" y={-130+(index===1?Math.cos(n*Math.PI/4)*12:0)}
                        width={[16,10,21,13][index]} height={[86,68,70,100][index]}
                        rx={[8,5,0,2][index]} fill="currentColor"
                        style={{transform:`rotate(${[24,0,53,-38][index]}deg)`}}/>
                </g>
            ))}
        </g>
    </svg>;
}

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
                        <Mark index={i}/>{child}
                    </div>
                ))}
            </div>
            <div className="controls">
                <small aria-live="polite">0{active+1} / 04 · {names[active]}</small>
                <button aria-label="Previous app" onClick={()=>jump((active+3)%4)}>←</button>
                <button aria-label="Next app" onClick={()=>jump((active+1)%4)}>→</button>
            </div>
        </section>
    </>;
}
