import React from 'react';
import { skills } from '../data';

const Skills: React.FC = () => {
    return (
        <section className="section bg-background" id="skills">
            <div className="container-custom">
                <h2 className="section-title">Skills</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Object.entries(skills).map(([category, items]) => (
                        <div className="bg-surface p-8 rounded-xl border border-surface-hover transition-transform duration-300 hover:-translate-y-1 hover:border-secondary" key={category}>
                            <h3 className="text-2xl text-primary mb-6 border-b border-surface-hover pb-2 capitalize">{category}</h3>
                            <div className="flex flex-wrap gap-3">
                                {items.map((skill, index) => (
                                    <span className="bg-white/5 text-slate-200 px-4 py-2 rounded-full text-sm transition-all duration-300 hover:bg-secondary hover:text-white" key={index}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
