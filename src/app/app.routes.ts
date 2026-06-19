import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path : "",
        redirectTo : "hero",
        pathMatch : "full"

    },
    {
        path : "hero",
        loadComponent : () => import('./hero/hero').then(m => m.Hero),
    }
];
