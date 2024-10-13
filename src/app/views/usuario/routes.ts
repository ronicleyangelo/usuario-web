import { Routes } from "@angular/router";
import { UsuarioComponent } from "./usuario.component";
import { AdicionarUsuarioComponent } from "./adicionar-usuario/adicionar-usuario.component";

export const routes: Routes = [
    {
        path: '',
        component: UsuarioComponent
    },
    {
        path: 'cadastro',
        component: AdicionarUsuarioComponent
    }
]