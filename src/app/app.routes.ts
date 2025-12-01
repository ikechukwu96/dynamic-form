import { Routes } from '@angular/router';
import { Home } from '../home/home';
import { Register } from '../register/register';

export const routes: Routes = [
    {path: 'home', component: Home},
    {path: 'register', component: Register},
    {path:'', redirectTo: '/home', pathMatch: 'full'} // redirect root to home
];
