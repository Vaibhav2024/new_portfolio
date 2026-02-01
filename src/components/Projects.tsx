"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const projects = [
    {
        title: "Urban Loom",
        subtitle: "Clothing E-Commerce Platform",
        description: "Developed a full-stack clothing e-commerce platform using the MERN stack with Tailwind CSS. Integrated Cloudinary and Multer for secure product image uploading. Designed scalable Mongoose schemas for users, products, cart, and orders. Integrated Stripe and Razorpay payment gateways.",
        tags: ["MERN", "Tailwind", "Redux", "Stripe", "Cloudinary", "Multer", "Razorpay", "Mongoose"],
        live: "https://urbanloom.vercel.app",
        repo: "https://github.com/Vaibhav2024/URBAN-LOOM---CLOTHING",
        gradient: "from-pink-500/20 to-rose-500/20",
        border: "group-hover:border-pink-500/50",
        colSpan: "lg:col-span-2"
    },
    {
        title: "WebProjexus",
        subtitle: "No-Code Website Builder",
        description: "Built a drag-and-drop no-code website builder using React.js and Tailwind CSS. Implemented dynamic UI components and live preview functionality. Integrated backend APIs using Node.js/Express.js and MongoDB. Improved performance by 35% through optimized state management.",
        tags: ["React", "Tailwind", "Node.js", "MongoDB", "Drag & Drop", "Express.js"],
        live: "https://webprojexus.vercel.app",
        repo: "https://github.com/Vaibhav2024",
        gradient: "from-indigo-500/20 to-blue-500/20",
        border: "group-hover:border-indigo-500/50",
        colSpan: "lg:col-span-1"
    },
    {
        title: "DSA Codelab",
        subtitle: "Interactive Coding Platform",
        description: "Built a platform for practicing DSA with real-time code execution. Integrated front-end (React.js) and back-end (Node.js) modules. Created animated algorithm visualizations using JavaScript. Used RabbitMQ for asynchronous task processing.",
        tags: ["React", "Node.js", "RabbitMQ", "Algorithm Animation", "JavaScript"],
        live: "https://github.com/Vaibhav2024",
        repo: "https://github.com/Vaibhav2024/DSA-Codelab",
        gradient: "from-emerald-500/20 to-teal-500/20",
        border: "group-hover:border-emerald-500/50",
        colSpan: "lg:col-span-1"
    }
];

export const Projects = () => {
    return (
        <section id="projects" className="py-32 bg-[#030712] relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container px-4 md:px-6 relative z-10">
                <motion.div
                    className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Selected Works</h2>
                        <p className="text-muted-foreground text-lg max-w-md border-l-2 border-white/10 pl-6">
                            Building digital products with a focus on aesthetics and performance.
                        </p>
                    </div>
                    <Button variant="ghost" className="text-muted-foreground hover:text-white group w-fit">
                        View GitHub <ArrowUpRight className="w-4 h-4 ml-2 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </Button>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            className={`group relative rounded-3xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition-colors duration-500 ${project.colSpan}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="relative z-10 p-8 h-full flex flex-col">
                                <div className="flex justify-between items-start mb-8">
                                    <div className="p-3 bg-black/40 rounded-full border border-white/5 backdrop-blur-md">
                                        <CodeIcon className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                                        <Link href={project.repo} target="_blank" className="p-2 bg-black/40 rounded-full hover:bg-white hover:text-black transition-colors border border-white/10">
                                            <Github className="w-4 h-4" />
                                        </Link>
                                        <Link href={project.live} target="_blank" className="p-2 bg-black/40 rounded-full hover:bg-white hover:text-black transition-colors border border-white/10">
                                            <ExternalLink className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>

                                <div className="mt-auto">
                                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:translate-x-2 transition-transform duration-300">{project.title}</h3>
                                    <p className="text-sm font-medium text-white/60 mb-4">{project.subtitle}</p>
                                    <p className="text-muted-foreground text-sm mb-6 line-clamp-2 md:line-clamp-none">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-xs text-white/70">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    {/* Placeholder for "More Projects" linking to Github */}
                    <div className="lg:col-span-1 rounded-3xl border border-dashed border-white/10 flex items-center justify-center p-8 text-center hover:border-white/20 transition-colors group cursor-pointer">
                        <Link href="https://github.com/Vaibhav2024" target="_blank" className="space-y-4">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                                <ArrowUpRight className="w-6 h-6 text-white/50 group-hover:text-white" />
                            </div>
                            <p className="text-muted-foreground group-hover:text-white transition-colors font-medium">View All Projects</p>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

const CodeIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
    </svg>
);
