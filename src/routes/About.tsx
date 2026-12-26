import { useEffect, useRef } from "react"
import { useNavigate } from "react-router";
import ConcentricStarAnimationBackground from "../components/Animation/ConcentricShapeBackgrounds/Star"

function Background() {
    return (
        /* Trick: clip-path makes this a backdrop root, so backdrop-invert only inverts what's inside, not the page behind. */
        <div className="w-full aspect-video relative  isolate overflow-hidden [clip-path:inset(0)] opacity40">
            <div className="w-[65.104%] h-[81.48%] bg-(--persona-white) absolute -rotate-15 top-[9%] left-[30%]" />

            {/* <ConcentricStarAnimationBackground /> */}
            <div
                className="w-full absolute aspect-video overflow-hidden"
                style={{ mask: "linear-gradient(-67.25deg, transparent 53%, white 0) top left" }}

                // For debugging
                // style={{ background: "linear-gradient(-67.25deg, red 53%, blue 0) top left" }}
            >
                <ConcentricStarAnimationBackground />
            </div>

            <div className="absolute z-11 text-(--persona-white) w-100 h-100 bg-red-00 left-[62%] top-[21%] text-2xl indent-10 space-y-5">
                <p className="scale-x-[1.15]">
                    Hi, I'm Utkarsh Kumar, a frontend developer working mostly with React, TypeScript, and TailwindCSS. I care a lot about how things feel on a phone, so I build mobile-first and like making PWAs that feel like real apps.
                </p>
                
                <p className="scale-x-[1.15]">
                    I'm currently studying BCA at IGNOU and looking for a frontend job or internship opportunity.
                </p>
            </div>

            <div className="w-full absolute aspect-video grid place-items-center">
                <img src="./HEROTEX/aboutlvl.png" className="object-cover w-full" alt="" />
            </div>

            <div 
                style={{ backdropFilter: "invert(1) brightness(0.816)" }}
                className="absolute rotate-[22.8deg] w-[1000%] h-[1000%] left-[-18%] z-10 pointer-events-none border-7 border-(--persona-light-grey)" 
            />
            <div 
                style={{ backdropFilter: "brightness(0)" }}
                className="absolute rotate-75 w-[1000%] h-[1000%] left-[-200%] top-[399.06%] bg-transparent z-11 pointer-events-none" 
            />
            <div 
                style={{ backdropFilter: "invert(1) brightness(0.816)" }}
                className="absolute rotate-[59.4deg] w-[1000%] h-[1000%] left-[-200%] top-[378%] bg-transparent z-11 pointer-events-none border-7 border-(--persona-light-grey)" 
            />
        </div>
    )
}


function Foreground() {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        containerRef.current?.focus();
    }, [])

    return (
        <div 
            ref={containerRef} 
            tabIndex={0}
            onKeyDown={(event) => {
                switch (event.key) {
                    case "Escape": 
                        navigate(-1);
                        break;
                }
                
                console.log(event.key)
            }}
            className="w-full h-full z-100 absolute text-white"
        >
            

        </div>
    )
}

export default function About() {
    return (
        <>
            <Background />
            <Foreground />
        </>
    )
}