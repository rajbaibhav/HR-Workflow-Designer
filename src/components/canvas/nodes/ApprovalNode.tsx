import { Handle, Position, NodeProps } from '@xyflow/react';
import { UserCheck, Shield } from 'lucide-react';
import { ApprovalNodeData } from '../../../types/workflow';
import clsx from 'clsx';

export function ApprovalNode({ data, selected }: NodeProps<Node & { data: ApprovalNodeData }>) {
  return (
    <div className={clsx("node-card w-80 bg-white", selected && "selected ring-amber-500 border-amber-500")}>
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-slate-300 border-2 border-white"
      />
      <div className="flex items-center gap-3 bg-white p-4 rounded-t-md border-b border-slate-100">
        <UserCheck className="text-amber-600 w-5 h-5 flex-shrink-0" />
        <h3 className="font-semibold text-sm text-slate-900">{data.title || 'Approval'}</h3>
      </div>
      <div className="p-4 flex flex-col gap-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-slate-500 uppercase tracking-wider">Approver Role</span>
          <span className="text-sm text-slate-900 font-medium">{data.approverRole || 'Manager'}</span>
        </div>
        
        {data.autoApproveThreshold !== undefined && data.autoApproveThreshold > 0 && (
          <div className="flex items-center gap-1.5 text-slate-700 text-sm">
            <Shield className="w-4 h-4 text-amber-500" />
            <span>Auto-approves {`<=`} ${data.autoApproveThreshold}</span>
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-amber-500 border-2 border-white"
      />
    </div>
  );
}
