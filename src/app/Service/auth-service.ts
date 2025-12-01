import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  _HttpClient = inject(HttpClient);
  //   login(data: any): Observable<any> {
  //     return this._HttpClient.post('https://notes-mrp9.onrender.com/signin');
  //   }
}
