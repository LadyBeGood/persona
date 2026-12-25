import ConcentricShapeAnimation, { type ConcentricShapeAnimationProps } from "../ConcentricShape";

const polygonID = "#star-shape";
const clipPath = "polygon(50% 8.5%, 60.79% 35.06%, 91.5% 39.21%, 69.09% 58.3%, 75.73% 91.5%, 50% 73.24%, 24.27% 91.5%, 30.91% 58.3%, 8.5% 39.21%, 39.21% 35.06%)";

export function ConcentricStarAnimation(props: Partial<ConcentricShapeAnimationProps>) {
    return <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} {...props} />
}

export default function () {
    return (
        <div className="w-full h-full relative ">
            <ConcentricStarAnimation direction="inwards" className="w-[24%] left-[-11%] top-[-11.75%] rotate-10" />
            <ConcentricStarAnimation direction="inwards" className="w-[30%] left-[-15%] top-[4%] -rotate-16" />
            <ConcentricStarAnimation direction="inwards" className="w-[20%] left-[8%] top-[-12%] -rotate-6" />
            <ConcentricStarAnimation direction="outwards" className="w-[35%] left-[-11%] top-[54.75%] rotate-20" />
            <ConcentricStarAnimation direction="outwards" className="w-[33%] left-[-7.75%] top-[-19%] -rotate-33" dark="var(--persona-grey)" />
            <ConcentricStarAnimation direction="outwards" className="w-[30%] left-[11%] top-[-22%] rotate-10" />
            <ConcentricStarAnimation direction="inwards" className="w-[30%] left-[38%] top-[-20%] rotate-10" />
            <ConcentricStarAnimation direction="inwards" className="w-[26.5%] left-[28.5%] top-[-20%] -rotate-5" />
            <ConcentricStarAnimation direction="outwards" className="w-[26%] left-[37%] top-[4%] -rotate-5" />

            <ConcentricStarAnimation direction="outwards" className="w-[21%] left-[-7%] top-[50%] rotate-40" dark="var(--persona-grey)" />
            <ConcentricStarAnimation direction="outwards" className="w-[23%] left-[-8%] top-[30%] -rotate-10" />
            <ConcentricStarAnimation direction="inwards" className="w-[28.5%] left-[3%] top-[-1%] rotate-10" />
            <ConcentricStarAnimation direction="inwards" className="w-[30%] left-[9%] top-[64%] rotate-14" />
            <ConcentricStarAnimation direction="inwards" className="w-[25.5%] left-[3%] top-[70%] -rotate-4" />
        </div>
    )
}

