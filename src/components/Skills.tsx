"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    SiReact, SiRedux, SiHtml5, SiCss3, SiTailwindcss, SiNodedotjs,
    SiMongodb, SiMysql, SiTypescript, SiJavascript,
    SiPython, SiGit, SiPostman, SiEclipseide, SiAppwrite
} from "react-icons/si";

const skills = [
    {
        category: "Frontend",
        items: [
            { name: "React.js", icon: SiReact },
            { name: "Redux", icon: SiRedux },
            { name: "HTML5", icon: SiHtml5 },
            { name: "CSS3", icon: SiCss3 },
            { name: "Tailwind CSS", icon: SiTailwindcss },
            { name: "GSAP", icon: SiJavascript },
            { name: "Responsive Design", icon: SiCss3 },
        ]
    },
    {
        category: "Backend",
        items: [
            { name: "Node.js", icon: SiNodedotjs },
            { name: "Express.js", icon: SiNodedotjs },
            { name: "Appwrite", icon: SiAppwrite },
            { name: "REST APIs", icon: SiJavascript },
            { name: "MVC Arch", icon: SiNodedotjs },
        ]
    },
    {
        category: "Languages",
        items: [
            { name: "JavaScript (ES6+)", icon: SiJavascript },
            { name: "TypeScript", icon: SiTypescript },
            { name: "Python", icon: SiPython },
        ]
    },
    {
        category: "Databases",
        items: [
            { name: "MongoDB", icon: SiMongodb },
            { name: "MySQL", icon: SiMysql },
            { name: "Mongoose", icon: SiMongodb },
        ]
    },
    {
        category: "Tools",
        items: [
            { name: "Git", icon: SiGit },
            { name: "GitHub", icon: SiGit },
            { name: "VS Code", icon: SiEclipseide },
            { name: "Postman", icon: SiPostman },
            { name: "Eclipse", icon: SiEclipseide },
        ]
    }
];

export const Skills = () => {
    const [activeTab, setActiveTab] = useState("Frontend");

    return (
        <section id="skills" className="py-32 bg-[#030712] relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container px-4 md:px-6 relative z-10">
                <div className="mb-16 text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">Technical Arsenal</h2>
                    <p className="text-muted-foreground text-lg">
                        I specialize in a comprehensive stack of modern technologies.
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {skills.map((category) => (
                        <button
                            key={category.category}
                            onClick={() => setActiveTab(category.category)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === category.category
                                    ? "bg-white text-black shadow-lg shadow-white/20 scale-105"
                                    : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"
                                }`}
                        >
                            {category.category}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="min-h-[300px]">
                    <AnimatePresence mode="wait">
                        {skills.map((category) => (
                            activeTab === category.category && (
                                <motion.div
                                    key={category.category}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
                                >
                                    {category.items.map((skill) => (
                                        <div
                                            key={skill.name}
                                            className="group flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                                        >
                                            <div className="p-4 rounded-full bg-black/40 mb-4 group-hover:scale-110 transition-transform duration-300 ring-1 ring-white/10 group-hover:ring-white/30">
                                                <skill.icon className="w-8 h-8 text-slate-300 group-hover:text-white transition-colors" />
                                            </div>
                                            <span className="text-base font-semibold text-slate-200 group-hover:text-white">{skill.name}</span>
                                        </div>
                                    ))}
                                </motion.div>
                            )
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};
