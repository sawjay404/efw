import React, { useState, useEffect, useRef } from 'react';

// --- SVGs ---
const IconArrowRight = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
);

// New Feature Icons - UPDATED to accept className prop for flexible styling
const IconLightning = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
);

const IconDeviceMobile = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3m0 0V2.25A.75.75 0 0111.25 1.5h1.5a.75.75 0 01.75.75V3m-3 0h3M9 21h6" />
    </svg>
);

const IconCursorClick = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V3.75M9 6.75A2.25 2.25 0 0111.25 4.5h4.5A2.25 2.25 0 0118 6.75v10.5A2.25 2.25 0 0115.75 19.5h-4.5A2.25 2.25 0 019 17.25m-1.5-4.5h.008v.008h-.008v-.008zm1.5 4.5h.008v.008h-.008v-.008zm3.75-4.5h.008v.008h-.008v-.008zm1.5 4.5h.008v.008h-.008v-.008zm1.5-4.5h.008v.008h-.008v-.008zm1.5 4.5h.008v.008h-.008v-.008z" />
    </svg>
);

// New Icon for Trust/Guarantee
const IconShieldCheck = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

// --- Custom Component for Pop-up Animation (Adapted to use Intersection Observer) ---
// Note: This replaces AnimatedCard for consistency in scroll-triggering
const PopUpAnimator = ({ children, delay, className, desktopClasses }) => {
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
                // ENTRANCE: Trigger animation after stagger delay
                const delayTimeout = setTimeout(() => setIsVisible(true), delay);
                return () => clearTimeout(delayTimeout);
            } else {
                // EXIT: Reset the animation state instantly when element leaves viewport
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

    // Base classes for the card look (shadow, border, etc.)
    const baseClasses = `p-4 bg-white rounded-xl shadow-2xl border border-emerald-500 z-50 w-72 mx-auto`;
    
    // Classes for the pop-in animation (fade and slight scale/translate)
    const animationClasses = isVisible
        ? 'opacity-100 translate-y-0 scale-100'
        : 'opacity-0 translate-y-4 scale-95';

    // Transition must be INSTANT on exit (for reset), but SMOOTH on entry.
    const transitionClass = isVisible ? 'transition-all duration-700 ease-out' : 'transition-none';

    return (
        <div ref={elementRef} className={`${baseClasses} ${animationClasses} ${className} ${transitionClass} ${desktopClasses}`}>
            {children}
        </div>
    );
};


// --- Updated General-Purpose Entrance Animator (Uses Intersection Observer for Repeatable Scroll-based Animation) ---
const EntranceAnimator = ({ children, delay, className }) => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const currentRef = elementRef.current;
        if (!currentRef) return;

        // Intersection Observer Configuration (triggers when 10% of element is visible)
        const options = {
            root: null, 
            rootMargin: '0px',
            threshold: 0.1, 
        };

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                // ENTRANCE: Trigger animation after stagger delay
                const delayTimeout = setTimeout(() => setIsVisible(true), delay);
                return () => clearTimeout(delayTimeout);
            } else {
                // EXIT: Reset the animation state instantly when element leaves viewport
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
    
    // Slide in from the side and fade up
    const animationClasses = isVisible
        ? 'opacity-100 translate-x-0'
        : 'opacity-0 translate-x-[-20px]'; // Start slightly left of center

    // Transition must be INSTANT on exit (isVisible=false) for smooth repetition
    const transitionClass = isVisible ? 'transition-all duration-1000 ease-out' : 'transition-none';

    return (
        <div ref={elementRef} className={`${className} ${transitionClass} ${animationClasses}`}>
            {children}
        </div>
    );
};


