import React, { useState } from 'react';
import './App.css';
import ChatPanel from './components/ChatPanel';
import DomainFilter from './components/DomainFilter';
import LearningDashboard from './components/LearningDashboard';
import ConceptMap from './components/ConceptMap';

export default function App() {
  const [selectedDomains, setSelectedDomains] = useState([]);
  const [activeTab, setActiveTab] = useState('chat');
  const [lastQuery, setLastQuery] = useState('');

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🎓 AI PM & Cybersecurity Learning Tool</h1>
          <p>Master PMI CPMAI, MITRE ATTACK, MITRE ATLAS & MIST AI RMF at their intersections</p>
        </div>
      </header>

      <div className="app-layout">
        <aside className="sidebar">
          <DomainFilter 
            selectedDomains={selectedDomains}
            onSelectionChange={setSelectedDomains}
          />
        </aside>

        <main className="main-content">
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'chat' ? 'active' : ''}`}
              onClick={() => setActiveTab('chat')}
            >
              💬 Chat
            </button>
            <button 
              className={`tab ${activeTab === 'progress' ? 'active' : ''}`}
              onClick={() => setActiveTab('progress')}
            >
              📊 Progress
            </button>
            <button 
              className={`tab ${activeTab === 'concepts' ? 'active' : ''}`}
              onClick={() => setActiveTab('concepts')}
            >
              🔗 Concepts
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'chat' && (
              <ChatPanel 
                selectedDomains={selectedDomains}
                onQueryChange={setLastQuery}
              />
            )}
            {activeTab === 'progress' && <LearningDashboard />}
            {activeTab === 'concepts' && <ConceptMap userQuery={lastQuery} />}
          </div>
        </main>
      </div>

      <footer className="app-footer">
        <p>Powered by Claude AI | Learn at the intersection of AI PM & Cybersecurity</p>
      </footer>
    </div>
  );
}
