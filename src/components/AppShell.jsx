import React, { useState } from 'react';
import { Book, Users, Lightbulb, Map, Download, Menu, X, User, LogOut } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const AppShell = ({ children, variant = 'default' }) => {
  const { state, login } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const navigation = [
    { name: 'Story Starters', icon: Lightbulb, current: false },
    { name: 'World Building', icon: Map, current: false },
    { name: 'Plot Weaver', icon: Book, current: false },
    { name: 'Collaboration', icon: Users, current: false },
    { name: 'Export', icon: Download, current: false },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    if (email) {
      login(email);
      setShowLoginModal(false);
    }
  };

  if (!state.user) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <div className="bg-surface rounded-xl p-8 shadow-card max-w-md w-full">
          <div className="text-center mb-6">
            <h1 className="headline text-text mb-2">Narrative Weaver</h1>
            <p className="subtle">Ignite Your Story: AI-powered tools for writers and creators</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                required
                className="w-full px-3 py-2 border border-muted/30 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your email to get started"
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/90 transition-colors duration-base"
            >
              Start Creating
            </button>
          </form>
          
          <div className="mt-4 text-center">
            <p className="text-xs text-muted">
              Free tier includes limited AI generations. Upgrade for unlimited access.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile menu button */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between p-4 bg-surface shadow-sm">
          <h1 className="text-lg font-semibold text-text">Narrative Weaver</h1>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-md text-muted hover:text-text hover:bg-bg transition-colors duration-base"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className={`${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 bg-surface shadow-lg transition-transform duration-slow ease-custom`}>
          
          {/* Logo */}
          <div className="hidden lg:flex items-center px-6 py-4 border-b border-muted/20">
            <Book className="h-8 w-8 text-primary mr-3" />
            <div>
              <h1 className="text-lg font-semibold text-text">Narrative Weaver</h1>
              <p className="text-xs text-muted">AI Storytelling</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href="#"
                className="flex items-center px-3 py-2 text-sm font-medium rounded-md text-muted hover:text-text hover:bg-bg transition-colors duration-base"
              >
                <item.icon className="h-5 w-5 mr-3" />
                {item.name}
              </a>
            ))}
          </nav>

          {/* User section */}
          <div className="border-t border-muted/20 p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-text truncate">{state.user.email}</p>
                <p className="text-xs text-muted capitalize">{state.user.subscriptionTier} Plan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu overlay */}
        {isMobileMenuOpen && (
          <div 
            className="lg:hidden fixed inset-0 z-40 bg-black/50"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Main content */}
        <div className="flex-1 lg:pl-0">
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-12">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AppShell;