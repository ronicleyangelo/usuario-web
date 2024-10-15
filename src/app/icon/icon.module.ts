import { NgModule } from "@angular/core";
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faB, faEdit, faInfo, faRegistered, fas, faTrash } from '@fortawesome/free-solid-svg-icons';
@NgModule({
    exports: [
        FontAwesomeModule
    ]
})

export class IconModule {
    constructor(library: FaIconLibrary) {
        library.addIconPacks(fas)
        library.addIcons(faB, faInfo, faTrash, faEdit, faRegistered);
    }
}