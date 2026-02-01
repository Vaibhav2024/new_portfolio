"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Send, ArrowRight, Loader2 } from "lucide-react";
import emailjs from '@emailjs/browser';

export const Contact = () => {
    const form = useRef<HTMLFormElement>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.current) return;
        setIsSubmitting(true);

        const SERVICE_ID = "service_vkxlkoj";
        const TEMPLATE_ID = "template_qix0ea1";
        const PUBLIC_KEY = "BobAMznmErItEaOb9";

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                setIsSubmitting(false);
                setStatus("success");
                form.current?.reset();
            }, (error) => {
                setIsSubmitting(false);
                setStatus("error");
            });
    };

    return (
        <section id="contact" className="py-32 bg-[#030712]">
            <div className="container px-4 md:px-6 max-w-4xl mx-auto">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">Let's work together</h2>
                    <p className="text-xl text-muted-foreground">
                        Have a project in mind? I'd love to help you build it.
                    </p>
                </motion.div>

                <div className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-md">
                    <form ref={form} onSubmit={sendEmail} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label htmlFor="user_name" className="text-sm font-medium text-slate-300 ml-1">Your Name</label>
                                <input
                                    required
                                    name="user_name"
                                    id="user_name"
                                    type="text"
                                    className="flex h-12 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-3">
                                <label htmlFor="user_email" className="text-sm font-medium text-slate-300 ml-1">Your Email</label>
                                <input
                                    required
                                    name="user_email"
                                    id="user_email"
                                    type="email"
                                    className="flex h-12 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label htmlFor="message" className="text-sm font-medium text-slate-300 ml-1">Message</label>
                            <textarea
                                required
                                name="message"
                                id="message"
                                className="flex min-h-[150px] w-full rounded-xl border border-white/10 bg-black/20 px-4 py-4 text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all resize-none"
                                placeholder="Tell me about your project..."
                            />
                        </div>

                        <div className="flex flex-col items-center gap-4">
                            <Button
                                type="submit"
                                className="w-full md:w-auto md:min-w-[200px] h-12 rounded-full bg-white text-black hover:bg-slate-200 transition-all font-semibold text-base"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                                    </>
                                ) : (
                                    <>
                                        Send Message <ArrowRight className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </Button>

                            {status === "success" && (
                                <p className="text-green-400 text-sm">Message sent successfully!</p>
                            )}
                            {status === "error" && (
                                <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>
                            )}
                        </div>
                    </form>
                </div>

                <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
                    <p>© 2026 Vaibhav Patil. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-white transition-colors">GitHub</a>
                    </div>
                </div>
            </div>
        </section>
    )
}
