import { Routes } from '@angular/router'; 

import { DashboardPageComponent } from './dashboard-page/dashboard-page.component';
import { AuthGuard } from '../auth/auth.guard';

export const CoreRoutes: Routes = [
	{ path: '', component: DashboardPageComponent, canActivate: [AuthGuard] }
];