// --- Hero Component ---
const Hero = () => {
    return (
        <section 
            id="home" 
            className="bg-white py-16 md:min-h-screen md:flex md:items-center md:py-0" 
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"> 
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    
                    {/* Left Column: Text Content (Animated with Intersection Observer) */}
                    <div className="space-y-4"> 
                        <EntranceAnimator delay={100} className="w-full"> {/* H1 */}
                            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
                                Simple, High-Performance Websites.
                                <br />
                                Made For Growth.
                            </h1>
                        </EntranceAnimator>
                        
                        <EntranceAnimator delay={300} className="w-full"> {/* P tag */}
                            <p className="mt-6 text-xl text-slate-600"> 
                                We craft custom, **lightning-fast web experiences** optimized for speed, accessibility, and high **conversion rates**. Stop losing customers to slow, outdated designs.
                            </p>
                        </EntranceAnimator>
                        
                        <EntranceAnimator delay={500} className="w-full"> {/* CTA */}
                            <a
                                href="https://calendly.com/jvbenitez404/30min"
                                className="mt-10 inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-semibold text-lg rounded-lg shadow-lg shadow-emerald-500/30 hover:bg-emerald-700 hover:shadow-xl transition-all"
                                aria-label="Start Your Simple Site - Contact us to begin your project"
                            >
                                Start Your Simple Site
                                <IconArrowRight />
                            </a>
                        </EntranceAnimator>
                    </div>

                    {/* Right Column: Visual Content (Animated with Intersection Observer) */}
                    <div className="mt-12 md:mt-0"> 
                        <EntranceAnimator delay={200} className="w-full"> {/* Wrapper delay */}
                        
                            {/* 1. DESKTOP LAYERED VIEW (Hidden on Mobile) */}
                            <div className="hidden md:block">
                                
                                {/* Visual Stack Container: Uses relative positioning to set context for floating cards */}
                                <div className="relative w-full mb-12"> 
                                    
                                    {/* Box 1: Main Screenshot (Base Layer) - STATIC, uses content's height */}
                                    <div className="w-full bg-white p-4 rounded-xl shadow-2xl border border-slate-100 z-10">
                                        {/* Browser controls */}
                                        <div className="flex items-center gap-1.5 mb-3 px-2">
                                            <span className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition cursor-pointer" title="Close"></span>
                                            <span className="w-3 h-3 rounded-full bg-amber-500 hover:bg-amber-400 transition cursor-pointer" title="Minimize"></span>
                                            <span className="w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-400 transition cursor-pointer" title="Maximize"></span>
                                        </div>
                                        {/* The image is what gives this div its height, ensuring the column height is correct */}
                                        <img 
                                            src="/salon1.jpg" 
                                            alt="Modern, high-performance web design mockup showing a clean landing page layout." 
                                            className="w-full h-auto rounded-lg object-cover aspect-[4/3]"
                                        />
                                    </div>
                                    
                                    {/* DESKTOP POPUPS: ABSOLUTELY positioned relative to the parent column's relative context */}
                                    
                                    {/* Blazing Fast (TOP RIGHT) - NOW USES PopUpAnimator */}
                                    <PopUpAnimator 
                                        delay={500} 
                                        desktopClasses="absolute top-1 right-[-30px]" 
                                    >
                                        <div className="flex items-center justify-between space-x-3">
                                            <div className="flex items-center space-x-3">
                                                <IconLightning className="w-7 h-7 text-emerald-600 shrink-0" aria-hidden="true" />
                                                <div>
                                                    <p className="text-base font-semibold text-slate-900">Blazing Fast</p>
                                                    <p className="text-sm text-slate-500">Optimized for speed & performance.</p>
                                                </div>
                                            </div>
                                            <IconArrowRight aria-hidden="true" className="w-5 h-5 text-emerald-600 shrink-0" />
                                        </div>
                                    </PopUpAnimator>

                                    {/* Fully Responsive (BOTTOM LEFT) - NOW USES PopUpAnimator */}
                                    <PopUpAnimator 
                                        delay={800} 
                                        desktopClasses="absolute bottom-[-15px] left-[-10px]" 
                                    >
                                        <div className="flex items-center justify-between space-x-3">
                                            <div className="flex items-center space-x-3">
                                                <IconDeviceMobile className="w-7 h-7 text-emerald-600 shrink-0" aria-hidden="true" />
                                                <div>
                                                    <p className="text-base font-semibold text-slate-900">Fully Responsive</p>
                                                    <p className="text-sm text-slate-500">Perfect on every device.</p>
                                                </div>
                                            </div>
                                            <IconArrowRight aria-hidden="true" className="w-5 h-5 text-emerald-600 shrink-0" />
                                        </div>
                                    </PopUpAnimator>
                                    
                                </div>
                            </div>
                        </EntranceAnimator>


                        {/* 2. MOBILE STACKED VIEW (Visible on Mobile) - These elements will inherit the single EntranceAnimator wrapper */}
                        <div className="md:hidden space-y-8">
                            {/* Simplified Screenshot */}
                            <div className="w-full bg-white p-4 rounded-xl shadow-xl border border-slate-100 z-10">
                                {/* Browser controls */}
                                <div className="flex items-center gap-1.5 mb-3 px-2">
                                    <span className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition cursor-pointer" title="Close"></span>
                                    <span className="w-3 h-3 rounded-full bg-amber-500 hover:bg-amber-400 transition cursor-pointer" title="Minimize"></span>
                                    <span className="w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-400 transition cursor-pointer" title="Maximize"></span>
                                </div>
                                <img 
                                    src="/src/assets/salon1.jpg" 
                                    alt="Modern, high-performance web design mockup showing a clean landing page layout." 
                                    className="w-full h-auto rounded-lg object-cover aspect-[4/3]"
                                />
                            </div>

                            {/* Feature Card 1: Blazing Fast (Stacked) */}
                            {/* These elements are stacked on mobile, so they use the main EntranceAnimator wrapper for timing */}
                            <div className="w-full p-4 bg-white rounded-xl shadow-lg border border-emerald-500">
                                <div className="flex items-center justify-between space-x-3">
                                    <div className="flex items-center space-x-3">
                                        <IconLightning className="w-7 h-7 text-emerald-600 shrink-0" aria-hidden="true" />
                                        <div>
                                            <p className="text-base font-semibold text-slate-900">Blazing Fast</p>
                                            <p className="text-sm text-slate-500">Optimized for speed & performance.</p>
                                        </div>
                                    </div>
                                    <IconArrowRight aria-hidden="true" className="w-5 h-5 text-emerald-600 shrink-0" />
                                </div>
                            </div>

                            {/* Feature Card 2: Fully Responsive (Stacked) */}
                            <div className="w-full p-4 bg-white rounded-xl shadow-lg border border-emerald-500">
                                <div className="flex items-center justify-between space-x-3">
                                    <div className="flex items-center space-x-3">
                                        <IconDeviceMobile className="w-7 h-7 text-emerald-600 shrink-0" aria-hidden="true" />
                                        <div>
                                            <p className="text-base font-semibold text-slate-900">Fully Responsive</p>
                                            <p className="text-sm text-slate-500">Perfect on every device.</p>
                                        </div>
                                    </div>
                                    <IconArrowRight aria-hidden="true" className="w-5 h-5 text-emerald-600 shrink-0" />
                                </div>
                            </div>
                        </div>


                        {/* NEW BOTTOM CALLOUT BANNER: The Trust & Guarantee Signal (Visible everywhere) */}
                        <div className="p-4 bg-slate-100 border border-slate-400 rounded-xl shadow-lg flex items-center justify-between mt-8 md:mt-0"> {/* Added mt-8 for mobile spacing */}
                            <div className="flex items-center space-x-4">
                                <IconShieldCheck className="w-8 h-8 text-slate-600 shrink-0" aria-hidden="true" />
                                <div>
                                    {/* UPDATED TEXT: New Promise */}
                                    <p className="text-sm font-semibold text-slate-900">Final Approval Before Payment</p>
                                    <p className="text-xs text-slate-600">You only pay when the finished website is exactly how you want it.</p>
                                </div>
                            </div>
                            <a 
                                href="#guarantee" 
                                className="ml-auto text-sm font-semibold text-emerald-600 hover:text-emerald-800 flex items-center space-x-1 whitespace-nowrap transition-colors"
                            >
                                <span>Read Our Promise</span> <IconArrowRight aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
