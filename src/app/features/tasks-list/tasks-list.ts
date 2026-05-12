import { Component, inject } from '@angular/core';

import { TaskCard } from './components/task-card/task-card';
import { UpsertTask } from './components/upsert-task/upsert-task';
import { TasksListService } from './services/tasks-list/tasks-list-service';

@Component({
  selector: 'app-tasks-list',
  imports: [TaskCard, UpsertTask],
  templateUrl: './tasks-list.html',
  styleUrl: './tasks-list.css',
})
export class TasksList {
  readonly service = inject(TasksListService);
}
