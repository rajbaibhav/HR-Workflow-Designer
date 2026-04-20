import React, { useState } from 'react';
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import { Sidebar } from './components/Sidebar';
import { ConfigPanel } from './components/forms/ConfigPanel';
import { SandboxPanel } from './components/forms/SandboxPanel';
import { useWorkflow } from './hooks/useWorkflow';
import { WorkflowNode } from './types/workflow';

function App() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    deleteNode,
  } = useWorkflow();

  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-canvas font-sans text-slate-900">
      <Sidebar />
      
      <main className="flex-1 relative border-r border-slate-200">
        <WorkflowCanvas
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          addNode={addNode}
          onNodeSelect={setSelectedNode}
        />
        
        <SandboxPanel nodes={nodes} edges={edges} />
      </main>

      <ConfigPanel
        selectedNode={selectedNode}
        updateNodeData={updateNodeData}
        deleteNode={deleteNode}
      />
    </div>
  );
}

export default App;
