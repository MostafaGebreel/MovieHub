import { Injectable } from "@angular/core";
import { Movie } from "../interfaces/movie";

@Injectable({ providedIn: "root" })
export class Movieservice {
  movies: Movie[] = [
    {
      id: 1,
      name: "Inception",
      category: "Sci-Fi",
      rate: 8.8,
      img: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg"
    },
    {
      id: 3,
      name: "The Dark Knight",
      category: "Action",
      rate: 9.0,
      img: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },
    {
      id: 4,
      name: "Avatar",
      category: "Adventure",
      rate: 7.8,
      img: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"
    },
    {
      id: 5,
      name: "Joker",
      category: "Drama",
      rate: 8.5,
      img: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
    },
    {
      id: 6,
      name: "Avengers: Endgame",
      category: "Action",
      rate: 8.4,
      img: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
    },
    {
      id: 7,
      name: "The Matrix",
      category: "Sci-Fi",
      rate: 8.7,
      img: "https://image.tmdb.org/t/p/w500/aOIuZAjPaRIE6CMzbazvcHuHXDc.jpg"
    },
    {
      id: 8,
      name: "Gladiator",
      category: "Historical Drama",
      rate: 8.5,
      img: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg"
    }
  ]
  constructor() {

  }
}
