import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Movieservice } from '../../Service/movieservice';
import { Movie } from '../../interfaces/movie';
import { ApiMovieService } from '../../Service/api-movie-service';
import { ApiMovie } from '../../interfaces/api-movie';

@Component({
  selector: 'app-movies-details',
  imports: [],
  templateUrl: './movies-details.component.html',
  styleUrl: './movies-details.component.css'
})
export class MoviesDetailsComponent {
  private route = inject(ActivatedRoute);
  _Movieservice = inject(Movieservice)
  mo! :ApiMovie //signal<ApiMovie | undefined>(this._Movieservice.movies.find(m => m.movie_id === Number(this.route.snapshot.paramMap.get('movie_id'))));
}
