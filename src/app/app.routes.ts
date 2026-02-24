import { Routes } from '@angular/router';
export const routes: Routes = [
    {
        path: "",
        pathMatch: "full",
        redirectTo: "usuario",
    },
    {
        path: '**',
        redirectTo: 'usuario'
    },
    {
        path: "usuario",
        loadChildren: () => import('./views/usuario/routes').then(m => m.routes)
    }
];
