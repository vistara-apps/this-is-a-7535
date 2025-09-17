import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PlotNode } from '../common/PlotNode';
import { FeatureCard } from '../common/FeatureCard';
import { 
  GitBranch, 
  Plus, 
  AlertCircle, 
  BookOpen, 
  User, 
  Globe,
  Trash2,
  Edit,
  Save,
  X
} from 'lucide-react';

const elementTypes = [
  { id: 'story', label: 'Story Arc', icon: BookOpen, color: 'bg-primary' },
  { id: 'character', label: 'Character', icon: User, color: 'bg-accent' },
  { id: 'world', label: 'World Element', icon: Globe, color: 'bg-green-500' }
];

export function PlotWeaver() {
  const { state, dispatch, actionTypes, getCurrentProjectElements } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingElement, setEditingElement] = useState(null);
  const [newElement, setNewElement] = useState({
    type: 'story',
    title: '',
    content: ''
  });

  const projectElements = getCurrentProjectElements();

  const handleCreateElement = () => {
    if (!newElement.title.trim() || !newElement.content.trim()) return;

    const storyElement = {
      storyElementId: Date.now().toString(),
      projectId: state.currentProject.projectId,
      type: newElement.type,
      title: newElement.title,
      content: newElement.content,
      versionHistory: []
    };

    dispatch({ type: actionTypes.ADD_STORY_ELEMENT, payload: storyElement });
    setNewElement({ type: 'story', title: '', content: '' });
    setShowCreateModal(false);
  };

  const handleEditElement = (element) => {
    setEditingElement(element);
    setNewElement({
      type: element.type,
      title: element.title,
      content: element.content
    });
    setShowCreateModal(true);
  };

  const handleUpdateElement = () => {
    if (!newElement.title.trim() || !newElement.content.trim() || !editingElement) return;

    const updatedElement = {
      ...editingElement,
      type: newElement.type,
      title: newElement.title,
      content: newElement.content,
      updatedAt: new Date().toISOString()
    };

    dispatch({ type: actionTypes.UPDATE_STORY_ELEMENT, payload: updatedElement });
    setEditingElement(null);
    setNewElement({ type: 'story', title: '', content: '' });
    setShowCreateModal(false);
  };

  const handleDeleteElement = (elementId) => {
    if (confirm('Are you sure you want to delete this element?')) {
      dispatch({ type: actionTypes.DELETE_STORY_ELEMENT, payload: elementId });
    }
  };

  const getElementsByType = (type) => {
    return projectElements.filter(element => element.type === type);
  };

  return (
    <div className="p-lg max-w-7xl mx-auto space-y-xxl">
      {/* Header */}
      <div className="text-center space-y-md">
        <div className="flex items-center justify-center gap-3">
          <GitBranch className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold text-text">Interactive Plot Weaver</h1>
        </div>
        <p className="text-muted max-w-2xl mx-auto">
          Organize and visualize your story elements with a dynamic canvas for mapping story arcs, character journeys, and world connections.
        </p>
      </div>

      {state.currentProject ? (
        <div className="space-y-xxl">
          {/* Controls */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text">
              {state.currentProject.title} - Plot Elements
            </h2>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-lg py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Element
            </button>
          </div>

          {/* Element Type Sections */}
          <div className="space-y-xxl">
            {elementTypes.map((type) => {
              const elements = getElementsByType(type.id);
              const Icon = type.icon;
              
              return (
                <div key={type.id} className="space-y-lg">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 ${type.color} rounded-lg`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-text">{type.label}s</h3>
                    <span className="text-sm text-muted">({elements.length})</span>
                  </div>
                  
                  {elements.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-lg">
                      {elements.map((element) => (
                        <PlotNode
                          key={element.storyElementId}
                          variant={element.type}
                          title={element.title}
                          content={element.content}
                          onEdit={() => handleEditElement(element)}
                          onDelete={() => handleDeleteElement(element.storyElementId)}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-xxl border-2 border-dashed border-gray-200 rounded-xl">
                      <Icon className="w-8 h-8 text-muted mx-auto mb-md" />
                      <p className="text-muted">No {type.label.toLowerCase()}s created yet</p>
                      <button
                        onClick={() => {
                          setNewElement({ ...newElement, type: type.id });
                          setShowCreateModal(true);
                        }}
                        className="mt-md px-lg py-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                      >
                        Create your first {type.label.toLowerCase()}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Visual Connections Section */}
          {projectElements.length > 1 && (
            <FeatureCard title="Story Connections" variant="interactive">
              <div className="text-center py-xxl">
                <GitBranch className="w-12 h-12 text-muted mx-auto mb-md" />
                <h3 className="text-lg font-semibold text-text mb-sm">Visual Plot Mapping</h3>
                <p className="text-muted mb-lg">
                  Advanced visual connections and plot mapping features coming soon! 
                  For now, organize your elements by type above.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-md text-sm">
                  <div className="p-md bg-gray-50 rounded-lg">
                    <strong className="text-text">Story Arcs</strong>
                    <p className="text-muted mt-1">Main plot threads and subplots</p>
                  </div>
                  <div className="p-md bg-gray-50 rounded-lg">
                    <strong className="text-text">Character Journeys</strong>
                    <p className="text-muted mt-1">Character development paths</p>
                  </div>
                  <div className="p-md bg-gray-50 rounded-lg">
                    <strong className="text-text">World Connections</strong>
                    <p className="text-muted mt-1">How elements interact</p>
                  </div>
                </div>
              </div>
            </FeatureCard>
          )}
        </div>
      ) : (
        <div className="text-center py-xxl">
          <AlertCircle className="w-12 h-12 text-muted mx-auto mb-md" />
          <h3 className="text-lg font-semibold text-text mb-sm">No Project Selected</h3>
          <p className="text-muted">Please select or create a project to start organizing your plot elements.</p>
        </div>
      )}

      {/* Create/Edit Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-lg z-50">
          <div className="bg-white rounded-xl shadow-modal max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-lg border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-text">
                  {editingElement ? 'Edit Element' : 'Create New Element'}
                </h3>
                <button
                  onClick={() => {
                    setShowCreateModal(false);
                    setEditingElement(null);
                    setNewElement({ type: 'story', title: '', content: '' });
                  }}
                  className="p-1 text-muted hover:text-text"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="p-lg space-y-lg">
              {/* Element Type */}
              <div>
                <label className="block text-sm font-medium text-text mb-sm">Element Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {elementTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.id}
                        onClick={() => setNewElement({ ...newElement, type: type.id })}
                        className={`
                          p-3 rounded-lg border-2 transition-all
                          ${newElement.type === type.id
                            ? 'border-primary bg-primary/5'
                            : 'border-gray-200 hover:border-gray-300'
                          }
                        `}
                      >
                        <Icon className={`w-4 h-4 mx-auto mb-1 ${
                          newElement.type === type.id ? 'text-primary' : 'text-muted'
                        }`} />
                        <div className="text-xs font-medium text-center">
                          {type.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-text mb-sm">Title</label>
                <input
                  type="text"
                  value={newElement.title}
                  onChange={(e) => setNewElement({ ...newElement, title: e.target.value })}
                  placeholder="Enter element title..."
                  className="w-full px-md py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-text mb-sm">Content</label>
                <textarea
                  value={newElement.content}
                  onChange={(e) => setNewElement({ ...newElement, content: e.target.value })}
                  placeholder="Describe this element in detail..."
                  rows={6}
                  className="w-full px-md py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-md">
                <button
                  onClick={editingElement ? handleUpdateElement : handleCreateElement}
                  disabled={!newElement.title.trim() || !newElement.content.trim()}
                  className="flex items-center gap-2 px-lg py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  {editingElement ? 'Update' : 'Create'}
                </button>
                
                <button
                  onClick={() => {
                    setShowCreateModal(false);
                    setEditingElement(null);
                    setNewElement({ type: 'story', title: '', content: '' });
                  }}
                  className="px-lg py-3 border border-gray-200 text-muted rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}