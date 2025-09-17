import React, { useState, useEffect } from 'react';
import { Book, Plus, User, Globe } from 'lucide-react';
import FeatureCard from './FeatureCard';
import PlotNode from './PlotNode';
import { useApp } from '../contexts/AppContext';
import { generateCharacterIdea } from '../services/aiService';

const PlotWeaver = () => {
  const { state, addStoryElement, updateStoryElement } = useApp();
  const [currentElements, setCurrentElements] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newElement, setNewElement] = useState({ type: 'story', title: '', content: '' });

  useEffect(() => {
    if (state.currentProject) {
      const projectElements = state.storyElements.filter(
        el => el.projectId === state.currentProject.projectId
      );
      setCurrentElements(projectElements);
    }
  }, [state.storyElements, state.currentProject]);

  const handleAddElement = async () => {
    if (!newElement.title.trim()) return;

    let content = newElement.content;
    
    if (newElement.type === 'character' && !content.trim()) {
      try {
        content = await generateCharacterIdea(newElement.title);
      } catch (error) {
        console.error('Failed to generate character:', error);
      }
    }

    addStoryElement(newElement.type, newElement.title, content);
    setNewElement({ type: 'story', title: '', content: '' });
    setShowAddModal(false);
  };

  const handleDeleteElement = (elementId) => {
    if (confirm('Are you sure you want to delete this element?')) {
      const updatedElements = state.storyElements.filter(
        el => el.storyElementId !== elementId
      );
      // You would typically dispatch a DELETE action here
      // For now, we'll just update local state
    }
  };

  const getElementsByType = (type) => {
    return currentElements.filter(el => el.type === type || 
      (type === 'story' && ['story_starter', 'plot_point', 'scene'].includes(el.type)));
  };

  if (!state.currentProject) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="headline text-text mb-4">Interactive Plot Weaver</h1>
          <p className="body text-muted">
            Organize and visualize your story elements for a clear narrative path.
          </p>
        </div>
        
        <FeatureCard variant="interactive" className="border-yellow-200 bg-yellow-50">
          <div className="flex items-center gap-3">
            <Book className="h-6 w-6 text-yellow-600" />
            <div>
              <h3 className="font-medium text-yellow-800">Create a Project First</h3>
              <p className="text-sm text-yellow-700 mt-1">
                You need to create a project before you can organize story elements.
              </p>
            </div>
          </div>
        </FeatureCard>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="headline text-text mb-2">Plot Weaver</h1>
          <p className="body text-muted">
            Project: {state.currentProject.title}
          </p>
        </div>
        
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors duration-base"
        >
          <Plus className="h-4 w-4" />
          Add Element
        </button>
      </div>

      {/* Story Elements Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Story Elements */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-text flex items-center gap-2">
            <Book className="h-5 w-5 text-primary" />
            Story Elements
          </h2>
          <div className="space-y-3">
            {getElementsByType('story').map((element) => (
              <PlotNode
                key={element.storyElementId}
                variant="story"
                title={element.title}
                content={element.content}
                onDelete={() => handleDeleteElement(element.storyElementId)}
              />
            ))}
            {getElementsByType('story').length === 0 && (
              <div className="text-center py-8 text-muted">
                <Book className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No story elements yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Characters */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-text flex items-center gap-2">
            <User className="h-5 w-5 text-accent" />
            Characters
          </h2>
          <div className="space-y-3">
            {getElementsByType('character').map((element) => (
              <PlotNode
                key={element.storyElementId}
                variant="character"
                title={element.title}
                content={element.content}
                onDelete={() => handleDeleteElement(element.storyElementId)}
              />
            ))}
            {getElementsByType('character').length === 0 && (
              <div className="text-center py-8 text-muted">
                <User className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No characters yet</p>
              </div>
            )}
          </div>
        </div>

        {/* World Building */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-text flex items-center gap-2">
            <Globe className="h-5 w-5 text-green-600" />
            World Building
          </h2>
          <div className="space-y-3">
            {getElementsByType('world_building').map((element) => (
              <PlotNode
                key={element.storyElementId}
                variant="world"
                title={element.title}
                content={element.content}
                onDelete={() => handleDeleteElement(element.storyElementId)}
              />
            ))}
            {getElementsByType('world_building').length === 0 && (
              <div className="text-center py-8 text-muted">
                <Globe className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No world-building yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Element Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-text mb-4">Add Story Element</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Element Type
                </label>
                <select
                  value={newElement.type}
                  onChange={(e) => setNewElement({ ...newElement, type: e.target.value })}
                  className="w-full px-3 py-2 border border-muted/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="story">Story Element</option>
                  <option value="character">Character</option>
                  <option value="world_building">World Building</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={newElement.title}
                  onChange={(e) => setNewElement({ ...newElement, title: e.target.value })}
                  placeholder="Enter element title..."
                  className="w-full px-3 py-2 border border-muted/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Content {newElement.type === 'character' && '(optional - will generate if empty)'}
                </label>
                <textarea
                  value={newElement.content}
                  onChange={(e) => setNewElement({ ...newElement, content: e.target.value })}
                  placeholder="Enter content or leave empty for AI generation..."
                  className="w-full px-3 py-2 border border-muted/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent h-24 resize-none"
                />
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleAddElement}
                disabled={!newElement.title.trim()}
                className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-base"
              >
                Add Element
              </button>
              <button
                onClick={() => setShowAddModal(false)}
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

export default PlotWeaver;