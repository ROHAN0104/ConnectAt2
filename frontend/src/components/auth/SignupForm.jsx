import React, { useState } from 'react';
import RoleSelection from './RoleSelection';
import InvestorSignupForm from './InvestorSignupForm';
import StartupSignupForm from './StartupSignupForm';
import ResearcherSignupForm from './ResearcherSignupForm';
import MentorSignupForm from './MentorSignupForm';

const SignupForm = ({ onClose }) => {
  const [step, setStep] = useState('role'); // 'role', 'investor', 'startup', 'researcher', 'mentor'

  const renderStep = () => {
    switch (step) {
      case 'role':
        return <RoleSelection onSelectRole={setStep} />;
      case 'investor':
        return <InvestorSignupForm onClose={onClose} onBack={() => setStep('role')} />;
      case 'startup':
        return <StartupSignupForm onClose={onClose} onBack={() => setStep('role')} />;
      case 'researcher':
        return <ResearcherSignupForm onClose={onClose} onBack={() => setStep('role')} />;
      case 'mentor':
        return <MentorSignupForm onClose={onClose} onBack={() => setStep('role')} />;
      default:
        return <RoleSelection onSelectRole={setStep} />;
    }
  };

  return <div>{renderStep()}</div>;
};

export default SignupForm;