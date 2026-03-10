"use client";

import { useTransform, motion, MotionValue } from "framer-motion";

interface OverlayProps {
    scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
    // Section 1: 0% to 15% visible
    const opacity1 = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.2], [1, 1, 0, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], ["0%", "-50%"]);

    // Section 2: 30% center, fades in at 20%, fades out at 40%
    const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.2, 0.5], ["50%", "-50%"]);

    // Section 3: 60% center, fades in at 50%, fades out at 70%
    const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.5, 0.8], ["50%", "-50%"]);

    return (
        <div className="absolute inset-0 pointer-events-none">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center">

                <motion.div
                    style={{ opacity: opacity1, y: y1 }}
                    className="absolute inset-0 flex flex-col items-center justify-center z-10"
                >
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4 drop-shadow-lg">
                        SAI TEJA EPURI.
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 drop-shadow-md">
                        DevOps Engineer.
                    </p>
                </motion.div>

                <motion.div
                    style={{ opacity: opacity2, y: y2 }}
                    className="absolute w-full px-10 md:px-24 flex items-center justify-start z-10"
                >
                    <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white max-w-2xl drop-shadow-lg leading-tight">
                        Building scalable cloud solutions.
                    </h2>
                </motion.div>

                <motion.div
                    style={{ opacity: opacity3, y: y3 }}
                    className="absolute w-full px-10 md:px-24 flex items-center justify-end z-10"
                >
                    <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white max-w-2xl text-right drop-shadow-lg leading-tight">
                        Bridging development and operations.
                    </h2>
                </motion.div>

            </div>
        </div>
    );
}
