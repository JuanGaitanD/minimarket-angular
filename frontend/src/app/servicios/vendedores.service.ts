import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class VendedoresService {

  url = 'http://localhost/proyectos/minimarket/backend/controllers/empleados.php';

  constructor(private http: HttpClient) { }

  consultar(){
    return this.http.get(`${this.url}?control=consultar`);
  }
}
