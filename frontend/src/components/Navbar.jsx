import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const Navbar = ({ onOpenAuth }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/70 backdrop-blur-xl shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <span className="font-manrope font-extrabold text-2xl tracking-tighter">
              <span className="text-emerald-600">Connect</span>
              <span className="text-black">At</span>
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="about-section"
              smooth={true}
              duration={500}
              className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors cursor-pointer"
              data-testid="nav-about-link"
            >
              About Us
            </Link>
            <Link
              to="testimonials-section"
              smooth={true}
              duration={500}
              className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors cursor-pointer"
              data-testid="nav-work-link"
            >
              Our Work
            </Link>
            <a
              href="/contact"
              className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
              data-testid="nav-contact-link"
            >
              Connect Us
            </a>
            <Button
              onClick={() => onOpenAuth('login')}
              className="bg-emerald-600 text-white rounded-full px-6 py-2 hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-500/25 transform hover:-translate-y-0.5"
              data-testid="nav-login-button"
            >
              Login / Signup
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;