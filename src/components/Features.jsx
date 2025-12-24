import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Sparkles, Heart } from 'lucide-react';

const Features = () => {
    const features = [
        {
            icon: <ShieldCheck size={32} />,
            title: "Safe & Secure",
            description: "We use gentle, eco-friendly detergents that are safe for your skin and the environment."
        },
        {
            icon: <Zap size={32} />,
            title: "Lightning Fast",
            description: "Standard 48-hour delivery, with 24-hour express options for those in a hurry."
        },
        {
            icon: <Sparkles size={32} />,
            title: "Premium Finish",
            description: "Our professional equipment ensures a crisp, hotel-quality finish every single time."
        },
        {
            icon: <Heart size={32} />,
            title: "Handled with Care",
            description: "Each item is inspected and treated according to its specific fabric requirements."
        }
    ];

    return (
        <section className="features-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Why Choose <span className="highlight">Lundry</span>?</h2>
                    <p className="section-subtitle">The standard for professional garment care.</p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            className="feature-item"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="feature-icon-wrapper">
                                {feature.icon}
                            </div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
