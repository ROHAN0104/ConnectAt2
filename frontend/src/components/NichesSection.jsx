import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NichesSection = () => {
  const scrollRef = useRef(null);

  const niches = [
    { name: 'Fintech', image: 'https://images.unsplash.com/photo-1766297247287-9bf80d5f8281?q=80&w=800&auto=format&fit=crop' },
    { name: 'BioTech', image: 'https://images.unsplash.com/photo-1758206523826-a65d4cf070aa?q=80&w=800&auto=format&fit=crop' },
    { name: 'EdTech', image: 'https://images.pexels.com/photos/8879120/pexels-photo-8879120.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { name: 'HealthTech', image: 'https://images.pexels.com/photos/8439001/pexels-photo-8439001.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { name: 'AI & ML', image: 'https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=800&auto=format&fit=crop' },
    { name: 'CleanTech', image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=800&auto=format&fit=crop' },
    { name: 'AgriTech', image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=800&auto=format&fit=crop' },
    { name: 'SaaS', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop' },
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            Explore <span className="text-emerald-600">Niches</span>
          </h2>
          <div className="flex gap-2">
            <Button
              onClick={() => scroll('left')}
              variant="outline"
              size="icon"
              className="rounded-full"
              data-testid="niche-scroll-left"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              onClick={() => scroll('right')}
              variant="outline"
              size="icon"
              className="rounded-full"
              data-testid="niche-scroll-right"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto hide-scrollbar pb-4"
        >
          {niches.map((niche, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="min-w-[280px] h-[350px] rounded-2xl relative group cursor-pointer overflow-hidden flex-shrink-0"
              data-testid={`niche-card-${idx}`}
            >
              <img
                src={niche.image}
                alt={niche.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent group-hover:from-emerald-900/70 transition-all duration-500"></div>
              <div className="absolute bottom-8 left-6 right-6">
                <h3 className="text-2xl font-bold text-white">{niche.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NichesSection;