import React from 'react';

// --- SVGs ---
const IconMenu = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

// --- Navbar Component ---
const Navbar = () => {
    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo - Text updated to 'Easy Fast Websites' */}
                    <a href="#" className="flex items-center gap-2"> 
                        <span className="font-bold text-lg text-slate-900">Easy Fast Websites</span>
                    </a>

                    {/* Desktop Nav Links */}
                    <div className="hidden md:flex items-center space-x-6">
                        <a href="#home" className="text-slate-600 hover:text-emerald-600 transition-colors">Home</a>
                        <a href="#features" className="text-slate-600 hover:text-emerald-600 transition-colors">Features</a>
                        <a href="#how-it-works" className="text-slate-600 hover:text-emerald-600 transition-colors">How It Works</a>
                        
                        {/* Added Missing Links */}
                        <a href="#pricing" className="text-slate-600 hover:text-emerald-600 transition-colors">Pricing</a>
                        <a href="#contact" className="text-slate-600 hover:text-emerald-600 transition-colors">Contact</a> 
                        
                        {/* CTA Button updated to 'Book a Call' with Calendly link */}
                        <a 
                            href="https://calendly.com/jvbenitez404/30min" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white font-semibold text-sm rounded-lg shadow-lg shadow-emerald-500/30 hover:bg-emerald-700 transition-all"
                        >
                            Book a Call
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button className="text-slate-600">
                            <IconMenu />
                        </button>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
