import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import StrokedText from "../components/StrokedText";
import { useNavigate } from "react-router";
import ConcentricStarAnimationBackground from "../components/Animation/ConcentricShapeBackgrounds/Star";
import ConcentricMixedAnimationBackground from "../components/Animation/ConcentricShapeBackgrounds/Mixed";
import Flashy from "../components/Flashy";
import { type Dispatch, type SetStateAction } from "react";
import Confirm, { type ConfirmOption } from "../components/Confirm";

function Background() {
    return (
        <>
            {/* Stars */}
            <div
                className="w-full absolute aspect-video overflow-hidden"
                style={{ mask: "linear-gradient(-71.8deg, #fff 49.5%, transparent 0) top right" }}
            >
                {/* <ConcentricStarAnimationBackground /> */}
                <ConcentricMixedAnimationBackground />
            </div>

            {/* Art */}
            <div className="w-full absolute aspect-video grid place-items-center">
                <img src="./removed.png" className="object-cover w-full" alt="" />
            </div>
        </>
    )
}

type ButtonsMetadata = {
    label: string,
    action: () => void,
    translate: string,
    rotate: string,
};

type OptionsProps = {
    isConfirmDialogOpen: boolean,
    setIsConfirmDialogOpen: Dispatch<SetStateAction<boolean>>
}

// const popTransition = "block origin-center transition-transform duration-200 ease-[cubic-bezier(0.33,3,0.66,1)]";



