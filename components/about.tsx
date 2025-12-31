"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="min-h-[100dvh] flex flex-col bg-white m-8 items-center justify-center">
             <motion.h1
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                className="text-5xl md:text-5xl font-bold bg-gradient-to-r
                  from-[#9a9a9a]
                  to-[#5e5e5e]
                  bg-clip-text text-transparent">
                About Me
            </motion.h1>

            <div className="max-w-6xl w-full">
                <div className="flex flex-col md:flex-row items-center gap-14 mt-24">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2 flex justify-center"
                    >
                        <img
                            src="/about-me.png"
                            alt="Shreyas Kulkarni"
                            className="w-[280px] md:w-[360px] lg:w-[360px] object-contain rounded-xl"
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2"
                    >
                        <p className="text-[#333333] text-base md:text-lg leading-relaxed">
                            I’m a full-stack software developer who enjoys building scalable
                            digital solutions, launching products end-to-end, and expressing
                            ideas through modern canvas. Alongside development, I’m deeply
                            passionate about AI and continuously learning and experimenting
                            with emerging technologies.
                            <br /><br />
                            I completed my PG-DAC from CDAC, Kharghar (2021) and began my career
                            at Aventior Digital Pvt. Ltd, contributing to large-scale platforms
                            for banks and fintech companies. Today, I work at Synpulse as a
                            Senior Software Developer while independently building software,
                            freelancing, and exploring AI, technology, and art.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}