"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
    };

    const stats = [
        { value: "4+", label: "Real-world AI & ML Projects" },
        { value: "3", label: "Internships & Industry Experience" },
        { value: "2y+", label: "Hands-on Python & Deep Learning" },
    ];

    return (
        <section id="hero" className="w-full min-h-[90vh] flex items-center pt-24 pb-16">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Left Column */}
                    <div className="lg:col-span-8 flex flex-col items-start xl:col-span-9">
                        <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-8xl font-serif text-ink tracking-tight leading-[1.1] mb-6 mt-4 whitespace-nowrap">
                            Shaktivel <span className="text-ink">Prabhakar</span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="font-mono text-base md:text-lg text-ink/70 mb-6 uppercase tracking-wider">
                            Aspiring Data Scientist &middot; AI Developer &middot; Python Enthusiast
                        </motion.p>

                        <motion.p variants={itemVariants} className="text-lg md:text-xl text-ink/80 max-w-2xl mb-10 leading-relaxed font-light">
                            I&apos;m a data science student passionate about building intelligent systems — from transformer-based models to scalable RAG pipelines. Currently deepening my skills in ML engineering, cloud computing, and databases while actively solving coding challenges.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
                            <a
                                href="#projects"
                                className="group flex items-center gap-2 bg-ink text-white px-6 py-3 border border-ink hover:bg-transparent hover:text-ink transition-all duration-300"
                            >
                                View Projects
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a
                                href="#contact"
                                className="flex items-center gap-2 bg-transparent text-ink px-6 py-3 border border-ink/20 hover:border-terracotta hover:text-terracotta transition-all duration-300"
                            >
                                Say Hello
                            </a>
                        </motion.div>
                    </div>

                    {/* Right Column - Stats */}
                    <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-4">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="w-full bg-white p-6 border border-ink/10 hover:border-terracotta/30 transition-colors group flex items-center gap-6"
                            >
                                <span className="text-4xl md:text-5xl font-serif text-terracotta w-20 shrink-0">
                                    {stat.value}
                                </span>
                                <span className="text-sm font-mono text-ink/70 group-hover:text-ink transition-colors">
                                    {stat.label}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
