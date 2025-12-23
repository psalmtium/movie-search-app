import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
// @ts-ignore
import { Movie, MovieService } from '../../services/movie';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCard {
  @Input() movie!: Movie;

  constructor(public movieService: MovieService) {}

  getImageUrl(path: string): string {
    return this.movieService.getImageUrl(path, 'w342');
  }

  toggleFavorite(event: Event): void {
    event.preventDefault();
    event.stopPropagation();

    if (this.movieService.isFavorite(this.movie.id)) {
      this.movieService.removeFromFavorites(this.movie.id);
    } else {
      this.movieService.addToFavorites(this.movie);
    }
  }

  isFavorite(): boolean {
    return this.movieService.isFavorite(this.movie.id);
  }
}
