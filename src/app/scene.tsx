"use client";
import {useState} from "react";

const verbs=["forget.","skip.","notice.","repeat."];
const colors=["#ff4924","#a789ff","#31caa4","#ffb21f"];
export default function Scene() {
    const [frame,setFrame]=useState(0);
    return <section className="scene">
        <div className="intro">
            <p className="tag">Independent Android developer · Athens</p>
            <h1>Things <br/>we <em key={frame}>{verbs[frame]}</em></h1>
            <p className="lead" key={verbs[frame]}>{[
                "The errand we remember just after we pass the shop. That’s where my Android apps begin.",
                "One glass of water. Too many steps to log it. What if it took one tap?",
                "That tiny pause between pressing a button and seeing it respond. I build experiments around it.",
                "Writing code, day after day. I turned the record of that habit into a calendar.",
            ][frame]}</p>
            <a className="go" href="#work">See all four ↓</a>
        </div>
        <div className="art">
            <button aria-label="Cycle through four project stories" onClick={()=>setFrame((frame+1)%4)}>
                <svg viewBox="-260 -260 520 520" aria-hidden="true">
                    <g className="orbit">
                        {Array.from({length:36},(_,i)=><g key={i} transform={`rotate(${i*10})`}>
                            <rect x={[-10,-20,-6,-12][frame]} y={[-246,-226,-238,-216][frame]} width={[22,38,12,24][frame]} height={[158,119,178,132][frame]} rx={[11,1,6,12][frame]} fill={colors[frame]} style={{transform:`rotate(${[24,45,0,66][frame]+Math.sin(i*Math.PI/6)*[0,14,24,16][frame]}deg)`,transitionDelay:i*9+"ms"}}/>
                        </g>)}
                    </g>
                    <circle r="77" fill="var(--ink)"/>
                    <path d="M-26 0H26M6-20L26 0 6 20" fill="none" stroke="var(--paper)" strokeWidth="5"/>
                </svg>
                <span className="tag" aria-live="polite">0{frame+1} / 04 · Next story</span>
            </button>
        </div>
    </section>
}
