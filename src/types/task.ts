export interface Task {
  id: string;
  description: string;
  completed: boolean;
  createdAt: number;
}

export type FilterType = 'all' | 'active' | 'completed';

export const STORAGE_KEY = '@task_tracker:tasks';
