import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ApiService } from '../../../core/api.service';
import { AuthService } from '../../../core/auth.service';

@Component({
  selector: 'app-appointment-list',
  imports: [FormsModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatIconModule, MatInputModule, MatSelectModule],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.scss'
})
export class AppointmentList {
  private apiService = inject(ApiService);
  authService = inject(AuthService);

  appointments = signal<any[]>([]);
  schedules = signal<any[]>([]);
  filterDate = new Date().toISOString().slice(0, 10);
  filterScheduleId: number | null = null;
  currentUserId = this.authService.getCurrentUserId();

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.apiService.getVisitingHoursSchedules().subscribe((data) => this.schedules.set(data));
    this.loadAppointments();
  }

  loadAppointments() {
    this.apiService.getAppointments(this.filterDate, this.filterScheduleId ?? undefined).subscribe((data) => {
      this.appointments.set(this.authService.isPatient() ? data.filter((item) => this.isCurrentPatientAppointment(item)) : data);
    });
  }

  updateDate(value: string) {
    this.filterDate = value;
    this.loadAppointments();
  }

  updateSchedule(value: number | null) {
    this.filterScheduleId = value;
    this.loadAppointments();
  }

  markArrived(id: number) {
    this.apiService.markArrived(id, this.currentUserId).subscribe(() => this.loadAppointments());
  }

  markLateArrival(id: number) {
    this.apiService.markLateArrival(id, this.currentUserId).subscribe(() => this.loadAppointments());
  }

  markDone(id: number) {
    this.apiService.changeStatus(id, 'Done', this.currentUserId).subscribe(() => this.loadAppointments());
  }

  cancel(id: number) {
    this.apiService.changeStatus(id, 'Cancelled', this.currentUserId).subscribe(() => this.loadAppointments());
  }

  canMarkReceptionStatus() {
    return this.authService.isReceptionist();
  }

  canMarkDone() {
    return this.authService.isDoctor();
  }

  private isCurrentPatientAppointment(appointment: any) {
    const user = this.authService.user();
    const userId = this.authService.getCurrentUserId();
    const patient = appointment.patient;

    return appointment.patientId === user?.patientId
      || patient?.id === user?.patientId
      || patient?.userId === userId
      || patient?.mobileNo === user?.mobileNo
      || patient?.email === user?.email;
  }

  getStatusClass(appointment: any) {
    if (appointment.status === 'Done') {
      return 'done';
    }

    if (appointment.status === 'Cancelled') {
      return 'cancelled';
    }

    if (appointment.isPatientArrived) {
      return 'arrived';
    }

    return 'waiting';
  }
}
