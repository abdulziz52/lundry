import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import BookingForm from './components/BookingForm';

function App() {
    return (
        <div className="App">
            <Navbar />
            <main>
                <Hero />
                <Services />
                <About />
                <Features />
                <Testimonials />
                <FAQ />
                <section id="pricing" className="pricing">
                    <div className="container">
                        <div className="section-header">
                            <h2 className="section-title">Transparent Pricing</h2>
                            <p className="section-subtitle">Simple plans for your laundry needs.</p>
                        </div>
                        <div className="services-grid">
                            <div className="glass-card service-content text-center">
                                <h3>Standard Wash</h3>
                                <div className="price">$1.50<span>/lb</span></div>
                                <ul style={{ listStyle: 'none', margin: '20px 0', padding: 0 }}>
                                    <li>Wash & Dry</li>
                                    <li>Folded Neatly</li>
                                    <li>48h Turnaround</li>
                                </ul>
                                <a href="#contact" className="btn-secondary">Get Started</a>
                            </div>
                            <div className="glass-card service-content text-center featured" style={{ border: '2px solid var(--accent)' }}>
                                <h3>Premium Care</h3>
                                <div className="price">$2.50<span>/lb</span></div>
                                <ul style={{ listStyle: 'none', margin: '20px 0', padding: 0 }}>
                                    <li>Stain Treatment</li>
                                    <li>Delicate Cycle</li>
                                    <li>24h Turnaround</li>
                                </ul>
                                <a href="#contact" className="btn-primary">Get Started</a>
                            </div>
                            <div className="glass-card service-content text-center">
                                <h3>Dry Clean</h3>
                                <div className="price">$5.00<span>/item</span></div>
                                <ul style={{ listStyle: 'none', margin: '20px 0', padding: 0 }}>
                                    <li>Professional Press</li>
                                    <li>Hanger Service</li>
                                    <li>Eco-solvent</li>
                                </ul>
                                <a href="#contact" className="btn-secondary">Get Started</a>
                            </div>
                        </div>
                    </div>
                </section>
                <BookingForm />
            </main>
            <footer>
                <div className="container">
                    <p>&copy; 2025 LUNDRY Premium Care. All rights reserved.</p>
                    <div style={{ marginTop: '20px', fontSize: '0.85rem' }}>
                        <a href="#" style={{ margin: '0 10px' }}>Terms of Service</a>
                        <a href="#" style={{ margin: '0 10px' }}>Privacy Policy</a>
                    </div>
                </div>
            </footer>

            <style jsx>{`
        .text-center { text-align: center; }
        .price { font-size: 2.5rem; font-weight: 800; color: var(--accent); margin: 15px 0; }
        .price span { font-size: 1rem; color: var(--text-light); }
        .pricing { padding-bottom: 100px; background: white; }
        .featured { transform: scale(1.05); background: white; z-index: 10; }
      `}</style>
        </div>
    );
}

export default App;
