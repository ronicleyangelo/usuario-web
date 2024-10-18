import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, ReactiveFormsModule, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card'
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UsuarioService } from '../../../service/usuario.service';
import { Usuario } from '../../../interface/usuario';
import { BsModalRef } from 'ngx-bootstrap/modal';
@Component({
  selector: 'app-adicionar-usuario',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    HttpClientModule,
  ],
  providers: [
    UsuarioService
  ],
  templateUrl: './adicionar-usuario.component.html',
  styleUrl: './adicionar-usuario.component.scss'
})
export class AdicionarUsuarioComponent implements AfterViewInit {
  public forms!: UntypedFormGroup
  private isEdit: boolean = false
  private dados!: Usuario
  @Output('eventoModal') eventoButtonCadastro = new EventEmitter<boolean>
  constructor(
    private http: UsuarioService,
    public bsModal: BsModalRef
  ) {
    this.forms = new UntypedFormGroup({
      nome: new UntypedFormControl("", [Validators.required]),
      email: new UntypedFormControl("", [Validators.required, Validators.email]),
      telefone: new UntypedFormControl("", [Validators.required]),
      password: new UntypedFormControl("", [Validators.required, Validators.minLength(6)]),
    })
  }

  ngAfterViewInit(): void {
    // this.isEdit = this.initialState.isEdit
    console.group("Dados enviados", this.isEdit)

    if (this.isEdit) {
      this.forms.patchValue({
        nome: this.dados.nome,
        email: this.dados.email,
        telefone: this.dados.telefone,
        password: this.forms.value.password
      })
    }
  }

  cadastro() {
    const valueForms = this.forms.value

    if (!this.isEdit) {
      const usuario: Usuario = {
        email: valueForms.email,
        password: valueForms.password,
        nome: valueForms.nome,
        telefone: valueForms.telefone
      }

      this.http.cadastro(usuario).subscribe({
        next: (value) => {
          this.bsModal.hide()
          // this.eventoButtonCadastro.next(true);
        }
      })
    } else {
      const usuario: Usuario = {
        id: this.dados.id,
        email: valueForms.email,
        password: valueForms.password,
        nome: valueForms.nome,
        telefone: valueForms.telefone
      }

      this.http.update(usuario).subscribe({
        next: (_) => {
          this.bsModal.hide()
        }
      })
    }
  }

}
