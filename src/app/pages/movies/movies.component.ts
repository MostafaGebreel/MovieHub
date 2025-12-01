import { Component, inject } from '@angular/core';
import { Movieservice } from '../../Service/movieservice'
import { Movie } from '../../interfaces/movie';
import { RouterLink } from "@angular/router";
@Component({
  selector: 'app-movies',
  imports: [RouterLink],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css'
})
export class MoviesComponent {
  Movies: Movie[] = [];
  _movieservice = inject(Movieservice)
  constructor() {
    this.Movies=this._movieservice.movies
  }
}
