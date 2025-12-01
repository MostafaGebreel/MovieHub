import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Movieservice } from '../../Service/movieservice';
import { Movie } from '../../interfaces/movie';

@Component({
  selector: 'app-movies-details',
  imports: [],
  templateUrl: './movies-details.component.html',
  styleUrl: './movies-details.component.css'
})
export class MoviesDetailsComponent {
  private route = inject(ActivatedRoute);
 _movieservice=inject(Movieservice)
 mo =signal<Movie | undefined>(this._movieservice.movies.find(m => m.id === Number(this.route.snapshot.paramMap.get('id'))))
}
