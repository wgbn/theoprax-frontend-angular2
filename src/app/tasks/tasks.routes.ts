import { Routes } from '@angular/router';

import { AuthGuard } from '../auth/auth.guard';

import { ProjectsPageComponent } from './projects-page/projects-page.component';
import { ProjectPageComponent } from './project-page/project-page.component';
import { ProjectDetailComponent } from './project-detail/project-detail.component';
import { ProjectTeamComponent } from './project-team/project-team.component';
import { ProjectDocumentComponent } from './project-document/project-document.component';
import { ProjectDeliveryComponent } from './project-delivery/project-delivery.component';
import { TasksPageComponent } from './tasks-page/tasks-page.component';
import { TasksListComponent } from './tasks-list/tasks-list.component';
import { TasksGraphComponent } from './tasks-graph/tasks-graph.component';
import { TasksKanbanComponent } from './tasks-kanban/tasks-kanban.component';
import { TasksCalendarComponent } from './tasks-calendar/tasks-calendar.component';

export const TasksRoutes: Routes = [
	{ path: 'projects', component: ProjectsPageComponent, canActivate: [AuthGuard] },
    { path: 'project/:id', component: ProjectPageComponent, canActivate: [AuthGuard], children: [
        { path: '', redirectTo: 'detail', pathMatch: 'full' },
        { path: 'detail', component: ProjectDetailComponent },
        { path: 'team', component: ProjectTeamComponent },
        { path: 'document', component: ProjectDocumentComponent },
        { path: 'delivery', component: ProjectDeliveryComponent }
    ] },
	{ path: 'tasks/:id', component: TasksPageComponent, canActivate: [AuthGuard], children: [
        { path: '', redirectTo: 'tasks', pathMatch: 'full' },
        { path: 'tasks', component: TasksListComponent },
        { path: 'graph', component: TasksGraphComponent },
        { path: 'kanban', component: TasksKanbanComponent },
        { path: 'calendar', component: TasksCalendarComponent }
    ] }
];
