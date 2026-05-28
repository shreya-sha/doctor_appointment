import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { ApiService } from '../../core/api.service';

@Component({
  selector: 'app-masters',
  imports: [FormsModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatTabsModule, MatTableModule],
  templateUrl: './masters.html',
  styleUrl: './masters.scss'
})
export class Masters {
  private apiService = inject(ApiService);

  roles = signal<any[]>([]);
  users = signal<any[]>([]);
  diseases = signal<any[]>([]);
  locations = signal<any[]>([]);
  schedules = signal<any[]>([]);

  role: any = { roleName: '' };
  disease: any = { diseaseName: '', description: '', isActive: true };
  location: any = { locationName: '', address: '', isActive: true };
  user: any = { fullName: '', email: '', mobileNo: '', password: '', roleId: 0, isActive: true };
  schedule: any = { doctorUserId: 0, locationId: 0, dayName: '', startTime: '', endTime: '', scheduleName: '', maxPatients: 20, isActive: true };

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.apiService.getRoles().subscribe((data) => this.roles.set(data));
    this.apiService.getUsers().subscribe((data) => this.users.set(data));
    this.apiService.getDiseases().subscribe((data) => this.diseases.set(data));
    this.apiService.getLocations().subscribe((data) => this.locations.set(data));
    this.apiService.getVisitingHoursSchedules().subscribe((data) => this.schedules.set(data));
  }

  saveRole() {
    this.apiService.createRole(this.role).subscribe(() => {
      this.role = { roleName: '' };
      this.loadAll();
    });
  }

  saveUser() {
    this.apiService.createUser(this.user).subscribe(() => {
      this.user = { fullName: '', email: '', mobileNo: '', password: '', roleId: 0, isActive: true };
      this.loadAll();
    });
  }

  saveDisease() {
    this.apiService.createDisease(this.disease).subscribe(() => {
      this.disease = { diseaseName: '', description: '', isActive: true };
      this.loadAll();
    });
  }

  saveLocation() {
    this.apiService.createLocation(this.location).subscribe(() => {
      this.location = { locationName: '', address: '', isActive: true };
      this.loadAll();
    });
  }

  saveSchedule() {
    this.apiService.createVisitingHoursSchedule(this.schedule).subscribe(() => {
      this.schedule = { doctorUserId: 0, locationId: 0, dayName: '', startTime: '', endTime: '', scheduleName: '', maxPatients: 20, isActive: true };
      this.loadAll();
    });
  }
}
