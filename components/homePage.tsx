"use client";

import { useEffect, useState } from "react";
import Header from "./header";
import { motion } from "framer-motion";
import Link from "next/link";

type Particle = {
    left: string;
    delay: string;
    duration: string;
    size: string;
};

export default function HomePage() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const generated = Array.from({ length: 100 }).map(() => ({
            left: `${Math.random() * 100}%`,
            delay: `${Math.random() * 10}s`,
            duration: `${8 + Math.random() * 6}s`,
            size: `${2 + Math.random() * 3}px`,
        }));

        setParticles(generated);
    }, []);

    return (
        <section id="home" className="relative min-h-[100dvh] flex flex-col bg-black overflow-hidden">
            <Header />

            <div className="particles">
                {particles.map((p, i) => (
                    <span
                        key={i}
                        style={{
                            left: p.left,
                            animationDelay: p.delay,
                            animationDuration: p.duration,
                            width: p.size,
                            height: p.size,
                        }}
                    />
                ))}
            </div>

            <div className="flex flex-1 items-center justify-center relative z-10">
                <div className="flex w-full max-w-7xl px-6 md:px-12 flex-col md:flex-row items-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="w-full md:w-[60%] text-center md:text-left">
                        <h1 className="text-4xl md:text-7xl font-bold text-white">
                            Hello I&apos;m
                        </h1>

                        <h2 className="mt-4 text-4xl md:text-7xl font-bold bg-gradient-to-r
                          from-[#ffffff]
                          via-[#9a9a9a]
                          to-[#5e5e5e]
                          bg-clip-text text-transparent">
                            Shreyas Kulkarni
                        </h2>

                        <p className="mt-6 text-base md:text-lg text-[#cacaca] tracking-wide">
                            Full Stack Developer | AI Enthusiast | Artist
                        </p>

                        <p className="mt-8 md:mt-12 max-w-xl mx-auto md:mx-0
                          text-base md:text-lg text-white leading-relaxed">
                            An Indian app developer based in Nashik, Maharashtra — the wine city of India.
                            Digital craftsman crafting scalable apps and expressive art through code and canvas.
                        </p>

                        <div className="mt-10 md:mt-12 flex flex-col sm:flex-row
                            items-center justify-center md:justify-start gap-4">
                            <button className="bg-gradient-to-r from-[#434343] to-[#A9A9A9]
                               text-white px-6 py-3 rounded-full
                               font-medium text-base
                               hover:opacity-90 transition"
                                onClick={() => {
                                    document.getElementById("contact")?.scrollIntoView({
                                        behavior: "smooth",
                                    });
                                }}>
                                Contact Me
                            </button>
{/*
                            <button className=" bg-white text-black
                               px-6 py-3 rounded-full
                               font-medium text-base
                               hover:bg-gray-200 transition">
                                Download CV
                            </button>
                            */}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
                        className="w-full md:w-[40%] mt-12 md:mt-0 flex justify-center">
                        <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px]
                           rounded-full
                           bg-gradient-to-r from-white via-[#7C7676] to-[#665F5F]
                           p-[6px]
                           shadow-[0_0_60px_rgba(255,255,255,0.18)]">
                            <div className="w-full h-full rounded-full
                               bg-black flex items-center justify-center
                               overflow-hidden">
                                <img
                                    src="/profile.jpeg"
                                    alt="Shreyas Kulkarni"
                                    className="w-[90%] h-[90%] rounded-full object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
