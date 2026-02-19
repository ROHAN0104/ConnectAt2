import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Rocket, Microscope, Award } from 'lucide-react';

const RoleSelection = ({ onSelectRole }) => {
  const roles = [
    { id: 'investor', icon: Briefcase, label: 'Investor', desc: 'Fund the next big idea' },
    { id: 'startup', icon: Rocket, label: 'Startup', desc: 'Launch your venture' },
    { id: 'researcher', icon: Microscope, label: 'Researcher', desc: 'Commercialize your research' },
    { id: 'mentor', icon: Award, label: 'Mentor', desc: 'Guide the next generation' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Join Connect At</h2>
        <p className="text-sm sm:text-base text-slate-600 mb-2">Let's get you started on your journey to connect, collaborate, and create impact.</p>
        <p className="text-base sm:text-lg font-semibold text-emerald-600">How should we welcome you?</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {roles.map((role) => {
          const Icon = role.icon;
          return (
            <motion.button
              key={role.id}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectRole(role.id)}
              className="p-4 sm:p-6 rounded-2xl border-2 border-slate-200 hover:border-emerald-500 bg-white hover:bg-emerald-50 transition-all group text-left"
              data-testid={`role-select-${role.id}`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-emerald-100 group-hover:bg-emerald-600 flex items-center justify-center mb-3 sm:mb-4 transition-colors">
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-1">{role.label}</h3>
                <p className="text-xs sm:text-sm text-slate-600">{role.desc}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default RoleSelection;