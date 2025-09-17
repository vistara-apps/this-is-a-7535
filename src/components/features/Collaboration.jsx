import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CollaboratorList } from '../common/CollaboratorList';
import { FeatureCard } from '../common/FeatureCard';
import { 
  Users, 
  Plus, 
  Mail, 
  AlertCircle, 
  Share2, 
  Lock, 
  Eye, 
  Edit,
  Crown,
  UserPlus,
  Link,
  Copy
} from 'lucide-react';

const roleOptions = [
  { id: 'editor', label: 'Editor', icon: Edit, description: 'Can edit and add content' },
  { id: 'viewer', label: 'Viewer', icon: Eye, description: 'Can view but not edit' }
];

export function Collaboration() {
  const { state, dispatch, actionTypes } = useApp();
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteForm, setInviteForm] = useState({
    email: '',
    role: 'editor'
  });
  const [shareLink, setShareLink] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

  // Get collaborators for current project
  const projectCollaborators = state.collaborators.filter(
    c => c.projectId === state.currentProject?.projectId
  );

  // Add current user as owner to the display list
  const allCollaborators = state.currentProject ? [
    {
      collaboratorId: 'owner',
      projectId: state.currentProject.projectId,
      userId: state.user.userId,
      email: state.user.email,
      role: 'owner',
      permissions: ['read', 'write', 'admin']
    },
    ...projectCollaborators
  ] : [];

  const handleInviteCollaborator = () => {
    if (!inviteForm.email.trim() || !state.currentProject) return;

    const newCollaborator = {
      collaboratorId: Date.now().toString(),
      projectId: state.currentProject.projectId,
      userId: Date.now().toString(), // In real app, this would be the invited user's ID
      email: inviteForm.email,
      role: inviteForm.role,
      permissions: inviteForm.role === 'editor' ? ['read', 'write'] : ['read']
    };

    dispatch({ type: actionTypes.ADD_COLLABORATOR, payload: newCollaborator });
    setInviteForm({ email: '', role: 'editor' });
    setShowInviteModal(false);
  };

  const handleRemoveCollaborator = (collaboratorId) => {
    // In a real app, this would dispatch a REMOVE_COLLABORATOR action
    console.log('Remove collaborator:', collaboratorId);
  };

  const generateShareLink = () => {
    if (!state.currentProject) return;
    
    const baseUrl = window.location.origin;
    const link = `${baseUrl}/project/${state.currentProject.projectId}/invite`;
    setShareLink(link);
  };

  const copyShareLink = async () => {
    if (!shareLink) return;
    
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  return (
    <div className="p-lg max-w-4xl mx-auto space-y-xxl">
      {/* Header */}
      <div className="text-center space-y-md">
        <div className="flex items-center justify-center gap-3">
          <Users className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold text-text">Collaboration</h1>
        </div>
        <p className="text-muted max-w-2xl mx-auto">
          Work together with your team in real-time. Invite collaborators, manage permissions, and track changes seamlessly.
        </p>
      </div>

      {state.currentProject ? (
        <div className="space-y-xxl">
          {/* Project Info */}
          <FeatureCard title="Project Settings" variant="elevated">
            <div className="space-y-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-text">{state.currentProject.title}</h3>
                  <p className="text-sm text-muted">{state.currentProject.description}</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  <Lock className="w-3 h-3" />
                  Private
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                <div>
                  <label className="block text-sm font-medium text-text mb-sm">Project Access</label>
                  <select className="w-full px-md py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary">
                    <option>Private - Invite only</option>
                    <option>Public - Anyone with link</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-sm">Default Role</label>
                  <select className="w-full px-md py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary">
                    <option>Viewer</option>
                    <option>Editor</option>
                  </select>
                </div>
              </div>
            </div>
          </FeatureCard>

          {/* Invite Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            <FeatureCard title="Invite by Email" variant="interactive">
              <div className="space-y-md">
                <p className="text-sm text-muted">Send an invitation directly to a collaborator's email address.</p>
                <button
                  onClick={() => setShowInviteModal(true)}
                  className="flex items-center gap-2 px-lg py-3 bg-primary text-white rounded-lg hover:bg-primary/90 w-full justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Send Invitation
                </button>
              </div>
            </FeatureCard>

            <FeatureCard title="Share Link" variant="interactive">
              <div className="space-y-md">
                <p className="text-sm text-muted">Generate a shareable link that others can use to join.</p>
                {shareLink ? (
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={shareLink}
                        readOnly
                        className="flex-1 px-md py-2 border border-gray-200 rounded-lg bg-gray-50 text-sm"
                      />
                      <button
                        onClick={copyShareLink}
                        className={`px-3 py-2 rounded-lg transition-colors ${
                          copySuccess 
                            ? 'bg-green-600 text-white' 
                            : 'border border-gray-200 text-muted hover:bg-gray-50'
                        }`}
                      >
                        {copySuccess ? 'Copied!' : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={generateShareLink}
                    className="flex items-center gap-2 px-lg py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 w-full justify-center transition-colors"
                  >
                    <Link className="w-4 h-4" />
                    Generate Link
                  </button>
                )}
              </div>
            </FeatureCard>
          </div>

          {/* Current Collaborators */}
          <FeatureCard title="Team Members" variant="elevated">
            <CollaboratorList
              collaborators={allCollaborators}
              variant="withRoles"
              onRemove={handleRemoveCollaborator}
            />
          </FeatureCard>

          {/* Activity Feed (Future Feature) */}
          <FeatureCard title="Recent Activity" variant="elevated">
            <div className="text-center py-xxl">
              <Share2 className="w-8 h-8 text-muted mx-auto mb-md" />
              <h3 className="text-lg font-semibold text-text mb-sm">Activity Feed</h3>
              <p className="text-muted mb-lg">
                Real-time collaboration activity and change tracking coming soon!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-md text-sm">
                <div className="p-md bg-gray-50 rounded-lg">
                  <strong className="text-text">Live Editing</strong>
                  <p className="text-muted mt-1">See changes in real-time</p>
                </div>
                <div className="p-md bg-gray-50 rounded-lg">
                  <strong className="text-text">Version History</strong>
                  <p className="text-muted mt-1">Track all modifications</p>
                </div>
                <div className="p-md bg-gray-50 rounded-lg">
                  <strong className="text-text">Comments</strong>
                  <p className="text-muted mt-1">Discuss changes inline</p>
                </div>
              </div>
            </div>
          </FeatureCard>
        </div>
      ) : (
        <div className="text-center py-xxl">
          <AlertCircle className="w-12 h-12 text-muted mx-auto mb-md" />
          <h3 className="text-lg font-semibold text-text mb-sm">No Project Selected</h3>
          <p className="text-muted">Please select or create a project to manage collaboration.</p>
        </div>
      )}

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-lg z-50">
          <div className="bg-white rounded-xl shadow-modal max-w-md w-full">
            <div className="p-lg border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-text">Invite Collaborator</h3>
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="p-1 text-muted hover:text-text"
                >
                  <Plus className="w-5 h-5 rotate-45" />
                </button>
              </div>
            </div>
            
            <div className="p-lg space-y-lg">
              <div>
                <label className="block text-sm font-medium text-text mb-sm">Email Address</label>
                <input
                  type="email"
                  value={inviteForm.email}
                  onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                  placeholder="collaborator@example.com"
                  className="w-full px-md py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-sm">Role</label>
                <div className="space-y-2">
                  {roleOptions.map((role) => {
                    const Icon = role.icon;
                    return (
                      <label key={role.id} className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="role"
                          value={role.id}
                          checked={inviteForm.role === role.id}
                          onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value })}
                          className="mr-3"
                        />
                        <Icon className="w-4 h-4 text-muted mr-3" />
                        <div>
                          <div className="font-medium text-text">{role.label}</div>
                          <div className="text-sm text-muted">{role.description}</div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-md">
                <button
                  onClick={handleInviteCollaborator}
                  disabled={!inviteForm.email.trim()}
                  className="flex items-center gap-2 px-lg py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  Send Invitation
                </button>
                
                <button
                  onClick={() => setShowInviteModal(false)}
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