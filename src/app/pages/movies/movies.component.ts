import { Component, inject, OnInit } from '@angular/core';
import { Movieservice } from '../../Service/movieservice'
import { Movie } from '../../interfaces/movie';
import { RouterLink } from "@angular/router";
import { ApiMovieService } from '../../Service/api-movie-service';
import { ApiMovie } from '../../interfaces/api-movie';
@Component({
  selector: 'app-movies',
  imports: [RouterLink],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css'
})
export class MoviesComponent implements OnInit {
  Movies: ApiMovie[] = [];
  ApiMovies: ApiMovie[] = [];
  _movieservice = inject(Movieservice)
  _ApiMovieService = inject(ApiMovieService)
  constructor() {
    this.Movies = this._movieservice.movies
  }
  ngOnInit(): void {
    this.getdata();
  }
  getdata() {
    this._ApiMovieService.getMovies().subscribe({
      next: (res) => {
        this.ApiMovies = [...res.data, ...this.Movies]
      },
      error: (err) => {
        console.log(err);
      },
      complete: () => {
        console.log("complete");
      }
    })
  }
}
