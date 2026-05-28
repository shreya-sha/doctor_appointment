import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ApiService } from '../../core/api.service';

@Component({
  selector: 'app-token-screen',
  imports: [FormsModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatIconModule, MatInputModule, MatSelectModule],
  templateUrl: './token-screen.html',
  styleUrl: './token-screen.scss'
})
export class TokenScreen {
  private apiService = inject(ApiService);

  schedules = signal<any[]>([]);
  appointments = signal<any[]>([]);
  currentToken = signal<any>(null);
  message = signal('');

  appointmentDate = new Date().toISOString().slice(0, 10);
  visitingHoursScheduleId = 0;

  ngOnInit() {
    this.apiService.getVisitingHoursSchedules().subscribe((data) => this.schedules.set(data));
  }

  loadTokens() {
    if (!this.visitingHoursScheduleId) {
      this.message.set('Please select visiting schedule.');
      return;
    }

    this.apiService.getAppointments(this.appointmentDate, this.visitingHoursScheduleId).subscribe((appointments) => {
      this.appointments.set(appointments);
    });

    this.apiService.getCurrentToken(this.appointmentDate, this.visitingHoursScheduleId).subscribe({
      next: (token) => {
        this.currentToken.set(token);
        this.message.set('');
      },
      error: () => {
        this.currentToken.set(null);
        this.message.set('No arrived patient waiting for consultation.');
      }
    });
  }

  getTokenClass(appointment: any) {
    if (appointment.status === 'Done') {
      return 'done';
    }

    if (appointment.status === 'Cancelled') {
      return 'cancelled';
    }

    if (this.currentToken()?.id === appointment.id) {
      return 'current';
    }

    if (appointment.isPatientArrived) {
      return 'arrived-waiting';
    }

    return 'not-arrived';
  }

  getTokenLabel(appointment: any) {
    if (appointment.status === 'Done') {
      return 'Done';
    }

    if (appointment.status === 'Cancelled') {
      return 'Cancelled';
    }

    if (this.currentToken()?.id === appointment.id) {
      return 'Current';
    }

    if (appointment.isPatientArrived) {
      return 'Waiting';
    }

    return 'Not arrived';
  }
}
