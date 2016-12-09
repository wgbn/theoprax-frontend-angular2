import { RouterModule, Routes } from '@angular/router';

import { AuthRoutes, AUTH_PROVIDERS } from './auth/auth.routes';
import { SharedRoutes } from './shared/shared.routes';
import { CoreRoutes } from './core/core.routes';
import { CaptureRoutes } from './capture/capture.routes';
import { TasksRoutes } from './tasks/tasks.routes';

export const routes: Routes = [
    ...AuthRoutes,
	...CoreRoutes,
    ...CaptureRoutes,
    ...TasksRoutes,

    ...SharedRoutes
];

export const appRoutingProviders: any[] = [];

export const routing = RouterModule.forRoot(routes);
