import React, { useState } from 'react';
import { Lightbulb, Save, RefreshCw } from 'lucide-react';
import FeatureCard from './FeatureCard';
import AIInput from './AIInput';
import { generateStoryStarter } from '../services/aiService';
import { useApp } from '../contexts/AppContext';

const StoryStarters = () => {
  const { state, addStoryElement, dispatch } = useApp();
  const [generatedContent, setGeneratedContent] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('fantasy');
  const [selectedTheme, setSelectedTheme] = useState('');

  const genres = [
    'Fantasy', 'Science Fiction', 'Mystery', 'Romance', 'Horror', 
    'Thriller', 'Historical Fiction', 'Contemporary', 'Dystopian', 'Adventure'
  ];

  const themePrompts = [
    'Redemption and second chances',
    'The cost of power',
    'Identity and belonging',
    'Love conquers all',
    'Technology vs humanity',
    'Good vs evil',
    'Coming of age',
    'Sacrifice and loyalty'
  ];

  const handleGenerate = async (theme) => {
    if (!state.currentProject) {
      alert('Please create a project first!');
      return;
    }

    dispatch({ type: 'SET_GENERATING', payload: true });
    
    try {
      const content = await generateStoryStarter(selectedGenre, theme);
      setGeneratedContent(content);
    } catch (error) {
      console.error('Error generating story starter:', error);
      alert('Failed to generate story starter. Please try again.');
    } finally {
      dispatch({ type: 'SET_GENERATING', payload: false });
    }
  };

  const handleSave = () => {
    if (generatedContent && state.currentProject) {
      addStoryElement(
        'story_starter',
        `${selectedGenre} Story Starter`,
        generatedContent
      );
      alert('Story starter saved to your project!');
    }
  };

  const handleRefresh = () => {
    if (selectedTheme) {
      handleGenerate(selectedTheme);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="headline text-text mb-4">AI Story Starters</h1>
        <p className="body text-muted max-w-2xl mx-auto">
          Overcome writer's block with AI-generated plot hooks, character archetypes, and setting ideas 
          tailored to your preferred genre and themes.
        </p>
      </div>

      {!state.currentProject && (
        <FeatureCard variant="interactive" className="border-yellow-200 bg-yellow-50">
          <div className="flex items-center gap-3">
            <Lightbulb className="h-6 w-6 text-yellow-600" />
            <div>
              <h3 className="font-medium text-yellow-800">Create a Project First</h3>
              <p className="text-sm text-yellow-700 mt-1">
                You need to create a project before generating story content.
              </p>
            </div>
          </div>
        </FeatureCard>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <FeatureCard title="Choose Your Genre">
            <div className="grid grid-cols-2 gap-2">
              {genres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre.toLowerCase())}
                  className={`p-2 text-sm rounded-md transition-colors duration-base ${
                    selectedGenre === genre.toLowerCase()
                      ? 'bg-primary text-white'
                      : 'bg-bg text-text hover:bg-primary/10'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard title="Select a Theme">
            <AIInput
              variant="prompts"
              prompts={themePrompts}
              onGenerate={(theme) => {
                setSelectedTheme(theme);
                handleGenerate(theme);
              }}
              isGenerating={state.isGenerating}
            />
          </FeatureCard>
        </div>

        {/* Output Section */}
        <div className="space-y-6">
          <FeatureCard title="Generated Story Starter">
            {generatedContent ? (
              <div className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <div className="bg-bg/50 rounded-lg p-4 text-sm text-text whitespace-pre-wrap">
                    {generatedContent}
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <button
                    onClick={handleSave}
                    disabled={!state.currentProject}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-base"
                  >
                    <Save className="h-4 w-4" />
                    Save to Project
                  </button>
                  
                  <button
                    onClick={handleRefresh}
                    disabled={state.isGenerating}
                    className="flex items-center gap-2 px-4 py-2 bg-muted text-white rounded-md hover:bg-muted/80 transition-colors duration-base"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Regenerate
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Lightbulb className="h-12 w-12 text-muted mx-auto mb-4" />
                <p className="text-muted">
                  Select a genre and theme to generate your story starter
                </p>
              </div>
            )}
          </FeatureCard>
        </div>
      </div>
    </div>
  );
};

export default StoryStarters;