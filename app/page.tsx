"use client";
import { useRef } from "react";
import { useScroll } from "framer-motion";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";

export default function Home() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Track scroll over the 500vh container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <main className="relative bg-[#121212]">
            {/* 500vh Container for the Scroll Animation */}
            <div ref={containerRef} className="relative h-[500vh] w-full">
                {/* Sticky Canvas Container */}
                <ScrollyCanvas scrollYProgress={scrollYProgress} />
                {/* Parallax Overlay sections inside the container */}
                <Overlay scrollYProgress={scrollYProgress} />
            </div>

            {/* Projects Grid below the scroll animation */}
            <Projects />
        </main>
    );
}
