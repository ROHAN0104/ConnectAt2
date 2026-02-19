import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, CheckCircle, Upload } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const StartupSignupForm = ({ onClose, onBack }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [showWelcome, setShowWelcome] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    sector: '',
    countryCode: '+1',
    phone: '',
    location: '',
    companyName: '',
    description: '',
    fundingValue: '',
    startupDetails: null,
    size: '1-20',
    industryType: 'service',
    stage: 'idea',
    currentFunding: 'bootstrapped',
    otherFunding: '',
  });

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setFormData({ ...formData, startupDetails: file });
      toast.success('PDF uploaded successfully');
    } else {
      toast.error('Please upload a PDF file');
    }
  };

  const handleSubmit = async () => {
    if (formData.description.length < 100) {
      toast.error('Description must be at least 100 characters');
      return;
    }

    try {
      const submitData = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key]) {
          submitData.append(key, formData[key]);
        }
      });

      const response = await axios.post(`${API}/auth/signup/startup`, submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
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
              <h2 className="text-2xl font-bold text-slate-900">Hello Startup! 🚀</h2>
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
                data-testid="startup-firstname-input"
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
                data-testid="startup-lastname-input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              type="email"
              placeholder="founder@startup.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="h-12 rounded-lg bg-slate-50"
              required
              data-testid="startup-email-input"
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
              data-testid="startup-password-input"
            />
          </div>

          <div className="space-y-2">
            <Label>Company Name</Label>
            <Input
              placeholder="Your Startup Name"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className="h-12 rounded-lg bg-slate-50"
              data-testid="startup-company-input"
            />
          </div>

          <div className="space-y-2">
            <Label>Sector</Label>
            <Select value={formData.sector} onValueChange={(val) => setFormData({ ...formData, sector: val })}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select sector" />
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
                data-testid="startup-phone-input"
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
              data-testid="startup-location-input"
            />
          </div>

          <Button
            onClick={() => setCurrentStep(2)}
            className="w-full h-12 bg-black hover:bg-emerald-600 text-white rounded-full"
            data-testid="startup-continue-step1"
          >
            Continue
          </Button>
        </>
      ) : (
        <>
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-slate-900">Startup Details</h2>
            <p className="text-sm text-slate-600">Step 2 of 2</p>
          </div>

          <div className="space-y-2">
            <Label>Description (100-2000 characters)</Label>
            <Textarea
              placeholder="Describe your startup, mission, and vision..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="min-h-32 rounded-lg bg-slate-50"
              maxLength={2000}
              data-testid="startup-description-textarea"
            />
            <p className="text-sm text-slate-500">{formData.description.length} / 2000 characters</p>
          </div>

          <div className="space-y-2">
            <Label>Funding Value Seeking (INR)</Label>
            <Input
              type="text"
              placeholder="50,00,000"
              value={formData.fundingValue}
              onChange={(e) => setFormData({ ...formData, fundingValue: e.target.value })}
              className="h-12 rounded-lg bg-slate-50"
              data-testid="startup-funding-input"
            />
          </div>

          <div className="space-y-2">
            <Label>Upload Startup Details (PDF)</Label>
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-emerald-500 transition-colors cursor-pointer">
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
                className="hidden"
                id="pdf-upload"
                data-testid="startup-pdf-upload"
              />
              <label htmlFor="pdf-upload" className="cursor-pointer">
                <Upload className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <p className="text-sm text-slate-600">
                  {formData.startupDetails ? formData.startupDetails.name : 'Click to upload PDF'}
                </p>
              </label>
            </div>
            <Button variant="link" className="text-emerald-600">Download Template</Button>
          </div>

          <div className="space-y-2">
            <Label>Size of Startup</Label>
            <RadioGroup value={formData.size} onValueChange={(val) => setFormData({ ...formData, size: val })}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="1-20" id="s1" />
                <Label htmlFor="s1">1-20</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="21-80" id="s2" />
                <Label htmlFor="s2">21-80</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="82-150" id="s3" />
                <Label htmlFor="s3">82-150</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="151-300" id="s4" />
                <Label htmlFor="s4">151-300</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="300+" id="s5" />
                <Label htmlFor="s5">300+</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label>Industry Type</Label>
            <RadioGroup value={formData.industryType} onValueChange={(val) => setFormData({ ...formData, industryType: val })}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="service" id="service" />
                <Label htmlFor="service">Service Based</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="product" id="product" />
                <Label htmlFor="product">Product Based</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="other" id="other" />
                <Label htmlFor="other">Other</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label>Stage of Development</Label>
            <Select value={formData.stage} onValueChange={(val) => setFormData({ ...formData, stage: val })}>
              <SelectTrigger className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="idea">Idea</SelectItem>
                <SelectItem value="beta">Beta</SelectItem>
                <SelectItem value="early-revenue">Early Revenue</SelectItem>
                <SelectItem value="scaling">Scaling</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Current Stage of Funding</Label>
            <RadioGroup value={formData.currentFunding} onValueChange={(val) => setFormData({ ...formData, currentFunding: val })}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="bootstrapped" id="boot" />
                <Label htmlFor="boot">Bootstrapped</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pre-seed" id="pre" />
                <Label htmlFor="pre">Pre-Seed</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="seed" id="seed" />
                <Label htmlFor="seed">Seed</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="series-a" id="sa" />
                <Label htmlFor="sa">Series A</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="series-b" id="sb" />
                <Label htmlFor="sb">Series B</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="grants" id="grants" />
                <Label htmlFor="grants">Grants</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="other" id="fother" />
                <Label htmlFor="fother">Other</Label>
              </div>
            </RadioGroup>
            {formData.currentFunding === 'other' && (
              <Textarea
                placeholder="Please specify..."
                value={formData.otherFunding}
                onChange={(e) => setFormData({ ...formData, otherFunding: e.target.value })}
                className="mt-2 rounded-lg bg-slate-50"
              />
            )}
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
              data-testid="startup-submit-button"
            >
              Complete Signup
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default StartupSignupForm;