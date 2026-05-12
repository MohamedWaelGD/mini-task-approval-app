import { Component, computed, effect, input, output, signal } from '@angular/core';

import { Task, TaskPayload, TaskPriority, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-upsert-task',
  imports: [],
  templateUrl: './upsert-task.html',
  styleUrl: './upsert-task.css',
})
export class UpsertTask {
  readonly task = input<Task | null>(null);
  readonly isSaving = input(false);

  readonly save = output<TaskPayload>();
  readonly cancel = output<void>();

  readonly title = signal('');
  readonly description = signal('');
  readonly status = signal<TaskStatus>('pending');
  readonly priority = signal<TaskPriority>('medium');
  readonly assignee = signal('');

  readonly dialogTitle = computed(() => (this.task() ? 'Edit task' : 'Create task'));
  readonly canSubmit = computed(() => Boolean(this.title().trim() && this.description().trim() && this.assignee().trim()));

  constructor() {
    effect(() => {
      const task = this.task();

      this.title.set(task?.title ?? '');
      this.description.set(task?.description ?? '');
      this.status.set(task?.status ?? 'pending');
      this.priority.set(task?.priority ?? 'medium');
      this.assignee.set(task?.assignee ?? '');
    });
  }

  updateTitle(value: string): void {
    this.title.set(value);
  }

  updateDescription(value: string): void {
    this.description.set(value);
  }

  updateStatus(value: TaskStatus): void {
    this.status.set(value);
  }

  updatePriority(value: TaskPriority): void {
    this.priority.set(value);
  }

  updateAssignee(value: string): void {
    this.assignee.set(value);
  }

  submit(): void {
    if (!this.canSubmit()) {
      return;
    }

    this.save.emit({
      title: this.title().trim(),
      description: this.description().trim(),
      status: this.status(),
      priority: this.priority(),
      assignee: this.assignee().trim(),
    });
  }
}
