import React, { useState, useEffect, useRef } from 'react';

// --- SVG for checkmark ---
const IconCheck = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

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
    
    // Uses the 'direction' prop for animation path (default is slide up)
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


// --- Pricing Component ---
const Pricing = () => {
    return (
        <section id="pricing" className="bg-slate-50 py-24 sm:py-32 min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto">
                    {/* REDUCED DELAY for instant header appearance */}
                    <EntranceAnimator delay={0}>
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Simple, Transparent Pricing</h2>
                    </EntranceAnimator>
                    <EntranceAnimator delay={50}>
                        <p className="mt-4 text-lg text-slate-600">
                            Choose the plan that's right for you. No hidden fees, ever.
                        </p>
                    </EntranceAnimator>
                </div>

                {/* Pricing Cards - INCREASED GAP FROM gap-8 to gap-12 */}
                <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    {/* Plan 1: Starter (Slides from Left) */}
                    <EntranceAnimator delay={200} direction="translate-x-[-50px]">
                        {/* ADDED fixed height lg:h-[450px] and justify-between for uniformity */}
                        <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-100 flex flex-col transform hover:translate-y-[-4px] hover:shadow-xl transition-all duration-300 lg:h-[450px] justify-between">
                            <h3 className="text-lg font-semibold text-emerald-600">STARTER</h3>
                            <p className="mt-2 text-4xl font-extrabold text-slate-900">$200</p>
                            <p className="text-slate-600">One-time fee</p>
                            
                            <ul className="mt-6 space-y-4 text-slate-600">
                                <li className="flex gap-3"><IconCheck /> 3-Page Website</li>
                                <li className="flex gap-3"><IconCheck /> Responsive Design</li>
                                <li className="flex gap-3"><IconCheck /> Basic SEO Setup</li>
                            </ul>
                            
                            <a href="#contact" className="mt-auto pt-6" aria-label="Choose Starter Plan for $200">
                                <span className="block w-full text-center px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors">
                                    Get Started
                                </span>
                            </a>
                        </div>
                    </EntranceAnimator>

                    {/* Plan 2: Pro (Featured) (Slides straight Up) - Fixed Height Applied and Pages Changed */}
                    <EntranceAnimator delay={400} direction="translate-y-[50px]">
                        {/* ADDED fixed height lg:h-[450px] and justify-between for uniformity */}
                        <div className="bg-slate-900 p-8 rounded-xl shadow-2xl border border-slate-900 flex flex-col relative overflow-hidden transform lg:scale-105 hover:scale-[1.07] hover:ring-4 hover:ring-emerald-500/50 transition-all duration-300 lg:h-[450px] justify-between">
                            <span className="absolute top-0 right-0 bg-emerald-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg">MOST POPULAR</span>
                            
                            <h3 className="text-lg font-semibold text-emerald-500">PRO</h3>
                            <p className="mt-2 text-4xl font-extrabold text-white">$300</p>
                            <p className="text-slate-400">One-time fee</p>
                            
                            <ul className="mt-6 space-y-4 text-slate-400">
                                {/* UPDATED from 10+ Pages to 6 Pages */}
                                <li className="flex gap-3"><IconCheck /> 6 Pages</li>
                                <li className="flex gap-3"><IconCheck /> Responsive Design</li>
                                <li className="flex gap-3"><IconCheck /> Advanced SEO Setup</li>
                            </ul>
                            
                            <a href="#contact" className="mt-auto pt-6" aria-label="Choose Pro Plan for $300">
                                <span className="block w-full text-center px-6 py-3 bg-emerald-500 text-white font-extrabold rounded-lg hover:bg-emerald-600 transition-colors">
                                    Choose Pro
                                </span>
                            </a>
                        </div>
                    </EntranceAnimator>

                    {/* Plan 3: Enterprise (Slides from Right) */}
                    <EntranceAnimator delay={600} direction="translate-x-[50px]">
                        {/* ADDED fixed height lg:h-[450px] and justify-between for uniformity */}
                        <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-100 flex flex-col transform hover:translate-y-[-4px] hover:shadow-xl transition-all duration-300 lg:h-[450px] justify-between">
                            <h3 className="text-lg font-semibold text-emerald-600">ENTERPRISE</h3>
                            <p className="mt-2 text-4xl font-extrabold text-slate-900">Let's Talk</p>
                            <p className="text-slate-600">Custom pricing</p>
                            
                            <ul className="mt-6 space-y-4 text-slate-600">
                                <li className="flex gap-3"><IconCheck /> Unlimited Pages</li>
                                <li className="flex gap-3"><IconCheck /> Custom Functionality</li>
                                <li className="flex gap-3"><IconCheck /> E-commerce Support</li>
                                <li className="flex gap-3"><IconCheck /> Ongoing Support</li>
                            </ul>
                            
                            <a href="#contact" className="mt-auto pt-6" aria-label="Contact us for Enterprise pricing">
                                <span className="block w-full text-center px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors">
                                    Contact Us
                                </span>
                            </a>
                        </div>
                    </EntranceAnimator>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
