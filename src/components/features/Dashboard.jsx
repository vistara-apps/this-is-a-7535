import React from 'react';
import { useApp } from '../../context/AppContext';
import { FeatureCard } from '../common/FeatureCard';
import { PlotNode } from '../common/PlotNode';
import { 
  Lightbulb, 
  Globe, 
  GitBranch, 
  Users, 
  Download,
  Plus,
  BookOpen,
  TrendingUp,
  Clock
} from 'lucide-react';

export function Dashboard() {
  const { state, dispatch, actionTypes, getCurrentProjectElements } = useApp();
  
  const features = [
    {
      id: 'story-starters',
      title: 'AI Story Starters',
      description: 'Generate unique plot hooks, characters, and settings',
      icon: Lightbulb
    },
    {
      id: 'world-building',
      title: 'World Building',
      description: 'Create consistent lore, history, and magic systems',
      icon: Globe
    },
    {
      id: 'plot-weaver',
      title: 'Plot Weaver',
      description: 'Visual canvas for mapping story arcs and connections',
      icon: GitBranch
    },
    {
      id: 'collaboration',
      title: 'Collaboration',
      description: 'Work together with your team in real-time',
      icon: Users
    },
    {
      id: 'export',
      title: 'Export',
      description: 'Export your story elements in various formats',
      icon: Download
    }
  ];

  const projectElements = getCurrentProjectElements();
  const recentElements = projectElements.slice(0, 4);

  const stats = [
    { label: 'Total Projects', value: state.projects.length, icon: BookOpen },
    { label: 'Story Elements', value: projectElements.length, icon: TrendingUp },
    { label: 'Recent Activity', value: '2 days ago', icon: Clock }
  ];

  const handleFeatureClick = (featureId) => {
    dispatch({ type: actionTypes.SET_ACTIVE_FEATURE, payload: featureId });
  };

  const handleCreateProject = () => {
    const newProject = {
      projectId: Date.now().toString(),
      userId: state.user.userId,
      title: 'New Project',
      genre: 'Fantasy',
      description: 'A new creative project',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    dispatch({ type: actionTypes.ADD_PROJECT, payload: newProject });
  };

  return (
    <div className="p-lg max-w-7xl mx-auto space-y-xxl">
      {/* Welcome section */}
      <div className="text-center space-y-md">
        <h1 className="text-5xl font-bold text-text">Welcome to Narrative Weaver</h1>
        <p className="text-lg text-muted max-w-2xl mx-auto">
          Ignite your creativity with AI-powered storytelling tools. Build worlds, weave plots, and bring your stories to life.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-surface rounded-xl p-lg border border-gray-100 shadow-card">
              <div className="flex items-center gap-md">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-text">{stat.value}</div>
                  <div className="text-sm text-muted">{stat.label}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Current project */}
      {state.currentProject ? (
        <div className="bg-surface rounded-xl p-lg border border-gray-100 shadow-card">
          <div className="flex items-center justify-between mb-lg">
            <div>
              <h2 className="text-xl font-semibold text-text">{state.currentProject.title}</h2>
              <p className="text-muted">{state.currentProject.description}</p>
            </div>
            <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium">
              {state.currentProject.genre}
            </span>
          </div>
          
          {recentElements.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
              {recentElements.map((element) => (
                <PlotNode
                  key={element.storyElementId}
                  variant={element.type}
                  title={element.title}
                  content={element.content}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-xxl">
              <BookOpen className="w-12 h-12 text-muted mx-auto mb-md" />
              <p className="text-muted">No story elements yet. Start creating with the AI tools below!</p>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-surface rounded-xl p-lg border border-gray-100 shadow-card text-center">
          <BookOpen className="w-12 h-12 text-muted mx-auto mb-md" />
          <h3 className="text-lg font-semibold text-text mb-sm">No Project Selected</h3>
          <p className="text-muted mb-lg">Create a new project to start your storytelling journey</p>
          <button
            onClick={handleCreateProject}
            className="flex items-center gap-2 mx-auto px-lg py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create New Project
          </button>
        </div>
      )}

      {/* Feature grid */}
      <div>
        <h2 className="text-2xl font-semibold text-text mb-lg">Creative Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              variant="interactive"
              onClick={() => handleFeatureClick(feature.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}