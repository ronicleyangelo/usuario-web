import { BsModalRef, ModalOptions } from 'ngx-bootstrap/modal';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-informacao',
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
  constructor(
    public bsModalRef: BsModalRef
  ) {

  }
  ngOnInit(): void {
    this.initialState ?? {}
    this.dados = this.initialState?.initialState
  }
}
