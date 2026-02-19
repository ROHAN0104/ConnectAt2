import React from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Calendar, Users, Mail, MapPin, Building } from 'lucide-react';

const ProfileDetailModal = ({ profile, onClose }) => {
  if (!profile) return null;

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl max-h-[85vh] overflow-y-auto">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start gap-6">
            <Avatar className="w-24 h-24">
              <AvatarImage src={profile.image} />
              <AvatarFallback className="bg-emerald-600 text-white text-2xl">U</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-2xl font-bold text-slate-900">{profile.name}</h2>
                <span className="text-emerald-600 text-xl">✓</span>
              </div>
              <p className="text-slate-600 mb-4">{profile.industry}</p>
              <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4" />
                  <span>{profile.company || 'Tech Ventures'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>500+ connections</span>
                </div>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="bg-white rounded-2xl border-2 border-emerald-500 p-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-600 mb-1">Current Valuation</p>
                <p className="text-2xl font-bold text-emerald-600">₹80 Lakhs</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Equity Offering</p>
                <p className="text-2xl font-bold text-emerald-600">3%</p>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="bg-slate-50 rounded-2xl p-6">
            <h3 className="font-semibold text-slate-900 mb-3">Profile Details</h3>
            <p className="text-slate-700 leading-relaxed">
              An experienced {profile.industry.toLowerCase()} professional with a proven track record in building and scaling innovative solutions. 
              Passionate about creating impact through technology and collaboration. Looking to connect with like-minded individuals 
              and explore new opportunities for growth and partnership.
            </p>
          </div>

          {/* Expertise Tags */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-3">Areas of Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {['Product Strategy', 'Team Building', 'Fundraising', 'Market Expansion', 'Innovation'].map((tag, idx) => (
                <span key={idx} className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-3 gap-3">
            <Button className="bg-emerald-600 hover:bg-emerald-700" data-testid="request-guidance-btn">
              Request Guidance
            </Button>
            <Button variant="outline" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50" data-testid="schedule-meet-btn">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Meet
            </Button>
            <Button variant="outline" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50" data-testid="connect-btn">
              Connect At!
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProfileDetailModal;