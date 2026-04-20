import React, { useEffect, useState } from 'react';
import { WorkflowNode, AutomationAction } from '../../types/workflow';
import { getAutomations } from '../../api/mockApi';
import { Settings, X } from 'lucide-react';

interface ConfigPanelProps {
  selectedNode: WorkflowNode | null;
  updateNodeData: (nodeId: string, newData: Record<string, unknown>) => void;
  deleteNode: (nodeId: string) => void;
}

export function ConfigPanel({ selectedNode, updateNodeData, deleteNode }: ConfigPanelProps) {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);

  useEffect(() => {
    getAutomations().then(setAutomations);
  }, []);

  if (!selectedNode) {
    return (
      <aside className="w-80 bg-white border-l border-slate-200 h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center">
        <Settings className="w-12 h-12 mb-4 text-slate-200" />
        <p>Select a node on the canvas to configure properties.</p>
      </aside>
    );
  }

  const { id, type, data } = selectedNode;

  const handleChange = (field: string, value: unknown) => {
    updateNodeData(id, { [field]: value });
  };

  const renderForm = () => {
    const inputClass = "w-full text-sm p-2 bg-slate-50 border border-slate-200 rounded-md focus:ring-2 focus:ring-slate-400 focus:bg-white focus:outline-none transition-colors";
    const labelClass = "block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2";

    switch (type) {
      case 'startNode':
        return (
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Title</label>
              <input
                type="text"
                className={inputClass}
                value={data.title as string}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </div>
          </div>
        );
      
      case 'taskNode':
        return (
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Title (Required)</label>
              <input
                type="text"
                className={inputClass}
                value={data.title as string}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Description</label>
              <textarea
                className={`${inputClass} h-20 resize-none`}
                value={(data.description as string) || ''}
                onChange={(e) => handleChange('description', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Assignee</label>
              <input
                type="text"
                className={inputClass}
                value={(data.assignee as string) || ''}
                onChange={(e) => handleChange('assignee', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Due Date</label>
              <input
                type="date"
                className={inputClass}
                value={(data.dueDate as string) || ''}
                onChange={(e) => handleChange('dueDate', e.target.value)}
              />
            </div>
          </div>
        );

      case 'approvalNode':
        return (
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Title</label>
              <input
                type="text"
                className={inputClass}
                value={data.title as string}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Approver Role</label>
              <select
                className={inputClass}
                value={(data.approverRole as string) || 'Manager'}
                onChange={(e) => handleChange('approverRole', e.target.value)}
              >
                <option value="Manager">Manager</option>
                <option value="HRBP">HRBP</option>
                <option value="Director">Director</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Auto-approve Threshold ($)</label>
              <input
                type="number"
                className={inputClass}
                value={(data.autoApproveThreshold as number) || 0}
                onChange={(e) => handleChange('autoApproveThreshold', Number(e.target.value))}
              />
            </div>
          </div>
        );

      case 'automatedStepNode':
        const selectedAction = automations.find(a => a.id === data.actionId);
        const params = (data.params as Record<string, string>) || {};
        
        return (
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Title</label>
              <input
                type="text"
                className={inputClass}
                value={data.title as string}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Select Action</label>
              <select
                className={inputClass}
                value={(data.actionId as string) || ''}
                onChange={(e) => {
                  handleChange('actionId', e.target.value);
                  handleChange('params', {}); // Reset params when action changes
                }}
              >
                <option value="" disabled>Select an action...</option>
                {automations.map(a => (
                  <option key={a.id} value={a.id}>{a.label}</option>
                ))}
              </select>
            </div>

            {selectedAction && selectedAction.params.length > 0 && (
              <div className="pt-4 border-t border-slate-200 mt-4 space-y-3">
                <h4 className="text-xs font-semibold text-slate-800 uppercase tracking-wider mb-3">Action Parameters</h4>
                {selectedAction.params.map(param => (
                  <div key={param}>
                    <label className={labelClass}>{param.replace('_', ' ')}</label>
                    <input
                      type="text"
                      className={inputClass}
                      value={params[param] || ''}
                      onChange={(e) => {
                        handleChange('params', { ...params, [param]: e.target.value });
                      }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'endNode':
        return (
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Title</label>
              <input
                type="text"
                className={inputClass}
                value={data.title as string}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>End Message</label>
              <textarea
                className={`${inputClass} h-20 resize-none`}
                value={(data.endMessage as string) || ''}
                onChange={(e) => handleChange('endMessage', e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 mt-4">
              <input
                type="checkbox"
                id="summaryFlag"
                checked={!!data.summaryFlag}
                onChange={(e) => handleChange('summaryFlag', e.target.checked)}
                className="w-4 h-4 text-slate-600 focus:ring-slate-500 rounded border-slate-300"
              />
              <label htmlFor="summaryFlag" className="text-sm font-medium text-slate-700">Generate Summary Report</label>
            </div>
          </div>
        );
      
      default:
        return <p className="text-sm text-slate-500">Unknown node type.</p>;
    }
  };

  return (
    <aside className="w-80 bg-white border-l border-slate-200 h-full flex flex-col shadow-sm z-10">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 tracking-tight">Configuration</h2>
          <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">{type}</p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        {renderForm()}
      </div>

      <div className="p-4 border-t border-slate-100 bg-slate-50">
        <button 
          onClick={() => deleteNode(id)}
          className="w-full flex items-center justify-center gap-2 text-sm text-red-600 bg-white border border-red-200 py-2 rounded font-medium hover:bg-red-50 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
        >
          <X className="w-4 h-4" />
          Delete Component
        </button>
      </div>
    </aside>
  );
}
