import { useEffect, useRef, useState } from "react"
import canvas_images from "./canvas_images";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Canvas({ details }) {
    let { startIndex, numImages, duration, size, top, left, zIndex } = details;
    let [index, setindex] = useState({ value: startIndex });
    const canvasRef = useRef(null);
    const speedRef = useRef((Math.random() * 2 - 1).toFixed(1));

    useGSAP(() => {
        gsap.to(index, {
            value: startIndex + (numImages - 1),
            duration: duration,
            repeat: -1,
            ease: "linear",
            onUpdate: () => {
                setindex({ value: Math.round(index.value) });
            },
        });

        gsap.from(canvasRef.current, {
            opacity: 0,
            scale: 0,          // will change if needed
            duration: 0.6,
            ease: "power2.inOut",
        })
    }, []);

    useEffect(() => {
        let canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        const img = new Image();
        img.src = canvas_images[index.value];
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
        };
    }, [index]);
    return (
        <>
            <canvas
                data-scroll
                data-scroll-speed={speedRef.current}
                style={{
                    width: `${size * 1.2}px`,
                    height: `${size * 1.2}px`,
                    top: `${top}%`,
                    left: `${left}%`,
                    zIndex: `${zIndex}`
                }}
                ref={canvasRef}
                className="absolute"
            >
            </canvas>
        </>
    )
}

export default Canvas;