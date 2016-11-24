import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MaterializeModule } from 'angular2-materialize';
import "materialize-css";

import { SharedModule } from '../shared/shared.module';
import { AuthGuard } from './auth.guard';
import { UserService } from './user.service';
import { RoleService } from './role.service';

import { LoginPageComponent } from './login-page/login-page.component';
import { UsersPageComponent } from './users-page/users-page.component';
import { RolesPageComponent } from './roles-page/roles-page.component';
import { RolesNewPageComponent } from './roles-new-page/roles-new-page.component';
import { UsersNewPageComponent } from './users-new-page/users-new-page.component';

@NgModule({
    imports: [
        CommonModule,
        SharedModule,
        MaterializeModule
    ],
    exports: [
        /* components compartilhados */
    ],
    declarations: [
        LoginPageComponent,
        UsersPageComponent,
        RolesPageComponent,
        RolesNewPageComponent,
        UsersNewPageComponent
    ],
    providers: [
        AuthGuard,
        UserService,
        RoleService
    ]
})
export class AuthModule { }