import { Handle, Position, NodeProps } from '@xyflow/react';
import { Bot, Settings2 } from 'lucide-react';
import { AutomatedStepNodeData } from '../../../types/workflow';
import clsx from 'clsx';

export function AutomatedStepNode({ data, selected }: NodeProps<Node & { data: AutomatedStepNodeData }>) {
  return (
    <div className={clsx("node-card w-80 bg-white", selected && "selected ring-indigo-500 border-indigo-500")}>
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-slate-300 border-2 border-white"
      />
      <div className="flex items-center gap-3 bg-white p-4 rounded-t-md border-b border-slate-100">
        <Bot className="text-indigo-600 w-5 h-5 flex-shrink-0" />
        <h3 className="font-semibold text-sm text-slate-900">{data.title || 'System Action'}</h3>
      </div>
      <div className="p-4 flex flex-col gap-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-slate-500 uppercase tracking-wider flex items-center gap-1"><Settings2 className="w-3 h-3" /> Action Type</span>
          <span className="text-sm text-slate-900 font-medium">
            {data.actionId ? data.actionId.replace('_', ' ').toUpperCase() : 'Unconfigured Action'}
          </span>
        </div>
        
        {data.params && Object.keys(data.params).length > 0 && (
          <div className="flex flex-col gap-3 pt-4 border-t border-slate-100">
            {Object.entries(data.params).map(([key, value]) => (
              <div key={key} className="flex flex-col gap-0.5">
                <span className="text-xs text-slate-500 uppercase tracking-wider">{key.replace('_', ' ')}</span>
                <span className="text-sm text-slate-900 font-medium">{value || '-'}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-indigo-500 border-2 border-white"
      />
    </div>
  );
}
