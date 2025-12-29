import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import advancedCosmetology from './AdvancedCosmetology.jpg';
import esthetics from './Esthetics.jpg';
import nailTechnology from './Nail Technology.webp';
import barbering from './Barbering.jpg';

interface Course {
  id: number;
  title: string;
  category: string;
  image: string;
  gridClass: string;
}

const courses: Course[] = [
  {
    id: 1,
    title: "Advanced Cosmetology",
    category: "Full Course",
    image: advancedCosmetology,
    gridClass: "md:col-span-2 md:row-span-2"
  },
  {
    id: 2,
    title: "Esthetics",
    category: "Specialized",
    image: esthetics,
    gridClass: "md:col-span-1 md:row-span-1"
  },
  {
    id: 3,
    title: "Nail Technology",
    category: "Certification",
    image: nailTechnology,
    gridClass: "md:col-span-1 md:row-span-2"
  },
  {
    id: 4,
    title: "Barbering",
    category: "Masters",
    image: barbering,
    gridClass: "md:col-span-2 md:row-span-1"
  },
];

export const OurAcademy: React.FC = () => {
  const scrollToInquire = () => {
    const element = document.getElementById('inquire');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="our-academy" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Text Block */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <h2 className="text-zinc-500 mb-4 text-sm font-medium tracking-wide uppercase">Our Programs</h2>
              <h3 className="text-4xl md:text-5xl font-medium leading-tight mb-8">
                The embodiment of <br/>
                <span className="italic font-serif">ideal beauty</span> education.
              </h3>
              <p className="text-zinc-600 mb-8 leading-relaxed">
                Our curriculum is designed to immerse you in an atmosphere of creativity and professionalism. Every detail is carefully thought out to ensure you graduate industry-ready.
              </p>
            </div>
            
            <div className="hidden lg:block">
              <button 
                onClick={scrollToInquire}
                className="group flex items-center gap-3 text-lg font-medium hover:gap-4 transition-all duration-300"
              >
                Inquire Now <ArrowUpRight className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Grid Block (Bento Box) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
            {courses.map((course) => (
              <div 
                key={course.id} 
                className={`relative group overflow-hidden rounded-3xl ${course.gridClass} bg-zinc-100 min-h-[200px]`}
              >
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
                
                {/* Floating Label */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className="backdrop-blur-md bg-white/30 text-white px-4 py-2 rounded-full border border-white/40">
                    <span className="text-sm font-medium">{course.title}</span>
                  </div>
                  <div className="bg-white text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        
        </div>
      </div>
    </section>
  );
};