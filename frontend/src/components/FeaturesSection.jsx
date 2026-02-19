import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      title: 'DREAM BIG SCALE FAST',
      desc: 'Transform your ambitious ideas into scalable ventures with the right connections and resources.',
    },
    {
      title: 'INVEST IN THE FUTURE',
      desc: 'Discover high-potential startups and innovative projects that shape tomorrow.',
    },
    {
      title: 'BE THE CHANGE MAKER',
      desc: 'Join a community of visionaries driving real impact across industries.',
    },
    {
      title: 'FROM LAB TO LAUNCH',
      desc: 'Bridge the gap between groundbreaking research and market-ready solutions.',
    },
  ];

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-emerald-600 p-12 rounded-2xl relative overflow-hidden group cursor-pointer transition-all duration-500 hover:bg-black"
              data-testid={`feature-card-${idx}`}
            >
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-emerald-50 text-lg mb-8 leading-relaxed">
                  {feature.desc}
                </p>
                <button className="text-white font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                  Connect Us <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              {/* Decorative element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;