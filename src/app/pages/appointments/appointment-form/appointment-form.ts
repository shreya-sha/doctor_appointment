import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ApiService } from '../../../core/api.service';
import { AuthService } from '../../../core/auth.service';

@Component({
  selector: 'app-appointment-form',
  imports: [FormsModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.scss'
})
export class AppointmentForm {
  private apiService = inject(ApiService);
  authService = inject(AuthService);

  patients = signal<any[]>([]);
  users = signal<any[]>([]);
  schedules = signal<any[]>([]);
  message = signal('');

  currentUserId = this.authService.getCurrentUserId();

  appointment: any = {
    appointmentDate: new Date().toISOString().slice(0, 10),
    doctorUserId: 0,
    visitingHoursScheduleId: 0,
    patientId: 0,
    bookedByUserId: this.authService.getCurrentUserId(),
    patient: {
      fullName: '',
      mobileNo: '',
      email: '',
      age: null,
      gender: '',
      address: '',
      isActive: true
    }
  };

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.apiService.getPatients().subscribe((data) => {
      this.patients.set(data);
      this.selectCurrentPatient(data);
    });
    this.apiService.getUsers().subscribe((data) => this.users.set(data));
    this.apiService.getVisitingHoursSchedules().subscribe((data) => this.schedules.set(data));
  }

  selectPatient(patientId: number) {
    this.appointment.patientId = patientId;
    this.appointment.patient = patientId
      ? null
      : { fullName: '', mobileNo: '', email: '', age: null, gender: '', address: '', isActive: true };
  }

  bookAppointment() {
    this.appointment.bookedByUserId = this.currentUserId;
    this.preparePatientAppointment();

    this.apiService.bookAppointment(this.appointment).subscribe({
      next: (appointment) => {
        this.message.set(`Appointment booked. Token No: ${appointment.tokenNo}`);
        this.appointment = {
          appointmentDate: new Date().toISOString().slice(0, 10),
          doctorUserId: 0,
          visitingHoursScheduleId: 0,
          patientId: 0,
          bookedByUserId: this.currentUserId,
          patient: { fullName: '', mobileNo: '', email: '', age: null, gender: '', address: '', isActive: true }
        };
        this.loadData();
      },
      error: (error) => this.message.set(error.error || 'Appointment booking failed.')
    });
  }

  getDoctorUsers() {
    const doctors = this.users().filter((user) => (user.roleName ?? user.role?.roleName ?? '').toLowerCase() === 'doctor');
    return doctors.length ? doctors : this.users();
  }

  private selectCurrentPatient(patients: any[]) {
    if (!this.authService.isPatient()) {
      return;
    }

    const currentPatient = patients.find((patient) => this.isCurrentPatient(patient));

    if (currentPatient) {
      this.appointment.patientId = currentPatient.id;
      this.appointment.patient = null;
      return;
    }

    const user = this.authService.user();
    this.appointment.patientId = 0;
    this.appointment.patient = {
      fullName: user?.fullName ?? '',
      mobileNo: user?.mobileNo ?? '',
      email: user?.email ?? '',
      age: null,
      gender: '',
      address: '',
      isActive: true
    };
  }

  private preparePatientAppointment() {
    if (!this.authService.isPatient()) {
      return;
    }

    const currentPatient = this.patients().find((patient) => this.isCurrentPatient(patient));
    if (currentPatient) {
      this.appointment.patientId = currentPatient.id;
      this.appointment.patient = null;
    }
  }

  private isCurrentPatient(patient: any) {
    const user = this.authService.user();
    const userId = this.authService.getCurrentUserId();

    return patient.userId === userId
      || patient.id === user?.patientId
      || patient.mobileNo === user?.mobileNo
      || patient.email === user?.email;
  }
}
