import { Routes } from '@angular/router';

import { AuthGuard } from '../auth/auth.guard';
import { CapturePageComponent } from './capture-page/capture-page.component';

export const CaptureRoutes: Routes = [
	{ path: 'capture', component: CapturePageComponent, canActivate: [AuthGuard] }
];
