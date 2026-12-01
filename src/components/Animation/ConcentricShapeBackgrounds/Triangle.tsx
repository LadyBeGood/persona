import ConcentricShapeAnimation, { type ConcentricShapeAnimationProps } from "../ConcentricShape";

const polygonID = "#triangle-shape";
const clipPath = "polygon(50% 8.4%, 86% 70.8%, 14% 70.8%)";

export function ConcentricTriangleAnimation(props: Partial<ConcentricShapeAnimationProps>) {
    return <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} {...props} />
}

export default function () {
    return (
        <div className="w-full h-full relative">
            <ConcentricTriangleAnimation direction="outwards" className="w-[24%] left-[75%] top-[29%] -rotate-40" />
            <ConcentricTriangleAnimation direction="outwards" className="w-[20%] left-[84%] top-[48%] -rotate-10" />
            <ConcentricTriangleAnimation direction="inwards" className="w-[23%] left-[88%] top-[-10%]  -rotate-10" />
            <ConcentricTriangleAnimation direction="inwards" className="w-[30%] left-[85%] top-[4%]  rotate-16" />
            <ConcentricTriangleAnimation direction="inwards" className="w-[20%] left-[70%] top-[-10%]  rotate-6" />
            <ConcentricTriangleAnimation direction="inwards" className="w-[22%] left-[75%] top-[50%] -rotate-12" />
            <ConcentricTriangleAnimation direction="outwards" className="w-[26%] left-[82%] top-[66%] -rotate-20" />
            <ConcentricTriangleAnimation direction="inwards" className="w-[25%] left-[38%] top-[78%]" />
            <ConcentricTriangleAnimation direction="outwards" className="w-[33%] left-[74.75%] top-[-19%] rotate-33" dark="var(--persona-grey)" />
            <ConcentricTriangleAnimation direction="inwards" className="w-[20%] left-[83%] top-[16%] rotate-33" />
            <ConcentricTriangleAnimation direction="outwards" className="w-[30%] left-[59%] top-[-22%] -rotate-10" />
            <ConcentricTriangleAnimation direction="inwards" className="w-[26.5%] left-[45%] top-[-20%] rotate-5" />
            <ConcentricTriangleAnimation direction="inwards" className="w-[28%] left-[65.75%] top-[12%] rotate-20" dark="var(--persona-grey)" />
            <ConcentricTriangleAnimation direction="outwards" className="w-[41%] left-[54%] top-[23%] rotate-12" />
            <ConcentricTriangleAnimation direction="outwards" className="w-[20%] left-[87%] top-[55%] -rotate-40" dark="var(--persona-grey)" />
            <ConcentricTriangleAnimation direction="outwards" className="w-[23%] left-[85%] top-[30%] rotate-10" />
            <ConcentricTriangleAnimation direction="inwards" className="w-[28.5%] left-[68.5%] top-[-1%] -rotate-10" />
        </div>
    )
}

