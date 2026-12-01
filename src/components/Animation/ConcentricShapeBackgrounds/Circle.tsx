import ConcentricShapeAnimation, { type ConcentricShapeAnimationProps } from "../ConcentricShape";

const polygonID = "#circle-shape";
const clipPath = "circle(41.6%)";

export function ConcentricCircleAnimation(props: Partial<ConcentricShapeAnimationProps>) {
    return <ConcentricShapeAnimation count={8} polygonID={polygonID} clipPath={clipPath} {...props} />
}

export default function () {
    return (
        <div className="w-full h-full relative">
            <ConcentricCircleAnimation direction="outwards" className="w-[24%] left-[75%] top-[29%] -rotate-40" />
            <ConcentricCircleAnimation direction="outwards" className="w-[20%] left-[84%] top-[48%] -rotate-10" />
            <ConcentricCircleAnimation direction="inwards" className="w-[23%] left-[88%] top-[-10%]  -rotate-10" />
            <ConcentricCircleAnimation direction="inwards" className="w-[30%] left-[85%] top-[4%]  rotate-16" />
            <ConcentricCircleAnimation direction="inwards" className="w-[20%] left-[70%] top-[-10%]  rotate-6" />
            <ConcentricCircleAnimation direction="inwards" className="w-[22%] left-[75%] top-[50%] -rotate-12" />
            <ConcentricCircleAnimation direction="outwards" className="w-[26%] left-[82%] top-[66%] -rotate-20" />
            <ConcentricCircleAnimation direction="inwards" className="w-[25%] left-[38%] top-[78%]" />
            <ConcentricCircleAnimation direction="outwards" className="w-[33%] left-[74.75%] top-[-19%] rotate-33" dark="var(--persona-grey)" />
            <ConcentricCircleAnimation direction="inwards" className="w-[20%] left-[83%] top-[16%] rotate-33" />
            <ConcentricCircleAnimation direction="outwards" className="w-[30%] left-[59%] top-[-22%] -rotate-10" />
            <ConcentricCircleAnimation direction="inwards" className="w-[26.5%] left-[45%] top-[-20%] rotate-5" />
            <ConcentricCircleAnimation direction="inwards" className="w-[28%] left-[65.75%] top-[12%] rotate-20" dark="var(--persona-grey)" />
            <ConcentricCircleAnimation direction="outwards" className="w-[41%] left-[54%] top-[23%] rotate-12" />
            <ConcentricCircleAnimation direction="outwards" className="w-[20%] left-[87%] top-[55%] -rotate-40" dark="var(--persona-grey)" />
            <ConcentricCircleAnimation direction="outwards" className="w-[23%] left-[85%] top-[30%] rotate-10" />
            <ConcentricCircleAnimation direction="inwards" className="w-[28.5%] left-[68.5%] top-[-1%] -rotate-10" />
        </div>
    )
}

