import { Usuario } from './../interface/usuario';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  // private readonly API_URL = "http://localhost:8081"
  private readonly API_URL = `${environment.apiUrl}/usuario`
  constructor(
    private http: HttpClient 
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
}
