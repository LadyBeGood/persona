import { ConcentricCircleAnimation } from "./Circle";
import { ConcentricSquareAnimation } from "./Square";
import { ConcentricStarAnimation } from "./Star";
import { ConcentricTriangleAnimation } from "./Triangle";


export default function () {
    return (
        <>
            {/* Bottom z-layer (large background shapes covering the right half) */}
            <ConcentricCircleAnimation direction="outwards" className="w-[34%] left-[44%] top-[18%] -rotate-12" dark="red" />
            <ConcentricSquareAnimation direction="inwards" className="w-[36%] left-[64%] top-[-6%] rotate-18" />
            <ConcentricTriangleAnimation direction="outwards" className="w-[35%] left-[66%] top-[46%] -rotate-24" dark="var(--persona-grey)" />
            <ConcentricStarAnimation direction="inwards" className="w-[34%] left-[45%] top-[58%] rotate-15" />
            <ConcentricCircleAnimation direction="inwards" className="w-[32%] left-[76%] top-[22%] rotate-28" />
            <ConcentricSquareAnimation direction="outwards" className="w-[33%] left-[56%] top-[74%] -rotate-16" dark="var(--persona-grey)" />

            {/* Middle z-layer (medium shapes bridging gaps across the right half) */}
            <ConcentricStarAnimation direction="outwards" className="w-[26%] left-[54%] top-[4%] -rotate-32" />
            <ConcentricTriangleAnimation direction="inwards" className="w-[27%] left-[78%] top-[6%] rotate-14" />
            <ConcentricCircleAnimation direction="outwards" className="w-[25%] left-[48%] top-[40%] rotate-22" />
            <ConcentricSquareAnimation direction="inwards" className="w-[26%] left-[62%] top-[32%] -rotate-18" dark="var(--persona-grey)" />
            <ConcentricStarAnimation direction="outwards" className="w-[27%] left-[82%] top-[42%] -rotate-40" />
            <ConcentricTriangleAnimation direction="inwards" className="w-[25%] left-[50%] top-[76%] -rotate-14" />
            <ConcentricCircleAnimation direction="outwards" className="w-[26%] left-[74%] top-[70%] rotate-12" />
            <ConcentricSquareAnimation direction="inwards" className="w-[24%] left-[44%] top-[-8%] rotate-25" />

            {/* Top z-layer (smaller foreground accents sitting over the seams) */}
            <ConcentricCircleAnimation direction="inwards" className="w-[19%] left-[68%] top-[18%] -rotate-10" />
            <ConcentricStarAnimation direction="outwards" className="w-[20%] left-[56%] top-[52%] rotate-16" />
            <ConcentricTriangleAnimation direction="inwards" className="w-[18%] left-[86%] top-[26%] rotate-30" dark="var(--persona-grey)" />
            <ConcentricSquareAnimation direction="outwards" className="w-[19%] left-[72%] top-[54%] -rotate-22" />
            <ConcentricCircleAnimation direction="outwards" className="w-[18%] left-[46%] top-[16%] rotate-8" />
            <ConcentricStarAnimation direction="inwards" className="w-[20%] left-[84%] top-[76%] -rotate-28" />
            <ConcentricTriangleAnimation direction="outwards" className="w-[19%] left-[62%] top-[84%] rotate-20" />
            <ConcentricSquareAnimation direction="inwards" className="w-[18%] left-[74%] top-[-10%] -rotate-15" />
        </>
    )
}