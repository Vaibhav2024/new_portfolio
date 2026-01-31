"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Mail, Github, Linkedin } from "lucide-react";

export const Hero = () => {
    const openResume = () => {
        window.open("/Vaibhav_Patil_Resume.pdf", "_blank");
    };

    return (
        <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-background pt-16">
            {/* Background Gradients */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
            <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />

            <div className="container px-4 md:px-6 relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
                <motion.div
                    className="flex-1 text-center md:text-left space-y-6"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="inline-block px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4 border border-border/50">
                        Available for Hire
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter">
                        Hi, I'm <br className="md:hidden" />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
                            Vaibhav Patil
                        </span>
                    </h1>

                    <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground">
                        Full Stack Developer | <span className="text-foreground">MERN Stack Engineer</span>
                    </h2>

                    <p className="text-lg text-muted-foreground max-w-[600px] mx-auto md:mx-0 leading-relaxed">
                        I craft accessible, pixel-perfect, and performant web experiences.
                        Passionate about building scalable solutions and premium user interfaces using modern technologies.
                    </p>

                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
                        <Button size="lg" className="group" asChild>
                            <Link href="#projects">
                                <span className="flex items-center gap-2">
                                    View Projects <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </span>
                            </Link>
                        </Button>

                        <Button variant="outline" size="lg" onClick={openResume} className="group">
                            <span className="flex items-center gap-2">
                                <FileText className="w-4 h-4" /> View Resume
                            </span>
                        </Button>

                        <Button variant="ghost" size="lg" asChild>
                            <Link href="#contact">
                                <span className="flex items-center gap-2">
                                    <Mail className="w-4 h-4" /> Contact Me
                                </span>
                            </Link>
                        </Button>
                    </div>
                </motion.div>

                {/* Hero Image Section */}
                <motion.div
                    className="flex-1 relative max-w-[450px] w-full aspect-square flex items-center justify-center py-8"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {/* Decorative Elements around image */}
                    <div className="absolute inset-0 w-full h-full border border-primary/20 rounded-full animate-spin-slow scale-110"></div>

                    <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-primary/20 shadow-2xl z-10 bg-muted">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/my_profile_photo.jpeg"
                            alt="Vaibhav Patil"
                            className="object-cover object-top w-full h-full hover:scale-110 transition-transform duration-700"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
