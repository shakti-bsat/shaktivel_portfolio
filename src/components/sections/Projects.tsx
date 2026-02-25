"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Projects() {
    const projects = [
        {
            category: "Deep Learning",
            title: "Retinal Disease Detection System",
            description: "Deep learning model for detecting diabetic retinopathy from retinal scans using CNN and Transformer architectures. Applied circular retina extraction, background masking, and class imbalance handling on the APTOS & EyePACS dataset.",
            stack: ["Python", "TensorFlow", "CNN", "Transformers", "OpenCV"],
        },
        {
            category: "RAG / NLP",
            title: "Sairam Incubation AI Chatbot",
            description: "End-to-end RAG chatbot using embeddings and semantic search. Built the full pipeline — web scraping, chunking, vector storage, retrieval, and answer generation — for an institutional knowledge base.",
            stack: ["Python", "RAG", "Transformers", "Vector DB", "Scrapy"],
        },
        {
            category: "Full Stack",
            title: "Python-Based Calendar Application",
            description: "Dynamic weekly calendar app built with Gradio and SQLite. Supports event creation, editing, deletion, and scheduling with a FullCalendar-style interactive interface.",
            stack: ["Python", "Gradio", "SQLite"],
        },
        {
            category: "Data Engineering",
            title: "Web Scraper & Site Analyzer",
            description: "Scrapy-based web scraping system for structured data extraction, cleaning, and processing — built specifically for AI model integration pipelines.",
            stack: ["Python", "Scrapy", "Data Cleaning", "NLP"],
        },
        {
            category: "Machine Learning",
            title: "E-Commerce Recommendation Engine",
            description: "Placeholder description for a collaborative filtering recommendation engine. Will be updated with actual project details later.",
            stack: ["Python", "scikit-learn", "Pandas"],
        },
        {
            category: "Data Science",
            title: "Customer Churn Prediction Model",
            description: "Placeholder description for a classification model predicting customer retention. Will be updated with actual project details later.",
            stack: ["Python", "XGBoost", "Data Visualization"],
        },
        {
            category: "Finance / ML",
            title: "Credit Risk Analyzer",
            description: "Placeholder description for a financial risk assessment tool using ensemble methods. Will be updated with actual project details later.",
            stack: ["Python", "LightGBM", "Streamlit"],
        },
        {
            category: "NLP",
            title: "Automated Sentiment Sentinel",
            description: "Placeholder description for a real-time social media sentiment tracking dashboard. Will be updated with actual project details later.",
            stack: ["Python", "HuggingFace", "FastAPI"],
        },
    ];

    return (
        <section id="projects" className="w-full py-24 bg-background">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <div className="flex items-center gap-6">
                        <h2 className="text-3xl md:text-4xl font-serif text-ink">Projects</h2>
                        <div className="h-px bg-ink/20 flex-grow max-w-sm"></div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink/10 border border-ink/10">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-background p-8 lg:p-12 group hover:bg-ink/[0.02] transition-colors relative"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <span className="text-xs font-mono tracking-widest text-terracotta uppercase">
                                    {project.category}
                                </span>
                                <ArrowUpRight
                                    size={24}
                                    className="text-ink/30 transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-terracotta transition-all duration-300"
                                />
                            </div>

                            <h3 className="text-2xl font-serif text-ink mb-4 group-hover:text-terracotta transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-ink/70 leading-relaxed mb-8 font-light max-w-md">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.stack.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="text-xs font-mono text-ink/60 border border-ink/10 px-3 py-1 bg-white"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
