import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { DashboardPage } from './features/dashboard/dashboard.page';
import { HomePage } from './features/home/home.page';
import { LoginPage } from './features/auth/login/login.page';
import { AppShell } from './layout/app-shell/app-shell';

export const routes: Routes = [
  {
    path: '',
    component: AppShell,
    children: [
      { path: '', component: HomePage, title: 'Strona główna' },
      { path: 'login', component: LoginPage, title: 'Logowanie' },
      { path: 'dashboard', component: DashboardPage, canActivate: [authGuard], title: 'Dashboard' },
      { path: '**', redirectTo: '' },
    ],
  },
];
