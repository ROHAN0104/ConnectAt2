import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
      quote: 'Connect At transformed how we find investors. Within weeks, we secured Series A funding through the platform.',
    },
    {
      name: 'Michael Chen',
      role: 'Angel Investor',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      quote: 'The quality of startups on this platform is exceptional. I have made three investments already.',
    },
    {
      name: 'Dr. Emily Rodriguez',
      role: 'Research Scientist',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop',
      quote: 'Finally, a platform where academic research meets commercial opportunity. Game-changing for researchers.',
    },
    {
      name: 'David Kim',
      role: 'Startup Mentor',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
      quote: 'Mentoring through Connect At has been incredibly rewarding. The platform makes it easy to give back.',
    },
    {
      name: 'Lisa Anderson',
      role: 'Founder, GreenTech Solutions',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
      quote: 'From idea to launch in 6 months, thanks to the connections I made here. Absolutely transformative.',
    },
  ];

  return (
    <section id="testimonials-section" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 text-center">
          <span className="text-emerald-600">Testimonials</span>
        </h2>
      </div>

      <div className="relative">
        <div className="flex animate-scroll-left">
          {[...testimonials, ...testimonials].map((testimonial, idx) => (
            <motion.div
              key={idx}
              className="flex-shrink-0 w-[400px] mx-4"
            >
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 h-full" data-testid={`testimonial-card-${idx % testimonials.length}`}>
                <Quote className="w-10 h-10 text-emerald-600 mb-4" />
                <p className="text-slate-600 text-base leading-relaxed mb-6">
                  {testimonial.quote}
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-slate-900">{testimonial.name}</h4>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll-left {
          animation: scroll-left 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;