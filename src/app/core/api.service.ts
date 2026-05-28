import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL, API_ENDPOINTS } from './api-endpoints';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);

  getRoles() {
    return this.http.get<any[]>(`${API_BASE_URL}/${API_ENDPOINTS.roles}`);
  }

  createRole(role: any) {
    return this.http.post<any>(`${API_BASE_URL}/${API_ENDPOINTS.roles}`, role);
  }

  getUsers() {
    return this.http.get<any[]>(`${API_BASE_URL}/${API_ENDPOINTS.users}`);
  }

  createUser(user: any) {
    return this.http.post<any>(`${API_BASE_URL}/${API_ENDPOINTS.users}`, user);
  }

  login(login: any) {
    return this.http.post<any>(`${API_BASE_URL}/${API_ENDPOINTS.login}`, login);
  }

  getDiseases() {
    return this.http.get<any[]>(`${API_BASE_URL}/${API_ENDPOINTS.diseases}`);
  }

  createDisease(disease: any) {
    return this.http.post<any>(`${API_BASE_URL}/${API_ENDPOINTS.diseases}`, disease);
  }

  getLocations() {
    return this.http.get<any[]>(`${API_BASE_URL}/${API_ENDPOINTS.locations}`);
  }

  createLocation(location: any) {
    return this.http.post<any>(`${API_BASE_URL}/${API_ENDPOINTS.locations}`, location);
  }

  getVisitingHoursSchedules() {
    return this.http.get<any[]>(`${API_BASE_URL}/${API_ENDPOINTS.visitingHoursSchedules}`);
  }

  createVisitingHoursSchedule(schedule: any) {
    return this.http.post<any>(`${API_BASE_URL}/${API_ENDPOINTS.visitingHoursSchedules}`, schedule);
  }

  getPatients() {
    return this.http.get<any[]>(`${API_BASE_URL}/${API_ENDPOINTS.patients}`);
  }

  createPatient(patient: any) {
    return this.http.post<any>(`${API_BASE_URL}/${API_ENDPOINTS.patients}`, patient);
  }

  getPatientByMobileNo(mobileNo: string) {
    return this.http.get<any>(`${API_BASE_URL}/${API_ENDPOINTS.patientByMobile}/${mobileNo}`);
  }

  getAppointments(appointmentDate?: string, visitingHoursScheduleId?: number) {
    let params = new HttpParams();

    if (appointmentDate) {
      params = params.set('appointmentDate', appointmentDate);
    }

    if (visitingHoursScheduleId) {
      params = params.set('visitingHoursScheduleId', visitingHoursScheduleId);
    }

    return this.http.get<any[]>(`${API_BASE_URL}/${API_ENDPOINTS.appointments}`, { params });
  }

  bookAppointment(appointment: any) {
    return this.http.post<any>(`${API_BASE_URL}/${API_ENDPOINTS.bookAppointment}`, appointment);
  }

  markArrived(id: number, userId: number) {
    return this.http.put<any>(`${API_BASE_URL}/${API_ENDPOINTS.appointments}/${id}/${API_ENDPOINTS.markArrived}`, null, {
      params: { userId }
    });
  }

  markLateArrival(id: number, userId: number) {
    return this.http.put<any>(`${API_BASE_URL}/${API_ENDPOINTS.appointments}/${id}/${API_ENDPOINTS.lateArrival}`, null, {
      params: { userId }
    });
  }

  changeStatus(id: number, status: string, userId: number) {
    return this.http.put<any>(`${API_BASE_URL}/${API_ENDPOINTS.appointments}/${id}/${API_ENDPOINTS.status}`, null, {
      params: { status, userId }
    });
  }

  getCurrentToken(appointmentDate: string, visitingHoursScheduleId: number) {
    return this.http.get<any>(`${API_BASE_URL}/${API_ENDPOINTS.currentToken}`, {
      params: { appointmentDate, visitingHoursScheduleId }
    });
  }

  getDashboard(appointmentDate: string) {
    return this.http.get<any>(`${API_BASE_URL}/${API_ENDPOINTS.dashboard}`, {
      params: { appointmentDate }
    });
  }
}
