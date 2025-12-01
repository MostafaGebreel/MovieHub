import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component'
import { MostwatchedComponent } from './components/mostwatched/mostwatched.component'
import { Movie } from '../../interfaces/movie';
@Component({
  selector: 'app-home',
  imports: [HeroComponent, MostwatchedComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
recom:Movie[]=[
  {
    id:1,
    name: "Avengers: Endgame",
    category: "Action",
    rate: 8.4,
    img: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
  },
  {
    id: 2,
    name: "Joker",
    category: "Drama",
    rate: 8.5,
    img: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
  },
  {
    id:3,
    name: "Oppenheimer",
    category: "Biography",
    rate: 8.6,
    img: "https://wallpapercave.com/wp/wp12639193.jpg"
  },
  {
    id:4,
    name: "John Wick 4",
    category: "Action",
    rate: 7.8,
    img: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg"
  }
]
}
