import React, { useMemo, useEffect } from 'react';
import { ReactFlow, Controls, Background, useNodesState, useEdgesState, MarkerType } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Database, Lock, Bot } from 'lucide-react';
import './ProvenanceGraph.css';

const CustomNode = ({ data, selected }) => {
    return (
        <div className={`custom-node ${selected ? 'selected' : ''} ${data.tampered ? 'tampered' : ''}`} onClick={data.onClick}>
            <div className="header">
                {data.icon}
                <div className="title">{data.label}</div>
            </div>
            <div className="body">
                <span className="hash-label">SHA-256 Commit Hash:</span>
                <span className="hash-value">{data.hash}</span>
            </div>
        </div>
    );
};

const nodeTypes = {
    custom: CustomNode,
};

const initialEdges = [
    {
        id: 'e1-2', source: 'raw-data', target: 'anonymizer', animated: true,
        style: { stroke: '#00f0ff', strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: '#00f0ff' }
    },
    {
        id: 'e2-3', source: 'anonymizer', target: 'ai-dataset', animated: true,
        style: { stroke: '#00f0ff', strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: '#00f0ff' }
    },
];

export default function ProvenanceGraph({ isTampered, selectedNodeId, onSelectNode }) {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    useEffect(() => {
        setNodes([
            {
                id: 'raw-data',
                type: 'custom',
                position: { x: 50, y: 150 },
                data: {
                    label: 'Raw Hospital Records',
                    hash: isTampered ? '7d8e3b12 (ALTERED)' : '9f86d081884c7d659a2f',
                    icon: <Database size={18} color="#00f0ff" />,
                    tampered: isTampered
                }
            },
            {
                id: 'anonymizer',
                type: 'custom',
                position: { x: 400, y: 150 },
                data: {
                    label: 'PII Anonymization Node',
                    hash: 'c4ca4238a0b923820dcc',
                    icon: <Lock size={18} color="#00f0ff" />,
                    tampered: false
                }
            },
            {
                id: 'ai-dataset',
                type: 'custom',
                position: { x: 800, y: 150 },
                data: {
                    label: 'Ethical AI Training Set',
                    hash: '8b1a9953c4611296a827',
                    icon: <Bot size={18} color="#00f0ff" />,
                    tampered: false
                }
            }
        ]);

        // Update styling for edges to break the chain if tampered
        if (isTampered) {
            setEdges((eds) => eds.map(e => ({
                ...e,
                animated: false,
                style: { stroke: '#ff3366', strokeWidth: 2, strokeDasharray: '5, 5' },
                markerEnd: { type: MarkerType.ArrowClosed, color: '#ff3366' }
            })));
        } else {
            setEdges(initialEdges);
        }
    }, [isTampered, setNodes, setEdges]);

    // Keep the selected state synced visually
    useEffect(() => {
        setNodes((nds) => nds.map(node => ({
            ...node,
            selected: node.id === selectedNodeId
        })));
    }, [selectedNodeId, setNodes]);

    return (
        <div className="graph-container">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onNodeClick={(_, node) => onSelectNode(node.id)}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{ padding: 0.5 }}
                proOptions={{ hideAttribution: true }}
            >
                <Background color="#ffffff" variant="dots" gap={20} size={1} opacity={0.05} />
                <Controls />
            </ReactFlow>
        </div>
    );
}
