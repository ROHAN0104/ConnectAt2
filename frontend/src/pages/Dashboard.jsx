import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Dashboard Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <span className="font-manrope font-extrabold text-xl tracking-tighter">
              <span className="text-emerald-600">Connect</span>
              <span className="text-black">At!</span>
            </span>
            
            <div className="flex items-center gap-8">
              <a href="/dashboard" className="text-emerald-600 font-semibold text-lg" data-testid="nav-home">HOME</a>
              <a href="#" className="text-slate-600 hover:text-emerald-600" data-testid="nav-messaging">Messaging</a>
              <a href="/connections" className="text-slate-600 hover:text-emerald-600" data-testid="nav-connections">Connections</a>
              <a href="#" className="text-slate-600 hover:text-emerald-600" data-testid="nav-notifications">Notifications</a>
              
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-semibold cursor-pointer" data-testid="profile-icon">
                  {user.firstName?.[0] || 'U'}
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-slate-100 rounded-3xl p-6 shadow-lg border-2 border-white" data-testid="profile-card">
              <div className="relative mb-12">
                <div className="h-24 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl"></div>
                <div className="absolute -bottom-8 left-6">
                  <div className="w-20 h-20 rounded-full bg-emerald-600 border-4 border-white flex items-center justify-center text-white text-2xl font-bold">
                    {user.firstName?.[0] || 'U'}
                  </div>
                </div>
              </div>
              
              <div className="mt-4">
                <h3 className="text-xl font-bold text-slate-900">{user.firstName} {user.lastName}</h3>
                <p className="text-sm text-slate-600">{user.userType || 'User'}</p>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">Premium</span>
                  <span className="text-xs text-yellow-600 font-bold">GOLD</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700 hover:text-emerald-600 cursor-pointer">Settings</span>
                </div>
              </div>

              <div className="border-t border-slate-300 mt-4 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold">Connections</span>
                  <span className="text-emerald-600 font-bold">45</span>
                </div>
                <div className="flex justify-between text-sm mt-2">
                  <span className="font-semibold">Requests</span>
                  <span className="text-emerald-600 font-bold">2</span>
                </div>
              </div>

              <div className="mt-6 bg-white rounded-xl p-4">
                <div className="flex justify-between text-sm">
                  <span>Upcoming Events</span>
                  <span className="font-bold">15</span>
                </div>
                <div className="flex justify-between text-sm mt-2">
                  <span>Reminders</span>
                  <span className="font-bold">2</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full mt-4 text-emerald-600 border-emerald-600"
                data-testid="portfolio-details-btn"
              >
                Portfolio Details
              </Button>

              <Button
                onClick={handleLogout}
                variant="outline"
                className="w-full mt-2"
                data-testid="logout-btn"
              >
                Logout
              </Button>
            </div>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm" data-testid="create-post-card">
              <h3 className="font-semibold text-slate-900 mb-4">Create Post</h3>
              <textarea
                className="w-full border border-slate-200 rounded-lg p-4 resize-none focus:outline-none focus:border-emerald-500"
                rows="3"
                placeholder="What's on your mind?"
                data-testid="create-post-textarea"
              ></textarea>
              <div className="flex justify-end mt-4">
                <Button className="bg-emerald-600 hover:bg-emerald-700" data-testid="post-button">
                  Post
                </Button>
              </div>
            </div>

            {/* Sample Posts */}
            {[1, 2, 3].map((post) => (
              <div key={post} className="bg-white rounded-2xl p-6 shadow-sm" data-testid={`feed-post-${post}`}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-600 flex items-center justify-center text-white font-semibold">
                    U{post}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900">User {post}</h4>
                    <p className="text-sm text-slate-500">Industry Name</p>
                    <p className="mt-3 text-slate-700">
                      This is a sample post content. Connect At is revolutionizing how startups and investors connect...
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;