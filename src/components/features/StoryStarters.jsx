import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AIService } from '../../services/aiService';
import { AIInput } from '../common/AIInput';
import { FeatureCard } from '../common/FeatureCard';
import { Lightbulb, Save, RefreshCw, Settings, AlertCircle } from 'lucide-react';

const genres = [
  'Fantasy', 'Sci-Fi', 'Mystery', 'Romance', 'Thriller', 'Horror', 
  'Historical Fiction', 'Contemporary', 'Adventure', 'Comedy'
];

const commonThemes = [
  'Good vs Evil', 'Coming of Age', 'Love & Loss', 'Redemption', 
  'Power & Corruption', 'Identity', 'Family', 'Betrayal',
  'Survival', 'Justice', 'Freedom', 'Sacrifice'
];

export function StoryStarters() {
  const { state, dispatch, actionTypes } = useApp();
  const [selectedGenre, setSelectedGenre] = useState('Fantasy');
  const [selectedThemes, setSelectedThemes] = useState(['Good vs Evil']);
  const [customPrompt, setCustomPrompt] = useState('');
  const [generatedStory, setGeneratedStory] = useState(null);
  const [error, setError] = useState(null);
  const [showApiKeyInput, setShowApiKeyInput] = useState(!state.apiKey);
  const [apiKeyInput, setApiKeyInput] = useState('');

  const handleGenerateStory = async () => {
    if (!state.apiKey) {
      setShowApiKeyInput(true);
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
      const result = await aiService.generateStoryStarter(
        selectedGenre, 
        selectedThemes,
        'medium'
      );
      setGeneratedStory(result);
    } catch (err) {
      setError(err.message);
    } finally {
      dispatch({ type: actionTypes.SET_GENERATING, payload: false });
    }
  };

  const handleSaveStory = () => {
    if (!generatedStory || !state.currentProject) return;

    const storyElement = {
      storyElementId: Date.now().toString(),
      projectId: state.currentProject.projectId,
      type: 'story',
      title: 'AI Generated Story Starter',
      content: `Hook: ${generatedStory.hook}\n\nCharacter: ${generatedStory.character}\n\nConflict: ${generatedStory.conflict}\n\nSetting: ${generatedStory.setting}`,
      versionHistory: []
    };

    dispatch({ type: actionTypes.ADD_STORY_ELEMENT, payload: storyElement });
    setGeneratedStory(null);
  };

  const handleThemeToggle = (theme) => {
    setSelectedThemes(prev => 
      prev.includes(theme) 
        ? prev.filter(t => t !== theme)
        : [...prev, theme]
    );
  };

  const handleSaveApiKey = () => {
    if (apiKeyInput.trim()) {
      dispatch({ type: actionTypes.SET_API_KEY, payload: apiKeyInput.trim() });
      setShowApiKeyInput(false);
      setApiKeyInput('');
    }
  };

  if (showApiKeyInput) {
    return (
      <div className="p-lg max-w-2xl mx-auto">
        <div className="bg-surface rounded-xl p-xxl border border-gray-100 shadow-card text-center">
          <Settings className="w-12 h-12 text-primary mx-auto mb-lg" />
          <h2 className="text-xl font-semibold text-text mb-md">Setup Required</h2>
          <p className="text-muted mb-lg">
            To use AI features, please enter your OpenAI API key. This will be stored locally in your browser.
          </p>
          
          <div className="space-y-md">
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="sk-..."
              className="w-full px-md py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
            <div className="flex gap-md">
              <button
                onClick={() => setShowApiKeyInput(false)}
                className="flex-1 px-lg py-3 border border-gray-200 text-muted rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveApiKey}
                disabled={!apiKeyInput.trim()}
                className="flex-1 px-lg py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50"
              >
                Save & Continue
              </button>
            </div>
          </div>
          
          <p className="text-xs text-muted mt-md">
            Get your API key from <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">OpenAI Dashboard</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-lg max-w-4xl mx-auto space-y-xxl">
      {/* Header */}
      <div className="text-center space-y-md">
        <div className="flex items-center justify-center gap-3">
          <Lightbulb className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold text-text">AI Story Starters</h1>
        </div>
        <p className="text-muted max-w-2xl mx-auto">
          Generate unique plot hooks, character concepts, and settings to overcome writer's block and spark your creativity.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-md flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <span className="text-red-800">{error}</span>
        </div>
      )}

      {/* Configuration */}
      <div className="space-y-lg">
        <FeatureCard title="Story Configuration" variant="elevated">
          <div className="space-y-lg">
            {/* Genre Selection */}
            <div>
              <label className="block text-sm font-medium text-text mb-sm">Genre</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {genres.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => setSelectedGenre(genre)}
                    className={`
                      px-3 py-2 rounded-lg text-sm font-medium transition-colors
                      ${selectedGenre === genre
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-muted hover:bg-gray-200'
                      }
                    `}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>

            {/* Themes Selection */}
            <div>
              <label className="block text-sm font-medium text-text mb-sm">
                Themes (select up to 3)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {commonThemes.map((theme) => (
                  <button
                    key={theme}
                    onClick={() => handleThemeToggle(theme)}
                    disabled={!selectedThemes.includes(theme) && selectedThemes.length >= 3}
                    className={`
                      px-3 py-2 rounded-lg text-sm font-medium transition-colors
                      ${selectedThemes.includes(theme)
                        ? 'bg-accent text-white'
                        : 'bg-gray-100 text-muted hover:bg-gray-200'
                      }
                      ${!selectedThemes.includes(theme) && selectedThemes.length >= 3
                        ? 'opacity-50 cursor-not-allowed'
                        : ''
                      }
                    `}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Prompt */}
            <AIInput
              variant="textarea"
              label="Additional Requirements (Optional)"
              placeholder="Add specific elements, tone, or style preferences..."
              value={customPrompt}
              onChange={setCustomPrompt}
            />

            {/* Generate Button */}
            <div className="flex gap-md">
              <button
                onClick={handleGenerateStory}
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
                    <Lightbulb className="w-4 h-4" />
                    Generate Story Starter
                  </>
                )}
              </button>
              
              <button
                onClick={() => setShowApiKeyInput(true)}
                className="px-md py-3 border border-gray-200 text-muted rounded-lg hover:bg-gray-50"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>
        </FeatureCard>
      </div>

      {/* Generated Content */}
      {generatedStory && (
        <div className="space-y-lg animate-fade-in">
          <FeatureCard title="Generated Story Starter" variant="interactive">
            <div className="space-y-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                <div className="space-y-md">
                  <div>
                    <h4 className="font-medium text-text mb-xs">Opening Hook</h4>
                    <p className="text-sm text-muted">{generatedStory.hook}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-text mb-xs">Main Character</h4>
                    <p className="text-sm text-muted">{generatedStory.character}</p>
                  </div>
                </div>
                
                <div className="space-y-md">
                  <div>
                    <h4 className="font-medium text-text mb-xs">Central Conflict</h4>
                    <p className="text-sm text-muted">{generatedStory.conflict}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-text mb-xs">Setting</h4>
                    <p className="text-sm text-muted">{generatedStory.setting}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-md pt-md border-t border-gray-200">
                <button
                  onClick={handleSaveStory}
                  className="flex items-center gap-2 px-lg py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Save to Project
                </button>
                
                <button
                  onClick={handleGenerateStory}
                  disabled={state.isGenerating}
                  className="flex items-center gap-2 px-lg py-3 border border-gray-200 text-muted rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Generate Another
                </button>
              </div>
            </div>
          </FeatureCard>
        </div>
      )}

      {!state.currentProject && (
        <div className="text-center py-xxl">
          <AlertCircle className="w-12 h-12 text-muted mx-auto mb-md" />
          <h3 className="text-lg font-semibold text-text mb-sm">No Project Selected</h3>
          <p className="text-muted">Please select or create a project to start generating story ideas.</p>
        </div>
      )}
    </div>
  );
}