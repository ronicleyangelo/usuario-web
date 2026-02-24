import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import {Component, inject, OnInit} from '@angular/core';
import { UsuarioService } from '../../service/usuario.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { IconModule } from '../../icon/icon.module';
import { Usuario } from '../../interface/usuario';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { AdicionarUsuarioComponent } from './adicionar-usuario/adicionar-usuario.component';
import { Subscription } from 'rxjs';
import { InformacaoComponent } from './information/informacao.component';
@Component({
  selector: 'app-usuario',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule,
    HttpClientModule,
    IconModule
  ],
  templateUrl: './usuario.component.html',
  styleUrl: './usuario.component.scss'
})
export class UsuarioComponent implements OnInit {

  displayedColumns: string[] = ['nome', 'email', 'telefone', 'createdAt', 'updatedAt', 'acao'];
  dataSource = new MatTableDataSource();
  subscriptions = new Subscription();
  private readonly _usuarioService = inject(UsuarioService)
  constructor(
    private modalService: BsModalService,
    public bsModalRef: BsModalRef
  ) {

  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit(): void {
    this.listUsuario()
  }

  listUsuario() {
    this._usuarioService.getListAll().subscribe(res => {
      this.dataSource.data = res;
    });
  }

  openModal(isEdit?: boolean, dados?: Usuario) {
    const initialState: ModalOptions = {
      initialState: {
        isEdit,
        dados
      },
      class: 'modal-lg'
    }

    this.bsModalRef = this.modalService.show(AdicionarUsuarioComponent, initialState);
    if (this.bsModalRef?.onHidden) {
      this.subscriptions.add(
        this.bsModalRef.onHidden.subscribe((reason: string | any) => {
          this.listUsuario()
        })
      );
    }
  }

  deleteUsuario(usuario: Usuario) {
    this._usuarioService.delete(usuario).subscribe({
      next: (_) => {
        this.listUsuario()
      }
    })
  }

  informacao(usuario: Usuario) {
    // emitir mudança para interessados
    this._usuarioService.changedInformacaoUsuario(usuario)

    const initialState: ModalOptions = {
      initialState: {
        response: usuario
      },
      class: 'modal-lg'
    };

    this.bsModalRef = this.modalService.show(InformacaoComponent, initialState);
  }
}
