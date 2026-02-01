"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, FileText, Github, Linkedin, Code2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const openResume = () => {
        window.open("/Vaibhav_Patil_Resume.pdf", "_blank");
    };

    return (
        <>
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4 transition-all duration-300",
                    scrolled ? "pt-2" : "pt-6"
                )}
            >
                <div className={cn(
                    "flex items-center justify-between transition-all duration-300 rounded-full border border-white/10 px-6 backdrop-blur-md",
                    scrolled
                        ? "w-full max-w-7xl py-3 bg-black/60 shadow-lg shadow-primary/5"
                        : "w-full max-w-[90%] py-4 bg-transparent border-transparent"
                )}>
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                            <Code2 className="w-5 h-5" />
                        </div>
                        <span className="text-lg font-bold tracking-tight">
                            Vaibhav<span className="text-primary">.dev</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        <div className="flex items-center gap-1 bg-secondary/50 rounded-full p-1 border border-white/5 mr-4 backdrop-blur-sm">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:bg-white/5 rounded-full"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        <div className="flex items-center gap-2 pl-4 border-l border-white/10">
                            <a
                                href="https://github.com/Vaibhav2024"
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <Github className="w-5 h-5" />
                            </a>
                            <a
                                href="https://linkedin.com/in/vaibhavpatil36"
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <Linkedin className="w-5 h-5" />
                            </a>

                            <Button
                                variant="default"
                                size="sm"
                                onClick={openResume}
                                className="ml-2 rounded-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_15px_-3px_rgba(56,189,248,0.3)] hover:shadow-[0_0_20px_-3px_rgba(56,189,248,0.5)] transition-all duration-300"
                            >
                                <FileText className="w-4 h-4" />
                                <span className="hidden lg:inline">Resume</span>
                            </Button>
                        </div>
                    </nav>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2 text-foreground hover:bg-white/10 rounded-full transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-x-4 top-24 z-40 p-4 rounded-2xl bg-card border border-border shadow-2xl md:hidden"
                    >
                        <div className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="flex items-center p-3 rounded-xl hover:bg-secondary/50 transition-colors bg-secondary/20"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <span className="font-medium">{link.name}</span>
                                </Link>
                            ))}
                            <Button className="w-full mt-2 rounded-xl" onClick={openResume}>
                                <FileText className="w-4 h-4 mr-2" /> View Resume
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
