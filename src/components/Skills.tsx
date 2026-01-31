"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    SiReact, SiRedux, SiHtml5, SiCss3, SiTailwindcss, SiNodedotjs,
    SiMongodb, SiMysql, SiTypescript, SiJavascript,
    SiPython, SiGit, SiPostman, SiEclipseide, SiAppwrite
} from "react-icons/si";

const skills = [
    {
        category: "Languages",
        items: [
            { name: "JavaScript (ES6+)", icon: SiJavascript, color: "text-yellow-400" },
            { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
            { name: "Python", icon: SiPython, color: "text-yellow-500" },
        ]
    },
    {
        category: "Frontend",
        items: [
            { name: "React.js", icon: SiReact, color: "text-blue-400" },
            { name: "Redux", icon: SiRedux, color: "text-purple-500" },
            { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" },
            { name: "HTML5", icon: SiHtml5, color: "text-orange-500" },
            { name: "CSS3", icon: SiCss3, color: "text-blue-500" },
        ]
    },
    {
        category: "Backend & Databases",
        items: [
            { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
            { name: "Express.js", icon: SiNodedotjs, color: "text-gray-400" },
            { name: "Appwrite", icon: SiAppwrite, color: "text-pink-500" },
            { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },
            { name: "MySQL", icon: SiMysql, color: "text-blue-500" },
        ]
    },
    {
        category: "Tools & Concepts",
        items: [
            { name: "Git & GitHub", icon: SiGit, color: "text-orange-600" },
            { name: "Postman", icon: SiPostman, color: "text-orange-500" },
            { name: "VS Code", icon: SiEclipseide, color: "text-blue-500" }, // Using general IDE icon or VS code specific if avail
            { name: "REST APIs", icon: SiJavascript, color: "text-green-400" },
            { name: "MVC Arch", icon: SiJavascript, color: "text-gray-500" },
        ]
    }
];

export const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-background">
            <div className="container px-4 md:px-6">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold">Technical Skills</h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mt-2" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((category, catIndex) => (
                        <motion.div
                            key={category.category}
                            className="bg-card border border-border/50 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: catIndex * 0.1 }}
                        >
                            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 border-b border-border/40 pb-2">
                                {category.category}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {category.items.map((skill, index) => (
                                    <div
                                        key={skill.name}
                                        className="flex items-center gap-2 bg-secondary/50 px-3 py-2 rounded-lg text-sm font-medium hover:bg-secondary transition-colors w-full"
                                    >
                                        <skill.icon className={`w-5 h-5 ${skill.color}`} />
                                        {skill.name}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
