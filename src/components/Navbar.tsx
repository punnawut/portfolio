import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-background/90 backdrop-blur-md py-4 shadow-lg' : 'py-6'}`}>
            <div className="container-custom flex justify-between items-center">
                <a href="#" className="font-heading text-2xl font-extrabold text-slate-100">Punnawut.</a>
                <ul className="hidden md:flex gap-8">
                    <li><a href="#experience" className="text-slate-400 font-medium hover:text-primary transition-colors">Experience</a></li>
                    <li><a href="#skills" className="text-slate-400 font-medium hover:text-primary transition-colors">Skills</a></li>
                    <li><a href="#contact" className="text-slate-400 font-medium hover:text-primary transition-colors">Contact</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
