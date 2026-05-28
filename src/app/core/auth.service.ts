import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private storageKey = 'doctorAppointmentUser';
  user = signal<any>(this.getSavedUser());

  isLoggedIn() {
    return !!this.user();
  }

  getCurrentUserId() {
    const user = this.user();
    return user?.id ?? user?.userId ?? 0;
  }

  getRoleName() {
    const user = this.user();
    return (user?.roleName ?? user?.role?.roleName ?? user?.role ?? '').toString().trim().toLowerCase();
  }

  hasRole(role: string) {
    return this.getRoleName() === role.toLowerCase();
  }

  hasAnyRole(roles: string[]) {
    return roles.some((role) => this.hasRole(role));
  }

  isPatient() {
    return this.hasRole('Patient');
  }

  isReceptionist() {
    return this.hasRole('Receptionist');
  }

  isDoctor() {
    return this.hasRole('Doctor');
  }

  getLandingRoute() {
    if (this.isPatient() || this.isDoctor() || this.isReceptionist()) {
      return '/appointment-list';
    }

    return '/token-screen';
  }

  login(user: any) {
    this.user.set(user);
    localStorage.setItem(this.storageKey, JSON.stringify(user));
  }

  logout() {
    this.user.set(null);
    localStorage.removeItem(this.storageKey);
  }

  private getSavedUser() {
    const userJson = localStorage.getItem(this.storageKey);
    return userJson ? JSON.parse(userJson) : null;
  }
}
