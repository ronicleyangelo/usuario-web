import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private readonly API_URL = "http://localhost:8081"
  constructor(
    private http: HttpClient 
  ) { 

  }

  public getListAll() : Observable<any> {
    return this.http.get(`${this.API_URL}/usuario`)
  }
}
