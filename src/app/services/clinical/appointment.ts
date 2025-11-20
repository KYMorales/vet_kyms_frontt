import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { AppointmentI, AppointmentResponseI } from '../../models/clinical/appointment';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private baseUrl = 'http://localhost:8000/api/appointments';
  private appointmentsSubject = new BehaviorSubject<AppointmentResponseI[]>([]);
  public appointments$ = this.appointmentsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllAppointments(): Observable<AppointmentResponseI[]> {
    return this.http.get<PaginatedResponse<AppointmentResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(appointments => this.appointmentsSubject.next(appointments)),
        catchError(error => {
          console.error('Error fetching appointments:', error);
          return throwError(() => error);
        })
      );
  }

  getAppointmentById(id: number): Observable<AppointmentResponseI> {
    return this.http.get<AppointmentResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching appointment:', error);
          return throwError(() => error);
        })
      );
  }

  createAppointment(appointment: AppointmentI): Observable<AppointmentResponseI> {
    return this.http.post<AppointmentResponseI>(`${this.baseUrl}/`, appointment)
      .pipe(
        tap(() => this.refreshAppointments()),
        catchError(error => {
          console.error('Error creating appointment:', error);
          return throwError(() => error);
        })
      );
  }

  updateAppointment(id: number, appointment: Partial<AppointmentI>): Observable<AppointmentResponseI> {
    return this.http.put<AppointmentResponseI>(`${this.baseUrl}/${id}/`, appointment)
      .pipe(
        tap(() => this.refreshAppointments()),
        catchError(error => {
          console.error('Error updating appointment:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdateAppointment(id: number, appointment: Partial<AppointmentI>): Observable<AppointmentResponseI> {
    return this.http.patch<AppointmentResponseI>(`${this.baseUrl}/${id}/`, appointment)
      .pipe(
        tap(() => this.refreshAppointments()),
        catchError(error => {
          console.error('Error partially updating appointment:', error);
          return throwError(() => error);
        })
      );
  }

  deleteAppointment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => this.refreshAppointments()),
        catchError(error => {
          console.error('Error deleting appointment:', error);
          return throwError(() => error);
        })
      );
  }

  updateLocalAppointments(appointments: AppointmentResponseI[]): void {
    this.appointmentsSubject.next(appointments);
  }

  refreshAppointments(): void {
    this.getAllAppointments().subscribe({
      next: appointments => this.appointmentsSubject.next(appointments),
      error: err => console.error('Error refreshing appointments:', err),
    });
  }
}
