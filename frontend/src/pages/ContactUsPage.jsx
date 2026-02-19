import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const ContactUsPage = () => {
  const navigate = useNavigate();
  const team = [
    { name: 'John Doe', position: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop', bio: 'Visionary leader with 15+ years in tech startups and venture capital.' },
    { name: 'Jane Smith', position: 'CTO', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop', bio: 'Tech innovator specializing in scalable platforms and AI solutions.' },
    { name: 'Mike Johnson', position: 'Head of Growth', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop', bio: 'Growth hacker with a track record of scaling startups to unicorn status.' },
    { name: 'Sarah Williams', position: 'Head of Design', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop', bio: 'Award-winning designer creating delightful user experiences.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <span className="font-manrope font-extrabold text-xl tracking-tighter cursor-pointer" onClick={() => navigate('/')}>
              <span className="text-emerald-600">Connect</span>
              <span className="text-black">At</span>
            </span>
            <Button onClick={() => navigate('/')} variant="outline">
              Back to Home
            </Button>
          </div>
        </div>
      </nav>

      {/* Who is Connect At */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Who is <span className="text-emerald-600">Connect At?</span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Connect At is more than a platform—it's a movement. We're building the future where startups, investors, researchers, and mentors come together to create meaningful impact.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Our mission is to democratize access to opportunities, foster innovation, and accelerate growth by connecting the right people at the right time.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
                alt="Team collaboration"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 text-center mb-16">
            Meet the <span className="text-emerald-600">People</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                whileHover={{ rotateY: 180 }}
                transition={{ duration: 0.6 }}
                className="perspective-1000"
                data-testid={`team-card-${idx}`}
              >
                <div className="relative w-full h-96 preserve-3d">
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden">
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-full">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-64 object-cover"
                      />
                      <div className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-bold text-lg text-slate-900">{member.name}</h3>
                            <p className="text-sm text-slate-600">{member.position}</p>
                          </div>
                          <Linkedin className="w-5 h-5 text-emerald-600" />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180">
                    <div className="bg-emerald-600 rounded-2xl shadow-lg p-6 h-full flex flex-col justify-center">
                      <p className="text-white text-sm leading-relaxed">{member.bio}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
};

export default ContactUsPage;