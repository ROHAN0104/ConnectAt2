import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import ProfileDetailModal from '@/components/dashboard/ProfileDetailModal';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const ConnectionsPageWithAnalytics = () => {
  const navigate = useNavigate();
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [selectedGraph, setSelectedGraph] = useState(null);
  
  const connections = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    name: `Connection ${i + 1}`,
    industry: i % 3 === 0 ? 'Fintech' : i % 3 === 1 ? 'BioTech' : 'EdTech',
    company: `Company ${i + 1}`,
    image: `https://images.unsplash.com/photo-${1500648767791 + i}?q=80&w=100&auto=format&fit=crop`,
  }));

  // Analytics Data
  const barData = [
    { name: 'Jan', connections: 12, interactions: 24 },
    { name: 'Feb', connections: 19, interactions: 38 },
    { name: 'Mar', connections: 15, interactions: 30 },
    { name: 'Apr', connections: 22, interactions: 44 },
    { name: 'May', connections: 28, interactions: 56 },
    { name: 'Jun', connections: 35, interactions: 70 },
  ];

  const pieData = [
    { name: 'Fintech', value: 35, color: '#10b981' },
    { name: 'BioTech', value: 25, color: '#0ea5e9' },
    { name: 'EdTech', value: 20, color: '#8b5cf6' },
    { name: 'HealthTech', value: 15, color: '#f59e0b' },
    { name: 'Others', value: 5, color: '#6b7280' },
  ];

  const lineData = [
    { month: 'Jan', growth: 20 },
    { month: 'Feb', growth: 35 },
    { month: 'Mar', growth: 28 },
    { month: 'Apr', growth: 45 },
    { month: 'May', growth: 52 },
    { month: 'Jun', growth: 68 },
  ];

  const GraphModal = ({ graph, onClose }) => {
    if (!graph) return null;

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-white rounded-3xl p-8 max-w-4xl w-full max-h-[80vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-slate-900">{graph.title}</h3>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
          </div>
          <div style={{ width: '100%', height: 500 }}>
            {graph.content}
          </div>
        </div>
      </div>
    );
  };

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
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <p className="text-sm text-slate-600 mb-2">Total Connections</p>
            <p className="text-4xl font-bold text-emerald-600">45</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <p className="text-sm text-slate-600 mb-2">This Month</p>
            <p className="text-4xl font-bold text-emerald-600">+8</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <p className="text-sm text-slate-600 mb-2">Pending Requests</p>
            <p className="text-4xl font-bold text-amber-600">3</p>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          {connections.map((conn) => (
            <div key={conn.id} className="bg-white rounded-2xl p-6 border-2 border-slate-100 hover:border-emerald-500 transition-all shadow-sm hover:shadow-md" data-testid={`connection-card-${conn.id}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={conn.image} />
                    <AvatarFallback className="bg-emerald-600 text-white font-bold text-xl">
                      C{conn.id}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900">{conn.name}</h3>
                    <p className="text-sm text-slate-600">{conn.industry} • {conn.company}</p>
                  </div>
                </div>
                <Button 
                  variant="link" 
                  className="text-emerald-600 font-semibold"
                  onClick={() => setSelectedProfile(conn)}
                  data-testid={`view-details-${conn.id}`}
                >
                  View Details →
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Analytics Section */}
        <div className="bg-white rounded-3xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Analytics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Bar Chart */}
            <div 
              className="bg-slate-50 rounded-2xl p-6 cursor-pointer hover:bg-emerald-50 transition-all group"
              onClick={() => setSelectedGraph({
                title: 'Connection Growth Over Time',
                content: (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="name" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                      />
                      <Legend />
                      <Bar dataKey="connections" fill="#10b981" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="interactions" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )
              })}
              data-testid="bar-graph"
            >
              <h3 className="font-semibold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors">Connection Activity</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={barData}>
                  <Bar dataKey="connections" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div 
              className="bg-slate-50 rounded-2xl p-6 cursor-pointer hover:bg-emerald-50 transition-all group"
              onClick={() => setSelectedGraph({
                title: 'Connections by Industry',
                content: (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        labelLine={true}
                        label={(entry) => `${entry.name}: ${entry.value}%`}
                        outerRadius={150}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                )
              })}
              data-testid="pie-graph"
            >
              <h3 className="font-semibold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors">Industry Distribution</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" outerRadius={60} fill="#8884d8" dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Line Chart */}
            <div 
              className="bg-slate-50 rounded-2xl p-6 cursor-pointer hover:bg-emerald-50 transition-all group"
              onClick={() => setSelectedGraph({
                title: 'Network Growth Trend',
                content: (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={lineData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="growth" 
                        stroke="#10b981" 
                        strokeWidth={3}
                        dot={{ fill: '#10b981', r: 6 }}
                        activeDot={{ r: 8 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )
              })}
              data-testid="line-graph"
            >
              <h3 className="font-semibold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors">Growth Trend</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={lineData}>
                  <Line type="monotone" dataKey="growth" stroke="#10b981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {selectedProfile && (
        <ProfileDetailModal 
          profile={selectedProfile} 
          onClose={() => setSelectedProfile(null)} 
        />
      )}
      {selectedGraph && (
        <GraphModal 
          graph={selectedGraph} 
          onClose={() => setSelectedGraph(null)} 
        />
      )}
    </div>
  );
};

export default ConnectionsPageWithAnalytics;
