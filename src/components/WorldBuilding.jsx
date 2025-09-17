import React, { useState } from 'react';
import { Map, Save, Layers, Calendar, Crown, Zap } from 'lucide-react';
import FeatureCard from './FeatureCard';
import AIInput from './AIInput';
import { generateWorldBuilding } from '../services/aiService';
import { useApp } from '../contexts/AppContext';

const WorldBuilding = () => {
  const { state, addStoryElement, dispatch } = useApp();
  const [generatedContent, setGeneratedContent] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = [
    { name: 'Magic System', icon: Zap, description: 'Rules and mechanics of supernatural forces' },
    { name: 'Government', icon: Crown, description: 'Political structures and power dynamics' },
    { name: 'History', icon: Calendar, description: 'Past events that shaped the world' },
    { name: 'Geography', icon: Map, description: 'Physical locations and environments' },
    { name: 'Culture', icon: Layers, description: 'Social customs and belief systems' },
  ];

  const categoryPrompts = {
    'Magic System': [
      'A magic system based on emotional resonance',
      'Magic that requires physical sacrifice',
      'Technology-integrated magical abilities',
      'Magic tied to celestial movements'
    ],
    'Government': [
      'A democracy ruled by AI advisors',
      'Feudal system with merchant guilds',
      'Technocracy based on innovation',
      'Nomadic tribal confederations'
    ],
    'History': [
      'The Great Technological Collapse',
      'War between magic and science',
      'Discovery of interdimensional travel',
      'The last human colony ship'
    ],
    'Geography': [
      'Floating island archipelago',
      'Underground city networks',
      'Desert with time distortions',
      'Frozen wasteland with heat oases'
    ],
    'Culture': [
      'Society that values collective memory',
      'Culture based on artistic expression',
      'Civilization that worships mathematics',
      'People who communicate through dance'
    ]
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setGeneratedContent('');
  };

  const handleGenerate = async (prompt) => {
    if (!state.currentProject) {
      alert('Please create a project first!');
      return;
    }

    dispatch({ type: 'SET_GENERATING', payload: true });
    
    try {
      const content = await generateWorldBuilding(selectedCategory, prompt);
      setGeneratedContent(content);
    } catch (error) {
      console.error('Error generating world-building content:', error);
      alert('Failed to generate world-building content. Please try again.');
    } finally {
      dispatch({ type: 'SET_GENERATING', payload: false });
    }
  };

  const handleSave = () => {
    if (generatedContent && state.currentProject) {
      addStoryElement(
        'world_building',
        `${selectedCategory} - World Building`,
        generatedContent
      );
      alert('World-building content saved to your project!');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="headline text-text mb-4">Dynamic World-Building</h1>
        <p className="body text-muted max-w-2xl mx-auto">
          Create rich, consistent worlds with AI-driven suggestions for lore, history, 
          magic systems, and cultural elements that bring your story to life.
        </p>
      </div>

      {!state.currentProject && (
        <FeatureCard variant="interactive" className="border-yellow-200 bg-yellow-50">
          <div className="flex items-center gap-3">
            <Map className="h-6 w-6 text-yellow-600" />
            <div>
              <h3 className="font-medium text-yellow-800">Create a Project First</h3>
              <p className="text-sm text-yellow-700 mt-1">
                You need to create a project before generating world-building content.
              </p>
            </div>
          </div>
        </FeatureCard>
      )}

      {/* Category Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {categories.map((category) => (
          <FeatureCard
            key={category.name}
            variant="interactive"
            className={`text-center cursor-pointer ${
              selectedCategory === category.name 
                ? 'border-primary bg-primary/5' 
                : 'hover:border-primary/30'
            }`}
            onClick={() => handleCategorySelect(category.name)}
          >
            <div className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${
                selectedCategory === category.name 
                  ? 'bg-primary text-white' 
                  : 'bg-primary/10 text-primary'
              }`}>
                <category.icon className="h-6 w-6" />
              </div>
              <h3 className="font-medium text-text mb-1">{category.name}</h3>
              <p className="text-xs text-muted">{category.description}</p>
            </div>
          </FeatureCard>
        ))}
      </div>

      {/* Content Generation */}
      {selectedCategory && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <FeatureCard title={`${selectedCategory} Prompts`}>
            <AIInput
              variant="prompts"
              prompts={categoryPrompts[selectedCategory] || []}
              onGenerate={handleGenerate}
              isGenerating={state.isGenerating}
              label="Choose a prompt or create your own:"
            />
          </FeatureCard>

          {/* Output Section */}
          <FeatureCard title="Generated Content">
            {generatedContent ? (
              <div className="space-y-4">
                <div className="bg-bg/50 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <div className="prose prose-sm max-w-none text-text whitespace-pre-wrap">
                    {generatedContent}
                  </div>
                </div>
                
                <button
                  onClick={handleSave}
                  disabled={!state.currentProject}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-base"
                >
                  <Save className="h-4 w-4" />
                  Save to Project
                </button>
              </div>
            ) : (
              <div className="text-center py-8">
                <Map className="h-12 w-12 text-muted mx-auto mb-4" />
                <p className="text-muted">
                  Select a prompt to generate {selectedCategory.toLowerCase()} content
                </p>
              </div>
            )}
          </FeatureCard>
        </div>
      )}
    </div>
  );
};

export default WorldBuilding;