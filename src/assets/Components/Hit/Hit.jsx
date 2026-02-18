import React, { useState, useEffect, useRef } from 'react';

// --- SVGs for Steps ---
const IconLightbulb = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.417 17.159V19a2.25 2.25 0 01-2.25 2.25H9.75A2.25 2.25 0 017.5 19v-1.841A8.916 8.916 0 013.75 12c0-4.004 3.197-7.25 7.143-7.25s7.143 3.246 7.143 7.25a8.916 8.916 0 01-3.75 5.159z" />
    </svg>
);
const IconCode = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
);
const IconRocket = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 10.5l-4.75 4.75L13.5 21l3.5-3.5L21 13.5l-4.75-4.75zM12 21V12M3 3l9 9" />
    </svg>
);


// --- Entrance Animator Component (for Scroll-based, Repeatable Motion) ---
const EntranceAnimator = ({ children, delay, className }) => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const currentRef = elementRef.current;
        if (!currentRef) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                const delayTimeout = setTimeout(() => setIsVisible(true), delay);
                return () => clearTimeout(delayTimeout);
            } else {
                setIsVisible(false);
            }
        }, { root: null, rootMargin: '0px', threshold: 0.1 });

        observer.observe(currentRef);

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [delay]);

    const animationClasses = isVisible
        ? 'opacity-100 translate-y-0'
        : 'opacity-0 translate-y-[20px]';

    const transitionClass = isVisible ? 'transition-all duration-700 ease-out' : 'transition-none';

    return (
        <div ref={elementRef} className={`${className} ${transitionClass} ${animationClasses}`}>
            {children}
        </div>
    );
};

// --- Step Data ---
const steps = [
    {
        number: 1,
        title: "Define Your Vision",
        description: "We start with a focused strategy call to fully understand your business goals, target audience, and functional requirements.",
        color: "text-emerald-600",
        ringColor: "ring-emerald-500",
        icon: IconLightbulb,
        delay: 0,
    },
    {
        number: 2,
        title: "Build & Optimize Draft",
        description: "We custom-build and deliver a high-performance, responsive site draft, focusing on core web vitals and optimal user flow.",
        color: "text-amber-600",
        ringColor: "ring-amber-500",
        icon: IconCode,
        delay: 200,
    },
    {
        number: 3,
        title: "Approve & Launch",
        description: "Review and approve the finished site live on a staging domain. We only process payment once you confirm full satisfaction.",
        color: "text-blue-600",
        ringColor: "ring-blue-500",
        icon: IconRocket,
        delay: 400,
    },
];

// --- How It Works Component ---
const HowItWorks = () => {
    return (
        <section id="how-it-works" className="bg-white py-24 sm:py-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header Section */}
                <EntranceAnimator delay={0} className="w-full">
                    <div className="text-center max-w-3xl mx-auto">
                        <p className="text-base font-semibold text-emerald-600 tracking-wide uppercase">Our Transparent Process</p>
                        <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">The 3-Step Path to Your New Site</h2>
                        <p className="mt-4 text-xl text-slate-600">
                            Our systematic approach ensures a quick turnaround and guaranteed satisfaction from initial call to final launch.
                        </p>
                    </div>
                </EntranceAnimator>
                
                {/* Steps Timeline - Relative container for the vertical line */}
                <div className="mt-20 relative">
                    
                    {/* Vertical Connector Line (Desktop/Large Screens Only) */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 transform -translate-x-1/2"></div>

                    <div className="grid grid-cols-1 gap-y-16 md:gap-y-24">
                        {steps.map((step, index) => (
                            <EntranceAnimator 
                                key={index} 
                                delay={step.delay + 300}
                                // Layout now shifts based on index for the visual timeline effect
                                className={`w-full relative z-10 ${index % 2 === 0 ? 'md:pl-[50%] md:pr-0' : 'md:pr-[50%] md:pl-0'}`}
                            >
                                {/* Content Block */}
                                <div className={`h-full max-w-lg p-4 mx-auto md:mx-0 
                                            transform hover:translate-y-[-4px] transition-all duration-300 ease-in-out cursor-pointer 
                                            flex flex-col text-center md:text-left ${index % 2 === 0 ? 'md:items-start' : 'md:items-end'}`}>

                                    {/* Icon Container and Badge on the Timeline */}
                                    <div className={`relative w-20 h-20 flex items-center justify-center mb-4 ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                                        
                                        {/* Timeline Dot (Stops the vertical line) */}
                                        <div className="absolute w-4 h-4 bg-white border-2 border-emerald-500 rounded-full z-20"></div>

                                        {/* Outer Rotating Ring */}
                                        <div className={`absolute inset-0 rounded-full ${step.ringColor} ring-1 ring-opacity-20 animate-spin-slow`}></div>
                                        
                                        {/* Inner Icon Badge Container */}
                                        <div className={`w-16 h-16 ${step.color} bg-opacity-10 rounded-full flex items-center justify-center text-3xl font-extrabold border-2 border-current shadow-md z-30`}>
                                            <step.icon className={`w-8 h-8 ${step.color}`} aria-hidden="true" />
                                        </div>
                                    </div>
                                    
                                    {/* Content Alignment Correction */}
                                    <div className={`${index % 2 === 0 ? '' : 'md:text-right'}`}>
                                        <p className={`mt-4 text-sm font-semibold tracking-wider uppercase ${step.color}`}>Step {step.number}</p>
                                        <h3 className="text-2xl font-extrabold text-slate-900 mt-2">{step.title}</h3>
                                        <p className="mt-2 text-lg text-slate-600">{step.description}</p>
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

export default HowItWorks;
