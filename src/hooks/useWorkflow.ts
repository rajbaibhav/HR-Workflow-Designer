import { useCallback } from 'react';
import {
  Node,
  Edge,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection
} from '@xyflow/react';
import { v4 as uuidv4 } from 'uuid';
import { WorkflowNode, NodeType, StartNodeData, TaskNodeData, ApprovalNodeData, AutomatedStepNodeData, EndNodeData } from '../types/workflow';

const initialNodes: WorkflowNode[] = [
  {
    id: 'node-start',
    type: 'startNode',
    position: { x: 250, y: 40 },
    data: {
      title: 'Tredence Internship Offer',
      metadata: [
        { key: 'University', value: 'SRM Institute of Science and Technology' },
        { key: 'Role', value: 'Full Stack Engineering Intern' }
      ],
    },
  },
  {
    id: 'node-task',
    type: 'taskNode',
    position: { x: 250, y: 160 },
    data: {
      title: 'Document Submission',
      description: 'Submit signed offer letter and college NOC to Tredence Studio.',
      assignee: 'SRM Student',
      dueDate: '2026-04-25',
    },
  },
  {
    id: 'node-approval',
    type: 'approvalNode',
    position: { x: 250, y: 340 },
    data: {
      title: 'Tredence HR Verification',
      approverRole: 'HRBP',
      autoApproveThreshold: 1,
    },
  },
  {
    id: 'node-auto',
    type: 'automatedStepNode',
    position: { x: 250, y: 480 },
    data: {
      title: 'Send Welcome Packet',
      actionId: 'send_email',
      params: {
        to: 'br1465@srmist.edu.in',
        subject: 'Welcome to Tredence Studio!',
        body: 'We are thrilled to have you join our AI Agentic Platforms team in Bengaluru.',
      },
    },
  },
  {
    id: 'node-end',
    type: 'endNode',
    position: { x: 250, y: 640 },
    data: {
      title: 'Ready for Onboarding',
      endMessage: 'Internship offer accepted and verified. Ready for Day 1.',
      summaryFlag: true,
    },
  },
];

const initialEdges: Edge[] = [
  { id: 'edge-1', source: 'node-start', target: 'node-task', animated: true },
  { id: 'edge-2', source: 'node-task', target: 'node-approval', animated: true },
  { id: 'edge-3', source: 'node-approval', target: 'node-auto', animated: true },
  { id: 'edge-4', source: 'node-auto', target: 'node-end', animated: true },
];

export function useWorkflow() {
  const [nodes, setNodes, onNodesChange] = useNodesState<WorkflowNode>(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const addNode = useCallback((type: NodeType, position: { x: number; y: number }) => {
    let data: Record<string, unknown> = { title: 'New Node' };

    switch (type) {
      case 'startNode':
        data = { title: 'Start', metadata: [] } as StartNodeData;
        break;
      case 'taskNode':
        data = { title: 'New Task', description: '', assignee: '', dueDate: '' } as TaskNodeData;
        break;
      case 'approvalNode':
        data = { title: 'Approval', approverRole: 'Manager', autoApproveThreshold: 0 } as ApprovalNodeData;
        break;
      case 'automatedStepNode':
        data = { title: 'System Action', actionId: '', params: {} } as AutomatedStepNodeData;
        break;
      case 'endNode':
        data = { title: 'End', endMessage: 'Process Completed', summaryFlag: true } as EndNodeData;
        break;
    }

    const newNode: WorkflowNode = {
      id: uuidv4(),
      type,
      position,
      data: data as any,
    };

    setNodes((nds) => nds.concat(newNode));
  }, [setNodes]);

  const updateNodeData = useCallback((nodeId: string, newData: Record<string, unknown>) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: { ...node.data, ...newData } as any,
          };
        }
        return node;
      })
    );
  }, [setNodes]);

  const deleteNode = useCallback((nodeId: string) => {
    setNodes((nds) => nds.filter((n) => n.id !== nodeId));
    setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
  }, [setNodes, setEdges]);

  return {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    deleteNode,
    setNodes,
    setEdges,
  };
}