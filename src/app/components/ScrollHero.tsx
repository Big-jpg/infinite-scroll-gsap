"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollHero() {
    const root = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // subtle parallax & opacity scrub on the background ring layer
            gsap.fromTo(
                ".rings",
                { yPercent: -10, opacity: 0.7 },
                {
                    yPercent: 10,
                    opacity: 1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: ".hero",
                        start: "top top",
                        end: "bottom top",
                        scrub: true,
                    },
                }
            );

            // pin the hero title for a beat and scale it slightly
            ScrollTrigger.create({
                trigger: ".hero",
                start: "top top",
                end: "+=80%",
                pin: true,
                pinSpacing: true,
                scrub: true,
                onEnter: () => { },
            });

            gsap.fromTo(
                ".hero h1",
                { scale: 0.98, y: 10, opacity: 0.9 },
                {
                    scale: 1.06,
                    y: -10,
                    opacity: 1,
                    scrollTrigger: {
                        trigger: ".hero",
                        start: "top top",
                        end: "+=80%",
                        scrub: true,
                    },
                }
            );
        }, root);

        return () => ctx.revert();
    }, []);

    return (
        <section className="hero" ref={root}>
            <div className="rings" />
            <div className="container">
                <span className="badge">GSAP + ScrollTrigger</span>
                <h1>Smooth Scroll, Real Performance</h1>
                <p>Pinned hero, scrubbed motion, and virtual-ish list updates.</p>
            </div>
        </section>
    );
}
