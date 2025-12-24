import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const About = () => {
    const highlights = [
        "Eco-Friendly Cleaning Solvents",
        "Expert Stain Removal Techniques",
        "24/7 Customer Support",
        "Insurance Coverage for Garments"
    ];

    return (
        <section id="about" className="about-section">
            <div className="container about-container">
                <motion.div
                    className="about-image"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="image-wrapper">
                        <img src="/hero.png" alt="Our Mission" />
                        <div className="about-stats glass-card">
                            <div className="stat-item">
                                <span className="stat-num">10k+</span>
                                <span className="stat-label">Happy Clients</span>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <span className="stat-num">99%</span>
                                <span className="stat-label">Satisfaction</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="about-text"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title">About <span className="highlight">Lundry</span></h2>
                    <p className="about-description">
                        Founded on the principle of bringing premium care to every household, Lundry has grown into the city's most trusted laundry partner. We combine traditional care with modern technology to ensure your clothes last longer and look better.
                    </p>
                    <div className="highlights-grid">
                        {highlights.map((item, index) => (
                            <div key={index} className="highlight-item">
                                <CheckCircle className="icon-accent" size={20} />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                    <p className="about-mission">
                        Our mission is simple: to give you back your time. We handle the chores, so you can focus on what truly matters.
                    </p>
                    <button className="btn-primary">Learn More About Us</button>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
