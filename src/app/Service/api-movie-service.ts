import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class ApiMovieService {
  _HttpClient = inject(HttpClient)
  getMovies(): Observable<any> {
    return this._HttpClient.get('https://jsonfakery.com/movies/paginated')
  }
}
