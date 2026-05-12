import { computed, DestroyRef, inject, Injectable, resource, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize, lastValueFrom } from 'rxjs';
import { Task, TaskPayload, TaskStatus } from '../../models/task.model';
import { TasksApiService } from '../data-access/task-api-service/tasks-api-service';

@Injectable({
  providedIn: 'root',
})
export class TasksListService {
  readonly #tasksApiService = inject(TasksApiService);
  readonly #destroyRef = inject(DestroyRef);

  readonly tasksResource = resource({
    loader: () => lastValueFrom(this.#tasksApiService.getTasks()),
  });

  readonly selectedTask = signal<Task | null>(null);
  readonly isDialogOpen = signal(false);
  readonly isSaving = signal(false);
  readonly loadingTaskIds = signal<ReadonlySet<string>>(new Set());

  readonly pendingCount = computed(
    () => (this.tasksResource.value() ?? []).filter((task) => task.status === 'pending').length,
  );
  readonly approvedCount = computed(
    () => (this.tasksResource.value() ?? []).filter((task) => task.status === 'approved').length,
  );
  readonly rejectedCount = computed(
    () => (this.tasksResource.value() ?? []).filter((task) => task.status === 'rejected').length,
  );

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

  refresh(): void {
    this.tasksResource.reload();
  }

  saveTask(payload: TaskPayload): void {
    const selectedTask = this.selectedTask();
    const request$ = selectedTask
      ? this.#tasksApiService.updateTask({ ...payload, id: selectedTask.id })
      : this.#tasksApiService.createTask(payload);

    this.isSaving.set(true);

    request$
      .pipe(
        finalize(() => this.isSaving.set(false)),
        takeUntilDestroyed(this.#destroyRef),
      )
      .subscribe((task) => {
        this.tasksResource.value.update((tasks) => {
          const currentTasks = tasks ?? [];
          const taskExists = currentTasks.some((currentTask) => currentTask.id === task.id);

          return taskExists
            ? currentTasks.map((currentTask) => (currentTask.id === task.id ? task : currentTask))
            : [task, ...currentTasks];
        });
        this.closeDialog();
      });
  }

  deleteTask(id: string): void {
    if (this.loadingTaskIds().has(id)) {
      return;
    }

    this.loadingTaskIds.update((taskIds) => new Set(taskIds).add(id));

    this.#tasksApiService
      .deleteTask(id)
      .pipe(
        finalize(() => {
          this.loadingTaskIds.update((taskIds) => {
            const nextTaskIds = new Set(taskIds);

            nextTaskIds.delete(id);

            return nextTaskIds;
          });
        }),
        takeUntilDestroyed(this.#destroyRef),
      )
      .subscribe((deletedTaskId) => {
        this.tasksResource.value.update((tasks) =>
          (tasks ?? []).filter((task) => task.id !== deletedTaskId),
        );
      });
  }

  changeTaskStatus(id: string, status: TaskStatus): void {
    const currentTasks = this.tasksResource.value() ?? [];
    const currentTask = currentTasks.find((task) => task.id === id);

    if (!currentTask || currentTask.status === status || this.loadingTaskIds().has(id)) {
      return;
    }

    this.loadingTaskIds.update((taskIds) => new Set(taskIds).add(id));

    this.#tasksApiService
      .updateTaskStatus(id, status)
      .pipe(
        finalize(() => {
          this.loadingTaskIds.update((taskIds) => {
            const nextTaskIds = new Set(taskIds);
            nextTaskIds.delete(id);
            return nextTaskIds;
          });
        }),
        takeUntilDestroyed(this.#destroyRef),
      )
      .subscribe((updatedTask) => {
        this.tasksResource.value.update((tasks) =>
          (tasks ?? []).map((task) => (task.id === updatedTask.id ? updatedTask : task)),
        );
      });
  }
}
