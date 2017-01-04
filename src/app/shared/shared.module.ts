import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {RouterModule} from '@angular/router';

import { TextMaskModule } from 'angular2-text-mask';
import { MaterializeModule } from 'angular2-materialize';
import './rxjs-operators';

import { UtilsService } from './utils.service';
import { EventEmitterService } from './event-emitter.service';
import { HttpStatusService } from './http-status.service';

//import { routerTransition } from './shared.animations';

import { ActiveButtonDirective } from './directives/active-button.directive';
import { NotFoundPageComponent } from './not-found-page/not-found-page.component';
import { LayoutComponent } from './layout/layout.component';
import { NoLinkDirective } from './directives/no-link.directive';
import { BarraTituloComponent } from './barra-titulo/barra-titulo.component';
import { LoaderComponent } from './loader/loader.component';
import { DrawerComponent } from './drawer/drawer.component';
import { AlertComponent } from './alert/alert.component';
import { ConfirmComponent } from './confirm/confirm.component';
import { CheckRoleDirective } from './directives/check-role.directive';
import { CheckCreateDirective } from './directives/check-create.directive';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        TextMaskModule,
        MaterializeModule
    ],
    declarations: [
        ActiveButtonDirective,
        NotFoundPageComponent,
        LayoutComponent,
        NoLinkDirective,
        BarraTituloComponent,
        LoaderComponent,
        DrawerComponent,
        AlertComponent,
        ConfirmComponent,
        CheckRoleDirective,
        CheckCreateDirective
    ],
    providers: [
        UtilsService,
        EventEmitterService,
        HttpStatusService
    ],
    exports: [
        FormsModule,
        RouterModule,
        ActiveButtonDirective,
        LayoutComponent,
        NoLinkDirective,
        BarraTituloComponent,
        LoaderComponent,
        DrawerComponent,
        AlertComponent,
        CheckRoleDirective,
        CheckCreateDirective,
        //routerTransition
    ]
})
export class SharedModule { }
