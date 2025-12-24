import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${isOpen ? 'open' : ''}`}>
            <div className="container nav-content">
                <div className="logo">
                    <span className="logo-text">LUNDRY</span>
                </div>

                <div className={`nav-links-container ${isOpen ? 'show' : ''}`}>
                    <ul className="nav-links">
                        <li><a href="#hero" onClick={closeMenu}>Home</a></li>
                        <li><a href="#services" onClick={closeMenu}>Services</a></li>
                        <li><a href="#about" onClick={closeMenu}>About</a></li>
                        <li><a href="#pricing" onClick={closeMenu}>Pricing</a></li>
                        <li><a href="#contact" className="btn-nav" onClick={closeMenu}>Book Now</a></li>
                    </ul>
                </div>

                <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
