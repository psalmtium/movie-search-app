import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Search } from '../search/search';
import { MovieCard } from '../movie-card/movie-card';
import { Pagination } from '../pagination/pagination';
import { Movie, MovieService } from '../../services/movie';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Search, MovieCard, Pagination],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  trendingMovies: Movie[] = [];
  popularMovies: Movie[] = [];
  searchResults: Movie[] = [];

  isSearching = false;
  searchQuery = '';
  isLoading = true;

  // Pagination
  currentPage = 1;
  totalPages = 1;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  loadMovies(): void {
    this.isLoading = true;

    this.movieService.getTrendingMovies().subscribe({
      next: (response) => {
        this.trendingMovies = response.results.slice(0, 6);
      }
    });

    this.loadPopularMovies(1);
  }

  loadPopularMovies(page: number): void {
    this.isLoading = true;
    this.currentPage = page;

    this.movieService.getPopularMovies(page).subscribe({
      next: (response) => {
        this.popularMovies = response.results;
        this.totalPages = Math.min(response.total_pages, 500);
        this.isLoading = false;
        this.scrollToSection('popular');
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  onSearch(query: string): void {
    if (query) {
      this.searchQuery = query;
      this.isSearching = true;
      this.currentPage = 1;
      this.loadSearchResults(1);
    } else {
      this.clearSearch();
    }
  }

  loadSearchResults(page: number): void {
    this.isLoading = true;
    this.currentPage = page;

    this.movieService.searchMovies(this.searchQuery, page).subscribe({
      next: (response) => {
        this.searchResults = response.results;
        this.totalPages = Math.min(response.total_pages, 500);
        this.isLoading = false;
        this.scrollToSection('results');
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  onPageChange(page: number): void {
    if (this.isSearching) {
      this.loadSearchResults(page);
    } else {
      this.loadPopularMovies(page);
    }
  }

  clearSearch(): void {
    this.isSearching = false;
    this.searchQuery = '';
    this.searchResults = [];
    this.currentPage = 1;
    this.loadPopularMovies(1);
  }

  private scrollToSection(sectionId: string): void {
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element && this.currentPage > 1) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  }
}
