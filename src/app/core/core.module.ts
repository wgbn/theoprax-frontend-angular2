import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule, JsonpModule } from '@angular/http';

import { AuthModule } from '../auth/auth.module';
import { SharedModule } from '../shared/shared.module';
import { CaptureModule } from '../capture/capture.module';
import { TasksModule } from '../tasks/tasks.module';

import { AuthGuard } from '../auth/auth.guard';
import { throwIfAlreadyLoaded } from './module-import-guard';
import { DashboardPageComponent } from './dashboard-page/dashboard-page.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        HttpModule,
        JsonpModule,
        AuthModule,
        SharedModule,
        CaptureModule,
        TasksModule
    ],
    exports: [
        /* components compartilhados */
    ],
    declarations: [
        DashboardPageComponent
    ],
    providers: [
        /*serviços */
    ]
})
export class CoreModule {
    constructor( @Optional() @SkipSelf() parentModule: CoreModule) {
        throwIfAlreadyLoaded(parentModule, 'CoreModule');
    }
}
