import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
    {
        question: "How long does a standard wash and fold take?",
        answer: "Our standard turnaround time is 48 hours. However, we do offer 24-hour express service for an additional fee."
    },
    {
        question: "Do you offer pickup and delivery?",
        answer: "Yes! We offer free pickup and delivery for all orders over $25 within a 5-mile radius of our location."
    },
    {
        question: "What items can you dry clean?",
        answer: "We handle suits, dresses, coats, silk garments, and any other items with a 'Dry Clean Only' tag. We use eco-friendly solvents."
    },
    {
        question: "How do I pay for my service?",
        answer: "Orders can be paid via our app, website, or through a secure link sent to your phone upon completion. We accept all major credit cards."
    }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="faq" className="faq-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Frequently Asked <span className="highlight">Questions</span></h2>
                    <p className="section-subtitle">Everything you need to know about our services.</p>
                </div>

                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <div key={index} className="faq-item glass-card">
                            <button className="faq-question" onClick={() => toggleFAQ(index)}>
                                <h3>{faq.question}</h3>
                                {activeIndex === index ? <ChevronUp /> : <ChevronDown />}
                            </button>
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        className="faq-answer"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <p>{faq.answer}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
