import { Injectable, signal } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';

import { Task, TaskPayload, TaskStatus } from '../../../models/task.model';

const initialTasks: Task[] = [
  {
    id: uuidv4(),
    title: 'Approve onboarding checklist',
    description: 'Review device access, workspace setup, and first-week handoff notes for the new hire.',
    status: 'pending',
    priority: 'high',
    assignee: 'Maya Chen',
  },
  {
    id: uuidv4(),
    title: 'Validate expense request',
    description: 'Confirm the Q2 design sprint travel estimate before finance closes the weekly approvals.',
    status: 'approved',
    priority: 'medium',
    assignee: 'Omar Hassan',
  },
  {
    id: uuidv4(),
    title: 'Review vendor renewal',
    description: 'Check contract notes and reject or approve the analytics platform renewal request.',
    status: 'rejected',
    priority: 'low',
    assignee: 'Nora Patel',
  },
];

@Injectable({
  providedIn: 'root',
})
export class TasksApiService {
  readonly #tasks = signal<Task[]>(initialTasks);

  readonly tasks = this.#tasks.asReadonly();

  createTask(payload: TaskPayload): Task {
    const task: Task = {
      id: uuidv4(),
      ...payload,
    };

    this.#tasks.update((tasks) => [task, ...tasks]);

    return task;
  }

  updateTask(task: Task): void {
    this.#tasks.update((tasks) => tasks.map((currentTask) => (currentTask.id === task.id ? task : currentTask)));
  }

  deleteTask(id: string): void {
    this.#tasks.update((tasks) => tasks.filter((task) => task.id !== id));
  }

  updateTaskStatus(id: string, status: TaskStatus): void {
    this.#tasks.update((tasks) => tasks.map((task) => (task.id === id ? { ...task, status } : task)));
  }
}
