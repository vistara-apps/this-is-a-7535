import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  BookOpen, 
  Users, 
  Settings, 
  Home,
  Lightbulb,
  Globe,
  GitBranch,
  Download,
  Plus,
  Menu,
  X
} from 'lucide-react';

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'story-starters', label: 'Story Starters', icon: Lightbulb },
  { id: 'world-building', label: 'World Building', icon: Globe },
  { id: 'plot-weaver', label: 'Plot Weaver', icon: GitBranch },
  { id: 'collaboration', label: 'Collaboration', icon: Users },
  { id: 'export', label: 'Export', icon: Download },
];

export function AppShell({ children, variant = 'default' }) {
  const { state, dispatch, actionTypes } = useApp();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const handleNavigation = (featureId) => {
    dispatch({ type: actionTypes.SET_ACTIVE_FEATURE, payload: featureId });
    setSidebarOpen(false);
  };

  const sidebarClasses = variant === 'dashboard' 
    ? 'bg-surface border-r border-gray-200' 
    : 'bg-white/95 backdrop-blur-sm border-r border-white/20';

  return (
    <div className="flex h-screen bg-bg">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full w-64 transform transition-transform duration-200 ease-in-out z-50
        lg:relative lg:translate-x-0 lg:z-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        ${sidebarClasses}
      `}>
        <div className="flex items-center justify-between p-lg border-b border-gray-200">
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" />
            <span className="text-lg font-semibold text-text">Narrative Weaver</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-muted hover:text-text"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Project selector */}
        <div className="p-lg border-b border-gray-200">
          <div className="flex items-center justify-between mb-sm">
            <span className="text-sm font-medium text-muted">Current Project</span>
            <button className="p-1 text-muted hover:text-accent">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="text-sm font-medium text-text truncate">
            {state.currentProject?.title || 'No project selected'}
          </div>
          <div className="text-xs text-muted">
            {state.currentProject?.genre}
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-md">
          <ul className="space-y-xs">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = state.activeFeature === item.id;
              
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavigation(item.id)}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors
                      ${isActive 
                        ? 'bg-primary text-white' 
                        : 'text-muted hover:text-text hover:bg-gray-100'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        
        {/* User info */}
        <div className="p-lg border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-xs font-medium text-white">
                {state.user.email.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-text truncate">
                {state.user.email}
              </div>
              <div className="text-xs text-muted">
                {state.user.subscriptionTier} Plan
              </div>
            </div>
            <button className="p-1 text-muted hover:text-text">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-surface border-b border-gray-200 px-lg py-md">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-muted hover:text-text"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div className="hidden lg:block">
              <h1 className="text-xl font-semibold text-text capitalize">
                {state.activeFeature.replace('-', ' ')}
              </h1>
            </div>
            
            <div className="flex items-center gap-md">
              {state.isGenerating && (
                <div className="flex items-center gap-2 text-sm text-muted">
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  Generating...
                </div>
              )}
            </div>
          </div>
        </header>
        
        {/* Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}