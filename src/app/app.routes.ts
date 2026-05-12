import { Routes } from '@angular/router';

import { TasksList } from './features/tasks-list/tasks-list';

export const routes: Routes = [
  {
    path: '',
    component: TasksList,
  },
];
