import { Injectable } from '@angular/core';
import { delay, Observable, of, tap, throwError } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';

import { Task, TaskPayload, TaskStatus } from '../../../models/task.model';

const initialTasks: Task[] = [
  {
    id: uuidv4(),
    title: 'Approve onboarding checklist',
    description:
      'Review device access, workspace setup, and first-week handoff notes for the new hire.',
    status: 'pending',
    priority: 'high',
    assignee: 'Maya Chen',
  },
  {
    id: uuidv4(),
    title: 'Validate expense request',
    description:
      'Confirm the Q2 design sprint travel estimate before finance closes the weekly approvals.',
    status: 'approved',
    priority: 'medium',
    assignee: 'Omar Hassan',
  },
  {
    id: uuidv4(),
    title: 'Review vendor renewal',
    description:
      'Check contract notes and reject or approve the analytics platform renewal request.',
    status: 'rejected',
    priority: 'low',
    assignee: 'Nora Patel',
  },
];

const apiDelayMs = 700;

@Injectable({
  providedIn: 'root',
})
export class TasksApiService {
  #tasks = [...initialTasks];

  getTasks(): Observable<Task[]> {
    const hasError = false;

    if (hasError) {
      return throwError(() => new Error('Something went wrong')).pipe(delay(apiDelayMs));
    }

    return of([...this.#tasks]).pipe(delay(apiDelayMs));
  }

  createTask(payload: TaskPayload): Observable<Task> {
    const task: Task = {
      id: uuidv4(),
      ...payload,
    };

    return of(task).pipe(
      delay(apiDelayMs),
      tap((createdTask) => {
        this.#tasks = [createdTask, ...this.#tasks];
      }),
    );
  }

  updateTask(task: Task): Observable<Task> {
    return of(task).pipe(
      delay(apiDelayMs),
      tap((updatedTask) => {
        this.#tasks = this.#tasks.map((currentTask) =>
          currentTask.id === updatedTask.id ? updatedTask : currentTask,
        );
      }),
    );
  }

  deleteTask(id: string): Observable<string> {
    return of(id).pipe(
      delay(apiDelayMs),
      tap((deletedTaskId) => {
        this.#tasks = this.#tasks.filter((task) => task.id !== deletedTaskId);
      }),
    );
  }

  updateTaskStatus(id: string, status: TaskStatus): Observable<Task> {
    const task = this.#tasks.find((currentTask) => currentTask.id === id);

    if (!task) {
      return throwError(() => new Error(`Task with id ${id} was not found.`));
    }

    const updatedTask: Task = { ...task, status };

    return of(updatedTask).pipe(
      delay(apiDelayMs),
      tap((taskWithStatus) => {
        this.#tasks = this.#tasks.map((currentTask) =>
          currentTask.id === taskWithStatus.id ? taskWithStatus : currentTask,
        );
      }),
    );
  }
}
