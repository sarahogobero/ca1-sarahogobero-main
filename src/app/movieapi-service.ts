import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, of, take } from 'rxjs';
import { MovieDetails, MovieResults } from './models/movie-details';

@Injectable({
  providedIn: 'root',
})
export class MovieapiService {
  private _movie = signal<MovieDetails | null>(null);
  private _movies = signal<MovieDetails[]>([]);
  private _error = signal<string | null>(null);

  private _http = inject(HttpClient);
  protected key = '4ae75ac1';
  public url = `https://www.omdbapi.com/?apikey=${this.key}`;

  public movie = this._movie.asReadonly();
  public movies = this._movies.asReadonly();
  public error = this._error.asReadonly();

  private setError(message: string) {
    this._error.set(message);
    this._movie.set(null);
    this._movies.set([]);
  }

  getMovie(id: string) {
    const trimmedId = id.trim();

    if (!trimmedId) {
      this.setError('Enter a movie ID before searching.');
      return;
    }

    this._error.set(null);
    this._movie.set(null);
    this._movies.set([]);

    this._http.get<MovieDetails>(`${this.url}&i=${trimmedId}`)
      .pipe(
        take(1),
        catchError(() => {
          this.setError('Unable to fetch that movie right now.');
          return of(null);
        }),
      )
      .subscribe((movie) => {
        if (!movie) {
          return;
        }

        if (movie.Response === 'False') {
          this.setError(movie.Error || 'Movie not found.');
          return;
        }

        this._movie.set(movie);
        this._error.set(null);
      });
  }

  getMovies(title: string) {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      this.setError('Enter a movie title before searching.');
      return;
    }

    this._error.set(null);
    this._movie.set(null);
    this._movies.set([]);
    this._http.get<MovieResults>(`${this.url}&s=${trimmedTitle}`)
      .pipe(
        take(1),
        catchError(() => {
          this.setError('Unable to fetch movies right now.');
          return of(null);
        }),
      )
      .subscribe((movie) => {
        if (!movie) {
          return;
        }

        if (movie.Response === 'False' || !movie.Search?.length) {
          this.setError(movie.Error || 'No movies found for that title.');
          return;
        }

        this._movies.set(movie.Search);
        this._error.set(null);
      });
  }

  clearMovie() {
    this._movie.set(null);
    this._movies.set([]);
    this._error.set(null);
  }
}
