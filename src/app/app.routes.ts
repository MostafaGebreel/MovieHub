import { Routes } from '@angular/router';
import path from 'path';
import { HomeComponent } from '../app/pages/home/home.component'
import { NotfoundComponent } from '../app/notfound/notfound.component'
import { MoviesDetailsComponent } from '../app/pages/movies-details/movies-details.component'

export const routes: Routes = [
  {
    path: "",
    redirectTo: "home", pathMatch: 'full'
  },
  {
    path: "home", title: "home page", component: HomeComponent
  },
  {
    path: "about", loadComponent: () => import('../app/pages/about/about.component').then(c => c.AboutComponent)
  },
  {
    path: "contact", loadComponent: () => import('../app/pages/contact/contact.component').then(c => c.ContactComponent)
  }, {
    path: "movies", loadComponent: () => import('../app/pages/movies/movies.component').then(c => c.MoviesComponent)
  },{
    path:"movies/:id",loadComponent:()=> import('../app/pages/movies-details/movies-details.component').then(c => c.MoviesDetailsComponent)
  },
  {
    path:"login", loadComponent:()=> import('./pages/login/login.component').then(c =>c.LoginComponent)
  },
  {
    path: "**",
    component: NotfoundComponent
  }

];
