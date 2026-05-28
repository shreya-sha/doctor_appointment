import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { ApiService } from '../../core/api.service';

@Component({
  selector: 'app-patients',
  imports: [FormsModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatTableModule],
  templateUrl: './patients.html',
  styleUrl: './patients.scss'
})
export class Patients {
  private apiService = inject(ApiService);

  patients = signal<any[]>([]);
  diseases = signal<any[]>([]);
  locations = signal<any[]>([]);
  message = signal('');

  patient: any = { fullName: '', mobileNo: '', email: '', age: null, gender: '', diseaseId: null, locationId: null, address: '', isActive: true };

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.apiService.getPatients().subscribe((data) => this.patients.set(data));
    this.apiService.getDiseases().subscribe((data) => this.diseases.set(data));
    this.apiService.getLocations().subscribe((data) => this.locations.set(data));
  }

  savePatient() {
    this.apiService.createPatient(this.patient).subscribe({
      next: () => {
        this.message.set('Patient saved.');
        this.patient = { fullName: '', mobileNo: '', email: '', age: null, gender: '', diseaseId: null, locationId: null, address: '', isActive: true };
        this.loadData();
      },
      error: () => this.message.set('Patient mobile number already exists.')
    });
  }

  searchByMobile() {
    if (!this.patient.mobileNo) {
      return;
    }

    this.apiService.getPatientByMobileNo(this.patient.mobileNo).subscribe({
      next: (patient) => {
        this.patient = patient;
        this.message.set('Existing patient loaded.');
      },
      error: () => this.message.set('New patient. You can continue registration.')
    });
  }
}
