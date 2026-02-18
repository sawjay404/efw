import React, { useState, useEffect, useRef } from 'react';

// --- SVGs ---
const IconLightning = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const IconDeviceMobile = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);

const IconSearch = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const IconShieldCheck = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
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
    
    // Uses the 'direction' prop for animation path
    const animationClasses = isVisible
        ? 'opacity-100 translate-x-0 translate-y-0'
        : `opacity-0 ${direction}`; 

    const transitionClass = isVisible ? 'transition-all duration-700 ease-out' : 'transition-none'; 

    return (
        <div ref={elementRef} className={`${className} ${transitionClass} ${animationClasses}`}>
            {children}
        </div>
    );
};


// --- Features Data ---
const featureData = [
    {
        icon: IconLightning,
        title: "Blazing Fast Core",
        description: "Optimized for core web vitals and unparalleled performance scores. Speed is our primary focus.",
        delay: 200,
    },
    {
        icon: IconDeviceMobile,
        title: "Adaptive Responsive Design",
        description: "Flawless presentation and usability across all modern devices, from mobile phones to large desktops.",
        delay: 400,
    },
    {
        icon: IconSearch,
        title: "Advanced SEO Optimization",
        description: "Built with structured data and semantic HTML to ensure maximum organic search traffic and high ranking potential.",
        delay: 600,
    },
    {
        icon: IconShieldCheck,
        title: "Pay Upon Approval",
        description: "We guarantee satisfaction; final payment is only processed after you fully approve the live site on a staging domain.",
        delay: 800,
    },
];

// --- Features Component ---
const Features = () => {
    return (
        <section 
            id="features" 
            className="bg-slate-100 py-16 sm:py-24 min-h-screen flex items-center" 
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                
                {/* Header text */}
                <div className="text-center max-w-3xl mx-auto mb-12"> 
                    <EntranceAnimator delay={0} className="w-full" direction="translate-y-[20px]"> 
                        <p className="text-base font-semibold text-emerald-600 tracking-wide uppercase">Core Features</p>
                    </EntranceAnimator>
                    
                    <EntranceAnimator delay={100} className="w-full" direction="translate-y-[20px]">
                        <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Engineered for High Performance.</h2>
                    </EntranceAnimator>
                </div>
                
                {/* SPLIT LAYOUT GRID - ADDED items-center for vertical alignment */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    
                    {/* LEFT COLUMN: Main Overview Card - REORGANIZED FOR BETTER TEXT STYLE */}
                    <EntranceAnimator delay={200} className="w-full" direction="translate-x-[-50px]">
                        <div className="bg-emerald-600 p-8 md:p-12 rounded-xl shadow-2xl h-full flex flex-col justify-between text-white border border-emerald-700">
                            
                            {/* NEW PRIMARY SENTENCE */}
                            <p className="text-3xl font-extrabold leading-snug text-white">
                                Every site we build is founded on four core pillars:
                            </p>

                            {/* PILLARS LIST */}
                            <div className="mt-6 flex flex-wrap gap-3 font-semibold text-xl">
                                <span className="px-4 py-1 rounded-full bg-white/10 border border-white/20">Speed</span>
                                <span className="px-4 py-1 rounded-full bg-white/10 border border-white/20">Adaptability</span>
                                <span className="px-4 py-1 rounded-full bg-white/10 border border-white/20">Visibility</span>
                                <span className="px-4 py-1 rounded-full bg-white/10 border border-white/20">Trust</span>
                            </div>

                            {/* SECONDARY TEXT */}
                            <p className="mt-8 text-emerald-100">
                                This foundation guarantees a modern digital asset that attracts, engages, and converts visitors, regardless of the device they use.
                            </p>
                            <a href="#contact" className="mt-8 text-white font-semibold flex items-center space-x-2 hover:text-emerald-200 transition">
                                
                            </a>
                        </div>
                    </EntranceAnimator>
                    
                    {/* RIGHT COLUMN: Stacked Feature Pills */}
                    <div className="space-y-6">
                        {featureData.map((feature, index) => (
                            <EntranceAnimator 
                                key={index} 
                                delay={feature.delay + 300} // Staggered delay starts later
                                direction="translate-x-[50px]" // Slides in from the right
                                className="w-full"
                            >
                                <div className="bg-white p-5 rounded-xl shadow-md border border-slate-200 h-full 
                                                transform hover:scale-[1.02] hover:shadow-lg 
                                                transition-all duration-300 ease-in-out cursor-pointer flex items-start space-x-4">
                                    
                                    {/* Icon Badge */}
                                    <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                                        <feature.icon />
                                    </div>
                                    
                                    {/* Text Content */}
                                    <div>
                                        {/* Increased font weight for prominence */}
                                        <h3 className="text-xl font-extrabold text-slate-900">{feature.title}</h3> 
                                        {/* Adjusted spacing for better flow */}
                                        <p className="mt-1.5 text-slate-600 text-sm">{feature.description}</p> 
                                    </div>
                                </div>
                            </EntranceAnimator>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
