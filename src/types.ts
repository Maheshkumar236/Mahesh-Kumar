export type TaskStatus = 'queued' | 'running' | 'completed' | 'failed';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high';
  progress: number;
  logs: string[];
  createdAt: number;
  steps: string[];
}

export interface SystemStats {
  cpu: number;
  ram: number;
  network: number;
  activeWindows: string[];
}

export interface AutomationAction {
  type: 'click' | 'type' | 'open' | 'close' | 'powershell' | 'screenshot' | 'ocr' | 'print' | 'tile' | 'watch' | 'auto-print' | 'aadhaar-format' | 'focus' | 'ask-input';
  target?: string;
  payload?: any;
}

export interface WorkflowStep {
  type: AutomationAction['type'];
  target?: string;
  payload?: any;
  isDynamic?: boolean;
  prompt?: string;
}

export interface LearnedWorkflow {
  id: string;
  name: string;
  steps: WorkflowStep[];
  createdAt: number;
}
