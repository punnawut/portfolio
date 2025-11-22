import React from 'react';
import { personalInfo } from '../data';

const Contact: React.FC = () => {
    return (
        <section className="section bg-surface text-center" id="contact">
            <div className="container-custom max-w-3xl">
                <h2 className="section-title">Get In Touch</h2>
                <div className="flex flex-col items-center">
                    <p className="text-xl text-slate-400 mb-12">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi,
                        I'll try my best to get back to you!
                    </p>
                    <div className="flex flex-wrap justify-center gap-12 mb-12">
                        <div className="flex flex-col items-center">
                            <span className="text-sm text-primary mb-2 uppercase tracking-widest">Email</span>
                            <a href={`mailto:${personalInfo.email}`} className="text-lg font-medium text-slate-200 hover:text-secondary transition-colors">{personalInfo.email}</a>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-sm text-primary mb-2 uppercase tracking-widest">Phone</span>
                            <span className="text-lg font-medium text-slate-200">{personalInfo.phone}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-sm text-primary mb-2 uppercase tracking-widest">Location</span>
                            <span className="text-lg font-medium text-slate-200">{personalInfo.location}</span>
                        </div>
                    </div>
                    <a href={`mailto:${personalInfo.email}`} className="btn btn-primary px-12 py-4 text-lg">Say Hello</a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
