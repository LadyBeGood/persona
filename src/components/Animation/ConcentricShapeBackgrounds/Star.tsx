import ConcentricShapeAnimation from "../ConcentricShape";

const polygonID = "#star-shape";
const clipPath = "polygon(50% 8.5%, 60.79% 35.06%, 91.5% 39.21%, 69.09% 58.3%, 75.73% 91.5%, 50% 73.24%, 24.27% 91.5%, 30.91% 58.3%, 8.5% 39.21%, 39.21% 35.06%)";

export default function () {
    return (
        <div className="w-full h-full relative">
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="outwards" className="w-[24%] left-[75%] top-[29%] -rotate-40" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="outwards" className="w-[20%] left-[84%] top-[48%] -rotate-10" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="inwards" className="w-[23%] left-[88%] top-[-10%]  -rotate-10" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="inwards" className="w-[30%] left-[85%] top-[4%]  rotate-16" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="inwards" className="w-[20%] left-[70%] top-[-10%]  rotate-6" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="inwards" className="w-[22%] left-[75%] top-[50%] -rotate-12" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="outwards" className="w-[26%] left-[82%] top-[66%] -rotate-20" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="inwards" className="w-[25%] left-[38%] top-[78%]" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="outwards" className="w-[33%] left-[74.75%] top-[-19%] rotate-33" dark="var(--persona-grey)" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="inwards" className="w-[20%] left-[83%] top-[16%] rotate-33" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="outwards" className="w-[30%] left-[59%] top-[-22%] -rotate-10" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="inwards" className="w-[26.5%] left-[45%] top-[-20%] rotate-5" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="inwards" className="w-[28%] left-[65.75%] top-[12%] rotate-20" dark="var(--persona-grey)" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="outwards" className="w-[41%] left-[54%] top-[23%] rotate-12" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="outwards" className="w-[20%] left-[87%] top-[55%] -rotate-40" dark="var(--persona-grey)" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="outwards" className="w-[23%] left-[85%] top-[30%] rotate-10" />
            <ConcentricShapeAnimation polygonID={polygonID} clipPath={clipPath} direction="inwards" className="w-[28.5%] left-[68.5%] top-[-1%] -rotate-10" />
        </div>
    )
}

