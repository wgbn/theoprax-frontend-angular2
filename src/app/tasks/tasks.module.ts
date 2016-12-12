import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
//import { RouterModule } from '@angular/router';

import {MaterializeModule} from 'angular2-materialize';
import {SharedModule} from '../shared/shared.module';

import {ProjectService} from './project.service';

import {ProjectsPageComponent} from './projects-page/projects-page.component';
import {TasksPageComponent} from './tasks-page/tasks-page.component';
import {TasksListComponent} from './tasks-list/tasks-list.component';
import {TasksGraphComponent} from './tasks-graph/tasks-graph.component';
import {TasksKanbanComponent} from './tasks-kanban/tasks-kanban.component';
import {TasksCalendarComponent} from './tasks-calendar/tasks-calendar.component';
import { ProjectPageComponent } from './project-page/project-page.component';
import { ProjectDetailComponent } from './project-detail/project-detail.component';
import { ProjectTeamComponent } from './project-team/project-team.component';
import { ProjectDocumentComponent } from './project-document/project-document.component';
import { ProjectDeliveryComponent } from './project-delivery/project-delivery.component';

@NgModule({
    imports: [
        CommonModule,
        MaterializeModule,
        SharedModule
    ],
    exports: [
        //RouterModule
    ],
    declarations: [
        ProjectsPageComponent,
        TasksPageComponent,
        TasksListComponent,
        TasksGraphComponent,
        TasksKanbanComponent,
        TasksCalendarComponent,
        ProjectPageComponent,
        ProjectDetailComponent,
        ProjectTeamComponent,
        ProjectDocumentComponent,
        ProjectDeliveryComponent
    ],
    providers: [
        ProjectService
    ]
})
export class TasksModule {
}
