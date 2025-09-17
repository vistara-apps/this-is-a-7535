import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AIService } from '../../services/aiService';
import { FeatureCard } from '../common/FeatureCard';
import { Globe, Save, RefreshCw, AlertCircle, History, MapPin, Crown, Wand2, Users } from 'lucide-react';

const worldBuildingTypes = [
  { id: 'history', label: 'History & Timeline', icon: History, description: 'Major events, wars, discoveries, and cultural shifts' },
  { id: 'magic', label: 'Magic System', icon: Wand2, description: 'Rules, limitations, schools, and societal impact' },
  { id: 'culture', label: 'Culture & Society', icon: Users, description: 'Customs, traditions, social structure, and beliefs' },
  { id: 'geography', label: 'Geography & Climate', icon: MapPin, description: 'Landscapes, regions, and environmental factors' },
  { id: 'politics', label: 'Politics & Factions', icon: Crown, description: 'Power structures, alliances, and conflicts' }
];

export function WorldBuilding() {
  const { state, dispatch, actionTypes, getElementsByType } = useApp();
  const [selectedType, setSelectedType] = useState('history');
  const [generatedContent, setGeneratedContent] = useState('');
  const [existingLore, setExistingLore] = useState('');
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const worldElements = getElementsByType('world');

  const handleGenerate = async () => {
    if (!state.apiKey) {
      setError('Please configure your OpenAI API key first.');
      return;
    }

    if (!state.currentProject) {
      setError('Please select or create a project first.');
      return;
    }

    setError(null);
    dispatch({ type: actionTypes.SET_GENERATING, payload: true });

    try {
      const aiService = new AIService(state.apiKey);
      const result = await aiService.generateWorldBuilding(selectedType, existingLore);
      setGeneratedContent(result);
      setIsEditing(true);
    } catch (err) {
      setError(err.message);
    } finally {
      dispatch({ type: actionTypes.SET_GENERATING, payload: false });
    }
  };

  const handleSave = () => {
    if (!generatedContent.trim() || !state.currentProject) return;

    const selectedTypeData = worldBuildingTypes.find(t => t.id === selectedType);
    
    const worldElement = {
      storyElementId: Date.now().toString(),
      projectId: state.currentProject.projectId,
      type: 'world',
      title: selectedTypeData.label,
      content: generatedContent,
      versionHistory: []
    };

    dispatch({ type: actionTypes.ADD_STORY_ELEMENT, payload: worldElement });
    setGeneratedContent('');
    setIsEditing(false);
  };

  const handleEdit = (element) => {
    setGeneratedContent(element.content);
    setSelectedType(worldBuildingTypes.find(t => t.label === element.title)?.id || 'history');
    setIsEditing(true);
  };

  const selectedTypeData = worldBuildingTypes.find(t => t.id === selectedType);

  return (
    <div className="p-lg max-w-6xl mx-auto space-y-xxl">
      {/* Header */}
      <div className="text-center space-y-md">
        <div className="flex items-center justify-center gap-3">
          <Globe className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold text-text">Dynamic World Building</h1>
        </div>
        <p className="text-muted max-w-2xl mx-auto">
          Create rich, consistent worlds with AI-driven suggestions for lore, history, magic systems, and character backstories.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-md flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <span className="text-red-800">{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-xxl">
        {/* Left Column - Type Selection & Generation */}
        <div className="lg:col-span-2 space-y-lg">
          {/* Type Selection */}
          <FeatureCard title="Choose World Building Category" variant="elevated">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              {worldBuildingTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`
                      p-md rounded-lg border-2 transition-all text-left
                      ${selectedType === type.id
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className={`w-5 h-5 mt-0.5 ${selectedType === type.id ? 'text-primary' : 'text-muted'}`} />
                      <div>
                        <h4 className="font-medium text-text text-sm">{type.label}</h4>
                        <p className="text-xs text-muted mt-1">{type.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </FeatureCard>

          {/* Existing Lore Input */}
          <FeatureCard title="Build Upon Existing Lore (Optional)" variant="elevated">
            <textarea
              value={existingLore}
              onChange={(e) => setExistingLore(e.target.value)}
              placeholder="Enter existing world details to build upon or expand..."
              rows={4}
              className="w-full px-md py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
            />
            
            <div className="flex gap-md mt-md">
              <button
                onClick={handleGenerate}
                disabled={state.isGenerating || !state.currentProject}
                className={`
                  flex items-center gap-2 px-lg py-3 rounded-lg font-medium transition-colors
                  ${state.isGenerating || !state.currentProject
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-primary text-white hover:bg-primary/90'
                  }
                `}
              >
                {state.isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Globe className="w-4 h-4" />
                    Generate {selectedTypeData?.label}
                  </>
                )}
              </button>
            </div>
          </FeatureCard>

          {/* Generated Content */}
          {(generatedContent || isEditing) && (
            <FeatureCard title={`Generated ${selectedTypeData?.label}`} variant="interactive">
              <div className="space-y-md">
                <textarea
                  value={generatedContent}
                  onChange={(e) => setGeneratedContent(e.target.value)}
                  rows={12}
                  className="w-full px-md py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none text-sm"
                  placeholder="Generated content will appear here..."
                />
                
                <div className="flex gap-md">
                  <button
                    onClick={handleSave}
                    disabled={!generatedContent.trim()}
                    className="flex items-center gap-2 px-lg py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    Save to Project
                  </button>
                  
                  <button
                    onClick={handleGenerate}
                    disabled={state.isGenerating}
                    className="flex items-center gap-2 px-lg py-3 border border-gray-200 text-muted rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Regenerate
                  </button>
                  
                  <button
                    onClick={() => {
                      setGeneratedContent('');
                      setIsEditing(false);
                    }}
                    className="flex items-center gap-2 px-lg py-3 border border-gray-200 text-muted rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </FeatureCard>
          )}
        </div>

        {/* Right Column - Existing World Elements */}
        <div className="space-y-lg">
          <FeatureCard title="Your World Elements" variant="elevated">
            {worldElements.length > 0 ? (
              <div className="space-y-sm">
                {worldElements.map((element) => (
                  <div
                    key={element.storyElementId}
                    className="p-md bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors group"
                  >
                    <div className="flex items-start justify-between mb-sm">
                      <h4 className="font-medium text-text text-sm">{element.title}</h4>
                      <button
                        onClick={() => handleEdit(element)}
                        className="opacity-0 group-hover:opacity-100 text-primary hover:text-primary/80 transition-opacity"
                      >
                        <RefreshCw className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-xs text-muted line-clamp-3">
                      {element.content}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-lg">
                <Globe className="w-8 h-8 text-muted mx-auto mb-sm" />
                <p className="text-sm text-muted">No world elements created yet</p>
                <p className="text-xs text-muted">Start generating to build your world</p>
              </div>
            )}
          </FeatureCard>

          {/* Tips */}
          <FeatureCard title="World Building Tips" variant="elevated">
            <div className="space-y-sm text-sm text-muted">
              <p>• Start with history to establish your world's foundation</p>
              <p>• Define magic systems early to maintain consistency</p>
              <p>• Consider how geography shapes culture and politics</p>
              <p>• Build upon existing elements for deeper cohesion</p>
              <p>• Keep notes on interconnections between elements</p>
            </div>
          </FeatureCard>
        </div>
      </div>

      {!state.currentProject && (
        <div className="text-center py-xxl">
          <AlertCircle className="w-12 h-12 text-muted mx-auto mb-md" />
          <h3 className="text-lg font-semibold text-text mb-sm">No Project Selected</h3>
          <p className="text-muted">Please select or create a project to start world building.</p>
        </div>
      )}
    </div>
  );
}