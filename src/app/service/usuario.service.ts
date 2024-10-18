import { Usuario } from './../interface/usuario';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, Subject, Subscription, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { InformacaoComponent } from '../views/usuario/informacao/informacao.component';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  // private readonly API_URL = "http://localhost:8081"
  private readonly API_URL = `${environment.apiUrl}/usuario`
  readonly userChanged = new Subject<Usuario>();
  private readonly subscriptions = new Subscription();
  constructor(
    private http: HttpClient,
    private bsModalRef: BsModalRef,
    private modalService: BsModalService
  ) { 

  }

  public getListAll() : Observable<any> {
    return this.http.get(`${this.API_URL}`)
  }

  public cadastro(usuario: Usuario) : Observable<any> {
    console.log("resultado ", this.API_URL)
    return this.http.post<Usuario>(`${this.API_URL}`, usuario).pipe()
  }

  public delete(usuario: Usuario) {
    return this.http.delete<Usuario>(`${this.API_URL}/${usuario.id}`).pipe()
  }

  public update(usuario: Usuario) : Observable<any> {
    return this.http.put<any>(`${this.API_URL}/${usuario.id}`,  usuario)
  }

  public changedUsuario(usuario: Usuario) {
    this.userChanged.next(usuario)
    const initialState: ModalOptions = {
      initialState: {
        response: usuario
      },
      class: "modal-lg"
    };
  
    // Exibe o modal com o estado inicial
    this.bsModalRef = this.modalService.show(InformacaoComponent, initialState);

    if (this.bsModalRef?.onHidden) {
      this.subscriptions.add(
        this.bsModalRef.onHidden.subscribe((reason: string | any) => {
          console.log("modal Fechou")
        })
      );
    }
  }
  
}
