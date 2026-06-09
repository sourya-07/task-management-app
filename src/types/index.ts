export interface Task {
  id: string; // uuid
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string; // ISO date string (YYYY-MM-DD)
  status: 'Pending' | 'Completed';
  createdAt: string; // ISO timestamp
}

export interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  email: string | null;
  loading: boolean;
}

export type SortOrder = 'asc' | 'desc';
export type StatusFilter = 'All' | 'Pending' | 'Completed';
export type PriorityFilter = 'All' | 'High' | 'Medium' | 'Low';

export interface TaskStats {
  total: number;
  completed: number;
  pending: number;
  highPriority: number;
  completionRate: number; // percentage (0-100)
  priorityDistribution: {
    high: number;
    medium: number;
    low: number;
  };
}
