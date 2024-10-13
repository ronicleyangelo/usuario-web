import { AdicionarUsuarioComponent } from './views/usuario/adicionar-usuario/adicionar-usuario.component';
import { Routes } from '@angular/router';
import { UsuarioComponent } from './views/usuario/usuario.component';

export const routes: Routes = [
    {
        path: "",
        pathMatch: "full",
        redirectTo: "main",
    },
    {
        path: "usuario",
        loadChildren: () => import('./views/usuario/routes').then(m => m.routes)
    }
];
