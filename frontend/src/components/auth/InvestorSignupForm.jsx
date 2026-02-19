import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const InvestorSignupForm = ({ onClose, onBack }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [showWelcome, setShowWelcome] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    investmentType: 'angel',
    countryCode: '+1',
    phone: '',
    location: '',
    investmentPreference: '',
    industries: [],
    expertise: '',
    about: '',
    equityRange: '1-5',
  });

  const handleSubmit = async () => {
    if (formData.about.length < 100) {
      toast.error('About section must be at least 100 characters');
      return;
    }

    try {
      const response = await axios.post(`${API}/auth/signup/investor`, formData);
      
      if (response.data.success) {
        setShowWelcome(true);
        setTimeout(() => {
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('user', JSON.stringify(response.data.user));
          onClose();
          navigate('/dashboard');
        }, 2000);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Signup failed. Please try again.');
    }
  };

  if (showWelcome) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-8">
        <div className="animate-bounce mb-6">
          <CheckCircle className="w-20 h-20 text-emerald-600" />
        </div>
        <h2 className="text-3xl font-bold text-emerald-600 mb-2">Welcome Onboard!</h2>
        <p className="text-slate-600">Redirecting to your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-4">
      {currentStep === 1 ? (
        <>
          <div className="flex items-center gap-4 mb-4">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Hello Investor! 💼</h2>
              <p className="text-sm text-slate-600">Step 1 of 2</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>First Name</Label>
              <Input
                placeholder="John"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="h-12 rounded-lg bg-slate-50"
                required
                data-testid="investor-firstname-input"
              />
            </div>
            <div className="space-y-2">
              <Label>Last Name</Label>
              <Input
                placeholder="Doe"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="h-12 rounded-lg bg-slate-50"
                required
                data-testid="investor-lastname-input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              type="email"
              placeholder="investor@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="h-12 rounded-lg bg-slate-50"
              required
              data-testid="investor-email-input"
            />
          </div>

          <div className="space-y-2">
            <Label>Password</Label>
            <Input
              type="password"
              placeholder="Create a strong password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="h-12 rounded-lg bg-slate-50"
              required
              data-testid="investor-password-input"
            />
          </div>

          <div className="space-y-2">
            <Label>Investment Type</Label>
            <RadioGroup value={formData.investmentType} onValueChange={(val) => setFormData({ ...formData, investmentType: val })}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="angel" id="angel" />
                <Label htmlFor="angel">Angel</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="family" id="family" />
                <Label htmlFor="family">Family Office</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="vc" id="vc" />
                <Label htmlFor="vc">VC</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label>Contact</Label>
            <div className="flex gap-2">
              <Select value={formData.countryCode} onValueChange={(val) => setFormData({ ...formData, countryCode: val })}>
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="+1">🇺🇸 +1</SelectItem>
                  <SelectItem value="+44">🇬🇧 +44</SelectItem>
                  <SelectItem value="+91">🇮🇳 +91</SelectItem>
                  <SelectItem value="+86">🇨🇳 +86</SelectItem>
                </SelectContent>
              </Select>
              <Input
                type="tel"
                placeholder="123-456-7890"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="flex-1 h-12 rounded-lg bg-slate-50"
                data-testid="investor-phone-input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Location</Label>
            <Input
              placeholder="San Francisco, CA"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="h-12 rounded-lg bg-slate-50"
              data-testid="investor-location-input"
            />
          </div>

          <Button
            onClick={() => setCurrentStep(2)}
            className="w-full h-12 bg-black hover:bg-emerald-600 text-white rounded-full"
            data-testid="investor-continue-step1"
          >
            Continue
          </Button>
        </>
      ) : (
        <>
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-slate-900">Investment Preferences</h2>
            <p className="text-sm text-slate-600">Step 2 of 2</p>
          </div>

          <div className="space-y-2">
            <Label>Investment Preference</Label>
            <Select value={formData.investmentPreference} onValueChange={(val) => setFormData({ ...formData, investmentPreference: val })}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select preference" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="angel">Angel</SelectItem>
                <SelectItem value="vc">VC</SelectItem>
                <SelectItem value="strategic">Strategic</SelectItem>
                <SelectItem value="mentorship">Mentorship</SelectItem>
                <SelectItem value="silent">Silent</SelectItem>
                <SelectItem value="board">Board</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Industries to Focus (Max 5)</Label>
            <Select value={formData.industries[0]} onValueChange={(val) => setFormData({ ...formData, industries: [val] })}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select industries" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fintech">Fintech</SelectItem>
                <SelectItem value="biotech">Biotech</SelectItem>
                <SelectItem value="edtech">Edtech</SelectItem>
                <SelectItem value="healthtech">Healthtech</SelectItem>
                <SelectItem value="cleantech">Cleantech</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Area of Expertise (up to 4 tags)</Label>
            <Input
              placeholder="e.g., SaaS, Mobile Apps, AI, Blockchain"
              value={formData.expertise}
              onChange={(e) => setFormData({ ...formData, expertise: e.target.value })}
              className="h-12 rounded-lg bg-slate-50"
              data-testid="investor-expertise-input"
            />
          </div>

          <div className="space-y-2">
            <Label>Tell us about yourself (100-1000 words)</Label>
            <Textarea
              placeholder="Share your investment philosophy, experience, and what you're looking for..."
              value={formData.about}
              onChange={(e) => setFormData({ ...formData, about: e.target.value })}
              className="min-h-32 rounded-lg bg-slate-50"
              maxLength={1000}
              data-testid="investor-about-textarea"
            />
            <p className="text-sm text-slate-500">{formData.about.length} / 1000 characters</p>
          </div>

          <div className="space-y-2">
            <Label>Equity Range (%)</Label>
            <RadioGroup value={formData.equityRange} onValueChange={(val) => setFormData({ ...formData, equityRange: val })}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="1-5" id="eq1" />
                <Label htmlFor="eq1">1-5%</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="5-15" id="eq2" />
                <Label htmlFor="eq2">5-15%</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="15-25" id="eq3" />
                <Label htmlFor="eq3">15-25%</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="25-45" id="eq4" />
                <Label htmlFor="eq4">25-45%</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="45+" id="eq5" />
                <Label htmlFor="eq5">45% and more</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(1)}
              className="flex-1 h-12 rounded-full"
            >
              Back
            </Button>
            <Button
              onClick={handleSubmit}
              className="flex-1 h-12 bg-black hover:bg-emerald-600 text-white rounded-full"
              data-testid="investor-submit-button"
            >
              Complete Signup
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default InvestorSignupForm;