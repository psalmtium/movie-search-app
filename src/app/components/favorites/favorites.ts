import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MovieCard } from '../movie-card/movie-card';
import { Movie, MovieService } from '../../services/movie';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink, MovieCard],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class Favorites {
  constructor(private movieService: MovieService) {}

  get favorites(): Movie[] {
    return this.movieService.getFavorites();
  }
}
