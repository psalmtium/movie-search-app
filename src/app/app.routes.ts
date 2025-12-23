import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { MovieDetails } from './components/movie-details/movie-details';
import { Favorites } from './components/favorites/favorites';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'movie/:id', component: MovieDetails },
  { path: 'favorites', component: Favorites },
  { path: '**', redirectTo: '' }
];
