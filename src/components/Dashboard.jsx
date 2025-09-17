import React, { useState } from 'react';
import { Plus, Book, Clock, Lightbulb, Map, Users, Download } from 'lucide-react';
import FeatureCard from './FeatureCard';
import { useApp } from '../contexts/AppContext';

const Dashboard = ({ onNavigate }) => {
  const { state, createProject } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProject, setNewProject] = useState({ title: '', genre: '', description: '' });

  const handleCreateProject = () => {
    if (newProject.title.trim()) {
      createProject(newProject.title, newProject.genre, newProject.description);
      setNewProject({ title: '', genre: '', description: '' });
      setShowCreateModal(false);
    }
  };

  const features = [
    {
      icon: Lightbulb,
      title: 'AI Story Starters',
      description: 'Generate unique plot hooks and character archetypes',
      action: 'story-starters'
    },
    {
      icon: Map,
      title: 'World Building',
      description: 'Create consistent lore, history, and magic systems',
      action: 'world-building'
    },
    {
      icon: Book,
      title: 'Plot Weaver',
      description: 'Visualize story arcs and character journeys',
      action: 'plot-weaver'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Co-write and track changes with your team',
      action: 'collaboration'
    },
    {
      icon: Download,
      title: 'Export',
      description: 'Export story elements in various formats',
      action: 'export'
    }
  ];

  const genres = [
    'Fantasy', 'Science Fiction', 'Mystery', 'Romance', 'Horror',
    'Thriller', 'Historical Fiction', 'Contemporary', 'Dystopian', 'Adventure'
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="display text-text mb-4">
          Welcome to Narrative Weaver
        </h1>
        <p className="headline text-muted mb-8">
          Ignite Your Story: AI-powered tools for writers and creators
        </p>
      </div>

      {/* Current Project */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <h2 className="text-xl font-semibold text-text mb-4 sm:mb-0">
              {state.currentProject ? 'Current Project' : 'Your Projects'}
            </h2>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors duration-base"
            >
              <Plus className="h-4 w-4" />
              New Project
            </button>
          </div>

          {state.currentProject ? (
            <FeatureCard variant="elevated" className="mb-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-text mb-2">
                    {state.currentProject.title}
                  </h3>
                  <p className="text-muted text-sm mb-2">
                    Genre: {state.currentProject.genre}
                  </p>
                  <p className="text-text text-sm">
                    {state.currentProject.description}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-muted text-xs">
                  <Clock className="h-4 w-4" />
                  {new Date(state.currentProject.updatedAt).toLocaleDateString()}
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-muted/20">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">Story Elements</span>
                  <span className="text-sm font-medium text-text">
                    {state.storyElements.filter(el => el.projectId === state.currentProject.projectId).length}
                  </span>
                </div>
              </div>
            </FeatureCard>
          ) : (
            <FeatureCard variant="interactive" className="text-center mb-6">
              <Book className="h-12 w-12 text-muted mx-auto mb-4" />
              <h3 className="font-medium text-text mb-2">No Projects Yet</h3>
              <p className="text-sm text-muted mb-4">
                Create your first project to start building your story
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors duration-base"
              >
                Create Project
              </button>
            </FeatureCard>
          )}
        </div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text">Quick Stats</h3>
          <div className="space-y-3">
            <div className="bg-surface rounded-lg p-4 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Total Projects</span>
                <span className="text-lg font-semibold text-text">{state.projects.length}</span>
              </div>
            </div>
            <div className="bg-surface rounded-lg p-4 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Story Elements</span>
                <span className="text-lg font-semibold text-text">{state.storyElements.length}</span>
              </div>
            </div>
            <div className="bg-surface rounded-lg p-4 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Subscription</span>
                <span className="text-sm font-medium text-primary capitalize">
                  {state.user?.subscriptionTier}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div>
        <h2 className="text-xl font-semibold text-text mb-6">Writing Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              variant="interactive"
              onClick={() => onNavigate(feature.action)}
            />
          ))}
        </div>
      </div>

      {/* Create Project Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-text mb-4">Create New Project</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Project Title
                </label>
                <input
                  type="text"
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  placeholder="Enter your story title..."
                  className="w-full px-3 py-2 border border-muted/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Genre
                </label>
                <select
                  value={newProject.genre}
                  onChange={(e) => setNewProject({ ...newProject, genre: e.target.value })}
                  className="w-full px-3 py-2 border border-muted/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">Select a genre...</option>
                  {genres.map((genre) => (
                    <option key={genre} value={genre.toLowerCase()}>
                      {genre}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Description (Optional)
                </label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  placeholder="Brief description of your story..."
                  className="w-full px-3 py-2 border border-muted/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent h-20 resize-none"
                />
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleCreateProject}
                disabled={!newProject.title.trim()}
                className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-base"
              >
                Create Project
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 bg-muted/20 text-text rounded-md hover:bg-muted/30 transition-colors duration-base"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;