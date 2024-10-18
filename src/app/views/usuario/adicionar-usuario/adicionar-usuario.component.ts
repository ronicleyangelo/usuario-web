import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, ReactiveFormsModule, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { IconModule } from '../../../icon/icon.module';
import { MatCardModule } from '@angular/material/card'
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UsuarioService } from '../../../service/usuario.service';
import { Usuario } from '../../../interface/usuario';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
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
  providers:[
    UsuarioService
  ],
  templateUrl: './adicionar-usuario.component.html',
  styleUrl: './adicionar-usuario.component.scss'
})
export class AdicionarUsuarioComponent implements AfterViewInit{
  public forms!: UntypedFormGroup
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

  }

  cadastro() {
    const valueForms  = this.forms.value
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
  }

}
