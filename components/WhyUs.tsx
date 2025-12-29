import React from 'react';
import { Award, Users, Briefcase, Star } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const features = [
    {
      title: "Expert Instructors",
      desc: "Learn from industry leaders with decades of real-world experience in high-fashion and salon management.",
      icon: <Award className="w-6 h-6" />
    },
    {
      title: "Small Class Sizes",
      desc: "We maintain a low student-to-teacher ratio to ensure personalized attention and mentorship for every student.",
      icon: <Users className="w-6 h-6" />
    },
    {
      title: "Career Placement",
      desc: "Our exclusive network of salon partners ensures 95% of our graduates find employment within 3 months.",
      icon: <Briefcase className="w-6 h-6" />
    },
    {
      title: "Premium Kit",
      desc: "Receive a professional-grade kit stocked with top-tier brands used in luxury salons worldwide.",
      icon: <Star className="w-6 h-6" />
    }
  ];

  return (
    <section id="why-us" className="py-24 px-6 md:px-12 bg-black text-white rounded-t-[3rem] -mt-12 relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20">
          <h2 className="text-4xl md:text-6xl font-light tracking-tight max-w-2xl">
            Why aspiring artists <br/>
            <span className="italic font-serif text-zinc-400">choose Bellissima.</span>
          </h2>
          <p className="text-zinc-400 mt-6 md:mt-0 max-w-xs text-sm leading-relaxed">
            We don't just teach beauty; we cultivate careers and foster artistic expression through rigorous, modern training.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group p-6 rounded-2xl border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all duration-300">
              <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-medium mb-3">{feature.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};