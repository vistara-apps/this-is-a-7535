import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const AppContext = createContext();

const initialState = {
  user: null,
  projects: [],
  currentProject: null,
  storyElements: [],
  collaborators: [],
  isGenerating: false,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] };
    case 'SET_CURRENT_PROJECT':
      return { ...state, currentProject: action.payload };
    case 'ADD_STORY_ELEMENT':
      return { ...state, storyElements: [...state.storyElements, action.payload] };
    case 'UPDATE_STORY_ELEMENT':
      return {
        ...state,
        storyElements: state.storyElements.map(el =>
          el.storyElementId === action.payload.storyElementId ? action.payload : el
        )
      };
    case 'SET_GENERATING':
      return { ...state, isGenerating: action.payload };
    case 'LOAD_STATE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('narrativeWeaverState');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        dispatch({ type: 'LOAD_STATE', payload: parsedState });
      } catch (error) {
        console.error('Failed to load saved state:', error);
      }
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('narrativeWeaverState', JSON.stringify(state));
  }, [state]);

  const createProject = (title, genre, description) => {
    const project = {
      projectId: uuidv4(),
      userId: state.user?.userId,
      title,
      genre,
      description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_PROJECT', payload: project });
    dispatch({ type: 'SET_CURRENT_PROJECT', payload: project });
    return project;
  };

  const addStoryElement = (type, title, content) => {
    const element = {
      storyElementId: uuidv4(),
      projectId: state.currentProject?.projectId,
      type,
      title,
      content,
      versionHistory: [{ content, timestamp: new Date().toISOString() }],
    };
    dispatch({ type: 'ADD_STORY_ELEMENT', payload: element });
    return element;
  };

  const updateStoryElement = (storyElementId, updates) => {
    const element = state.storyElements.find(el => el.storyElementId === storyElementId);
    if (element) {
      const updatedElement = {
        ...element,
        ...updates,
        versionHistory: [
          ...element.versionHistory,
          { content: updates.content || element.content, timestamp: new Date().toISOString() }
        ]
      };
      dispatch({ type: 'UPDATE_STORY_ELEMENT', payload: updatedElement });
    }
  };

  const login = (email) => {
    const user = {
      userId: uuidv4(),
      email,
      subscriptionTier: 'free',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: 'SET_USER', payload: user });
    return user;
  };

  const value = {
    state,
    dispatch,
    createProject,
    addStoryElement,
    updateStoryElement,
    login,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}