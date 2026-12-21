import { useEffect, useRef } from "react"
import { useNavigate } from "react-router";


function Background() {
    return (
        <>
            {/* <div className="w-250 h-176 bg-(--persona-white) absolute  -rotate-15 translate-x-48.5">

            </div> */}
            <div className="w-full absolute aspect-video grid place-items-center opacity-30">
                <img src="./HEROTEX/aboutcrp2.png" className="object-cover w-full" alt="" />
            </div>
        </>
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
            className="w-full h-full z-100"
        >
            {/* Hi, I’m Utkarsh Kumar, a frontend developer working mostly with TypeScript, React, and Svelte. I care a lot about how things feel on a phone, so I build mobile-first and like making PWAs that feel like real apps instead of shrunk-down websites.

            Outside of coding, I’m into language design and building my own programming language as a hobby.

            I’m currently studying BCA at IGNOU and looking for a frontend job or internship opportunity. */}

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