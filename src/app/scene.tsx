"use client";

import {Children, useState, type ReactNode} from "react";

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
    return <>
        <section className="scene">
            <h1>I build Android apps for everyday annoyances<em>.</em></h1>
        </section>
        <section className="work" aria-label="Project index">
            {Children.toArray(children).map((child,i)=>(
                <div className="row" key={names[i]}>
                    <h2><button aria-expanded={active===i} aria-controls={"project-"+i}
                        onClick={()=>setActive(active===i?-1:i)}>
                        <small>0{i+1}</small>{names[i]}<span aria-hidden="true">+</span>
                    </button></h2>
                    <div className="fold" inert={active!==i} id={"project-"+i}>
                        <div><div className="inside">
                            <Mark index={i}/>{child}
                        </div></div>
                    </div>
                </div>
            ))}
        </section>
    </>;
}
