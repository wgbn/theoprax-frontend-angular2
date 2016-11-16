import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../shared/shared.module';
import { AuthGuard } from './auth.guard';
import { UserService } from './user.service';
import { LoginPageComponent } from './login-page/login-page.component';

@NgModule({
    imports: [
        CommonModule,
        SharedModule
    ],
    exports: [
        /* components compartilhados */
    ],
    declarations: [
        LoginPageComponent
    ],
    providers: [
        AuthGuard,
        UserService
    ]
})
export class AuthModule { }