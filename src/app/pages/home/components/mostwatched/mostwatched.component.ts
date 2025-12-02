import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ApiMovie } from '../../../../interfaces/api-movie';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-mostwatched',
  imports: [RouterLink],
  templateUrl: './mostwatched.component.html',
  styleUrl: './mostwatched.component.css'
})
export class MostwatchedComponent {
  @Input() movie!: ApiMovie
  //@Output() notes = new EventEmitter<string>();

}
