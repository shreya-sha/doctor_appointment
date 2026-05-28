import { Component, inject, signal } from '@angular/core';
import { ApiService } from '../../core/api.service';

@Component({
  selector: 'app-appointments',
  imports: [],
  templateUrl: './appointments.html',
  styleUrl: './appointments.scss'
})
export class Appointments {
  private apiService = inject(ApiService);

  patients = signal<any[]>([]);
  users = signal<any[]>([]);
  schedules = signal<any[]>([]);
  appointments = signal<any[]>([]);
  message = signal('');

  filterDate = new Date().toISOString().slice(0, 10);
  filterScheduleId: number | null = null;
  currentUserId = 1;

  appointment: any = {
    appointmentDate: new Date().toISOString().slice(0, 10),
    doctorUserId: 0,
    visitingHoursScheduleId: 0,
    patientId: 0,
    bookedByUserId: 1,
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
    this.apiService.getPatients().subscribe((data) => this.patients.set(data));
    this.apiService.getUsers().subscribe((data) => this.users.set(data));
    this.apiService.getVisitingHoursSchedules().subscribe((data) => this.schedules.set(data));
    this.loadAppointments();
  }

  loadAppointments() {
    this.apiService.getAppointments(this.filterDate, this.filterScheduleId ?? undefined).subscribe((data) => this.appointments.set(data));
  }

  selectPatient(patientId: number) {
    this.appointment.patientId = patientId;
    this.appointment.patient = null;
  }

  bookAppointment() {
    this.appointment.bookedByUserId = this.currentUserId;

    this.apiService.bookAppointment(this.appointment).subscribe({
      next: (appointment) => {
        this.message.set(`Appointment booked. Token No: ${appointment.tokenNo}`);
        this.appointment = {
          appointmentDate: this.filterDate,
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
}
