"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const projects = [
    {
        title: "Urban Loom",
        subtitle: "Clothing E-Commerce Platform",
        description: "Developed a full-stack clothing e-commerce platform using the MERN stack with Tailwind CSS. Integrated Cloudinary and Multer for secure product image uploading. Designed scalable Mongoose schemas for users, products, cart, and orders. Integrated Stripe and Razorpay payment gateways.",
        tags: ["MERN Stack", "Tailwind CSS", "Redux", "Stripe", "Cloudinary"],
        live: "https://urbanloom.vercel.app",
        repo: "https://github.com/Vaibhav2024",
        image: "bg-gradient-to-br from-pink-500 to-rose-500"
    },
    {
        title: "WebProjexus",
        subtitle: "No-Code Website Builder",
        description: "Built a drag-and-drop no-code website builder using React.js and Tailwind CSS. Implemented dynamic UI components and live preview functionality. Improved performance by 35% through optimized state management.",
        tags: ["React.js", "Tailwind CSS", "Node.js", "MongoDB", "Drag & Drop"],
        live: "https://webprojexus.vercel.app",
        repo: "https://github.com/Vaibhav2024",
        image: "bg-gradient-to-br from-indigo-500 to-blue-500"
    },
    {
        title: "DSA Codelab",
        subtitle: "Interactive Coding Platform",
        description: "Built a platform for practicing DSA with real-time code execution. Integrated front-end (React.js) and back-end (Node.js) modules. Created animated algorithm visualizations using JavaScript. Used RabbitMQ for asynchronous task processing.",
        tags: ["React.js", "Node.js", "RabbitMQ", "Algorithm Animation"],
        live: "https://github.com/Vaibhav2024",
        repo: "https://github.com/Vaibhav2024",
        image: "bg-gradient-to-br from-emerald-500 to-teal-500"
    }
];

export const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-muted/20">
            <div className="container px-4 md:px-6">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mt-2" />
                    <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                        A selection of projects that demonstrate my ability to solve complex problems and build scalable products.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            className="group bg-card border border-border/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className={`h-48 w-full ${project.image} relative flex items-center justify-center`}>
                                <Code className="text-white w-12 h-12 opacity-50" />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                <div className="mb-4">
                                    <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                                    <p className="text-sm font-medium text-primary/80 mb-3">{project.subtitle}</p>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-medium">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-3 pt-2 border-t border-border/50">
                                    <Button variant="default" size="sm" className="w-full" asChild>
                                        <Link href={project.live} target="_blank">
                                            <span className="flex items-center gap-2">
                                                <ExternalLink className="w-4 h-4" /> Live Demo
                                            </span>
                                        </Link>
                                    </Button>
                                    <Button variant="outline" size="sm" className="w-full" asChild>
                                        <Link href={project.repo} target="_blank">
                                            <span className="flex items-center gap-2">
                                                <Github className="w-4 h-4" /> Code
                                            </span>
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
