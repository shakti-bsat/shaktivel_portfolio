"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Contact() {
    const links = [
        { name: "GitHub", href: "https://github.com" },
        { name: "LinkedIn", href: "https://linkedin.com" },
        { name: "Email: shaktivel.prabhakar@gmail.com", href: "mailto:shaktivel.prabhakar@gmail.com" },
        { name: "Download Resume", href: "/resume.pdf" },
    ];

    return (
        <section id="contact" className="w-full py-24 bg-white border-t border-ink/10">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24"
                >
                    {/* Left Column */}
                    <div className="flex flex-col">
                        <h2 className="text-5xl md:text-6xl font-serif text-ink tracking-tight mb-6">
                            Let&apos;s build <br className="hidden md:block" />
                            something.
                        </h2>
                        <p className="text-lg text-ink/70 font-light mb-12 max-w-sm leading-relaxed">
                            Open to full-time roles in Data Science, ML Engineering, and AI Development.
                        </p>

                        <div className="flex flex-col gap-4">
                            {links.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.href}
                                    target={link.href.startsWith("http") || link.href.endsWith(".pdf") ? "_blank" : undefined}
                                    rel={link.href.startsWith("http") || link.href.endsWith(".pdf") ? "noopener noreferrer" : undefined}
                                    className="group flex items-center justify-between py-4 border-b border-ink/10 hover:border-terracotta transition-colors max-w-sm"
                                >
                                    <span className="text-ink group-hover:text-terracotta transition-colors font-medium">
                                        {link.name}
                                    </span>
                                    <ArrowUpRight
                                        size={20}
                                        className="text-ink/40 group-hover:text-terracotta transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right Column - Form */}
                    <div className="bg-background/50 p-8 md:p-10 border border-ink/10">
                        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="name" className="text-xs font-mono uppercase tracking-widest text-ink/60">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    className="w-full bg-transparent border-b border-ink/20 py-3 px-0 text-ink focus:outline-none focus:border-terracotta transition-colors rounded-none"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="text-xs font-mono uppercase tracking-widest text-ink/60">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full bg-transparent border-b border-ink/20 py-3 px-0 text-ink focus:outline-none focus:border-terracotta transition-colors rounded-none"
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="message" className="text-xs font-mono uppercase tracking-widest text-ink/60">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full bg-transparent border-b border-ink/20 py-3 px-0 text-ink focus:outline-none focus:border-terracotta transition-colors resize-none rounded-none"
                                    placeholder="Hello, I'd like to talk about..."
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="mt-4 bg-ink text-white px-8 py-4 font-medium hover:bg-terracotta transition-colors duration-300 self-start"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
