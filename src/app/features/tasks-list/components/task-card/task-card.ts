import { Component, input, output } from '@angular/core';

import { Task, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  imports: [],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css',
})
export class TaskCard {
  readonly task = input.required<Task>();

  readonly edit = output<Task>();
  readonly remove = output<string>({ alias: 'delete' });
  readonly statusChange = output<{ id: string; status: TaskStatus }>();

  setStatus(status: TaskStatus): void {
    this.statusChange.emit({ id: this.task().id, status });
  }
}
