import React from 'react';
import { User, Globe, BookOpen, MoreVertical, Edit, Trash2 } from 'lucide-react';

const typeIcons = {
  story: BookOpen,
  character: User,
  world: Globe
};

const typeColors = {
  story: 'bg-primary text-white',
  character: 'bg-accent text-white',
  world: 'bg-green-500 text-white'
};

export function PlotNode({ 
  variant = 'story',
  title,
  content,
  onEdit,
  onDelete,
  className = ''
}) {
  const [showMenu, setShowMenu] = React.useState(false);
  const Icon = typeIcons[variant];
  
  return (
    <div className={`
      bg-surface border border-gray-200 rounded-lg p-md
      shadow-card hover:shadow-lg transition-shadow
      ${className}
    `}>
      <div className="flex items-start justify-between mb-sm">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-md ${typeColors[variant]}`}>
            <Icon className="w-3 h-3" />
          </div>
          <h4 className="font-medium text-text text-sm">{title}</h4>
        </div>
        
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 text-muted hover:text-text"
          >
            <MoreVertical className="w-3 h-3" />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 top-6 bg-white border border-gray-200 rounded-md shadow-modal z-10">
              <button
                onClick={() => {
                  onEdit?.();
                  setShowMenu(false);
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm text-text hover:bg-gray-50 w-full"
              >
                <Edit className="w-3 h-3" />
                Edit
              </button>
              <button
                onClick={() => {
                  onDelete?.();
                  setShowMenu(false);
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 w-full"
              >
                <Trash2 className="w-3 h-3" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
      
      <p className="text-xs text-muted line-clamp-3">
        {content}
      </p>
    </div>
  );
}