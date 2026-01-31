"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const education = [
    {
        degree: "B.E. Computer Engineering",
        school: "Dr. Babasaheb Ambedkar Technological University",
        year: "Oct 2022 – June 2025",
        score: "CGPA: 7.4"
    },
    {
        degree: "Diploma in Computer Engineering",
        school: "G.M.C. Polytechnic, Shahada",
        year: "Nov 2019 – July 2022",
        score: "Percentage: 84%"
    }
];

const certifications = [
    {
        title: "Python with Data Structures and Algorithms Bootcamp",
        issuer: "University of Michigan",
    },
    {
        title: "Complete Web Development Course",
        issuer: "Hitesh Choudhary",
    },
    {
        title: "The Complete Full-Stack Web Development Bootcamp",
        issuer: "Dr. Angela Yu",
    }
];

export const Education = () => {
    return (
        <section id="education" className="py-20 bg-background">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                    {/* Education Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-3 rounded-full bg-primary/10 text-primary">
                                <GraduationCap className="w-6 h-6" />
                            </div>
                            <h2 className="text-3xl font-bold">Education</h2>
                        </div>

                        <div className="space-y-8 relative pl-6 border-l-2 border-border/50">
                            {education.map((item, index) => (
                                <div key={index} className="relative">
                                    <span className="absolute -left-[29px] top-1 w-4 h-4 rounded-full bg-background border-4 border-primary" />
                                    <h3 className="text-xl font-bold">{item.degree}</h3>
                                    <p className="text-primary font-medium">{item.school}</p>
                                    <div className="text-muted-foreground text-sm flex gap-4 mt-1">
                                        <span>{item.year}</span>
                                        <span>•</span>
                                        <span>{item.score}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Certifications Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-3 rounded-full bg-primary/10 text-primary">
                                <Award className="w-6 h-6" />
                            </div>
                            <h2 className="text-3xl font-bold">Certifications</h2>
                        </div>

                        <div className="grid gap-4">
                            {certifications.map((cert, index) => (
                                <div key={index} className="p-4 rounded-xl border border-border/50 bg-card hover:bg-muted/50 transition-colors flex items-center justify-between group">
                                    <div>
                                        <h3 className="font-bold group-hover:text-primary transition-colors">{cert.title}</h3>
                                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                                    </div>
                                    <Award className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
