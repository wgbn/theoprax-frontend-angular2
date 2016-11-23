import { Routes } from '@angular/router'; 

import { AuthRoutes, AUTH_PROVIDERS } from '../auth/auth.routes';

import { DashboardPageComponent } from './dashboard-page/dashboard-page.component';
import { AuthGuard } from '../auth/auth.guard';

export const CoreRoutes: Routes = [
	{
		path: '', component: DashboardPageComponent,
		children: [
			...AuthRoutes
		],
		canActivate: [AuthGuard]
	}
];