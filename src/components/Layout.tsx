import { Outlet } from "react-router";
import Confirm from "./Confirm";

export default function Layout() {
    return (
        <>
            <svg viewBox="0 0 500 500" className="hidden">
                <defs>
                    <polygon
                        id="star-shape"
                        points="250,0 315,160 500,185 365,300 405,500 250,390 95,500 135,300 0,185 185,160"
                    />

                    <circle 
                        id="circle-shape"
                        cx={250} 
                        cy={250} 
                        r={250} 
                    />

                    {/* Centroid-centered equilateral triangle, will appear small */}
                    <polygon
                        id="triangle-shape"
                        points="250,0 466.51,375 33.49,375"
                    />

                    <rect 
                        id="square-shape"
                        x={0} 
                        y={0} 
                        width={500} 
                        height={500} 
                    />
                </defs>
            </svg>

            <div role="presentation" className="w-full h-full overflow-hidden absolute pointer-events-none -z-3" style={{ backgroundImage: "linear-gradient(hsl(202, 95%, 85%), hsl(201, 74%, 72%) 40% 0)" }}></div>
            {/* Background image */}
            <div role="presentation" className="w-full h-full overflow-hidden absolute pointer-events-none -z-2">
                <img src="./backgrounds/PNG/Day2.png" className="object-cover h-full w-full blur-[3px]" alt="" />
            </div>

            {/* Red Overlay */}
            <div role="presentation" className="w-full h-full overflow-hidden absolute opacity-70 bg-(--persona-red) pointer-events-none -z-1"></div>
            

            <Outlet />

            {/* <div role="presentation" className="w-full h-full overflow-hidden absolute pointer-events-none -z-1">
                <img src="./psee.png" className="object-cover h-full w-full" alt="" />
            </div> */}

            {/* <Confirm /> */}
        </>
    )
}