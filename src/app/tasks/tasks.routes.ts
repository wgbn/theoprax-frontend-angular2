import { Routes } from '@angular/router';

import { AuthGuard } from '../auth/auth.guard';

import { ProjectsPageComponent } from './projects-page/projects-page.component';
import { TasksPageComponent } from './tasks-page/tasks-page.component';
import { TasksListComponent } from './tasks-list/tasks-list.component';
import { TasksGraphComponent } from './tasks-graph/tasks-graph.component';
import { TasksKanbanComponent } from './tasks-kanban/tasks-kanban.component';
import { TasksCalendarComponent } from './tasks-calendar/tasks-calendar.component';

export const TasksRoutes: Routes = [
	{ path: 'projects', component: ProjectsPageComponent, canActivate: [AuthGuard] },
	{ path: 'tasks/:id', component: TasksPageComponent, canActivate: [AuthGuard], children: [
        { path: '', redirectTo: 'tasks', pathMatch: 'full' },
        { path: 'tasks', component: TasksListComponent },
        { path: 'graph', component: TasksGraphComponent },
        { path: 'kanban', component: TasksKanbanComponent },
        { path: 'calendar', component: TasksCalendarComponent }
    ] }
];
