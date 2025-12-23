import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
}

export interface MovieResponse {
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface MovieDetails extends Movie {
  runtime: number;
  genres: { id: number; name: string }[];
  budget: number;
  revenue: number;
  tagline: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private apiUrl = environment.apiUrl;
  private apiKey = environment.apiKey;
  private imageUrl = environment.imageUrl;

  private favorites: Movie[] = [];

  constructor(private http: HttpClient) {
    this.loadFavorites();
  }

  getPopularMovies(page: number = 1): Observable<MovieResponse> {
    return this.http.get<MovieResponse>(
      `${this.apiUrl}/movie/popular?api_key=${this.apiKey}&page=${page}`
    );
  }

  getTrendingMovies(): Observable<MovieResponse> {
    return this.http.get<MovieResponse>(
      `${this.apiUrl}/trending/movie/week?api_key=${this.apiKey}`
    );
  }

  searchMovies(query: string, page: number = 1): Observable<MovieResponse> {
    return this.http.get<MovieResponse>(
      `${this.apiUrl}/search/movie?api_key=${this.apiKey}&query=${query}&page=${page}`
    );
  }

  getMovieDetails(id: number): Observable<MovieDetails> {
    return this.http.get<MovieDetails>(
      `${this.apiUrl}/movie/${id}?api_key=${this.apiKey}`
    );
  }

  getImageUrl(path: string, size: string = 'w500'): string {
    if (!path) return 'assets/no-poster.png';
    return `${this.imageUrl}/${size}${path}`;
  }

  // Favorites functionality
  getFavorites(): Movie[] {
    return this.favorites;
  }

  addToFavorites(movie: Movie): void {
    if (!this.isFavorite(movie.id)) {
      this.favorites.push(movie);
      this.saveFavorites();
    }
  }

  removeFromFavorites(movieId: number): void {
    this.favorites = this.favorites.filter(m => m.id !== movieId);
    this.saveFavorites();
  }

  isFavorite(movieId: number): boolean {
    return this.favorites.some(m => m.id === movieId);
  }

  private saveFavorites(): void {
    localStorage.setItem('favorites', JSON.stringify(this.favorites));
  }

  private loadFavorites(): void {
    const saved = localStorage.getItem('favorites');
    if (saved) {
      this.favorites = JSON.parse(saved);
    }
  }
}
