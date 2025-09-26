import { Routes } from '@angular/router';
import { notAuthenticatedGuard } from './auth/guards/not-authenticated.guard';
import { isAdminGuard } from './auth/guards/is-admin.guard';

export const routes: Routes = [

     {
        path: 'auth',
        canMatch : [notAuthenticatedGuard],
        loadChildren : () => import('./auth/auth.routes')
    },
    {
        path: 'admin',
        loadChildren: () => import('./admin-dashboard/admin-dashboard.routes')
    },
    {
        path: '',
        loadChildren : () => import('./store-front/store.front.routes')
    }
   

];
