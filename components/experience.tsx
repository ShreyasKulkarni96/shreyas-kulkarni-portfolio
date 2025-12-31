"use client";

import { motion } from "framer-motion";
import Image from "next/image";


const experiences = [
    {
        role: "Senior Software Engineer",
        company: "Synpulse India Pvt. Ltd.",
        duration: "June 2022 – Present",
        description:
            `I am currently working as a Senior Software Engineer at Synpulse India Pvt. Ltd, where I have been contributing since 2022. Over the years, I have worked extensively with Fintech organizations, building and delivering robust, scalable solutions for enterprise-grade banking platforms. My experience includes collaborating with global banking clients such as Shanghai Bank, Nomura, Riyad Bank and BMO, where I have played a key role in designing, developing and enhancing critical financial systems. I have worked across diverse teams, taking on responsibilities as a team lead as well as an individual contributor, ensuring high-quality delivery and strong technical ownership. Through this journey, I have developed deep expertise in my technology stack, strengthened my problem solving skills in complex banking domains, and consistently focused on delivering reliable, secure, and high performance solutions that meet both business and regulatory requirements.`,
        tech: ["React", "Next.js", "Node.js", "MySQl", "JAVA", "Spring", "Kafka", "AWS", "Liferay", "Appway", "Flutter", "Dart"],
        icon: "/work.svg",
    },
    {
        role: "Software Developer",
        company: "Aventior Digital",
        duration: "Sept 2021 – May 2022",
        description:
            "I joined Aventior Digital as a fresher, where I built a strong foundation in software development fundamentals and gradually grew into the role of a software developer. During this time, I worked on real-world projects that helped me understand the complete development lifecycle, from requirement analysis to implementation and delivery. I gained hands-on experience with React, Node.js and AWS contributing to the development of scalable and responsive applications within the healthcare domain. This role played a crucial part in strengthnening my problem-solving skills, coding best practices, and teamwork, setting the stage for my future growth as a software engineer.",
        tech: ["React", "Node.js", "JAVA", "AWS"],
        icon: "/work.svg",
    },
];

export default function Experience() {
    return (
        <section id="experience" className="min-h-[100dvh] flex flex-col bg-white m-8 items-center justify-center">
            <motion.h1
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                className="text-5xl md:text-5xl font-bold bg-gradient-to-r
                  from-[#9a9a9a]
                  to-[#5e5e5e]
                  bg-clip-text text-transparent mb-20 mt-20">
                Experience
            </motion.h1>
            <div className="relative w-full max-w-5xl">
                <div className="absolute left-1/2 top-0 h-full w-[2px] bg-[#2a2a2a] -translate-x-1/2" />

                <div className="flex flex-col gap-20">
                    {experiences.map((exp, index) => {
                        const isLeft = index % 2 === 1;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                viewport={{ once: true }}
                                className="relative flex items-center justify-between"
                            >

                                <div className={`w-[45%] ${isLeft ? "order-1 text-right" : "order-1"}`}>
                                    {isLeft ? (
                                        <div className="text-gray-400 text-sm">{exp.duration}</div>
                                    ) : (
                                        <ExperienceCard exp={exp} />
                                    )}
                                </div>

                                <div className="absolute left-1/2 -translate-x-1/2 z-10">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#9a9a9a] to-[#5e5e5e] flex items-center justify-center">
                                        <Image src={exp.icon} alt="Work" width={22} height={22} />
                                    </div>
                                </div>

                                {/* Right Side */}
                                <div className={`w-[45%] ${isLeft ? "order-3" : "order-3 text-left"}`}>
                                    {isLeft ? (
                                        <ExperienceCard exp={exp} />
                                    ) : (
                                        <div className="text-gray-400 text-sm">{exp.duration}</div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
            <div className="mt-12 flex">
                <p className="mr-2 text-gray-400">
                    Interested in working together?
                </p>
                <p className="mr-2 text-gray-00" onClick={() => {
                    document.getElementById("contact")?.scrollIntoView({
                        behavior: "smooth",
                    });
                }}>
                    Let's connect!
                </p>
            </div>

        </section>
    )
}

function ExperienceCard({ exp }: { exp: any }) {
    return (
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white">
                {exp.role}
            </h3>
            <p className="text-sm text-gray-400 mb-3">
                {exp.company}
            </p>

            <p className="text-sm text-gray-300 mb-4">
                {exp.description}
            </p>


            <div className="flex flex-wrap gap-2">
                {exp.tech.map((tech: string) => (
                    <span
                        key={tech}
                        className="text-xs px-3 py-1 rounded-full bg-[#111] border border-[#333] text-gray-300"
                    >
                        {tech}
                    </span>
                ))}
            </div>
        </div>
    );
}