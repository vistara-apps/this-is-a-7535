import React, { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';

const AIInput = ({ 
  variant = 'textarea',
  placeholder = 'Describe what you want to generate...',
  onGenerate,
  isGenerating = false,
  label,
  prompts = []
}) => {
  const [input, setInput] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState('');

  const handleGenerate = () => {
    if (input.trim() || selectedPrompt) {
      onGenerate(input.trim() || selectedPrompt);
    }
  };

  const handlePromptSelect = (prompt) => {
    setSelectedPrompt(prompt);
    setInput(prompt);
  };

  if (variant === 'prompts') {
    return (
      <div className="space-y-4">
        {label && (
          <label className="block text-sm font-medium text-text mb-2">
            {label}
          </label>
        )}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prompts.map((prompt, index) => (
            <button
              key={index}
              onClick={() => handlePromptSelect(prompt)}
              className={`p-3 text-left rounded-lg border transition-colors duration-base ${
                selectedPrompt === prompt
                  ? 'border-primary bg-primary/5 text-text'
                  : 'border-muted/30 hover:border-muted/50 text-muted hover:text-text'
              }`}
            >
              <span className="text-sm">{prompt}</span>
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Or enter your own prompt..."
            className="flex-1 px-3 py-2 border border-muted/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating || (!input.trim() && !selectedPrompt)}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-base flex items-center gap-2"
          >
            {isGenerating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="h-4 w-4" />
            )}
            Generate
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {label && (
        <label className="block text-sm font-medium text-text mb-2">
          {label}
        </label>
      )}
      
      <div className="relative">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-3 border border-muted/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none h-24"
        />
      </div>
      
      <button
        onClick={handleGenerate}
        disabled={isGenerating || !input.trim()}
        className="w-full sm:w-auto px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-base flex items-center justify-center gap-2"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Wand2 className="h-4 w-4" />
            Generate with AI
          </>
        )}
      </button>
    </div>
  );
};

export default AIInput;