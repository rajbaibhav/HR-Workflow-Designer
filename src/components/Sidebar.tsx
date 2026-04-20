import React from 'react';
import { PlayCircle, ClipboardList, UserCheck, Bot, Flag } from 'lucide-react';
import { NodeType } from '../types/workflow';

export function Sidebar() {
  const onDragStart = (event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-full shadow-sm z-10">
      <div className="p-4 border-b border-slate-100 pb-4">
        <h2 className="text-lg font-semibold text-slate-800 tracking-tight">HR Workflow</h2>
        <p className="text-xs text-slate-500 mt-1">Drag components to build flow</p>
      </div>
      
      <div className="p-4 flex flex-col gap-3 flex-1 overflow-y-auto">
        <div 
          className="node-palette-item flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded cursor-grab hover:bg-slate-100 hover:border-slate-300 transition-colors"
          onDragStart={(event) => onDragStart(event, 'startNode')}
          draggable
        >
          <PlayCircle className="text-sage w-5 h-5" />
          <span className="text-sm font-medium text-slate-700">Start Node</span>
        </div>

        <div 
          className="node-palette-item flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded cursor-grab hover:bg-slate-100 hover:border-slate-300 transition-colors"
          onDragStart={(event) => onDragStart(event, 'taskNode')}
          draggable
        >
          <ClipboardList className="text-slate-600 w-5 h-5" />
          <span className="text-sm font-medium text-slate-700">Task Node</span>
        </div>

        <div 
          className="node-palette-item flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded cursor-grab hover:bg-slate-100 hover:border-slate-300 transition-colors"
          onDragStart={(event) => onDragStart(event, 'approvalNode')}
          draggable
        >
          <UserCheck className="text-amber-600 w-5 h-5" />
          <span className="text-sm font-medium text-slate-700">Approval Node</span>
        </div>

        <div 
          className="node-palette-item flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded cursor-grab hover:bg-slate-100 hover:border-slate-300 transition-colors"
          onDragStart={(event) => onDragStart(event, 'automatedStepNode')}
          draggable
        >
          <Bot className="text-indigo-600 w-5 h-5" />
          <span className="text-sm font-medium text-slate-700">System Action</span>
        </div>

        <div 
          className="node-palette-item flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded cursor-grab hover:bg-slate-100 hover:border-slate-300 transition-colors"
          onDragStart={(event) => onDragStart(event, 'endNode')}
          draggable
        >
          <Flag className="text-terracotta w-5 h-5" />
          <span className="text-sm font-medium text-slate-700">End Node</span>
        </div>
      </div>
    </aside>
  );
}
