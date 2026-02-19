import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import NichesSection from '@/components/NichesSection';
import FeaturesSection from '@/components/FeaturesSection';
import StepsSection from '@/components/StepsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import Footer from '@/components/Footer';
import AuthModal from '@/components/AuthModal';

const LandingPage = () => {
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'

  const handleOpenAuth = (mode) => {
    setAuthMode(mode);
    setShowAuth(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar onOpenAuth={handleOpenAuth} />
      <Hero />
      <NichesSection />
      <FeaturesSection />
      <StepsSection />
      <TestimonialsSection />
      <Footer />
      <AuthModal 
        isOpen={showAuth} 
        onClose={() => setShowAuth(false)} 
        initialMode={authMode}
      />
    </div>
  );
};

export default LandingPage;