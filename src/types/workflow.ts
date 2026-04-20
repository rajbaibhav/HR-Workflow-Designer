import { Node, Edge } from '@xyflow/react';

export type NodeType = 'startNode' | 'taskNode' | 'approvalNode' | 'automatedStepNode' | 'endNode';

export interface BaseNodeData extends Record<string, unknown> {
  title: string;
}

export interface StartNodeData extends BaseNodeData {
  metadata?: Array<{ key: string; value: string }>;
}

export interface TaskNodeData extends BaseNodeData {
  description: string;
  assignee: string;
  dueDate: string;
}

export interface ApprovalNodeData extends BaseNodeData {
  approverRole: 'Manager' | 'HRBP' | 'Director';
  autoApproveThreshold?: number;
}

export interface AutomatedStepNodeData extends BaseNodeData {
  actionId: string;
  params: Record<string, string>;
}

export interface EndNodeData extends BaseNodeData {
  endMessage: string;
  summaryFlag: boolean;
}

export type WorkflowNode = Node<BaseNodeData, NodeType>;

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationStep {
  nodeId: string;
  type: string;
  title: string;
  status: 'pending' | 'success' | 'error';
  message: string;
}

export interface SimulationResult {
  steps: SimulationStep[];
  success: boolean;
  error?: string;
}
