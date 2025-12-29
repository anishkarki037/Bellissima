import React from 'react';
import { Star } from 'lucide-react';
import { Button } from './ui/Button';
import bg1 from './bg1.webp';
import bg2 from './bg2.jpg';

export const Hero: React.FC = () => {
  const scrollToInquire = () => {
    const element = document.getElementById('inquire');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative w-full min-h-screen pt-32 pb-12 px-6 md:px-12 flex flex-col justify-center overflow-hidden bg-white">
      {/* Abstract Background Shape */}
      <div className="absolute top-0 right-0 w-[40%] h-full bg-zinc-50 -z-10 hidden lg:block rounded-l-[100px]"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Column: Content */}
        <div className="lg:col-span-6 flex flex-col gap-10 z-10">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 w-fit bg-white/50 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-black animate-pulse"></span>
            <span className="text-xs font-medium tracking-wide uppercase text-zinc-600">Enrollment Open 2026</span>
          </div>

          {/* Heading */}
          <div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[0.95] text-black">
              Define <br/>
              <span className="font-serif italic font-light text-zinc-800 ml-4">Your Future</span>
            </h1>
            <p className="mt-8 text-lg text-zinc-500 leading-relaxed max-w-lg">
              The premier destination for aspiring beauty professionals. We combine classical techniques with modern innovation to shape the artists of tomorrow.
            </p>
          </div>
          
          {/* Actions */}
          <div className="flex flex-wrap items-center gap-6">
            <Button onClick={scrollToInquire} className="h-14 px-10 text-base">
              Inquire Now
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="pt-8 border-t border-zinc-100 flex items-center gap-8">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-zinc-100 overflow-hidden">
                   <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="Student" className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-white bg-black text-white flex items-center justify-center text-xs font-medium">
                500+
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-black">
                <Star size={14} fill="black" />
                <Star size={14} fill="black" />
                <Star size={14} fill="black" />
                <Star size={14} fill="black" />
                <Star size={14} fill="black" />
              </div>
              <span className="text-xs text-zinc-400 mt-1 font-medium">Rated 5.0 by Graduates</span>
            </div>
          </div>
        </div>

        {/* Right Column: Visuals */}
        <div className="lg:col-span-6 relative h-[420px] md:h-[600px] w-full block">
          
          {/* Main Large Image (responsive sizes) */}
          <div className="absolute right-0 top-0 w-full md:w-[85%] h-[420px] md:h-[550px] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl z-10">
            <img 
              src={bg1} 
              alt="Beauty Academy Student" 
              className="w-full h-full object-cover"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>

          {/* Secondary Floating Image (hidden on small screens) */}
          <div className="absolute bottom-6 left-1/2 md:left-0 transform -translate-x-1/2 md:translate-x-0 md:bottom-12 w-56 md:w-64 h-64 md:h-72 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border-8 border-white shadow-xl z-20 hidden md:block">
            <img 
              src={bg2} 
              alt="Makeup Application" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Decorative Label (repositioned for small screens) */}
          <div className="absolute top-8 md:top-24 left-1/2 md:-left-6 transform -translate-x-1/2 md:translate-x-0 bg-white py-3 px-5 md:py-4 md:px-6 rounded-xl shadow-xl z-30 flex flex-col items-center border border-zinc-100 rotate-[-6deg]">
            <span className="text-2xl md:text-3xl font-serif italic font-bold">#1</span>
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">Academy</span>
          </div>

        </div>
      </div>
    </section>
  );
};