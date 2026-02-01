"use client";

import React from "react";
import { motion } from "framer-motion";

export const About = () => {
    return (
        <section id="about" className="py-20 bg-muted/30">
            <div className="container px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl mx-auto text-center space-y-4"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Professional Summary</h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
                    <p className="text-lg text-slate-300 leading-relaxed pt-4">
                        Full Stack Developer (Fresher) with hands-on experience in the MERN stack and strong knowledge of
                        JavaScript, TypeScript, Python, REST APIs, React.js, Redux, Node.js, Express.js, Appwrite, MongoDB,
                        and modern web development practices. Skilled in building responsive, scalable applications through
                        academic and personal projects. Strong in API integration, front-end and backend development,
                        database design, debugging, and clean code. Seeking an opportunity to contribute to real-world
                        software engineering roles.
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
