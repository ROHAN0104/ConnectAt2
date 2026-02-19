import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const NotificationTester = () => {
  const [toUser, setToUser] = useState('IN011010'); // Default test user
  const [notificationType, setNotificationType] = useState('connection_request');
  const [fromName, setFromName] = useState('Test User');

  const sendNotification = async () => {
    try {
      let endpoint = '';
      let data = {
        to_user: toUser,
        from_user: 'TEST001',
        from_name: fromName,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100'
      };

      if (notificationType === 'connection_request') {
        endpoint = '/notifications/connection-request';
      } else if (notificationType === 'message') {
        endpoint = '/notifications/message';
        data.preview = 'Hey! How are you doing?';
      } else if (notificationType === 'engagement') {
        endpoint = '/notifications/post-engagement';
        data.action = 'liked';
      }

      await axios.post(`${API}${endpoint}`, data);
      toast.success('Notification sent successfully!');
    } catch (error) {
      toast.error('Failed to send notification');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">WebSocket Notification Tester</h1>
        <p className="text-slate-600 mb-8">Test real-time notifications in your dashboard</p>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label>To User ID</Label>
            <Input
              value={toUser}
              onChange={(e) => setToUser(e.target.value)}
              placeholder="IN011010"
              className="h-12"
            />
            <p className="text-xs text-slate-500">Use the User ID from your signup (e.g., IN011010, SP011010)</p>
          </div>

          <div className="space-y-2">
            <Label>From Name</Label>
            <Input
              value={fromName}
              onChange={(e) => setFromName(e.target.value)}
              placeholder="Test User"
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label>Notification Type</Label>
            <Select value={notificationType} onValueChange={setNotificationType}>
              <SelectTrigger className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="connection_request">Connection Request</SelectItem>
                <SelectItem value="message">New Message</SelectItem>
                <SelectItem value="engagement">Post Engagement (Like)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={sendNotification}
            className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-lg"
          >
            Send Test Notification
          </Button>

          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mt-8">
            <h3 className="font-semibold text-emerald-900 mb-2">How to test:</h3>
            <ol className="text-sm text-emerald-800 space-y-1 list-decimal list-inside">
              <li>Open your dashboard in another tab/window</li>
              <li>Make sure you're logged in with the User ID shown above</li>
              <li>Click "Send Test Notification" button</li>
              <li>Check your dashboard for the real-time notification!</li>
            </ol>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Features:</h3>
            <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
              <li>Real-time notifications via WebSocket</li>
              <li>Toast notifications for instant feedback</li>
              <li>Notification badge with unread count</li>
              <li>Notification panel with filtering</li>
              <li>Mark as read functionality</li>
              <li>WebSocket connection status indicator</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationTester;
