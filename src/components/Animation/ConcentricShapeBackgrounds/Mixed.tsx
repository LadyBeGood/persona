import { ConcentricCircleAnimation as Circle } from "./Circle";
import { ConcentricSquareAnimation as Square } from "./Square";
import { ConcentricStarAnimation as Star } from "./Star";
import { ConcentricTriangleAnimation as Triangle } from "./Triangle";


export default function () {
    return (
        <>
            {/* Bottom */}
            <Circle direction="inwards" className="w-[36%] right-[-10%] top-[-20%] rotate-18" />
            <Square direction="outwards" className="w-[20%] right-[5%] top-[55%] -rotate-15" />
            <Star direction="outwards" className="w-[40%] right-[-12%] top-[13%] rotate-28" />

            {/* Middle */}
            <Star direction="outwards" className="w-[35%] right-[13%] top-[-23%] -rotate-32" />
            <Square direction="inwards" className="w-[15%] right-[-5%] top-[19%] rotate-14" />
            <Square direction="inwards" className="w-[26%] right-[12%] top-[32%] -rotate-18" />
            <Circle direction="outwards" className="w-[15%] right-[7%] top-[25%]" dark="var(--persona-grey)" />
            <Triangle direction="inwards" className="w-[28%] right-[-12%] top-[60%] rotate-45" dark="var(--persona-grey)" />
            <Circle direction="inwards" className="w-[20%] right-[-6%] top-[49%]" />
            <Square direction="inwards" className="w-[24%] right-[32%] top-[-8%] rotate-25" dark="var(--persona-grey)" />

            {/* Top */}
            <Triangle direction="inwards" className="w-[20%] right-[13%] top-[10%]" />
            <Star direction="outwards" className="w-[20%] right-[-8%] top-[-10%] rotate-16" />
            <Circle direction="outwards" className="w-[18%] right-[-5%] top-[85%] rotate-8" />
            <Triangle direction="outwards" className="w-[19%] right-[10%] top-[45%] rotate-60" />
            <Square direction="inwards" className="w-[18%] right-[8%] top-[-10%] -rotate-15" dark="var(--persona-grey)" />

            {/* Extra */}
            <Square direction="outwards" className="w-[10%] right-[47%] top-[84%] rotate-15" />
        </>
    )
}