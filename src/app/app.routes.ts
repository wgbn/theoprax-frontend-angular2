import { RouterModule, Routes } from '@angular/router'; 

import { AuthRoutes, AUTH_PROVIDERS } from './auth/auth.routes';
import { SharedRoutes } from './shared/shared.routes';
import { CoreRoutes } from './core/core.routes';
import { CaptacaoRoutes } from './captacao/captacao.routes';

export const routes: Routes = [
    ...AuthRoutes,
	...CoreRoutes,
    ...CaptacaoRoutes,
    
    ...SharedRoutes
]; 

export const appRoutingProviders: any[] = [];

export const routing = RouterModule.forRoot(routes);