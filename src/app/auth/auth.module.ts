import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MaterializeModule } from 'angular2-materialize';

import { SharedModule } from '../shared/shared.module';
import { AuthGuard } from './auth.guard';
import { UserService } from './user.service';
import { RoleService } from './role.service';
import { AccessService } from './access.service';

import { LoginPageComponent } from './login-page/login-page.component';
import { UsersPageComponent } from './users-page/users-page.component';
import { RolesPageComponent } from './roles-page/roles-page.component';
import { RolesNewPageComponent } from './roles-new-page/roles-new-page.component';
import { UsersNewPageComponent } from './users-new-page/users-new-page.component';
import { AccessPageComponent } from './access-page/access-page.component';
import { AccessNewComponent } from './access-new/access-new.component';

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
        UsersNewPageComponent,
        AccessPageComponent,
        AccessNewComponent
    ],
    providers: [
        AuthGuard,
        UserService,
        RoleService,
        AccessService
    ]
})
export class AuthModule { }
