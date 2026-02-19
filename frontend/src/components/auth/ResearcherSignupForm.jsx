import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, CheckCircle, Plus, X } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ResearcherSignupForm = ({ onClose, onBack }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [showWelcome, setShowWelcome] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    countryCode: '+1',
    phone: '',
    location: '',
    institution: '',
    otherInstitution: '',
    researchInterests: [],
    publications: [''],
    about: '',
    experience: 'exploring',
  });

  const [currentTag, setCurrentTag] = useState('');

  const addTag = () => {
    if (currentTag.trim() && formData.researchInterests.length < 10) {
      setFormData({
        ...formData,
        researchInterests: [...formData.researchInterests, currentTag.trim()]
      });
      setCurrentTag('');
    }
  };

  const removeTag = (index) => {
    setFormData({
      ...formData,
      researchInterests: formData.researchInterests.filter((_, i) => i !== index)
    });
  };

  const addPublicationLink = () => {
    setFormData({
      ...formData,
      publications: [...formData.publications, '']
    });
  };

  const updatePublicationLink = (index, value) => {
    const newPubs = [...formData.publications];
    newPubs[index] = value;
    setFormData({ ...formData, publications: newPubs });
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post(`${API}/auth/signup/researcher`, formData);
      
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
              <h2 className="text-2xl font-bold text-slate-900">Hello Researcher! 🧪</h2>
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
                data-testid="researcher-firstname-input"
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
                data-testid="researcher-lastname-input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              type="email"
              placeholder="researcher@university.edu"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="h-12 rounded-lg bg-slate-50"
              required
              data-testid="researcher-email-input"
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
              data-testid="researcher-password-input"
            />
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
                data-testid="researcher-phone-input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Location</Label>
            <Input
              placeholder="Cambridge, MA"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="h-12 rounded-lg bg-slate-50"
              data-testid="researcher-location-input"
            />
          </div>

          <div className="space-y-2">
            <Label>Institution</Label>
            <Select value={formData.institution} onValueChange={(val) => setFormData({ ...formData, institution: val })}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select institution" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inst1">MIT</SelectItem>
                <SelectItem value="inst2">Stanford University</SelectItem>
                <SelectItem value="inst3">Harvard University</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            {formData.institution === 'other' && (
              <Input
                placeholder="Please specify..."
                value={formData.otherInstitution}
                onChange={(e) => setFormData({ ...formData, otherInstitution: e.target.value })}
                className="h-12 rounded-lg bg-slate-50 mt-2"
              />
            )}
          </div>

          <Button
            onClick={() => setCurrentStep(2)}
            className="w-full h-12 bg-black hover:bg-emerald-600 text-white rounded-full"
            data-testid="researcher-continue-step1"
          >
            Continue
          </Button>
        </>
      ) : (
        <>
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-slate-900">Research Profile</h2>
            <p className="text-sm text-slate-600">Step 2 of 2</p>
          </div>

          <div className="space-y-2">
            <Label>Research Interests (Add tags)</Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., AI, Quantum Computing"
                value={currentTag}
                onChange={(e) => setCurrentTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                className="h-12 rounded-lg bg-slate-50"
                data-testid="researcher-interest-input"
              />
              <Button type="button" onClick={addTag} size="icon" className="h-12 w-12 rounded-full">
                <Plus className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.researchInterests.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm flex items-center gap-2">
                  {tag}
                  <X className="w-4 h-4 cursor-pointer" onClick={() => removeTag(idx)} />
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Publications (if any)</Label>
            {formData.publications.map((pub, idx) => (
              <Input
                key={idx}
                placeholder={`Publication link ${idx + 1}`}
                value={pub}
                onChange={(e) => updatePublicationLink(idx, e.target.value)}
                className="h-12 rounded-lg bg-slate-50"
                data-testid={`researcher-publication-${idx}`}
              />
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={addPublicationLink}
              className="w-full rounded-lg"
            >
              Add More Links
            </Button>
          </div>

          <div className="space-y-2">
            <Label>Tell us about yourself</Label>
            <Textarea
              placeholder="Share your research background, interests, and goals..."
              value={formData.about}
              onChange={(e) => setFormData({ ...formData, about: e.target.value })}
              className="min-h-32 rounded-lg bg-slate-50"
              data-testid="researcher-about-textarea"
            />
          </div>

          <div className="space-y-2">
            <Label>Experience</Label>
            <RadioGroup value={formData.experience} onValueChange={(val) => setFormData({ ...formData, experience: val })}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="exploring" id="exp1" />
                <Label htmlFor="exp1">Exploring</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="1-3" id="exp2" />
                <Label htmlFor="exp2">1-3 years</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="4-5" id="exp3" />
                <Label htmlFor="exp3">4-5 years</Label>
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
              data-testid="researcher-submit-button"
            >
              Complete Signup
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default ResearcherSignupForm;