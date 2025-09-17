import React, { useState } from 'react';
import { BookOpen, User, Globe, ChevronDown, ChevronRight, Edit3, Trash2 } from 'lucide-react';

const PlotNode = ({ 
  variant = 'story',
  title,
  content,
  onEdit,
  onDelete,
  children,
  isExpanded = false,
  onToggleExpand
}) => {
  const [localExpanded, setLocalExpanded] = useState(isExpanded);

  const icons = {
    story: BookOpen,
    character: User,
    world: Globe
  };

  const colors = {
    story: 'text-primary bg-primary/10',
    character: 'text-accent bg-accent/10',
    world: 'text-green-600 bg-green-100'
  };

  const Icon = icons[variant];
  const colorClass = colors[variant];

  const handleToggle = () => {
    if (onToggleExpand) {
      onToggleExpand();
    } else {
      setLocalExpanded(!localExpanded);
    }
  };

  const expanded = onToggleExpand ? isExpanded : localExpanded;

  return (
    <div className="bg-surface rounded-lg shadow-card border border-muted/20 overflow-hidden">
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            <div className={`flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center ${colorClass}`}>
              <Icon className="h-4 w-4" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-text truncate">{title}</h3>
                {(children || content) && (
                  <button
                    onClick={handleToggle}
                    className="flex-shrink-0 p-1 rounded hover:bg-bg transition-colors duration-base"
                  >
                    {expanded ? (
                      <ChevronDown className="h-4 w-4 text-muted" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-muted" />
                    )}
                  </button>
                )}
              </div>
              
              {content && !expanded && (
                <p className="text-sm text-muted mt-1 line-clamp-2">
                  {content.slice(0, 100)}...
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-1 ml-2">
            {onEdit && (
              <button
                onClick={onEdit}
                className="p-1 rounded hover:bg-bg transition-colors duration-base"
              >
                <Edit3 className="h-4 w-4 text-muted hover:text-text" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={onDelete}
                className="p-1 rounded hover:bg-bg transition-colors duration-base"
              >
                <Trash2 className="h-4 w-4 text-muted hover:text-red-500" />
              </button>
            )}
          </div>
        </div>
        
        {expanded && content && (
          <div className="mt-3 pl-11">
            <div className="prose prose-sm max-w-none">
              <div className="text-sm text-text whitespace-pre-wrap">{content}</div>
            </div>
          </div>
        )}
      </div>
      
      {expanded && children && (
        <div className="border-t border-muted/20 p-4 bg-bg/50">
          {children}
        </div>
      )}
    </div>
  );
};

export default PlotNode;