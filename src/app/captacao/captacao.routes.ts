import { Routes } from '@angular/router'; 

import { AuthGuard } from '../auth/auth.guard';
import { CaptacaoPageComponent } from './captacao-page/captacao-page.component';

export const CaptacaoRoutes: Routes = [
	{ path: 'captacao', component: CaptacaoPageComponent, canActivate: [AuthGuard] }
];