import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import '@/App.css';
import LandingPage from '@/pages/LandingPage';
import CompleteDashboard from '@/pages/CompleteDashboard';
import ConnectionsPageWithAnalytics from '@/pages/ConnectionsPageWithAnalytics';
import ContactUsPage from '@/pages/ContactUsPage';
import NotificationTester from '@/pages/NotificationTester';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<CompleteDashboard />} />
          <Route path="/connections" element={<ConnectionsPageWithAnalytics />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/test-notifications" element={<NotificationTester />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;