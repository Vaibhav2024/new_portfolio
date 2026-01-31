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
                    <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
                    <p className="text-lg text-muted-foreground leading-relaxed pt-4">
                        I am Vaibhav Ravindra Patil, a Full Stack Developer based in Pune, India.
                        I specialize in the MERN stack and have a passion for creating seamless digital experiences.
                        With a background in Computer Engineering, I merge technical expertise with design sensibility
                        to build applications that are both functional and visually stunning.
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
