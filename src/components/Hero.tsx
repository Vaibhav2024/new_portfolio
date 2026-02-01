"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

export const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#030712] pt-20">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)] pointer-events-none" />

            <div className="container relative z-10 px-4 md:px-6">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">

                    {/* Text Content */}
                    <motion.div
                        className="flex-1 text-center lg:text-left space-y-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-sm font-medium mx-auto lg:mx-0"
                        >
                            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                            Available for new projects
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1]">
                            Crafting <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                                Digital Gravity
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-400 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                            I am <span className="text-white font-medium">Vaibhav Patil</span>. I build immersive, high-performance web applications that defy expectations.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <Button size="lg" className="rounded-full px-8 text-base bg-white text-black hover:bg-slate-200 transition-colors duration-300 min-w-[160px]" asChild>
                                <Link href="#projects">
                                    View Work
                                </Link>
                            </Button>
                            <Button variant="outline" size="lg" className="rounded-full px-8 text-base border-white/20 text-white hover:bg-white/10 hover:text-white transition-all duration-300 min-w-[160px]" asChild>
                                <Link href="#contact">
                                    Contact Me
                                </Link>
                            </Button>
                        </div>

                        <div className="flex items-center justify-center lg:justify-start gap-6 pt-4">
                            <a href="https://github.com/Vaibhav2024" target="_blank" className="text-slate-500 hover:text-white transition-colors">
                                <Github className="w-6 h-6" />
                            </a>
                            <a href="https://linkedin.com/in/vaibhavpatil36" target="_blank" className="text-slate-500 hover:text-white transition-colors">
                                <Linkedin className="w-6 h-6" />
                            </a>
                        </div>
                    </motion.div>

                    {/* Hero Visual - Code Terminal */}
                    <motion.div
                        className="flex-1 w-full max-w-[600px] relative hidden lg:block"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="relative rounded-xl bg-[#0f172a]/80 border border-slate-800 backdrop-blur-sm p-4 shadow-2xl overflow-hidden group hover:border-slate-700 transition-colors">
                            {/* Terminal Header */}
                            <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                <div className="text-xs text-slate-500 ml-2 font-mono">vaibhav.tsx</div>
                            </div>

                            {/* Code Content */}
                            <motion.div
                                className="font-mono text-sm md:text-base leading-relaxed overflow-hidden"
                                initial="hidden"
                                animate="visible"
                                variants={{
                                    visible: { transition: { staggerChildren: 0.4, delayChildren: 0.5 } }
                                }}
                            >
                                <div className="space-y-1">
                                    {[
                                        (
                                            <div className="flex whitespace-nowrap overflow-hidden">
                                                <span className="text-purple-400 mr-2">const</span>
                                                <span className="text-yellow-200">Developer</span>
                                                <span className="text-slate-400 mx-2">=</span>
                                                <span className="text-slate-400">{"{"}</span>
                                            </div>
                                        ),
                                        (
                                            <div className="pl-4 flex whitespace-nowrap overflow-hidden">
                                                <span className="text-sky-300">name</span>
                                                <span className="text-slate-400">:</span>
                                                <span className="text-emerald-300 ml-2">"Vaibhav Patil"</span>,
                                            </div>
                                        ),
                                        (
                                            <div className="pl-4 flex whitespace-nowrap overflow-hidden">
                                                <span className="text-sky-300">role</span>
                                                <span className="text-slate-400">:</span>
                                                <span className="text-emerald-300 ml-2">"Full Stack Engineer"</span>,
                                            </div>
                                        ),
                                        (
                                            <div className="pl-4 flex whitespace-nowrap overflow-hidden">
                                                <span className="text-sky-300">skills</span>
                                                <span className="text-slate-400">:</span>
                                                <span className="text-slate-400 ml-2">{"["}</span>
                                                <span className="text-emerald-300">"React"</span>,
                                                <span className="text-emerald-300 ml-1">"Node"</span>,
                                                <span className="text-emerald-300 ml-1">"Next.js"</span>
                                                <span className="text-slate-400">{"]"}</span>,
                                            </div>
                                        ),
                                        (
                                            <div className="pl-4 whitespace-nowrap overflow-hidden">
                                                <span className="text-sky-300">hardWorker</span>
                                                <span className="text-slate-400">:</span>
                                                <span className="text-purple-400 ml-2">true</span>,
                                            </div>
                                        ),
                                        (
                                            <div className="pl-4 whitespace-nowrap overflow-hidden">
                                                <span className="text-sky-300">problemSolver</span>
                                                <span className="text-slate-400">:</span>
                                                <span className="text-purple-400 ml-2">true</span>,
                                            </div>
                                        ),
                                        (
                                            <div className="pl-4 whitespace-nowrap overflow-hidden">
                                                <span className="text-blue-400 italic">// Hire for excellence</span>
                                            </div>
                                        ),
                                        (
                                            <div className="pl-4 flex whitespace-nowrap overflow-hidden">
                                                <span className="text-sky-300">hire</span>
                                                <span className="text-slate-400">:</span>
                                                <span className="text-purple-400 ml-2">function</span>
                                                <span className="text-slate-400">() {"{"}</span>
                                            </div>
                                        ),
                                        (
                                            <div className="pl-8 flex whitespace-nowrap overflow-hidden">
                                                <span className="text-purple-400">return</span>
                                                <span className="text-emerald-300 ml-2">"Let's build the future!"</span>
                                            </div>
                                        ),
                                        (
                                            <div className="pl-4 whitespace-nowrap overflow-hidden">
                                                <span className="text-slate-400">{"}"}</span>
                                            </div>
                                        ),
                                        (
                                            <div className="whitespace-nowrap overflow-hidden">
                                                <span className="text-slate-400">{"}"}</span>
                                            </div>
                                        )
                                    ].map((line, index) => (
                                        <motion.div
                                            key={index}
                                            variants={{
                                                hidden: { width: 0, opacity: 0 },
                                                visible: { width: "100%", opacity: 1 }
                                            }}
                                            transition={{ duration: 2.0, ease: "easeOut" }}
                                            className="whitespace-nowrap overflow-hidden"
                                        >
                                            {line}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Glowing effect behind */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/20 blur-[50px] pointer-events-none" />
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/20 blur-[50px] pointer-events-none" />
                        </div>
                    </motion.div>

                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
            >
                <span className="text-sm uppercase tracking-widest font-light">Scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <ArrowRight className="w-4 h-4 rotate-90" />
                </motion.div>
            </motion.div>

        </section>
    )
}
