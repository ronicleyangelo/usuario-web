import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { IconModule } from '../../../icon/icon.module';
import { MatCardModule } from '@angular/material/card'
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-adicionar-usuario',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    IconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './adicionar-usuario.component.html',
  styleUrl: './adicionar-usuario.component.scss'
})
export class AdicionarUsuarioComponent implements AfterViewInit{
  public forms!: UntypedFormGroup

  constructor() {
    this.forms = new UntypedFormGroup({
      nome: new UntypedFormControl(),
      email: new UntypedFormControl(),
      telefone: new UntypedFormControl(),
      password: new UntypedFormControl(),
    })
  }

  ngAfterViewInit(): void {

  }

  cadastro() {

  }

}
