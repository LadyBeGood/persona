import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import ConcentricStarAnimationBackground from "../components/Animation/ConcentricShapeBackgrounds/Star";

function Background() {
    return (
        /* Trick: clip-path makes this a backdrop root, so backdrop-invert only inverts what's inside, not the page behind. */
        <div className="w-full aspect-video relative isolate overflow-hidden [clip-path:inset(0)]">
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

            <div className="absolute z-11 text-(--persona-white) w-100 h-100 left-[62%] top-[21%] text-2xl indent-10 space-y-5">
                <p className="scale-x-[1.15]">
                    Hi, I'm Utkarsh Kumar, a frontend developer working mostly with React, TypeScript, and TailwindCSS. I care a lot about how things feel on a phone, so I build mobile-first and like making PWAs that feel like real apps.
                </p>
                
                <p className="scale-x-[1.15]">
                    I'm currently studying BCA at IGNOU and looking for a frontend job or internship opportunity.
                </p>
            </div>

            <div className="absolute z-12 text-(--persona-light-grey) h-[2.85%] w-[10.25%] -translate-1/2 -rotate-[15deg] top-[79.525%] left-[87.7%]">
                <button type="button" aria-label="Previous" className="bg-(--persona-black) text-(--persona-white) outline-(--persona-white) outline-3 p-0.75 rotate-15 absolute right-full top-1/2 -translate-y-1/2 mr-6 -mt-px h-[112%] aspect-square">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="100%" width="100%" fill="currentColor"><path d="M10.13,18.8L3.3,12l6.82-6.8l2.2,2.2L9.3,10.43H20.7v3.15H9.3l3.03,3.03l-2.2,2.2Z" /></svg>
                </button>

                <div className="flex gap-x-0.5 h-full w-full justify-center">
                    {Array.from({ length: 6 }).map((_, i) => 
                        <div 
                            style={{ backgroundColor: i === 1 ? "var(--persona-black)" : "var(--persona-lighter-grey)" }}
                            className="aspect-square rounded-full border-7 bg-(i === 1 :"
                        />
                    )}
                </div>

                <button type="button" aria-label="Next" className="bg-(--persona-black) text-(--persona-white) outline-(--persona-white) outline-3 p-0.75 rotate-15 absolute left-full top-1/2 -translate-y-1/2 ml-6.25 mt-1 h-[112%] aspect-square">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="100%" width="100%" fill="currentColor"><path d="M14.03,18.8l-2.2-2.2l3.03-3.03H3.15V10.43h11.7L11.83,7.4l2.2-2.2L20.85,12l-6.83,6.8Z" /></svg>
                </button>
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