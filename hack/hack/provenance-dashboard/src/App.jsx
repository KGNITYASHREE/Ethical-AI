import { useState } from 'react';
import { ShieldCheck, AlertTriangle, ShieldAlert } from 'lucide-react';
import ProvenanceGraph from './components/ProvenanceGraph';
import InspectorSidebar from './components/InspectorSidebar';
import './App.css';

function App() {
  const [isTampered, setIsTampered] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState('raw-data');

  const toggleTamper = () => {
    setIsTampered(!isTampered);
  };

  return (
    <div className="app-container">
      <header className="top-nav">
        <div className="logo">
          {isTampered ? <ShieldAlert color="#ff3366" /> : <ShieldCheck color="#00f0ff" />}
          Ethical AI Provenance Guardian
        </div>
        <button
          className={`tamper-btn ${isTampered ? 'reset' : ''}`}
          onClick={toggleTamper}
        >
          <AlertTriangle size={18} />
          {isTampered ? 'Reset Immutable State' : 'Simulate Data Tampering'}
        </button>
      </header>

      <main className="main-content">
        <div className="graph-area">
          {isTampered && (
            <div className="alert-banner">
              <ShieldAlert size={24} />
              IMMUTABILITY BREACH DETECTED: DATA RECORD COMPROMISED
            </div>
          )}
          <ProvenanceGraph
            isTampered={isTampered}
            selectedNodeId={selectedNodeId}
            onSelectNode={setSelectedNodeId}
          />
        </div>
        <div className="sidebar-area">
          <InspectorSidebar
            isTampered={isTampered}
            selectedNodeId={selectedNodeId}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
