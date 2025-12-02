import { Routes } from '@angular/router';
import path from 'path';
import { HomeComponent } from '../app/pages/home/home.component';
import { NotfoundComponent } from '../app/notfound/notfound.component';
import { MoviesDetailsComponent } from '../app/pages/movies-details/movies-details.component';
import { authguardGuard } from './Service/authguard.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    title: 'home page',
    component: HomeComponent,
    canActivate: [authguardGuard],
  },
  {
    path: 'about',
    loadComponent: () =>
      import('../app/pages/about/about.component').then(
        (c) => c.AboutComponent
      ),
    canActivate: [authguardGuard],
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('../app/pages/contact/contact.component').then(
        (c) => c.ContactComponent
      ),
    canActivate: [authguardGuard],
  },
  {
    path: 'movies',
    loadComponent: () =>
      import('../app/pages/movies/movies.component').then(
        (c) => c.MoviesComponent
      ),
    canActivate: [authguardGuard],
  },
  {
    path: 'movies/:id',
    loadComponent: () =>
      import('../app/pages/movies-details/movies-details.component').then(
        (c) => c.MoviesDetailsComponent
      ),
    canActivate: [authguardGuard],
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then((c) => c.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register.component').then(
        (c) => c.RegisterComponent
      ),
  },
  {
    path: '**',
    component: NotfoundComponent,
  },
];
