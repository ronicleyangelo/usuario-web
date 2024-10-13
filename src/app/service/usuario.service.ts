import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  // private readonly API_URL = "http://localhost:8081"
  private readonly API_URL = environment.apiUrl
  constructor(
    private http: HttpClient 
  ) { 

  }

  public getListAll() : Observable<any> {
    return this.http.get(`${this.API_URL}/usuario`)
  }
}
