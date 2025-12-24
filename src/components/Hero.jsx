import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="container hero-content">
                <motion.div
                    className="hero-text"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="hero-title">
                        Premium Care for <span className="highlight">Every Fabric</span>
                    </h1>
                    <p className="hero-subtitle">
                        Professional laundry and dry cleaning services delivered to your doorstep. Experience the luxury of fresh, clean clothes without the effort.
                    </p>
                    <div className="hero-btns">
                        <a href="#contact" className="btn-primary">Schedule Pickup</a>
                        <a href="#services" className="btn-secondary">Our Services</a>
                    </div>
                </motion.div>
                <motion.div
                    className="hero-image"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="image-wrapper">
                        <img src="/hero.png" alt="Premium Laundry" />
                        <div className="experience-badge glass-card">
                            <span className="badge-num">15+</span>
                            <span className="badge-text">Years of Quality</span>
                        </div>
                    </div>
                </motion.div>
            </div>
            <div className="hero-bg-accent"></div>
        </section>
    );
};

export default Hero;
