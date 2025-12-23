import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Movie, MovieDetails as MovieDetailsType, MovieService } from '../../services/movie';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css'
})
export class MovieDetails implements OnInit {
  movie: MovieDetailsType | null = null;
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadMovie(+id);
    }
  }

  loadMovie(id: number): void {
    this.movieService.getMovieDetails(id).subscribe({
      next: (movie) => {
        this.movie = movie;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  getBackdropUrl(): string {
    if (this.movie?.backdrop_path) {
      return this.movieService.getImageUrl(this.movie.backdrop_path, 'original');
    }
    return '';
  }

  getPosterUrl(): string {
    if (this.movie?.poster_path) {
      return this.movieService.getImageUrl(this.movie.poster_path, 'w500');
    }
    return '';
  }

  toggleFavorite(): void {
    if (!this.movie) return;

    const movieData: Movie = {
      id: this.movie.id,
      title: this.movie.title,
      overview: this.movie.overview,
      poster_path: this.movie.poster_path,
      backdrop_path: this.movie.backdrop_path,
      vote_average: this.movie.vote_average,
      release_date: this.movie.release_date,
      genre_ids: this.movie.genres.map(g => g.id)
    };

    if (this.isFavorite()) {
      this.movieService.removeFromFavorites(this.movie.id);
    } else {
      this.movieService.addToFavorites(movieData);
    }
  }

  isFavorite(): boolean {
    return this.movie ? this.movieService.isFavorite(this.movie.id) : false;
  }

  formatRuntime(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  }

  formatMoney(amount: number): string {
    if (amount === 0) return 'N/A';
    return '$' + amount.toLocaleString();
  }
}
