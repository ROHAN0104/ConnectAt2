import React from 'react';
import { Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo and tagline */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <span className="font-manrope font-extrabold text-2xl tracking-tighter">
                <span className="text-emerald-500">Connect</span>
                <span className="text-white">At</span>
              </span>
            </div>
            <p className="text-slate-400 max-w-md">
              Bridging the gap between startups, investors, researchers, and mentors. Building the future together.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-emerald-600 transition-colors flex items-center justify-center" data-testid="footer-linkedin">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-emerald-600 transition-colors flex items-center justify-center" data-testid="footer-twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-emerald-600 transition-colors flex items-center justify-center" data-testid="footer-email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors">About Us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors">How It Works</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors">Success Stories</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors">FAQs</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-500 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>© 2026 Connect At. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;