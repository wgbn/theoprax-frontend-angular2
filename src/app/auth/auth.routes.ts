import { Routes } from '@angular/router'; 

import { LoginPageComponent } from './login-page/login-page.component';
import { AuthGuard } from './auth.guard';
import { UserService } from './user.service';

export const AuthRoutes: Routes = [
	{ path: 'login', component: LoginPageComponent }
];

export const AUTH_PROVIDERS = [ AuthGuard, UserService ];