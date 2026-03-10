"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useTransform, useMotionValueEvent, MotionValue } from "framer-motion";

const TOTAL_FRAMES = 120; // 0 to 119 based on the directory contents

interface ScrollyCanvasProps {
    scrollYProgress: MotionValue<number>;
}

export default function ScrollyCanvas({ scrollYProgress }: ScrollyCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isReady, setIsReady] = useState(false);

    // Map scroll progress (0..1) to frame index (0..119)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

    useEffect(() => {
        // Preload image frames for smooth scrolling
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            const indexStr = i.toString().padStart(3, "0");
            // Using exactly the naming format in the sequence folder
            img.src = `/sequence/frame_${indexStr}_delay-0.066s.png`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === TOTAL_FRAMES) {
                    setImages(loadedImages);
                    setIsReady(true);
                }
            };
            img.onerror = () => {
                loadedCount++;
                if (loadedCount === TOTAL_FRAMES) {
                    setImages(loadedImages);
                    setIsReady(true);
                }
            };
            loadedImages.push(img);
        }
    }, []);

    const drawImage = useCallback((index: number) => {
        if (!canvasRef.current || images.length === 0) return;
        const context = canvasRef.current.getContext("2d");
        if (!context) return;

        const img = images[index];
        if (img && img.complete && img.naturalWidth > 0) {
            const canvas = canvasRef.current;
            const cw = canvas.width;
            const ch = canvas.height;
            const iw = img.width;
            const ih = img.height;

            // Emulate object-fit: cover logic
            const hRatio = cw / iw;
            const vRatio = ch / ih;
            const ratio = Math.max(hRatio, vRatio);

            const cx = (cw - iw * ratio) / 2;
            const cy = (ch - ih * ratio) / 2;

            context.clearRect(0, 0, cw, ch);
            context.drawImage(img, 0, 0, iw, ih, cx, cy, iw * ratio, ih * ratio);
        }
    }, [images]);

    useMotionValueEvent(frameIndex, "change", (latest) => {
        if (!isReady) return;
        const currentIndex = Math.min(Math.max(Math.round(latest), 0), TOTAL_FRAMES - 1);
        drawImage(currentIndex);
    });

    // Handle Resize setup
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                // Match canvas dimensions to viewport
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                if (isReady) {
                    const currentFrame = Math.min(Math.max(Math.round(frameIndex.get()), 0), TOTAL_FRAMES - 1);
                    drawImage(currentFrame);
                }
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // Initial call

        return () => window.removeEventListener("resize", handleResize);
    }, [isReady, frameIndex, drawImage]);

    return (
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
            <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
    );
}
