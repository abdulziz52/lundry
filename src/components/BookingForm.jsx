import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

const BookingForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: 'wash-fold',
        address: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Booking request sent successfully! We will contact you soon.');
        setFormData({ name: '', email: '', phone: '', service: 'wash-fold', address: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="booking-section">
            <div className="container booking-container">
                <div className="booking-info">
                    <h2 className="section-title">Schedule Your Pickup</h2>
                    <p className="section-subtitle">Choose your service and time, and we'll handle the rest.</p>

                    <div className="contact-details">
                        <div className="contact-item">
                            <div className="contact-icon"><MapPin /></div>
                            <div>
                                <h4>Our Location</h4>
                                <p>123 Clean Street, Laundry City, LC 12345</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon"><Phone /></div>
                            <div>
                                <h4>Call Us</h4>
                                <p>+1 (555) 123-4567</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="contact-icon"><Mail /></div>
                            <div>
                                <h4>Email Us</h4>
                                <p>hello@lundry.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                <motion.div
                    className="booking-form-card glass-card"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="(555) 000-0000" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Select Service</label>
                            <select name="service" value={formData.service} onChange={handleChange}>
                                <option value="wash-fold">Wash & Fold</option>
                                <option value="dry-cleaning">Dry Cleaning</option>
                                <option value="ironing">Ironing & Pressing</option>
                                <option value="premium">Full Premium Package</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Pickup Address</label>
                            <textarea name="address" value={formData.address} onChange={handleChange} required placeholder="Street address, City..." rows="2"></textarea>
                        </div>
                        <div className="form-group">
                            <label>Additional Notes</label>
                            <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Any special instructions?" rows="3"></textarea>
                        </div>
                        <button type="submit" className="btn-primary w-full">
                            Confirm Booking <Send size={18} style={{ marginLeft: '10px' }} />
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default BookingForm;
