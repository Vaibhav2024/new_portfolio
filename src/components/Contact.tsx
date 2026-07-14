"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Send, ArrowRight, Loader2 } from "lucide-react";

export const Contact = () => {
    const form = useRef<HTMLFormElement>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");
    const [fieldErrors, setFieldErrors] = useState<{name?: string, email?: string, message?: string}>({});

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        
        if (!value.trim() && name !== "linkedin") {
            setFieldErrors(prev => ({ ...prev, [name === "user_name" ? "name" : name === "user_email" ? "email" : "message"]: "This field is required." }));
        } else if (name === "user_email" && value.trim() && !validateEmail(value)) {
            setFieldErrors(prev => ({ ...prev, email: "Please enter a valid email address." }));
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        
        // Clear error when user starts typing valid input
        if (value.trim()) {
            const fieldName = name === "user_name" ? "name" : name === "user_email" ? "email" : "message";
            
            if (name === "user_email") {
                if (validateEmail(value)) {
                    setFieldErrors(prev => ({ ...prev, email: undefined }));
                }
            } else {
                setFieldErrors(prev => ({ ...prev, [fieldName]: undefined }));
            }
        }
        
        if (status === "error") {
            setStatus("idle");
            setErrorMsg("");
        }
    };

    const sendEmail = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg("");

        if (!form.current) return;

        const formData = new FormData(form.current);
        const name = formData.get("user_name") as string;
        const email = formData.get("user_email") as string;
        const linkedin = formData.get("linkedin") as string;
        const message = formData.get("message") as string;

        const newErrors: {name?: string, email?: string, message?: string} = {};
        let hasErrors = false;

        if (!name.trim()) { newErrors.name = "This field is required."; hasErrors = true; }
        if (!email.trim()) { newErrors.email = "This field is required."; hasErrors = true; }
        else if (!validateEmail(email)) { newErrors.email = "Please enter a valid email address."; hasErrors = true; }
        if (!message.trim()) { newErrors.message = "This field is required."; hasErrors = true; }

        if (hasErrors) {
            setFieldErrors(newErrors);
            return;
        }

        setIsSubmitting(true);

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, linkedin, message }),
            });

            if (!res.ok) {
                throw new Error("Failed to send message");
            }

            setStatus("success");
            setFieldErrors({});
            form.current.reset();
        } catch (error) {
            setStatus("error");
            setErrorMsg("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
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
                                    onBlur={handleBlur}
                                    onChange={handleChange}
                                    className={`flex h-12 w-full rounded-xl border ${fieldErrors.name ? 'border-red-500' : 'border-white/10'} bg-black/20 px-4 py-2 text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all`}
                                    placeholder="John Doe"
                                />
                                {fieldErrors.name && <p className="text-red-400 text-xs ml-1">{fieldErrors.name}</p>}
                            </div>
                            <div className="space-y-3">
                                <label htmlFor="user_email" className="text-sm font-medium text-slate-300 ml-1">Your Email</label>
                                <input
                                    required
                                    name="user_email"
                                    id="user_email"
                                    type="email"
                                    onBlur={handleBlur}
                                    onChange={handleChange}
                                    className={`flex h-12 w-full rounded-xl border ${fieldErrors.email ? 'border-red-500' : 'border-white/10'} bg-black/20 px-4 py-2 text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all`}
                                    placeholder="john@example.com"
                                />
                                {fieldErrors.email && <p className="text-red-400 text-xs ml-1">{fieldErrors.email}</p>}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label htmlFor="linkedin" className="text-sm font-medium text-slate-300 ml-1">LinkedIn Profile (Optional)</label>
                            <input
                                name="linkedin"
                                id="linkedin"
                                type="url"
                                className="flex h-12 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all"
                                placeholder="https://linkedin.com/in/johndoe"
                            />
                        </div>

                        <div className="space-y-3">
                            <label htmlFor="message" className="text-sm font-medium text-slate-300 ml-1">Message</label>
                            <textarea
                                required
                                name="message"
                                id="message"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                className={`flex min-h-[150px] w-full rounded-xl border ${fieldErrors.message ? 'border-red-500' : 'border-white/10'} bg-black/20 px-4 py-4 text-white placeholder:text-white/20 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all resize-none`}
                                placeholder="Tell me about your project..."
                            />
                            {fieldErrors.message && <p className="text-red-400 text-xs ml-1">{fieldErrors.message}</p>}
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
                            {status === "error" && errorMsg && (
                                <p className="text-red-400 text-sm">{errorMsg}</p>
                            )}
                        </div>
                    </form>
                </div>

                <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
                    <p>© 2026 Vaibhav Patil. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-white transition-colors">GitHub</a>
                    </div>
                </div>
            </div>
        </section>
    )
}

