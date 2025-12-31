"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { FaXTwitter, FaInstagram, FaLinkedin, FaEnvelope } from "react-icons/fa6";

type Particle = {
    left: string;
    delay: string;
    duration: string;
    size: string;
};


export default function Contact() {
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
        <motion.section id="contact" className="relative min-h-[20dvh] flex flex-col bg-black p-8 items-center justify-center">
            <div className="particles z-0">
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


            <div className="relative z-10 flex flex-col items-center text-center mt-8">
                <p className="text-xl md:text-2xl max-w-2xl text-white leading-relaxed mb-12">
                    Feel free to hit me up. I’m looking forward to hearing from you.
                </p>

                <a href="mailto:shreyass.kulkarnii@gmail.com" className="flex items-center gap-3 text-lg md:text-xl font-medium hover:text-white transition mb-16 cursor-pointer hover:#ffffff" >
                    <Mail className="w-5 h-5" />
                    shreyass.kulkarnii@gmail.com
                </a>
            </div>

            <div className="relative z-10 flex gap-6 text-white/60">

                <a
                    href="https://www.instagram.com/artbyshreyass/"
                    target="_blank"
                    className="hover:text-white transition"
                >
                    <FaInstagram size={22} />
                </a>

                <a
                    href="mailto:shreyass.kulkarnii@gmail.com"
                    className="hover:text-white transition"
                >
                    <FaEnvelope size={22} />
                </a>

                <a
                    href="https://www.linkedin.com/in/shreyas-kulkarni-865161162/"
                    target="_blank"
                    className="hover:text-white transition"
                >
                    <FaLinkedin size={22} />
                </a>
            </div>

            <footer className="relative z-10 text-center text-sm text-white/40 mt-20">
                © {new Date().getFullYear()} Shreyas Kulkarni. All rights reserved.
            </footer>
        </motion.section>
    )
}