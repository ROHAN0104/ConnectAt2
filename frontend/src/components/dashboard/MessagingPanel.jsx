import React, { useState } from 'react';
import { X, Search, Star, Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const MessagingPanel = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('focused');
  const [selectedChat, setSelectedChat] = useState(null);
  const [message, setMessage] = useState('');

  const conversations = {
    focused: [
      { id: 1, name: 'Sarah Wilson', lastMessage: 'That sounds great!', time: '2m ago', unread: 2, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100', starred: true },
      { id: 2, name: 'Mike Chen', lastMessage: 'Let\'s schedule a call', time: '1h ago', unread: 0, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100', starred: true },
      { id: 3, name: 'Emily Rodriguez', lastMessage: 'Thanks for connecting!', time: '3h ago', unread: 1, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100', starred: true },
    ],
    others: [
      { id: 4, name: 'David Kim', lastMessage: 'How are you?', time: '1d ago', unread: 0, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100', starred: false },
      { id: 5, name: 'Lisa Anderson', lastMessage: 'See you tomorrow', time: '2d ago', unread: 0, image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100', starred: false },
      { id: 6, name: 'Tom Brown', lastMessage: 'Perfect!', time: '3d ago', unread: 0, image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100', starred: false },
    ],
    recent: [
      { id: 7, name: 'Anna White', lastMessage: 'Got it!', time: '5d ago', unread: 0, image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100', starred: false },
    ]
  };

  const chatMessages = selectedChat ? [
    { id: 1, text: 'Hi there!', sender: 'other', time: '10:30 AM' },
    { id: 2, text: 'Hello! How can I help you?', sender: 'me', time: '10:32 AM' },
    { id: 3, text: 'I wanted to discuss the investment opportunity.', sender: 'other', time: '10:35 AM' },
    { id: 4, text: 'Sure! I\'d love to hear more about it.', sender: 'me', time: '10:36 AM' },
  ] : [];

  const handleSendMessage = () => {
    if (message.trim()) {
      // In a real app, this would send to backend
      setMessage('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-end" onClick={onClose}>
      <div 
        className="bg-white h-full w-full max-w-md shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
        data-testid="messaging-panel"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-slate-900">Messages</h2>
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-emerald-600 text-white text-xs">U</AvatarFallback>
            </Avatar>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-all"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        {!selectedChat ? (
          <>
            {/* Search */}
            <div className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search messages..."
                  className="pl-10 bg-slate-50 border-emerald-500"
                  data-testid="message-search"
                />
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-6 px-4 border-b border-slate-200">
              {['focused', 'others', 'recent'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 text-sm font-semibold uppercase transition-all ${
                    activeTab === tab
                      ? 'text-emerald-600 border-b-2 border-emerald-600'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                  data-testid={`message-tab-${tab}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Conversation List */}
            <div className="flex-1 overflow-y-auto">
              {conversations[activeTab].map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => setSelectedChat(conv)}
                  className="flex items-center gap-3 p-4 hover:bg-slate-50 cursor-pointer transition-all border-b border-slate-100"
                  data-testid={`conversation-${conv.id}`}
                >
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={conv.image} />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    {conv.starred && (
                      <Star className="absolute -top-1 -right-1 w-4 h-4 fill-emerald-500 text-emerald-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-slate-900 text-sm">{conv.name}</h4>
                      <span className="text-xs text-slate-500">{conv.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-600 truncate">{conv.lastMessage}</p>
                      {conv.unread > 0 && (
                        <span className="ml-2 bg-emerald-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Chat Header */}
            <div className="flex items-center gap-3 p-4 border-b border-slate-200">
              <button onClick={() => setSelectedChat(null)} className="p-2 hover:bg-slate-100 rounded-lg">
                ←
              </button>
              <Avatar className="w-10 h-10">
                <AvatarImage src={selectedChat.image} />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold text-slate-900">{selectedChat.name}</h3>
                <p className="text-xs text-emerald-600">Online</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4" data-testid="chat-messages">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === 'me' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                      msg.sender === 'me'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-900'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${
                      msg.sender === 'me' ? 'text-emerald-100' : 'text-slate-500'
                    }`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-slate-200">
              <div className="flex gap-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className="flex-1"
                  data-testid="message-input"
                />
                <Button
                  onClick={handleSendMessage}
                  className="bg-emerald-600 hover:bg-emerald-700"
                  data-testid="send-message-btn"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MessagingPanel;