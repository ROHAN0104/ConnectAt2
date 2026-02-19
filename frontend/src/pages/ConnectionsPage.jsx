import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ConnectionsPage = () => {
  const navigate = useNavigate();
  const connections = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    name: `Connection ${i + 1}`,
    industry: 'Tech Industry',
  }));

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Dashboard
            </Button>
            <span className="font-manrope font-extrabold text-xl tracking-tighter">
              <span className="text-emerald-600">Connect</span>
              <span className="text-black">At!</span>
            </span>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">My Connections</h1>
        
        <div className="space-y-4">
          {connections.map((conn) => (
            <div key={conn.id} className="bg-white rounded-2xl p-6 border-2 border-slate-100 hover:border-emerald-500 transition-all" data-testid={`connection-card-${conn.id}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xl font-bold">
                    C{conn.id}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900">{conn.name}</h3>
                    <p className="text-sm text-slate-600">{conn.industry}</p>
                  </div>
                </div>
                <Button variant="link" className="text-emerald-600" data-testid={`view-details-${conn.id}`}>
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConnectionsPage;