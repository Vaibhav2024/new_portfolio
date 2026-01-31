"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Download, FileText, Github, Linkedin } from "lucide-react"; // FileText for Resume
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
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const openResume = () => {
        // Open resume in new tab. Assuming file will be at /resume.pdf
        window.open("/Vaibhav_Patil_Resume.pdf", "_blank");
    };

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
                scrolled ? "bg-background/80 backdrop-blur-md border-border/40 shadow-sm" : "bg-transparent py-4"
            )}
        >
            <div className="container mx-auto px-4 md:px-8 flex items-center justify-between h-16">
                {/* Logo */}
                <Link href="/" className="text-xl font-bold tracking-tighter hover:opacity-80 transition-opacity">
                    Vaibhav<span className="text-primary/60">.dev</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}

                    <div className="flex items-center gap-2 ml-4 mr-2">
                        <Button variant="ghost" size="icon" asChild className="rounded-full">
                            <Link href="https://github.com/Vaibhav2024" target="_blank">
                                <Github className="w-5 h-5" />
                            </Link>
                        </Button>
                        <Button variant="ghost" size="icon" asChild className="rounded-full">
                            <Link href="https://linkedin.com/in/vaibhavpatil36" target="_blank">
                                <Linkedin className="w-5 h-5" />
                            </Link>
                        </Button>
                    </div>

                    <Button variant="outline" size="sm" onClick={openResume} className="gap-2">
                        <FileText className="w-4 h-4" />
                        Resume
                    </Button>

                    <Button size="sm" asChild className="hidden lg:flex">
                        <Link href="#contact">Hire Me</Link>
                    </Button>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-foreground"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-border overflow-hidden"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-base font-medium py-2 border-b border-border/50 last:border-0"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="flex gap-2 mt-4">
                                <Button variant="outline" className="w-full gap-2" onClick={openResume}>
                                    <FileText className="w-4 h-4" /> Resume
                                </Button>
                                <Button className="w-full" onClick={() => setIsOpen(false)}>
                                    <Link href="#contact">Hire Me</Link>
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};
