import { Component, computed, effect, inject, input, output } from '@angular/core';
import { FormField, submit } from '@angular/forms/signals';

import { Task, TaskPayload } from '../../models/task.model';
import { UpsertTaskService } from '../../services/upsert-task/upsert-task-service';

@Component({
  selector: 'app-upsert-task',
  imports: [FormField],
  templateUrl: './upsert-task.html',
  styleUrl: './upsert-task.css',
  providers: [UpsertTaskService],
})
export class UpsertTask {
  protected readonly service = inject(UpsertTaskService);

  readonly task = input<Task | null>(null);
  readonly isSaving = input(false);

  readonly save = output<TaskPayload>();
  readonly cancel = output<void>();

  readonly dialogTitle = computed(() => (this.task() ? 'Edit task' : 'Create task'));

  constructor() {
    effect(() => {
      this.service.initialize(this.task());
    });
  }

  submit(): void {
    submit(this.service.taskForm, async () => {
      this.save.emit(this.service.taskModel());
    });
  }
}
