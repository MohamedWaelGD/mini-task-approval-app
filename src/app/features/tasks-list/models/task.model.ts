export type TaskStatus = 'pending' | 'approved' | 'rejected';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: string;
}

export type TaskPayload = Omit<Task, 'id'>;
