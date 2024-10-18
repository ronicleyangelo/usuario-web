import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UsuarioService } from '../../service/usuario.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { IconModule } from '../../icon/icon.module';
import { Usuario } from '../../interface/usuario';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { AdicionarUsuarioComponent } from './adicionar-usuario/adicionar-usuario.component';
import { Subscription } from 'rxjs';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
  { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
  { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
  { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
  { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
  { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C' },
  { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
  { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
  { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
  { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
];

@Component({
  selector: 'app-usuario',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatButtonModule,
    HttpClientModule,
    IconModule
  ],
  providers: [
    HttpClient,
    UsuarioService,
    BsModalService
  ],
  templateUrl: './usuario.component.html',
  styleUrl: './usuario.component.scss'
})
export class UsuarioComponent implements OnInit {

  displayedColumns: string[] = ['nome', 'email', 'telefone', 'createdAt', 'updatedAt', 'acao'];
  dataSource = new MatTableDataSource();
  bsModalRef!: BsModalRef
  subscriptions = new Subscription();

  constructor(
    private usuarioService: UsuarioService,
    private modalService: BsModalService
  ) {

  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit(): void {
    this.listUsuario()
  }

  listUsuario(){
    this.usuarioService.getListAll().subscribe(res => {
      this.dataSource.data = res;
    });
  }

  openModal() {
    this.bsModalRef = this.modalService.show(AdicionarUsuarioComponent, {class: 'modal-lg'});
    if (this.bsModalRef?.onHidden) {
      this.subscriptions.add(
        this.bsModalRef.onHidden.subscribe((reason: string | any) => {
          this.listUsuario()
          console.log("modal Fechou")
        })
      );
    }
  }

  deleteUsuario(usuario: Usuario) {
    this.usuarioService.delete(usuario).subscribe({
      next: (_) => {
        console.log("dados deltado ", _)
        this.listUsuario()
      }
    })
  }
}