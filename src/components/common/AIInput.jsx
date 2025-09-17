import React from 'react';
import { Wand2, RefreshCw } from 'lucide-react';

export function AIInput({ 
  variant = 'textarea',
  value = '',
  onChange,
  onGenerate,
  placeholder = 'Enter your prompt...',
  isGenerating = false,
  disabled = false,
  label,
  className = ''
}) {
  const baseInputClasses = `
    w-full px-md py-3 rounded-lg border border-gray-200 
    focus:ring-2 focus:ring-primary/20 focus:border-primary 
    transition-colors resize-none
    ${disabled ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'}
    ${className}
  `;

  return (
    <div className="space-y-sm">
      {label && (
        <label className="block text-sm font-medium text-text">
          {label}
        </label>
      )}
      
      <div className="relative">
        {variant === 'textarea' ? (
          <textarea
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            disabled={disabled || isGenerating}
            rows={4}
            className={baseInputClasses}
          />
        ) : (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            disabled={disabled || isGenerating}
            className={baseInputClasses}
          />
        )}
        
        {onGenerate && (
          <button
            onClick={onGenerate}
            disabled={disabled || isGenerating || !value.trim()}
            className={`
              absolute right-2 bottom-2 p-2 rounded-md
              transition-colors
              ${disabled || isGenerating || !value.trim()
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-primary hover:bg-primary/10'
              }
            `}
          >
            {isGenerating ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Wand2 className="w-4 h-4" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}