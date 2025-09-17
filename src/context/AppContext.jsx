import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Initial state
const initialState = {
  user: {
    userId: '1',
    email: 'demo@narrativeweaver.com',
    subscriptionTier: 'Pro',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  projects: [
    {
      projectId: '1',
      userId: '1',
      title: 'The Crystal Saga',
      genre: 'Fantasy',
      description: 'An epic fantasy adventure about a young mage discovering ancient crystal magic.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  storyElements: [
    {
      storyElementId: '1',
      projectId: '1',
      type: 'character',
      title: 'Aria Moonwhisper',
      content: 'A young elf mage with silver hair and emerald eyes, gifted with crystal magic but haunted by her mysterious past.',
      versionHistory: []
    }
  ],
  collaborators: [],
  currentProject: null,
  activeFeature: 'dashboard',
  isGenerating: false,
  apiKey: ''
};

// Action types
const actionTypes = {
  SET_CURRENT_PROJECT: 'SET_CURRENT_PROJECT',
  SET_ACTIVE_FEATURE: 'SET_ACTIVE_FEATURE',
  ADD_PROJECT: 'ADD_PROJECT',
  UPDATE_PROJECT: 'UPDATE_PROJECT',
  ADD_STORY_ELEMENT: 'ADD_STORY_ELEMENT',
  UPDATE_STORY_ELEMENT: 'UPDATE_STORY_ELEMENT',
  DELETE_STORY_ELEMENT: 'DELETE_STORY_ELEMENT',
  SET_GENERATING: 'SET_GENERATING',
  SET_API_KEY: 'SET_API_KEY',
  ADD_COLLABORATOR: 'ADD_COLLABORATOR'
};

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case actionTypes.SET_CURRENT_PROJECT:
      return { ...state, currentProject: action.payload };
    
    case actionTypes.SET_ACTIVE_FEATURE:
      return { ...state, activeFeature: action.payload };
    
    case actionTypes.ADD_PROJECT:
      return {
        ...state,
        projects: [...state.projects, action.payload],
        currentProject: action.payload
      };
    
    case actionTypes.UPDATE_PROJECT:
      return {
        ...state,
        projects: state.projects.map(p => 
          p.projectId === action.payload.projectId ? action.payload : p
        ),
        currentProject: state.currentProject?.projectId === action.payload.projectId 
          ? action.payload : state.currentProject
      };
    
    case actionTypes.ADD_STORY_ELEMENT:
      return {
        ...state,
        storyElements: [...state.storyElements, action.payload]
      };
    
    case actionTypes.UPDATE_STORY_ELEMENT:
      return {
        ...state,
        storyElements: state.storyElements.map(se => 
          se.storyElementId === action.payload.storyElementId ? action.payload : se
        )
      };
    
    case actionTypes.DELETE_STORY_ELEMENT:
      return {
        ...state,
        storyElements: state.storyElements.filter(se => 
          se.storyElementId !== action.payload
        )
      };
    
    case actionTypes.SET_GENERATING:
      return { ...state, isGenerating: action.payload };
    
    case actionTypes.SET_API_KEY:
      return { ...state, apiKey: action.payload };
    
    case actionTypes.ADD_COLLABORATOR:
      return {
        ...state,
        collaborators: [...state.collaborators, action.payload]
      };
    
    default:
      return state;
  }
}

// Context
const AppContext = createContext();

// Provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load API key from localStorage on mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem('openai_api_key');
    if (savedApiKey) {
      dispatch({ type: actionTypes.SET_API_KEY, payload: savedApiKey });
    }
  }, []);

  // Save API key to localStorage when it changes
  useEffect(() => {
    if (state.apiKey) {
      localStorage.setItem('openai_api_key', state.apiKey);
    }
  }, [state.apiKey]);

  const value = {
    state,
    dispatch,
    actionTypes,
    // Helper functions
    getCurrentProjectElements: () => {
      if (!state.currentProject) return [];
      return state.storyElements.filter(se => se.projectId === state.currentProject.projectId);
    },
    getElementsByType: (type) => {
      if (!state.currentProject) return [];
      return state.storyElements.filter(se => 
        se.projectId === state.currentProject.projectId && se.type === type
      );
    }
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}