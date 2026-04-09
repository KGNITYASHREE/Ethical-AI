import React from 'react';
import { Info, Hash, Clock, User, Shield, ShieldAlert, Cpu, Server, Network } from 'lucide-react';
import './InspectorSidebar.css';

const nodeDatabase = {
    'raw-data': {
        name: 'Raw Hospital Records',
        description: 'Initial ingestion of patient data from internal secure servers. Contains PII.',
        infrastructure: 'Distributed Cloud Storage (Node 4 - US East)',
        author: 'sysadmin_db1',
        hash: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
        timestamp: '2026-04-09T08:14:02Z',
        action: 'DATA_INGESTION'
    },
    'anonymizer': {
        name: 'PII Anonymization Node',
        description: 'Runs data through NLP maskers to remove names, addresses, and identifiers.',
        infrastructure: 'Distributed Spark Processing Cluster',
        author: 'pipeline_bot_v2',
        hash: 'c4ca4238a0b923820dcc509a6f75849b38038abf0dbabaf487baf8341bba6978',
        timestamp: '2026-04-09T08:15:30Z',
        action: 'TRANSFORMATION'
    },
    'ai-dataset': {
        name: 'Ethical AI Training Set',
        description: 'Final sanitized dataset ready for the FATE (Fairness, Accountability, Transparency, Ethics) model.',
        infrastructure: 'Decentralized Blockchain Ledger (Hyperledger)',
        author: 'data_scientist_04',
        hash: '8b1a9953c4611296a827abf8c47804d73280cdaecac87bbdbfaff7bcbd1ecdf8',
        timestamp: '2026-04-09T08:20:11Z',
        action: 'DATASET_COMMIT'
    }
};

export default function InspectorSidebar({ isTampered, selectedNodeId }) {
    const nodeData = nodeDatabase[selectedNodeId];

    if (!nodeData) return null;

    const showsAsTampered = isTampered && selectedNodeId === 'raw-data';

    return (
        <>
            <div className="sidebar-header">
                <h2>
                    <Info size={20} color="#00f0ff" />
                    Node Inspector
                </h2>
            </div>

            <div className="sidebar-content">
                <div className={`verification-status ${showsAsTampered ? 'compromised' : 'secure'}`}>
                    {showsAsTampered ? (
                        <><ShieldAlert size={20} /> VERIFICATION FAILED</>
                    ) : (
                        <><Shield size={20} /> CRYPTOSIGNATURE VALID</>
                    )}
                </div>

                <div className="meta-group">
                    <div className="meta-label">Node Name</div>
                    <div className="meta-value" style={{ fontWeight: 600 }}>{nodeData.name}</div>
                </div>

                <div className="meta-group">
                    <div className="meta-label">Description</div>
                    <div className="meta-value">{nodeData.description}</div>
                </div>

                <div className="meta-group" style={{ background: 'rgba(176, 38, 255, 0.1)', borderColor: 'rgba(176, 38, 255, 0.3)' }}>
                    <div className="meta-label" style={{ color: '#b026ff' }}><Network size={14} /> Distributed Architecture</div>
                    <div className="meta-value">{nodeData.infrastructure}</div>
                </div>

                <div className="meta-group">
                    <div className="meta-label"><Cpu size={14} /> Action Type</div>
                    <div className="meta-value">{nodeData.action}</div>
                </div>

                <div className="meta-group">
                    <div className="meta-label"><User size={14} /> Committer</div>
                    <div className="meta-value">
                        {showsAsTampered ? <span style={{ color: '#ff3366' }}>UNKNOWN_ACTOR</span> : nodeData.author}
                    </div>
                </div>

                <div className="meta-group">
                    <div className="meta-label"><Clock size={14} /> Timestamp (UTC)</div>
                    <div className="meta-value">{nodeData.timestamp}</div>
                </div>

                <div className={`meta-group hash-group ${showsAsTampered ? 'breached' : ''}`}>
                    <div className="meta-label"><Hash size={14} /> Immutable Hash (SHA-256)</div>
                    <div className="meta-value mono">
                        {showsAsTampered ? 'f8a42e12db (ALTERED RECORD DOES NOT MATCH REPLICA)' : nodeData.hash}
                    </div>
                </div>
            </div>
        </>
    );
}
