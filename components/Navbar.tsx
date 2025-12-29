import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Left: Menu Trigger (Aesthetic choice from reference) */}
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="hidden md:flex items-center gap-2 px-6 py-2 rounded-full border border-black hover:bg-black hover:text-white transition-colors"
        >
          <span className="text-sm font-medium">Menu</span>
        </button>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="md:hidden p-2"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Center: Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <h1 className="text-2xl font-bold tracking-tighter uppercase font-serif">Bellissima</h1>
          <p className="text-[10px] tracking-[0.3em] uppercase text-zinc-500">Beauty Academy</p>
        </div>

        {/* Right: CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Button onClick={() => scrollToSection('inquire')}>
            Inquire Now
          </Button>
        </div>
      </div>

      {/* Full Screen Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-[60] flex flex-col p-6 animate-in fade-in duration-200">
          <div className="flex justify-between items-center mb-12">
            <span className="text-xl font-serif">Menu</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 border border-black rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex flex-col gap-6 text-3xl font-light">
            {['Hero', 'Our Academy', 'Why Us', 'Inquire'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                className="text-left hover:text-zinc-500 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-auto">
            <p className="text-sm text-zinc-400">© 2024 Bellissima Academy</p>
          </div>
        </div>
      )}
    </nav>
  );
};