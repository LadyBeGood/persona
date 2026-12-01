
import { useState, type AnimationEvent } from "react";

export type ConcentricShapeAnimationProps = {
    polygonID: string,
    clipPath: string,
    direction?: "inwards" | "outwards",
    light?: string,
    dark?: string,
    duration?: number,
    count?: number,
    className?: string,
};

export default function ({
    polygonID,
    clipPath,
    direction = "outwards",
    light = "var(--persona-light-grey)",
    dark = "var(--persona-black)",
    duration = 6000,
    count = 6,
    className = "",
}: ConcentricShapeAnimationProps) {
    // SVG has no z-index, so the star that just wrapped has to change position in the DOM:
    // inwards it is now the largest (bottom), outwards it is now the smallest (top).
    function handleIteration(event: AnimationEvent<SVGGElement>) {
        const svg = event.target as SVGUseElement;
        const group = event.currentTarget;

        // Moving the node restarts its animation, so carry over the time already
        // spent in the new iteration. Without this, each wrap loses a frame or so
        // and the stagger slowly drifts.
        const progress = svg.getAnimations()[0]?.effect?.getComputedTiming().progress ?? 0;

        svg.style.animationDelay = "0s"; // the initial stagger delay is only needed once
        if (direction === "inwards") group.prepend(svg);
        else group.append(svg);

        const restarted = svg.getAnimations()[0];
        if (restarted) restarted.currentTime = progress * duration;
    }

    return (
        <div
            className={"absolute " + className}
            style={{ clipPath: clipPath }}
        >
            <svg viewBox="0 0 500 500" className="h-full w-full">
                {/* key remounts the group on direction change, since the DOM order was changed by hand */}
                <g key={direction} onAnimationIteration={handleIteration}>
                    {Array.from({ length: count }, (_, i) => {
                        // Negative delays start each star partway through its cycle.
                        // Index 0 is painted first (bottom), so it needs the lowest phase
                        // inwards (largest) and the highest phase outwards (also largest).
                        const slot =
                            direction === "inwards"
                                ? i
                                : count - 1 - i;

                        return (
                            <use
                                key={i}
                                href={polygonID}
                                style={{
                                    // animationPlayState: "paused",
                                    fill: i % 2 === 0 ? dark : light,
                                    transformOrigin: "center",
                                    animation: `shrink-${direction} ${duration}ms linear infinite `,
                                    animationDelay: `${-(slot / count) * duration}ms`,
                                }}
                            />
                        );
                    })}
                </g>
            </svg>
        </div>
    );
}