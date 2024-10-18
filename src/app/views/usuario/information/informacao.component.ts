import { BsModalRef, ModalOptions } from 'ngx-bootstrap/modal';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { Usuario } from '../../../interface/usuario';

@Component({
  selector: 'app-information',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule
  ],
  templateUrl: './informacao.component.html',
  styleUrl: './informacao.component.scss'
})
export class InformacaoComponent implements OnInit {
  public readonly isDisabled: boolean = true
  public readonly initialState: ModalOptions = {};
  public dados!: any
  response!: Usuario
  constructor(
    public bsModalRef: BsModalRef
  ) {

  }
  ngOnInit(): void {
    this.response ?? {}
    console.log("resultado", this.response)
  }
}
