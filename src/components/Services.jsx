import React from 'react';
import { motion } from 'framer-motion';
import { Shirt, Wind, Clock, Truck } from 'lucide-react';

const services = [
    {
        icon: <Shirt size={32} />,
        title: 'Dry Cleaning',
        description: 'Expert treatment for your delicate and professional wear with eco-friendly solvents.',
        image: '/service-dryclean.png'
    },
    {
        icon: <Wind size={32} />,
        title: 'Wash & Fold',
        description: 'Daily laundry washed, dried, and perfectly folded, ready to be put away.',
        image: '/service-fold.png'
    },
    {
        icon: <Clock size={32} />,
        title: 'Express Service',
        description: 'Need it fast? Our 24-hour turnaround ensures you never run out of clothes.',
        image: '/service-express.png'
    },
    {
        icon: <Truck size={32} />,
        title: 'Pickup & Delivery',
        description: 'Free pickup and delivery within a 5-mile radius. Convenience at your door.',
        image: '/service-delivery.png'
    }
];

const Services = () => {
    return (
        <section id="services" className="services">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Our Premium Services</h2>
                    <p className="section-subtitle">Tailored solutions for every laundry need.</p>
                </div>
                <div className="services-grid">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="service-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="service-image-container">
                                <img src={service.image} alt={service.title} />
                            </div>
                            <div className="service-content">
                                <div className="service-icon">{service.icon}</div>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
