"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const shakeAnimation = {
    hover: {
        rotate: [0, -5, 5, -5, 5, 0],
        transition: { duration: 0.2 },
    },
};

const skills = {
    "Front-end": [
        { name: "HTML", icon: "/html5.svg" },
        { name: "CSS", icon: "/css3.svg" },
        { name: "Javascript", icon: "/js.svg" },
        { name: "Typescript", icon: "/typescript.svg" },
        { name: "React", icon: "/react.svg" },
        { name: "Material UI", icon: "/materialui.svg" },
        { name: "Tailwind CSS", icon: "/tailwind.svg" },
        { name: "Flutter", icon: "/Flutter.svg" },
    ],
    "Back-end": [
        { name: "Node.js", icon: "/nodejs.svg" },
        { name: "Next.js", icon: "/nextjs.svg" },
        { name: "Express", icon: "/express.svg" },
        { name: "Java", icon: "/java.svg" },
        { name: "Spring Boot", icon: "/spring.svg" },
        { name: "Dart", icon: "/dart.svg" },
    ],
    Database: [
        { name: "MySQL", icon: "/mysql.svg" },
        { name: "MongoDB", icon: "/mongodb.svg" },
    ],
    "DevOps & Tools": [
        { name: "Docker", icon: "/docker.svg" },
        { name: "Git", icon: "/git.svg" },
        { name: "GitLab", icon: "/gitlab.svg" },
        { name: "GitHub", icon: "/github.svg" },
        { name: "Postman", icon: "/postman.svg" },
        { name: "AWS", icon: "/aws.svg" },
    ],
};

export default function Skills() {
    return (
        <section className="min-h-[100dvh] flex flex-col bg-white m-8 items-center justify-center">
            <motion.h1
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                className="mb-16 text-5xl md:text-5xl font-bold bg-gradient-to-r
                  from-[#9a9a9a]
                  to-[#5e5e5e]
                  bg-clip-text text-transparent">
                Skills
            </motion.h1>
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                className="w-full max-w-5xl flex flex-col gap-12">
                {Object.entries(skills).map(([category, items]) => (
                    <div key={category}>
                        {/* Category Title */}
                        <h3
                            className="text-xl font-bold mb-6 inline-block
                               bg-gradient-to-r from-[#9a9a9a] to-[#5e5e5e]
                               bg-clip-text text-transparent">
                            {category}
                        </h3>

                        {/* Icons */}
                        <div className="flex flex-wrap gap-8">
                            {items.map((skill) => (
                                <motion.div
                                    key={skill.name}
                                    variants={shakeAnimation}
                                    whileHover="hover"
                                    className="flex flex-col items-center gap-1 cursor-pointer"
                                >
                                    <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-white border border-white">
                                        <Image
                                            src={skill.icon}
                                            alt={skill.name}
                                            width={36}
                                            height={36}
                                        />
                                    </div>

                                    <span className="text-sm text-gray-400">
                                        {skill.name}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}
            </motion.div>
        </section>
    )
}