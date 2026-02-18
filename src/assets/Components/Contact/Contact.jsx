import React, { useState, useEffect, useRef } from 'react';

// --- Entrance Animator Component (for Viewport-based, Repeatable Motion) ---
const EntranceAnimator = ({ children, delay, className, direction = 'translate-y-[20px]' }) => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const currentRef = elementRef.current;
        if (!currentRef) return;

        const options = {
            root: null, 
            rootMargin: '0px',
            threshold: 0.1,
        };

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                const delayTimeout = setTimeout(() => setIsVisible(true), delay);
                return () => clearTimeout(delayTimeout);
            } else {
                setIsVisible(false);
            }
        }, options);

        observer.observe(currentRef);

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [delay]);
    
    // Uses the 'direction' prop for animation path
    const animationClasses = isVisible
        ? 'opacity-100 translate-y-0 translate-x-0'
        : `opacity-0 ${direction}`; 

    const transitionClass = isVisible ? 'transition-all duration-700 ease-out' : 'transition-none'; 

    return (
        <div ref={elementRef} className={`${className} ${transitionClass} ${animationClasses}`}>
            {children}
        </div>
    );
};

// --- Contact Component ---
const Contact = () => {
    return (
        <section id="contact" className="bg-white py-24 sm:py-32 min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <EntranceAnimator delay={0} direction="translate-y-[20px]">
                        <p className="text-base font-semibold text-emerald-600 tracking-wide uppercase">Get Started Now</p>
                    </EntranceAnimator>
                    <EntranceAnimator delay={100} direction="translate-y-[20px]">
                        <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Ready to Build Your Simple Site?</h2>
                    </EntranceAnimator>
                    <EntranceAnimator delay={200} direction="translate-y-[20px]">
                        <p className="mt-4 text-xl text-slate-600">
                            Fill out the form below or find us on the map to schedule your initial consultation.
                        </p>
                    </EntranceAnimator>
                </div>

                {/* Main Grid: Map and Form */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Left Column: Contact Form (High Contrast Styling) */}
                    <EntranceAnimator delay={400} direction="translate-x-[-50px]">
                        <div className="bg-slate-800 p-8 rounded-xl shadow-2xl h-full border border-slate-700">
                            <h3 className="text-2xl font-extrabold text-white mb-8">Send Us a Message</h3>
                            
                            {/* FORM: INTEGRATED FORMSPREE ACTION AND METHOD */}
                            <form 
                                action="https://formspree.io/f/yourFormIdHere" // !!! REPLACE THIS WITH YOUR ACTUAL FORMSPREE ENDPOINT !!!
                                method="POST" 
                                className="space-y-6"
                            >
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-300">Full Name</label>
                                    <input 
                                        type="text" 
                                        id="name" 
                                        name="name" 
                                        required 
                                        className="mt-1 block w-full p-3 bg-slate-700 text-white placeholder-slate-400 
                                                 border border-slate-600 rounded-lg shadow-sm 
                                                 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-300">Email Address</label>
                                    <input 
                                        type="email" 
                                        id="email" 
                                        name="_replyto" // Formspree uses _replyto for the sender's email
                                        required 
                                        className="mt-1 block w-full p-3 bg-slate-700 text-white placeholder-slate-400
                                                 border border-slate-600 rounded-lg shadow-sm 
                                                 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                        placeholder="you@company.com"
                                    />
                                </div>
                                
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-slate-300">Project Details</label>
                                    <textarea 
                                        id="message" 
                                        name="message" 
                                        rows="4" 
                                        required 
                                        className="mt-1 block w-full p-3 bg-slate-700 text-white placeholder-slate-400
                                                 border border-slate-600 rounded-lg shadow-sm 
                                                 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                        placeholder="Tell us about your needs..."
                                    ></textarea>
                                </div>
                                
                                <button type="submit" className="w-full inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-semibold rounded-lg shadow-lg text-white bg-emerald-600 hover:bg-emerald-500 transition-colors">
                                    Send Inquiry
                                </button>
                            </form>
                        </div>
                    </EntranceAnimator>

                    {/* Right Column: Map and Contact Info */}
                    <EntranceAnimator delay={600} direction="translate-x-[50px]">
                        <div className="flex flex-col h-full space-y-6">
                            
                            {/* Live Map IFRAME Embed - Polished aspect ratio container */}
                            <div className="w-full rounded-xl shadow-2xl overflow-hidden border border-slate-200" style={{ paddingBottom: '56.25%', position: 'relative' }}> {/* 16:9 Aspect Ratio Container */}
                                <h3 className="sr-only">Our Location</h3>
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d123795.31976210795!2d120.80385558459415!3d14.33157582375971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397d2644c3c3333%3A0x7d24275069b7e937!2sCavite%2C%20Philippines!5e0!3m2!1sen!2sph!4v1708450172886!5m2!1sen!2sph"
                                    width="100%" 
                                    height="100%" 
                                    style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
                                    allowFullScreen="" 
                                    loading="lazy" 
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Office Location Map"
                                ></iframe>
                            </div>

                            {/* Address Details (Cleaned up text) */}
                            <div className="bg-slate-50 p-6 rounded-xl shadow-lg border border-slate-200">
                                <h3 className="text-xl font-bold text-slate-900 mb-3">Contact Information</h3>
                                <div className="space-y-2">
                                    <p className="text-slate-700 font-medium">Email: <a href="mailto:contact@simplysites.com" className="text-emerald-600 hover:text-emerald-800 font-bold">jvbenitez404@gmail.com</a></p>
                                    <p className="text-slate-700 font-medium">Phone: <a href="tel:+15551234567" className="text-emerald-600 hover:text-emerald-800 font-bold">+63 (906) 716-7035</a></p>
                                    <p className="text-slate-700 font-medium pt-2">Address: Cavite, Philippines</p>
                                </div>
                            </div>
                        </div>
                    </EntranceAnimator>
                </div>
            </div>
        </section>
    );
};

export default Contact;
