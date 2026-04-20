import { Handle, Position, NodeProps } from '@xyflow/react';
import { Flag, FileText } from 'lucide-react';
import { EndNodeData } from '../../../types/workflow';
import clsx from 'clsx';

export function EndNode({ data, selected }: NodeProps<Node & { data: EndNodeData }>) {
  return (
    <div className={clsx("node-card w-80 bg-white", selected && "selected ring-terracotta border-terracotta")}>
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-slate-300 border-2 border-white"
      />
      <div className="flex items-center gap-3 bg-white p-4 rounded-t-md border-b border-slate-100">
        <Flag className="text-terracotta w-5 h-5 flex-shrink-0" />
        <h3 className="font-semibold text-sm text-slate-900">{data.title || 'End Node'}</h3>
      </div>
      <div className="p-4 flex flex-col gap-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-slate-500 uppercase tracking-wider">End Message</span>
          <span className="text-sm text-slate-900 font-medium">{data.endMessage}</span>
        </div>
        
        {data.summaryFlag && (
          <div className="flex items-center gap-1.5 text-slate-700 text-sm">
            <FileText className="w-4 h-4 text-terracotta" />
            <span>Generates Summary Report</span>
          </div>
        )}
      </div>
    </div>
  );
}
