import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Regular Customer",
        content: "Lundry has completely changed my weekends. Their wash and fold service is impeccable, and everything comes back smelling wonderful!",
        rating: 5
    },
    {
        name: "Michael Chen",
        role: "Business Professional",
        content: "I trust them with all my expensive suits. Their dry cleaning service is top-notch, and the eco-friendly solvents are a big plus for me.",
        rating: 5
    },
    {
        name: "Emma Williams",
        role: "Busy Mom",
        content: "The pickup and delivery is a lifesaver. Reliable, polite drivers and the quality of folding is better than I could do myself!",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="testimonials-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">What Our <span className="highlight">Clients</span> Say</h2>
                    <p className="section-subtitle">Real stories from real customers.</p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            className="testimonial-card glass-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="stars">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="#FFD700" color="#FFD700" />
                                ))}
                            </div>
                            <p className="testimonial-content">"{testimonial.content}"</p>
                            <div className="testimonial-author">
                                <div className="author-info">
                                    <h4>{testimonial.name}</h4>
                                    <span>{testimonial.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
