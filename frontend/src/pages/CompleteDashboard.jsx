import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { 
  Search, Bell, MessageCircle, Users, Home, 
  Calendar, Settings, Crown, ChevronLeft, ChevronRight,
  Lightbulb, MessageSquare, Share2, TrendingUp, Image as ImageIcon,
  Link as LinkIcon, Bold, Italic, Underline, Smile, Wifi, WifiOff
} from 'lucide-react';
import MessagingPanel from '@/components/dashboard/MessagingPanel';
import ProfileEditModal from '@/components/dashboard/ProfileEditModal';
import ProfileDetailModal from '@/components/dashboard/ProfileDetailModal';
import NotificationPanel from '@/components/dashboard/NotificationPanel';
import useWebSocket from '@/hooks/useWebSocket';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CompleteDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const [activeNav, setActiveNav] = useState('home');
  const [showMessaging, setShowMessaging] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showProfileComplete, setShowProfileComplete] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [postContent, setPostContent] = useState('');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [feedFilter, setFeedFilter] = useState('top');

  // WebSocket integration
  const { isConnected, notifications, unreadCount, markAsRead, clearNotification } = useWebSocket(user.userId);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const suggestedConnections = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    image: `https://images.unsplash.com/photo-${1500 + i}48767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop`,
  }));

  const connectionRequests = [
    { id: 1, name: 'Sarah Wilson', company: 'Tech Ventures', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop' },
    { id: 2, name: 'Mike Chen', company: 'Innovation Labs', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop' },
    { id: 3, name: 'Emily Rodriguez', company: 'Growth Partners', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop' },
  ];

  const feedPosts = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    author: `User ${i + 1}`,
    industry: i % 3 === 0 ? 'Fintech' : i % 3 === 1 ? 'BioTech' : 'EdTech',
    image: `https://images.unsplash.com/photo-${1494790108377 + i}?q=80&w=100&auto=format&fit=crop`,
    content: `This is an exciting update about ${i % 3 === 0 ? 'the latest fintech trends' : i % 3 === 1 ? 'breakthrough biotech research' : 'innovative edtech solutions'}. Connect At is revolutionizing how we collaborate...`,
    imagePost: i % 4 === 0 ? `https://images.unsplash.com/photo-${1522071820081 + i}?q=80&w=600&auto=format&fit=crop` : null,
    likes: Math.floor(Math.random() * 100),
    comments: Math.floor(Math.random() * 20),
  }));

  const trendingTopics = [
    { title: 'AI Funding Trends 2026', context: 'Investment strategies shaping the future' },
    { title: 'Sustainable Tech Innovations', context: 'Green technology making waves' },
    { title: 'Web3 & Blockchain', context: 'Decentralized solutions gaining traction' },
    { title: 'HealthTech Breakthroughs', context: 'Medical technology advances' },
    { title: 'EdTech Transformation', context: 'Future of learning and development' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <span className="font-manrope font-extrabold text-xl tracking-tighter">
              <span className="text-emerald-600">Connect</span>
              <span className="text-black">At!</span>
            </span>
            
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 bg-slate-50 border-slate-200"
                  data-testid="dashboard-search"
                />
              </div>
            </div>

            <div className="flex items-center gap-6">
              <button
                onClick={() => setActiveNav('home')}
                className={`flex flex-col items-center gap-1 transition-all ${
                  activeNav === 'home' ? 'text-emerald-600 scale-110' : 'text-slate-600 hover:text-emerald-600'
                }`}
                data-testid="nav-home"
              >
                <Home className="w-6 h-6" />
                {activeNav === 'home' && <span className="text-xs font-semibold">HOME</span>}
              </button>
              
              <button
                onClick={() => setShowMessaging(true)}
                className="flex flex-col items-center gap-1 text-slate-600 hover:text-emerald-600 transition-all relative"
                data-testid="nav-messaging"
              >
                <MessageCircle className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
              </button>
              
              <button
                onClick={() => navigate('/connections')}
                className="flex flex-col items-center gap-1 text-slate-600 hover:text-emerald-600 transition-all"
                data-testid="nav-connections"
              >
                <Users className="w-6 h-6" />
              </button>
              
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="flex flex-col items-center gap-1 text-slate-600 hover:text-emerald-600 transition-all relative"
                data-testid="nav-notifications"
              >
                <Bell className="w-6 h-6" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>
              
              {/* WebSocket Status Indicator */}
              <div className="relative" title={isConnected ? 'Connected' : 'Disconnected'}>
                {isConnected ? (
                  <Wifi className="w-5 h-5 text-emerald-600" />
                ) : (
                  <WifiOff className="w-5 h-5 text-slate-400" />
                )}
              </div>
              
              <div className="relative">
                <Avatar className="w-10 h-10 cursor-pointer ring-2 ring-emerald-500" data-testid="profile-icon">
                  <AvatarFallback className="bg-emerald-600 text-white font-semibold">
                    {user.firstName?.[0] || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar - Profile Card (Element 1 & 2) */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            {/* Element 1: Profile Card */}
            <div className="bg-slate-100 rounded-3xl overflow-hidden shadow-lg border-2 border-white hover:border-emerald-500 transition-all" data-testid="profile-card">
              {/* Cover Photo */}
              <div className="h-20 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 relative">
                <button className="absolute top-2 right-2 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all">
                  <Calendar className="w-4 h-4 text-white" />
                </button>
              </div>
              
              {/* Profile Section */}
              <div className="relative px-6 pb-6">
                <div className="flex justify-between items-start -mt-8">
                  <Avatar className="w-20 h-20 border-4 border-white shadow-xl">
                    <AvatarFallback className="bg-emerald-600 text-white text-2xl font-bold">
                      {user.firstName?.[0] || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <button 
                    onClick={() => setShowEditProfile(true)}
                    className="mt-10 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
                    data-testid="edit-profile-btn"
                  >
                    <Settings className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
                
                <div className="mt-4">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900">{user.firstName} {user.lastName}</h3>
                    <span className="text-emerald-600">✓</span>
                  </div>
                  <p className="text-sm text-slate-600 capitalize">{user.userType || 'User'}</p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <button className="flex items-center gap-2 text-sm text-amber-600 font-semibold hover:text-amber-700">
                    <Crown className="w-4 h-4" />
                    Premium
                  </button>
                  <button 
                    className="text-sm text-slate-700 hover:text-emerald-600 font-semibold"
                    onClick={() => setShowEditProfile(true)}
                  >
                    Settings
                  </button>
                </div>

                <div className="border-t border-slate-300 mt-4 pt-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold text-slate-700">Connections</span>
                    <span className="text-emerald-600 font-bold">45</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-slate-700">Requests</span>
                    <span className="text-emerald-600 font-bold">2</span>
                  </div>
                </div>

                <div className="mt-4 bg-white rounded-xl p-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Upcoming Events</span>
                    <span className="font-bold text-slate-900">15</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Reminders</span>
                    <span className="font-bold text-slate-900">2</span>
                  </div>
                </div>

                <Button
                  onClick={() => navigate('/connections')}
                  variant="outline"
                  className="w-full mt-4 text-emerald-600 border-emerald-600 hover:bg-emerald-50"
                  data-testid="portfolio-details-btn"
                >
                  Portfolio Details
                </Button>

                <Button
                  onClick={() => setShowProfileComplete(true)}
                  className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700"
                  data-testid="complete-profile-btn"
                >
                  Complete Your Profile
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

            {/* Element 2: Quick Stats */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <h4 className="font-semibold text-slate-900 mb-3">This Week</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Profile Views</span>
                  <span className="font-bold text-slate-900">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Post Impressions</span>
                  <span className="font-bold text-slate-900">1.2k</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Search Appearances</span>
                  <span className="font-bold text-slate-900">89</span>
                </div>
              </div>
            </div>
          </div>

          {/* Center - Main Feed (Elements 3, 4, 5, 6) */}
          <div className="col-span-12 lg:col-span-6 space-y-6">
            {/* Element 4: Suggested Connections Carousel */}
            <div className="bg-white rounded-2xl p-4 shadow-sm" data-testid="connections-carousel">
              <h4 className="font-semibold text-slate-900 mb-3">People you may know</h4>
              <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
                {suggestedConnections.map((conn) => (
                  <div key={conn.id} className="flex-shrink-0 text-center">
                    <Avatar className="w-16 h-16 mx-auto mb-2">
                      <AvatarImage src={conn.image} />
                      <AvatarFallback>U{conn.id}</AvatarFallback>
                    </Avatar>
                    <p className="text-xs font-semibold text-slate-900 mb-1">{conn.name}</p>
                    <Button size="sm" variant="outline" className="text-xs h-7">
                      Connect
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Element 5: Connection Requests */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-4 shadow-sm border border-emerald-100" data-testid="connection-requests">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-slate-900">Connection Requests</h4>
                <span className="text-xs bg-emerald-600 text-white px-2 py-1 rounded-full">{connectionRequests.length}</span>
              </div>
              <div className="space-y-3">
                {connectionRequests.map((req) => (
                  <div key={req.id} className="flex items-center justify-between bg-white rounded-xl p-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={req.image} />
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{req.name}</p>
                        <p className="text-xs text-slate-600">{req.company}</p>
                      </div>
                    </div>
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 h-8 text-xs">
                      Accept
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Element 3: Create Post */}
            <div className="bg-white rounded-2xl p-4 shadow-sm" data-testid="create-post-card">
              <div className="flex items-center gap-3 mb-3">
                <Avatar>
                  <AvatarFallback className="bg-emerald-600 text-white">
                    {user.firstName?.[0] || 'U'}
                  </AvatarFallback>
                </Avatar>
                <button
                  onClick={() => setShowCreatePost(true)}
                  className="flex-1 text-left px-4 py-3 bg-slate-50 rounded-full text-slate-500 hover:bg-slate-100 transition-all"
                  data-testid="create-post-trigger"
                >
                  What's on your mind?
                </button>
              </div>
              
              {showCreatePost && (
                <div className="border-t border-slate-100 pt-4 mt-4">
                  <Textarea
                    placeholder="Share your thoughts..."
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    className="min-h-24 mb-3 resize-none"
                    data-testid="create-post-textarea"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-all">
                        <ImageIcon className="w-5 h-5 text-slate-600" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-all">
                        <LinkIcon className="w-5 h-5 text-slate-600" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-all">
                        <Bold className="w-5 h-5 text-slate-600" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-all">
                        <Italic className="w-5 h-5 text-slate-600" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-all">
                        <Smile className="w-5 h-5 text-slate-600" />
                      </button>
                    </div>
                    <Button 
                      onClick={() => setShowCreatePost(false)}
                      className="bg-emerald-600 hover:bg-emerald-700" 
                      data-testid="post-button"
                    >
                      Post
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Element 6: Feed with Filter */}
            <div className="space-y-4">
              <div className="flex gap-2">
                <button
                  onClick={() => setFeedFilter('top')}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    feedFilter === 'top' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Top
                </button>
                <button
                  onClick={() => setFeedFilter('recent')}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    feedFilter === 'recent' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Recent
                </button>
              </div>

              {feedPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all" data-testid={`feed-post-${post.id}`}>
                  <div className="flex items-start gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={post.image} />
                      <AvatarFallback>U{post.id}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-slate-900">{post.author}</h4>
                          <p className="text-sm text-slate-500">{post.industry}</p>
                        </div>
                        <button className="text-slate-400 hover:text-slate-600">
                          •••
                        </button>
                      </div>
                      <p className="mt-3 text-slate-700 leading-relaxed">{post.content}</p>
                      {post.imagePost && (
                        <img src={post.imagePost} alt="Post" className="mt-4 rounded-xl w-full object-cover max-h-80" />
                      )}
                      <div className="flex items-center gap-6 mt-4 pt-4 border-t border-slate-100">
                        <button className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 transition-all group">
                          <Lightbulb className="w-5 h-5 group-hover:fill-emerald-600" />
                          <span className="text-sm font-medium">{post.likes}</span>
                        </button>
                        <button className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 transition-all">
                          <MessageSquare className="w-5 h-5" />
                          <span className="text-sm font-medium">{post.comments}</span>
                        </button>
                        <button className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 transition-all">
                          <Share2 className="w-5 h-5" />
                          <span className="text-sm font-medium">Share</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="text-center py-8">
                <div className="inline-block bg-emerald-100 text-emerald-700 px-6 py-3 rounded-full font-semibold">
                  All updated till now!
                </div>
                <div className="mt-6 border-t-2 border-emerald-600 w-24 mx-auto"></div>
                <h3 className="mt-6 text-xl font-bold text-slate-900">Exploring New Suggestions</h3>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Element 7: Trending */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <div className="bg-white rounded-2xl p-4 shadow-sm sticky top-24" data-testid="trending-sidebar">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <h4 className="font-semibold text-slate-900">Trending</h4>
              </div>
              <div className="h-1 bg-emerald-600 rounded-full mb-4"></div>
              <div className="space-y-4">
                {trendingTopics.map((topic, idx) => (
                  <div key={idx} className="cursor-pointer hover:bg-slate-50 p-3 rounded-lg transition-all">
                    <h5 className="text-sm font-semibold text-slate-900 mb-1">{topic.title}</h5>
                    <p className="text-xs text-slate-600">{topic.context}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Messaging Panel */}
      {showMessaging && <MessagingPanel onClose={() => setShowMessaging(false)} />}
      
      {/* Notification Panel */}
      {showNotifications && (
        <NotificationPanel
          notifications={notifications}
          unreadCount={unreadCount}
          onMarkAsRead={markAsRead}
          onClear={clearNotification}
          onClose={() => setShowNotifications(false)}
        />
      )}
      
      {/* Profile Edit Modal */}
      {showEditProfile && (
        <ProfileEditModal 
          user={user} 
          onClose={() => setShowEditProfile(false)}
          onSave={(updatedUser) => {
            setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser));
            setShowEditProfile(false);
          }}
        />
      )}

      {/* Complete Profile Modal */}
      {showProfileComplete && (
        <Dialog open={showProfileComplete} onOpenChange={setShowProfileComplete}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>How should we welcome you?</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {['Startup', 'Investor', 'Mentor', 'Researcher'].map((role) => (
                <button
                  key={role}
                  className="p-6 border-2 border-slate-200 rounded-2xl hover:border-emerald-500 hover:bg-emerald-50 transition-all"
                  onClick={() => setShowProfileComplete(false)}
                >
                  <p className="font-semibold text-slate-900">{role}</p>
                </button>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default CompleteDashboard;