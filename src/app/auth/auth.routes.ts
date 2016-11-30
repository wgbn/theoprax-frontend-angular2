import { Routes } from '@angular/router';

import { LoginPageComponent } from './login-page/login-page.component';
import { UsersPageComponent } from './users-page/users-page.component';
import { UsersNewPageComponent } from './users-new-page/users-new-page.component';
import { RolesPageComponent } from './roles-page/roles-page.component';
import { RolesNewPageComponent } from './roles-new-page/roles-new-page.component';
import { AccessPageComponent } from './access-page/access-page.component';
import { AccessNewComponent } from './access-new/access-new.component';
import { AuthGuard } from './auth.guard';
import { UserService } from './user.service';

export const AuthRoutes: Routes = [
	{ path: 'login', component: LoginPageComponent },
	{ path: 'users', component: UsersPageComponent, canActivate: [AuthGuard] },
	{ path: 'users/new', component: UsersNewPageComponent, canActivate: [AuthGuard] },
	{ path: 'roles', component: RolesPageComponent, canActivate: [AuthGuard] },
	{ path: 'roles/new', component: RolesNewPageComponent, canActivate: [AuthGuard] },
	{ path: 'access', component: AccessPageComponent, canActivate: [AuthGuard] },
	{ path: 'access/new', component: AccessNewComponent, canActivate: [AuthGuard] },
];

export const AUTH_PROVIDERS = [ AuthGuard, UserService ];
