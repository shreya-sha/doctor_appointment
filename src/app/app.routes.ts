import { Routes } from '@angular/router';
import { AppointmentForm } from './pages/appointments/appointment-form/appointment-form';
import { AppointmentList } from './pages/appointments/appointment-list/appointment-list';
import { Dashboard } from './pages/dashboard/dashboard';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Masters } from './pages/masters/masters';
import { Patients } from './pages/patients/patients';
import { TokenScreen } from './pages/token-screen/token-screen';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard], data: { roles: ['Receptionist'] } },
  { path: 'masters', component: Masters, canActivate: [authGuard], data: { roles: ['Receptionist'] } },
  { path: 'patients', component: Patients, canActivate: [authGuard], data: { roles: ['Receptionist'] } },
  { path: 'appointments', redirectTo: 'appointment-list' },
  { path: 'appointment-form', component: AppointmentForm, canActivate: [authGuard], data: { roles: ['Patient', 'Receptionist'] } },
  { path: 'appointment-list', component: AppointmentList, canActivate: [authGuard], data: { roles: ['Patient', 'Receptionist', 'Doctor'] } },
  { path: 'token-screen', component: TokenScreen, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
