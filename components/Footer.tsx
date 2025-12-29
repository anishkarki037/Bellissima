import React from 'react';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24 pb-12 px-6 md:px-12 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold uppercase font-serif mb-6">Bellissima</h2>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Empowering the next generation of beauty professionals with excellence, creativity, and passion.
            </p>
          </div>

          {/* <div>
            <h3 className="font-medium mb-6">Programs</h3>
            <ul className="space-y-4 text-sm text-zinc-600">
              <li><a href="#" className="hover:text-black">Cosmetology</a></li>
              <li><a href="#" className="hover:text-black">Esthetics</a></li>
              <li><a href="#" className="hover:text-black">Nail Technology</a></li>
              <li><a href="#" className="hover:text-black">Makeup Artistry</a></li>
            </ul>
          </div> */}

          <div>
            <h3 className="font-medium mb-6">Academy</h3>
            <ul className="space-y-4 text-sm text-zinc-600">
              <li><a href="#" className="hover:text-black">About Us</a></li>
              <li><a href="#" className="hover:text-black">Admissions</a></li>
              <li><a href="#" className="hover:text-black">Financial Aid</a></li>
              <li><a href="#" className="hover:text-black">Careers</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium mb-6">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-100 text-xs text-zinc-400">
          <p>© 2026 Bellissima Beauty Academy. All rights reserved.</p>
          {/* <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-black">Privacy Policy</a>
            <a href="#" className="hover:text-black">Terms of Service</a>
          </div> */}
        </div>
      </div>
    </footer>
  );
};