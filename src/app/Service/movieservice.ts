import { Injectable } from "@angular/core";
import { ApiMovie } from "../interfaces/api-movie";

@Injectable({ providedIn: "root" })
export class Movieservice {
  movies: ApiMovie[] = [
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
},
{
  movie_id: 5,
    original_title: "Joker",
      overview: "Drama",
        vote_average: 8.5,
          poster_path: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
            backdrop_path: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
},
{
  movie_id: 6,
    original_title: "Avengers: Endgame",
      overview: "Action",
        vote_average: 8.4,
          poster_path: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
            backdrop_path: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
},
{
  movie_id: 7,
    original_title: "The Matrix",
      overview: "Sci-Fi",
        vote_average: 8.7,
          poster_path: "https://image.tmdb.org/t/p/w500/aOIuZAjPaRIE6CMzbazvcHuHXDc.jpg",
            backdrop_path: "https://image.tmdb.org/t/p/w500/aOIuZAjPaRIE6CMzbazvcHuHXDc.jpg"
},
{
  movie_id: 8,
    original_title: "Gladiator",
      overview: "Historical Drama",
        vote_average: 8.5,
          poster_path: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
            backdrop_path: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg"
}]
  constructor() {

  }
}
