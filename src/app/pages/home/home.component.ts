import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component'
import { MostwatchedComponent } from './components/mostwatched/mostwatched.component'
import { Movie } from '../../interfaces/movie';
import { ApiMovie } from '../../interfaces/api-movie';
@Component({
  selector: 'app-home',
  imports: [HeroComponent, MostwatchedComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
recom:ApiMovie[]=[
  {
    movie_id: 1,
    original_title: "Inception",
    overview: "Sci-Fi",
    vote_average: 8.8,
    poster_path: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg"
  },
  {
    movie_id: 3,
    original_title: "The Dark Knight",
    overview: "Action",
    vote_average: 9.0,
    poster_path: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  },
  {
    movie_id: 4,
    original_title: "Avatar",
    overview: "Adventure",
    vote_average: 7.8,
    poster_path: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    backdrop_path: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"
  }
]
}
