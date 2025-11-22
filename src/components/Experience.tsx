import React from 'react';
import { experiences } from '../data';

const Experience: React.FC = () => {
    return (
        <section className="section bg-surface" id="experience">
            <div className="container-custom">
                <h2 className="section-title">Experience</h2>
                <div className="relative max-w-4xl mx-auto py-8 before:content-[''] before:absolute before:top-0 before:left-5 md:before:left-1/2 before:h-full before:w-0.5 before:bg-surface-hover">
                    {experiences.map((exp, index) => (
                        <div className={`relative mb-12 md:mb-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right md:ml-0' : 'md:pl-12 md:ml-auto'}`} key={index}>
                            <div className={`absolute top-1.5 w-5 h-5 bg-primary rounded-full border-4 border-surface shadow-[0_0_0_2px_var(--color-primary)] z-10 left-[11px] md:left-auto ${index % 2 === 0 ? 'md:-right-[10px]' : 'md:-left-[10px]'}`}></div>
                            <div className="pl-16 md:pl-0">
                                <div className={`bg-background p-8 rounded-xl border border-surface-hover hover:-translate-y-1 hover:shadow-xl hover:border-primary transition-all duration-300 ${index % 2 === 0 ? 'md:origin-right' : 'md:origin-left'}`}>
                                    <div className={`flex flex-col gap-2 mb-4 ${index % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                                        <h3 className="text-2xl font-bold text-slate-100">{exp.company}</h3>
                                        <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full inline-block">{exp.period}</span>
                                    </div>
                                    <h4 className="text-xl text-secondary mb-4 font-medium">{exp.role}</h4>
                                    <p className="text-slate-400 mb-6">{exp.description}</p>
                                    <ul className={`list-disc text-slate-400 space-y-2 pl-5`}>
                                        {exp.achievements.map((item, i) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
