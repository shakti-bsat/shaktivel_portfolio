"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Blog() {
    const posts = [
        { category: "Deep Learning", title: "Handwritten Digit Recognition (MNIST)", excerpt: "Classic convolutional neural network implementation.", date: "Mini Project" },
        { category: "NLP", title: "Spam SMS Classifier", excerpt: "Naive Bayes model for identifying unsolicited messages.", date: "Mini Project" },
        { category: "Computer Vision", title: "Facial Emotion Analyzer", excerpt: "Detecting sentiment from facial expressions using CNNs.", date: "Mini Project" },
        { category: "Machine Learning", title: "Titanic Survival Prediction", excerpt: "Random Forest model analyzing passenger demographics.", date: "Mini Project" },
        { category: "Generative AI", title: "Text Summarization Tool", excerpt: "Using pre-trained HuggingFace transformers for abstractive summarization.", date: "Mini Project" },
        { category: "Data Science", title: "House Price Estimator", excerpt: "Linear regression model based on housing features.", date: "Mini Project" },
        { category: "ML Engineering", title: "Credit Card Fraud Detection", excerpt: "Anomaly detection and dealing with highly imbalanced datasets.", date: "Mini Project" },
        { category: "Reinforcement Learning", title: "Q-Learning Tic-Tac-Toe", excerpt: "Agent trained to optimally play tic-tac-toe environments.", date: "Mini Project" },
        { category: "Computer Vision", title: "Traffic Sign Recognition", excerpt: "CNN model trained on the GTSRB dataset for autonomous vehicles.", date: "Mini Project" },
        { category: "NLP", title: "Movie Review Sentiment Analysis", excerpt: "LSTM architecture applied to IMDB review datasets.", date: "Mini Project" },
        { category: "Machine Learning", title: "Customer Segmentation", excerpt: "K-Means clustering applied to retail purchasing behavior.", date: "Mini Project" },
        { category: "Deep Learning", title: "Image Colorization", excerpt: "Autoencoder neural network transforming grayscale images to color.", date: "Mini Project" },
        { category: "Generative AI", title: "Shakespearean Text Generator", excerpt: "Character-level RNN model trained on Shakespeare's works.", date: "Mini Project" },
        { category: "Audio ML", title: "Speech Recognition Keyword Spotter", excerpt: "Model detecting simple voice commands like 'yes', 'no', 'stop'.", date: "Mini Project" },
        { category: "Computer Vision", title: "Object Detection API", excerpt: "YOLOv8 inference deployed via FastAPI.", date: "Mini Project" },
        { category: "NLP", title: "Language Translation Bot", excerpt: "Sequence-to-sequence model for basic language translation.", date: "Mini Project" },
        { category: "Data Science", title: "Stock Market Predictor", excerpt: "Time series forecasting using ARIMA and Prophet.", date: "Mini Project" },
        { category: "Machine Learning", title: "Disease Outbreak Prediction", excerpt: "Decision trees applied to epidemiological datasets.", date: "Mini Project" },
        { category: "Deep Learning", title: "Style Transfer Pipeline", excerpt: "VGG19 used to merge content and style images interactively.", date: "Mini Project" },
        { category: "ML Engineering", title: "Model Monitoring Dashboard", excerpt: "Streamlit UI tracking data drift and model performance metrics.", date: "Mini Project" },
        { category: "Computer Vision", title: "License Plate Recognition", excerpt: "OCR and image segmentation pipeline.", date: "Mini Project" },
        { category: "Generative AI", title: "Simple RAG PDF Question Answerer", excerpt: "Langchain framework querying local PDF documents.", date: "Mini Project" },
        { category: "Machine Learning", title: "Music Genre Classifier", excerpt: "SVM and Random Forest models analyzing audio features.", date: "Mini Project" },
        { category: "NLP", title: "Fake News Detection System", excerpt: "TF-IDF vectorizer paired with Passive-Aggressive Classifiers.", date: "Mini Project" },
        { category: "Deep Learning", title: "Medical Image Segmentation", excerpt: "U-Net architecture for identifying tumors in MRI scans.", date: "Mini Project" },
        { category: "Reinforcement Learning", title: "CartPole Balancer", excerpt: "Actor-Critic reinforcement learning agent solving OpenAI Gym environment.", date: "Mini Project" },
        { category: "Data Science", title: "Retail Demand Forecasting", excerpt: "Predicting inventory requirements using historical sales data.", date: "Mini Project" },
        { category: "Machine Learning", title: "Heart Disease Predictor", excerpt: "Logistic regression model analyzing patient metrics.", date: "Mini Project" },
        { category: "NLP", title: "Resume Parser & Ranker", excerpt: "Extracting skills and matching resumes to job descriptions.", date: "Mini Project" },
        { category: "Computer Vision", title: "Plant Disease Identifier", excerpt: "MobileNet transfer learning applied to agricultural images.", date: "Mini Project" },
    ];

    return (
        <section id="mini-projects" className="w-full py-24 bg-background">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <div className="flex items-center gap-6">
                        <h2 className="text-3xl md:text-4xl font-serif text-ink">Mini Projects</h2>
                        <div className="h-px bg-ink/20 flex-grow max-w-sm"></div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-4">
                    {posts.map((post, index) => (
                        <motion.a
                            href="#"
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10px" }}
                            transition={{ duration: 0.3, delay: (index % 10) * 0.05 }}
                            className="flex items-start justify-between gap-4 py-4 border-b border-ink/10 group hover:border-terracotta/30 transition-colors"
                        >
                            <div className="flex items-start gap-3 min-w-0 flex-1">
                                <span className="text-terracotta/40 font-mono text-sm mt-0.5 shrink-0 w-6">
                                    {(index + 1).toString().padStart(2, '0')}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-base font-serif text-ink group-hover:text-terracotta transition-colors truncate">
                                        {post.title}
                                    </h3>
                                    <p className="text-[10px] font-mono text-ink/40 uppercase tracking-widest mt-1 truncate">
                                        {post.category}
                                    </p>
                                </div>
                            </div>
                            <div className="shrink-0 flex items-center gap-1 text-ink/30 group-hover:text-terracotta transition-colors mt-0.5">
                                <span className="text-[10px] font-mono uppercase tracking-widest hidden xl:inline-block">
                                    View Project
                                </span>
                                <span className="text-[10px] font-mono uppercase tracking-widest xl:hidden">
                                    View
                                </span>
                                <ArrowUpRight size={14} className="transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
