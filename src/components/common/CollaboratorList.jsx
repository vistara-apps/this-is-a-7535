import React from 'react';
import { Plus, Crown, Edit, Eye } from 'lucide-react';

const roleIcons = {
  owner: Crown,
  editor: Edit,
  viewer: Eye
};

const roleColors = {
  owner: 'text-yellow-600',
  editor: 'text-blue-600',
  viewer: 'text-gray-600'
};

export function CollaboratorList({ 
  collaborators = [],
  variant = 'withRoles',
  onInvite,
  onRemove,
  className = ''
}) {
  return (
    <div className={`space-y-sm ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-text">Collaborators</h3>
        {onInvite && (
          <button
            onClick={onInvite}
            className="flex items-center gap-1 px-3 py-1 text-sm text-primary hover:bg-primary/10 rounded-md"
          >
            <Plus className="w-3 h-3" />
            Invite
          </button>
        )}
      </div>
      
      <div className="space-y-xs">
        {collaborators.map((collaborator) => {
          const RoleIcon = roleIcons[collaborator.role];
          
          return (
            <div key={collaborator.collaboratorId} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-md">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-white">
                  {collaborator.email?.charAt(0).toUpperCase() || '?'}
                </span>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-text truncate">
                  {collaborator.email || 'Unknown User'}
                </div>
                {variant === 'withRoles' && (
                  <div className="flex items-center gap-1 text-xs text-muted">
                    <RoleIcon className={`w-3 h-3 ${roleColors[collaborator.role]}`} />
                    {collaborator.role}
                  </div>
                )}
              </div>
              
              {onRemove && collaborator.role !== 'owner' && (
                <button
                  onClick={() => onRemove(collaborator.collaboratorId)}
                  className="text-xs text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              )}
            </div>
          );
        })}
        
        {collaborators.length === 0 && (
          <div className="text-sm text-muted text-center py-4">
            No collaborators yet. Invite team members to start collaborating!
          </div>
        )}
      </div>
    </div>
  );
}