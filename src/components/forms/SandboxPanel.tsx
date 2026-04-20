import React, { useState } from 'react';
import { Play, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';
import { WorkflowNode, SimulationResult } from '../../types/workflow';
import { simulateWorkflow } from '../../api/mockApi';
import { Edge } from '@xyflow/react';
import clsx from 'clsx';

interface SandboxPanelProps {
  nodes: WorkflowNode[];
  edges: Edge[];
}

export function SandboxPanel({ nodes, edges }: SandboxPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);

  const handleSimulate = async () => {
    setIsSimulating(true);
    setResult(null);
    try {
      const simResult = await simulateWorkflow(nodes, edges);
      setResult(simResult);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSimulating(false);
      setIsOpen(true);
    }
  };

  return (
    <div className="absolute bottom-0 left-64 right-80 bg-white border-t border-slate-200 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {/* Header / Toggle */}
      <div 
        className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3">
          <Play className="w-5 h-5 text-slate-600" />
          <h3 className="font-semibold text-slate-800">Testing Sandbox</h3>
        </div>
        
        <div className="flex items-center gap-3">
          {result && (
            <span className={clsx("text-xs font-medium px-2 py-1 rounded", result.success ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700")}>
              {result.success ? 'Success' : 'Failed'}
            </span>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleSimulate();
            }}
            disabled={isSimulating}
            className="flex items-center gap-2 bg-slate-800 text-white text-sm px-4 py-1.5 rounded hover:bg-slate-700 disabled:opacity-50 transition-colors"
          >
            {isSimulating ? (
              <>
                <Clock className="w-4 h-4 animate-spin" />
                Simulating...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Run Simulation
              </>
            )}
          </button>
        </div>
      </div>

      {/* Content Area */}
      {isOpen && (
        <div className="p-4 max-h-64 overflow-y-auto bg-white">
          {!result && !isSimulating ? (
            <div className="text-center py-8 text-slate-500">
              <AlertCircle className="w-8 h-8 mx-auto mb-2 text-slate-300" />
              <p className="text-sm">Click "Run Simulation" to execute the current workflow graph.</p>
            </div>
          ) : result ? (
            <div className="space-y-4">
              {result.error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded text-sm flex gap-2">
                  <XCircle className="w-5 h-5 shrink-0" />
                  <span>{result.error}</span>
                </div>
              )}
              
              <div className="relative border-l-2 border-slate-200 ml-3 space-y-6 pb-4">
                {result.steps.map((step, idx) => (
                  <div key={idx} className="relative pl-6">
                    {/* Timeline dot */}
                    <div className={clsx(
                      "absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white",
                      step.status === 'success' ? 'bg-green-500' : 
                      step.status === 'error' ? 'bg-red-500' : 'bg-slate-400'
                    )} />
                    
                    <div className="bg-slate-50 p-3 rounded border border-slate-200">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-sm text-slate-800">{step.title}</h4>
                        <span className="text-xs font-mono px-2 py-0.5 bg-slate-200 rounded text-slate-600">
                          {step.type}
                        </span>
                      </div>
                      <p className={clsx("text-sm", step.status === 'error' ? "text-red-600" : "text-slate-600")}>
                        {step.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
             <div className="text-center py-8 text-slate-500">
               <p className="text-sm animate-pulse">Running simulation engines...</p>
             </div>
          )}
        </div>
      )}
    </div>
  );
}
