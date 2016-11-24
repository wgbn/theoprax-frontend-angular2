import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../shared/shared.module';
import { AuthGuard } from './auth.guard';
import { UserService } from './user.service';
import { LoginPageComponent } from './login-page/login-page.component';
import { UsersPageComponent } from './users-page/users-page.component';
import { RolesPageComponent } from './roles-page/roles-page.component';
import { RolesNewPageComponent } from './roles-new-page/roles-new-page.component';

@NgModule({
    imports: [
        CommonModule,
        SharedModule
    ],
    exports: [
        /* components compartilhados */
    ],
    declarations: [
        LoginPageComponent,
        UsersPageComponent,
        RolesPageComponent,
        RolesNewPageComponent
    ],
    providers: [
        AuthGuard,
        UserService
    ]
})
export class AuthModule { }