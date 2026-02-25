"use client";

import { motion } from "framer-motion";

export function Skills() {
    const skills = [
        "Python",
        "Machine Learning",
        "Deep Learning",
        "TensorFlow / Keras",
        "Transformers & Embeddings",
        "RAG Architecture",
        "SQL & SQLite",
        "Scrapy / Web Scraping",
        "Streamlit",
        "Pinecone / Vector DBs",
        "LLM Fine-Tuning (LoRA)",
        "MongoDB",
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
        <section id="about" className="w-full py-24 bg-white border-y border-ink/10">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <div className="flex items-center gap-6 mb-8">
                        <h2 className="text-3xl md:text-4xl font-serif text-ink">Skills & Tools</h2>
                        <div className="h-px bg-ink/20 flex-grow max-w-sm"></div>
                    </div>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 mb-16"
                >
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="flex items-center gap-3 py-3 border-b border-ink/5"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
                            <span className="text-ink/80 text-lg">{skill}</span>
                        </motion.div>
                    ))}
                </motion.div>


            </div>
        </section>
    );
}
