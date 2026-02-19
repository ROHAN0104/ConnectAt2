import React from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const Hero = () => {
  const images = [
    'https://images.unsplash.com/photo-1677078610152-8a627d8ced8d?q=80&w=2000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1760813360432-9b5d79eb9679?q=80&w=2000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1624555130296-e551faf8969b?q=80&w=2000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1595419580155-6e6691f102cd?q=80&w=2000&auto=format&fit=crop',
    'https://images.pexels.com/photos/7414108/pexels-photo-7414108.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  ];

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Scrolling Background */}
      <div className="absolute inset-0 flex animate-marquee">
        {[...images, ...images].map((img, idx) => (
          <div key={idx} className="flex-shrink-0 w-1/3 h-full">
            <img src={img} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/50 to-white"></div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6">
            Connect, Collaborate,
            <span className="text-emerald-600"> Create Impact</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-12 leading-relaxed">
            Bridging startups, investors, researchers, and mentors in one platform
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative" data-testid="hero-search-bar">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search for startups, investors, or opportunities..."
              className="pl-12 h-14 rounded-full border-2 border-slate-200 focus:border-emerald-500 shadow-lg text-base"
            />
          </div>
        </motion.div>
      </div>

      {/* Custom animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;