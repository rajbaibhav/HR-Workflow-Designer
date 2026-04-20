import { Handle, Position, NodeProps } from '@xyflow/react';
import { PlayCircle } from 'lucide-react';
import { StartNodeData } from '../../../types/workflow';
import clsx from 'clsx';

export function StartNode({ data, selected }: NodeProps<Node & { data: StartNodeData }>) {
  return (
    <div className={clsx("node-card w-80 bg-white", selected && "selected ring-sage border-sage")}>
      <div className="flex items-center gap-3 bg-white p-4 rounded-t-md border-b border-slate-100">
        <PlayCircle className="text-sage w-5 h-5" />
        <h3 className="font-semibold text-sm text-slate-900">{data.title || 'Start Node'}</h3>
      </div>
      <div className="p-4 flex flex-col gap-3">
        <p className="text-xs text-slate-500">Entry point for workflow</p>
        {data.metadata && data.metadata.length > 0 && (
          <div className="flex flex-col gap-2">
            {data.metadata.map((meta, i) => (
              <div key={i} className="flex flex-col gap-0.5">
                <span className="text-xs text-slate-500 uppercase tracking-wider">{meta.key}</span>
                <span className="text-sm text-slate-900 font-medium">{meta.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-sage border-2 border-white"
      />
    </div>
  );
}
