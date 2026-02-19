import React, { useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import LoginForm from './auth/LoginForm';
import SignupForm from './auth/SignupForm';

const AuthModal = ({ isOpen, onClose, initialMode }) => {
  const [mode, setMode] = useState(initialMode || 'login');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[900px] max-w-[95vw] p-0 bg-white rounded-3xl overflow-hidden border-2 border-emerald-500/20 max-h-[90vh] overflow-y-auto">
        <Tabs value={mode} onValueChange={setMode} className="w-full">
          <TabsList className="w-full grid grid-cols-2 rounded-none bg-slate-50 h-14">
            <TabsTrigger 
              value="login" 
              className="rounded-none data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:border-b-2 data-[state=active]:border-emerald-600 text-sm sm:text-base"
              data-testid="auth-tab-login"
            >
              Login
            </TabsTrigger>
            <TabsTrigger 
              value="signup" 
              className="rounded-none data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:border-b-2 data-[state=active]:border-emerald-600 text-sm sm:text-base"
              data-testid="auth-tab-signup"
            >
              Sign Up
            </TabsTrigger>
          </TabsList>
          <TabsContent value="login" className="p-4 sm:p-8">
            <LoginForm onClose={onClose} />
          </TabsContent>
          <TabsContent value="signup" className="p-4 sm:p-8">
            <SignupForm onClose={onClose} />
          </TabsContent>
        </Tabs>
        
        {/* Vertical ConnectAt text - hidden on mobile */}
        <div className="hidden sm:block absolute right-4 top-1/2 -translate-y-1/2 writing-mode-vertical text-emerald-600 font-bold text-sm tracking-widest">
          <span className="vertical-text">CONNECT AT</span>
        </div>
        
        <style jsx>{`
          .vertical-text {
            writing-mode: vertical-rl;
            text-orientation: mixed;
          }
        `}</style>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;