import { Component, inject } from '@angular/core';
import { MovieapiService } from '../movieapi-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  movieService = inject(MovieapiService);
  title: string = '';
  id: string = '';

  searchMovies() {
    this.movieService.getMovies(this.title);
  }

  searchByID() {
    this.movieService.getMovie(this.id);
  }
}
