import { Handle, Position, NodeProps } from '@xyflow/react';
import { ClipboardList, Calendar, User } from 'lucide-react';
import { TaskNodeData } from '../../../types/workflow';
import clsx from 'clsx';

export function TaskNode({ data, selected }: NodeProps<Node & { data: TaskNodeData }>) {
  return (
    <div className={clsx("node-card w-80 bg-white", selected && "selected ring-slate-400 border-slate-400")}>
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-slate-300 border-2 border-white"
      />
      <div className="flex items-center gap-3 bg-white p-4 rounded-t-md border-b border-slate-100">
        <ClipboardList className="text-slate-600 w-5 h-5 flex-shrink-0" />
        <h3 className="font-semibold text-sm text-slate-900">{data.title || 'Task'}</h3>
      </div>
      <div className="p-4 flex flex-col gap-4">
        {data.description && <p className="text-sm text-slate-700 line-clamp-2">{data.description}</p>}
        
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-slate-500 uppercase tracking-wider flex items-center gap-1"><User className="w-3 h-3" /> Assignee</span>
            <span className="text-sm text-slate-900 font-medium">{data.assignee || 'Unassigned'}</span>
          </div>
          
          {data.dueDate && (
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-slate-500 uppercase tracking-wider flex items-center gap-1"><Calendar className="w-3 h-3" /> Due Date</span>
              <span className="text-sm text-slate-900 font-medium">{data.dueDate}</span>
            </div>
          )}
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-slate-400 border-2 border-white"
      />
    </div>
  );
}
