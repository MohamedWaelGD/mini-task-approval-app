import { Component, computed, inject, signal } from '@angular/core';

import { TaskCard } from './components/task-card/task-card';
import { UpsertTask } from './components/upsert-task/upsert-task';
import { Task, TaskPayload, TaskStatus } from './models/task.model';
import { TasksApiService } from './services/data-access/task-api-service/tasks-api-service';

@Component({
  selector: 'app-tasks-list',
  imports: [TaskCard, UpsertTask],
  templateUrl: './tasks-list.html',
  styleUrl: './tasks-list.css',
})
export class TasksList {
  readonly #tasksApiService = inject(TasksApiService);

  readonly tasks = this.#tasksApiService.tasks;
  readonly selectedTask = signal<Task | null>(null);
  readonly isDialogOpen = signal(false);

  readonly pendingCount = computed(() => this.tasks().filter((task) => task.status === 'pending').length);
  readonly approvedCount = computed(() => this.tasks().filter((task) => task.status === 'approved').length);
  readonly rejectedCount = computed(() => this.tasks().filter((task) => task.status === 'rejected').length);

  openCreateDialog(): void {
    this.selectedTask.set(null);
    this.isDialogOpen.set(true);
  }

  openEditDialog(task: Task): void {
    this.selectedTask.set(task);
    this.isDialogOpen.set(true);
  }

  closeDialog(): void {
    this.isDialogOpen.set(false);
    this.selectedTask.set(null);
  }

  saveTask(payload: TaskPayload): void {
    const selectedTask = this.selectedTask();

    if (selectedTask) {
      this.#tasksApiService.updateTask({ ...payload, id: selectedTask.id });
    } else {
      this.#tasksApiService.createTask(payload);
    }

    this.closeDialog();
  }

  deleteTask(id: string): void {
    this.#tasksApiService.deleteTask(id);
  }

  changeTaskStatus(id: string, status: TaskStatus): void {
    this.#tasksApiService.updateTaskStatus(id, status);
  }
}
