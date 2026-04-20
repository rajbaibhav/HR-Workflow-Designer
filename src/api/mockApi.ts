import { AutomationAction, SimulationResult, SimulationStep, WorkflowNode } from '../types/workflow';
import { Edge } from '@xyflow/react';

const mockAutomations: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'notify_slack', label: 'Notify Slack', params: ['channel', 'message'] },
  { id: 'update_db', label: 'Update Database', params: ['table', 'recordId', 'fields'] },
  { id: 'generate_pdf', label: 'Generate PDF', params: ['templateId', 'data'] },
];

export const getAutomations = async (): Promise<AutomationAction[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockAutomations);
    }, 500);
  });
};

export const simulateWorkflow = async (nodes: WorkflowNode[], edges: Edge[]): Promise<SimulationResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const startNodes = nodes.filter(n => n.type === 'startNode');
      
      if (startNodes.length === 0) {
        return resolve({ steps: [], success: false, error: 'No Start Node found in the workflow.' });
      }
      
      if (startNodes.length > 1) {
        return resolve({ steps: [], success: false, error: 'Multiple Start Nodes found. Only one is allowed.' });
      }

      const startNode = startNodes[0];
      const steps: SimulationStep[] = [];
      const visited = new Set<string>();
      
      let currentNodeId: string | null = startNode.id;
      let hasError = false;

      while (currentNodeId) {
        if (visited.has(currentNodeId)) {
          steps.push({
            nodeId: currentNodeId,
            type: 'error',
            title: 'Cycle Detected',
            status: 'error',
            message: 'An infinite loop cycle was detected in the workflow.',
          });
          hasError = true;
          break;
        }

        visited.add(currentNodeId);
        const node = nodes.find(n => n.id === currentNodeId);
        
        if (!node) {
          hasError = true;
          break;
        }

        steps.push({
          nodeId: node.id,
          type: node.type as string,
          title: node.data.title as string,
          status: 'success',
          message: `Executed ${node.data.title || node.type} successfully.`,
        });

        // Find next edge
        const outgoingEdges = edges.filter(e => e.source === currentNodeId);
        
        if (outgoingEdges.length > 1) {
          // For simplicity in prototype, we only follow the first connected path, or throw error.
          // In a real system, we might evaluate conditional branch paths.
        }

        if (outgoingEdges.length > 0) {
          currentNodeId = outgoingEdges[0].target;
        } else {
          currentNodeId = null;
        }
      }

      const lastStep = steps[steps.length - 1];
      if (lastStep && lastStep.type !== 'endNode' && !hasError) {
        hasError = true;
        steps.push({
          nodeId: 'system',
          type: 'error',
          title: 'Missing End Node',
          status: 'error',
          message: 'Workflow disconnected before reaching an End Node.',
        });
      }

      resolve({
        steps,
        success: !hasError,
      });

    }, 1000);
  });
};
