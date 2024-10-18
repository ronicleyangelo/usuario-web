import { NgModule } from "@angular/core";
import { FontAwesomeModule, FaIconLibrary, FaConfig } from '@fortawesome/angular-fontawesome';
import { faB, faEdit, faInfo, faR, faRegistered, fas, faTrash } from '@fortawesome/free-solid-svg-icons';
import { far } from '@fortawesome/free-regular-svg-icons';
@NgModule({
    exports: [
        FontAwesomeModule
    ]
})

export class IconModule {

    constructor(library: FaIconLibrary, faConfig: FaConfig) {
        faConfig.defaultPrefix = 'far';  // Definindo o prefixo padrão
        library.addIconPacks(fas, far); 
        library.addIcons(faB, faInfo, faTrash, faEdit, faRegistered);  // Adicionando ícones individuais
    }
    
}