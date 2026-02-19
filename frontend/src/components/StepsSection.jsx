import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, FileEdit, Users } from 'lucide-react';

const StepsSection = () => {
  const steps = [
    {
      icon: UserPlus,
      title: 'Login to our page',
      image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?q=80&w=400&auto=format&fit=crop',
    },
    {
      icon: FileEdit,
      title: 'Fill the details',
      image: 'https://images.unsplash.com/photo-1554224311-beee4f0d696c?q=80&w=400&auto=format&fit=crop',
    },
    {
      icon: Users,
      title: 'Connect with people',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=400&auto=format&fit=crop',
    },
  ];

  return (
    <section id="about-section" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
            You're <span className="text-emerald-600">3 steps away</span> from us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05, y: -8 }}
                className="flex flex-col items-center text-center group cursor-pointer"
                data-testid={`step-card-${idx}`}
              >
                <div className="w-64 h-64 rounded-full bg-white shadow-xl overflow-hidden mb-6 relative group-hover:shadow-2xl group-hover:shadow-emerald-500/20 transition-all duration-300">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-emerald-600/0 group-hover:bg-emerald-600/20 transition-all duration-300 flex items-center justify-center">
                    <Icon className="w-16 h-16 text-white opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StepsSection;