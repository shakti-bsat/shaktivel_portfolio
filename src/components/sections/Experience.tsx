"use client";

import { motion } from "framer-motion";

export function Experience() {
    const experiences = [
        {
            date: "Nov 2024 \u2013 Jan 2025",
            role: "Frontend / UI Developer Intern",
            company: "Altruisty \u00b7 Chennai, Tamil Nadu (Hybrid)",
            description: "Designed and built a professional admin dashboard UI. Replicated a full e-commerce platform interface with cart flow and responsive design. Integrated frontend components with backend APIs using JavaScript, HTML, and CSS.",
        },
        {
            date: "2024",
            role: "Artificial Intelligence Intern",
            company: "1M1B \u2013 1 Million for 1 Billion",
            description: "Designed Medi-Mate, an AI healthcare assistant for prescription interpretation. Built an end-to-end RAG system with OCR extraction, semantic search, and LLM verification. Deployed on Streamlit with Pinecone vector DB and MongoDB user management.",
        },
        {
            date: "2024",
            role: "AI / Chatbot Developer Intern",
            company: "Sri Sairam Institute of Technology \u2013 Incubation Center \u00b7 Chennai",
            description: "Architected an institutional RAG chatbot \u2014 full NLP pipeline from web scraping to context-aware response generation. Used transformer-based embeddings for semantic search and optimized prompt engineering to minimize hallucinations.",
        },
    ];

    return (
        <section id="experience" className="w-full py-24 bg-white border-y border-ink/10">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <div className="flex items-center gap-6">
                        <h2 className="text-3xl md:text-4xl font-serif text-ink">Experience</h2>
                        <div className="h-px bg-ink/20 flex-grow max-w-sm"></div>
                    </div>
                </motion.div>

                <div className="relative border-l border-ink/10 ml-3 md:ml-4">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="mb-12 last:mb-0 pl-8 md:pl-12 relative"
                        >
                            {/* Timeline Dot */}
                            <span className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-terracotta border-2 border-white" />

                            <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2 gap-2">
                                <h3 className="text-xl font-serif text-ink">{exp.role}</h3>
                                <span className="text-sm font-mono text-terracotta shrink-0">{exp.date}</span>
                            </div>

                            <h4 className="text-md font-mono text-ink/70 mb-4">{exp.company}</h4>

                            <p className="text-ink/80 leading-relaxed font-light">
                                {exp.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
