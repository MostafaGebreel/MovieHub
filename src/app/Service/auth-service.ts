import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  _HttpClient = inject(HttpClient);
  _id=inject(PLATFORM_ID)
    login(data: any): Observable<any> {
   return this._HttpClient.post('https://notes-mrp9.onrender.com/signin',data);
    }
    // register(data:any):Observable<any>{
    //   return this._HttpClient.post('https://notes-mrp9.onrender.com/signup',data)
    // }
    saveToken(token: string) {
      if(isPlatformBrowser(this._id)){
        localStorage.setItem('token', token);
      }
  }
   getToken(): string | null {
    if(isPlatformBrowser(this._id)){
      return localStorage.getItem('token');
    }return null
  }

  isLoggedIn(): boolean {
    if(isPlatformBrowser(this._id)){
      return !!localStorage.getItem('token');
    }
    return false
  }

  logout() {
    if(isPlatformBrowser(this._id)){
      localStorage.removeItem('token');
    }
  }
}
