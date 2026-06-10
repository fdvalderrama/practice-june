import { Routes } from '@angular/router';
import { HomeComponent } from './components/features/home/home.component';
import { LoginComponent } from './components/features/login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    {path: 'login', component: LoginComponent},
    {
        path: '', 
        canActivate: [authGuard],
        children: [{path: '', component: HomeComponent}]
    }
];
