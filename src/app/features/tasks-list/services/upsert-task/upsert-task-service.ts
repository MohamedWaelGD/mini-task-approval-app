import { Injectable, signal } from '@angular/core';
import { form, maxLength, minLength, required } from '@angular/forms/signals';
import { Task, TaskPayload } from '../../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class UpsertTaskService {
  readonly taskModel = signal<TaskPayload>({
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    assignee: '',
  });

  readonly taskForm = form(this.taskModel, (schemaPath) => {
    required(schemaPath.title, { message: 'Title is required' });
    minLength(schemaPath.title, 3, { message: 'Title must be at least 3 characters' });
    maxLength(schemaPath.title, 50, { message: 'Title cannot exceed 50 characters' });

    required(schemaPath.description, { message: 'Description is required' });
    minLength(schemaPath.description, 10, { message: 'Description must be at least 10 characters' });
    maxLength(schemaPath.description, 200, { message: 'Description cannot exceed 200 characters' });

    required(schemaPath.assignee, { message: 'Assignee is required' });
    minLength(schemaPath.assignee, 2, { message: 'Assignee name is too short' });
    maxLength(schemaPath.assignee, 30, { message: 'Assignee name is too long' });
  });

  initialize(task: Task | null): void {
    if (task) {
      this.taskModel.set({
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        assignee: task.assignee,
      });
    } else {
      this.taskModel.set({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
        assignee: '',
      });
    }
    this.taskForm().reset();
  }
}
