import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Movie } from '../../../../interfaces/movie';

@Component({
  selector: 'app-mostwatched',
  imports: [],
  templateUrl: './mostwatched.component.html',
  styleUrl: './mostwatched.component.css'
})
export class MostwatchedComponent {
  @Input() movie!: Movie
  //@Output() notes = new EventEmitter<string>();

}
