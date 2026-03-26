import React from 'react';
import Folder from './components/Folder';
import { useFileSystem } from './hooks/useFileSystem';
import './index.css';

function App() {
  const { data, addNode, removeNode } = useFileSystem();

  return (
    <div className="App">
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      <div className="glass-card">
        <header className="app-header">
          <h1>Folder Architect</h1>
          <p>Architect your project structure with precision.</p>
        </header>

        <div className="explorer-content">
          <Folder 
            explorer={data} 
            onAdd={addNode} 
            onDelete={removeNode} 
          />
        </div>

        <div className="add-controls">
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Tip: Use the <PlusIconMini /> icons to add files or folders inside. 
            Press <span className="keyboard-shortcut">Enter</span> to save.
          </div>
        </div>
      </div>
    </div>
  );
}

const PlusIconMini = () => (
  <span style={{ 
    display: 'inline-flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '4px',
    padding: '2px',
    margin: '0 4px',
    verticalAlign: 'middle'
  }}>
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  </span>
);

export default App;
