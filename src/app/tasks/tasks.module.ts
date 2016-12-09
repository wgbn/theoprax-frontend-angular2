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
        TasksCalendarComponent
    ],
    providers: [
        ProjectService
    ]
})
export class TasksModule {
}