export function Options({ isConfirmDialogOpen, setIsConfirmDialogOpen }: OptionsProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
    // const [positions, setPositions] = useState<Rect[]>([]);
    const [currentButtonIndex, setCurrentButtonIndex] = useState(0);
    const navigate = useNavigate();

    const buttonMetadatas: ButtonsMetadata[] = [
        { label: "AbOut",    action: () => navigate("/about"),            translate: "translate-x-3"  , rotate: "-rotate-6" },
        { label: "SkiLls",   action: () => navigate("/skills"),           translate: "-translate-x-10", rotate: "rotate-5" },
        { label: "ProJecTs", action: () => navigate("/projects"),         translate: "-translate-x-32", rotate: "-rotate-4" },
        { label: "ConTact",  action: () => navigate("/contact"),          translate: "-translate-x-14", rotate: "rotate-5" },
        { label: "RéSuMé",   action: () => setIsConfirmDialogOpen(true),  translate: "-translate-x-26", rotate: "-rotate-6" },
    ];

    useEffect(() => {
        containerRef.current?.focus();
    }, []);


    function handleButtonClick(event: React.MouseEvent<HTMLButtonElement, MouseEvent>, i: number) {
        setCurrentButtonIndex(i);
        buttonMetadatas[i].action();
    }


    function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
        const count = buttonMetadatas.length;
        console.log(event.key);
        switch (event.key) {
            case "ArrowDown":
            case "s":
            case "S":
                event.preventDefault();
                setCurrentButtonIndex((current) => {
                    if (current >= count - 1) {
                        return event.repeat ? current : 0;
                    }
                    return current + 1;
                });
                break;
            case "ArrowUp":
            case "w":
            case "W":
                event.preventDefault();
                setCurrentButtonIndex((current) => {
                    if (current <= 0) {
                        return event.repeat ? current : count - 1;
                    }
                    return current - 1;
                });
                break;
            case " ":
            case "Enter": {
                event.preventDefault();
                buttonMetadatas[currentButtonIndex].action();
                break;
            }
        }
    }

    return (
        <div
            ref={containerRef}
            className="relative h-full w-full select-none  text-7xl"
            tabIndex={0} // Make this element focusable in order to capture key down events
            onKeyDown={handleKeyDown}
        >
            {/* 
              * This is the second text stroke layer; which does NOT pop-out with
              * the option to maintain a solid background behind text.
              */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
            >
                <div className="absolute leading-[0.89] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-(--persona-white)">
                    {buttonMetadatas.map((item, i) => (
                        <button
                            disabled={true}
                            key={item.label}
                            className={`block ${item.translate}`}
                        >
                            <span
                                style={{
                                    display: "inline-block",
                                    WebkitTextStrokeWidth: "32px",
                                    WebkitTextStrokeColor: "var(--persona-black)",
                                    WebkitTextFillColor: "transparent",
                                    paintOrder: "stroke fill",
                                }}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* 
              * This is the text stroke layer; we are not using StrokedText component 
              * here because we dont want the stroke layer to come over text layer.
              */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
            >
                <div className="absolute leading-[0.89] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    {buttonMetadatas.map((item, i) => (
                        <button
                            disabled={true}
                            key={item.label}
                            className={[
                                "block origin-center transition-transform duration-175 ease-[cubic-bezier(0.34,2.2,0.64,1)]",
                                item.translate,
                                i === currentButtonIndex ? `scale-[1.4] ${item.rotate}` : "scale-100 rotate-0",
                            ].join(" ")}
                        >
                            <span
                                style={{
                                    display: "inline-block",
                                    WebkitTextStrokeWidth: "32px",
                                    WebkitTextStrokeColor: "var(--persona-black)",
                                    WebkitTextFillColor: "transparent",
                                    paintOrder: "stroke fill",
                                }}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="absolute leading-[0.89] left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-(--persona-white)">
                {buttonMetadatas.map((item, i) => (
                    <button
                        key={item.label}
                        ref={(element) => { itemRefs.current[i] = element }}
                        onMouseEnter={() => setCurrentButtonIndex(i)}
                        onClick={(event) => handleButtonClick(event, i)}
                        className={[
                            "block origin-center transition-transform duration-175 ease-[cubic-bezier(0.34,2.2,0.64,1)]",
                            item.translate,
                            i === currentButtonIndex ? `scale-[1.4] ${item.rotate} relative z-1` : "scale-100 rotate-0"
                        ].join(" ")}
                    >
                        <Flashy
                            active={i === currentButtonIndex}
                            colors={["#ff0022", "#1cfeff"]}
                            jitter={{ x: 30, y: 40 }}
                            scale={[1.5, 1]}
                            pop={[2.5, 0.25]}
                            popDuration={100}
                            layer="over"
                            shapeBlendMode="multiply"
                            blendMode="difference"
                            paused={isConfirmDialogOpen}
                        >
                            <StrokedText strokeColors={["var(--persona-black)"]} strokeWidths={["15px"]}>
                                {item.label}
                            </StrokedText>
                        </Flashy>
                    </button>
                ))}
            </div>
        </div>
    );
}


type ForegroundProps = {
    isConfirmDialogOpen: boolean,
    setIsConfirmDialogOpen: Dispatch<SetStateAction<boolean>>
}

function Foreground({ isConfirmDialogOpen, setIsConfirmDialogOpen }: ForegroundProps) {
    return (
        <div
            className="w-full h-full overflow-hidden absolute grid place-items-center font-[Expose]"
        >
            <div className="relative grid w-full h-full">
                <Options isConfirmDialogOpen={isConfirmDialogOpen} setIsConfirmDialogOpen={setIsConfirmDialogOpen} />

                <div className="absolute text-4xl text-(--persona-white) right-15 bottom-5 flex gap-10">
                    <div className="flex gap-4">
                        <div className="bg-black outline-(--persona-white) outline-3 p-1.75">
                            {/* ↑↓ */}
                            <svg className="rotate-90" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24" width="24" fill="currentColor"><path d="M7,21L2,16l5-5l1.43,1.4L5.83,15H21v2H5.83l2.6,2.6L7,21Zm10-8l-1.42-1.4L18.18,9H3V7H18.18l-2.6-2.6L17,3l5,5l-5,5Z" /></svg>
                        </div>

                        <StrokedText strokeColors={["var(--persona-white)", "var(--persona-black)"]} strokeWidths={["15px", "10px"]}>
                            Navigate
                        </StrokedText>
                    </div>

                    <div className="flex gap-4">
                        <div className="bg-black outline-(--persona-white) outline-3 p-1.75  right-37">
                            {/* ␣ */}
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor"><path d="M4,15V9H6v4H18V9h2v6H4Z" /></svg>
                        </div>

                        <StrokedText strokeColors={["var(--persona-white)", "var(--persona-black)"]} strokeWidths={["15px", "10px"]}>
                            Select
                        </StrokedText>
                    </div>
                </div>

                <div
                    className="absolute text-[200px] top-[60%] left-[40.75%] rotate-[-12.5deg] select-none text-transparent bg-clip-text"
                    style={{
                        backgroundImage: "linear-gradient(-59.9deg, var(--persona-light-grey) 81%, #000 19.2%)"
                    }}
                >
                    UtkarSh
                </div>
            </div>
        </div>
    )
}

export default function Home() {
    const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);

    const options: ConfirmOption[] = [
        {
            label: "Yes",
            action: () => {
                window.open("./Utkarsh_Kumar_Frontend_Developer_Resume.pdf", "_blank", "noopener,noreferrer");
                setIsConfirmDialogOpen(false);
            }
        },
        {
            label: "No",
            action: () => setIsConfirmDialogOpen(value => !value)
        }
    ];

    return (
        <>
            <Background />
            <Foreground isConfirmDialogOpen={isConfirmDialogOpen} setIsConfirmDialogOpen={setIsConfirmDialogOpen} />
            <Confirm isOpen={isConfirmDialogOpen} setIsOpen={setIsConfirmDialogOpen} options={options} />
        </>
    )
}

