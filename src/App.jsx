import React from 'react';
import { AppProvider } from './context/AppContext';
import { AppShell } from './components/common/AppShell';
import { Dashboard } from './components/features/Dashboard';
import { StoryStarters } from './components/features/StoryStarters';
import { WorldBuilding } from './components/features/WorldBuilding';
import { PlotWeaver } from './components/features/PlotWeaver';
import { Collaboration } from './components/features/Collaboration';
import { Export } from './components/features/Export';
import { useApp } from './context/AppContext';

function AppContent() {
  const { state } = useApp();

  const renderActiveFeature = () => {
    switch (state.activeFeature) {
      case 'dashboard':
        return <Dashboard />;
      case 'story-starters':
        return <StoryStarters />;
      case 'world-building':
        return <WorldBuilding />;
      case 'plot-weaver':
        return <PlotWeaver />;
      case 'collaboration':
        return <Collaboration />;
      case 'export':
        return <Export />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell variant={state.activeFeature === 'dashboard' ? 'dashboard' : 'default'}>
      {renderActiveFeature()}
    </AppShell>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;