import React from 'react';
import { personalInfo } from '../data';

const Hero: React.FC = () => {
    return (
        <section className="min-h-screen flex items-center pt-20 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.1),transparent_40%)]" id="home">
            <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="animate-fade-in text-center md:text-left">
                    <h2 className="text-2xl text-primary mb-4 font-medium">Hello, I'm</h2>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">{personalInfo.name}</h1>
                    <h3 className="text-3xl text-secondary mb-6">{personalInfo.title}</h3>
                    <p className="text-lg text-slate-400 mb-10 max-w-lg mx-auto md:mx-0">
                        Experienced developer specializing in backend systems, microservices, and full-stack web applications.
                        Based in {personalInfo.location}.
                    </p>
                    <div className="flex gap-6 justify-center md:justify-start">
                        <a href="#contact" className="btn btn-primary">Contact Me</a>
                        <a href="#experience" className="btn btn-outline">View Work</a>
                    </div>
                </div>
                <div className="hidden md:flex justify-center items-center">
                    <div className="w-[300px] h-[300px] bg-[radial-gradient(circle,var(--color-primary),var(--color-secondary))] rounded-full blur-[80px] opacity-50 animate-pulse"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
