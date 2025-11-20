import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { PrescriptionI, PrescriptionResponseI } from '../../models/treatments/prescription';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class PrescriptionService {
  private baseUrl = 'http://localhost:8000/api/prescriptions';
  private prescriptionsSubject = new BehaviorSubject<PrescriptionResponseI[]>([]);
  public prescriptions$ = this.prescriptionsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllPrescriptions(): Observable<PrescriptionResponseI[]> {
    return this.http.get<PaginatedResponse<PrescriptionResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(prescriptions => this.prescriptionsSubject.next(prescriptions)),
        catchError(error => {
          console.error('Error fetching prescriptions:', error);
          return throwError(() => error);
        })
      );
  }

  getPrescriptionById(id: number): Observable<PrescriptionResponseI> {
    return this.http.get<PrescriptionResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching prescription:', error);
          return throwError(() => error);
        })
      );
  }

  createPrescription(prescription: PrescriptionI): Observable<PrescriptionResponseI> {
    return this.http.post<PrescriptionResponseI>(`${this.baseUrl}/`, prescription)
      .pipe(
        tap(() => this.refreshPrescriptions()),
        catchError(error => {
          console.error('Error creating prescription:', error);
          return throwError(() => error);
        })
      );
  }

  updatePrescription(id: number, prescription: Partial<PrescriptionI>): Observable<PrescriptionResponseI> {
    return this.http.put<PrescriptionResponseI>(`${this.baseUrl}/${id}/`, prescription)
      .pipe(
        tap(() => this.refreshPrescriptions()),
        catchError(error => {
          console.error('Error updating prescription:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdatePrescription(id: number, prescription: Partial<PrescriptionI>): Observable<PrescriptionResponseI> {
    return this.http.patch<PrescriptionResponseI>(`${this.baseUrl}/${id}/`, prescription)
      .pipe(
        tap(() => this.refreshPrescriptions()),
        catchError(error => {
          console.error('Error partially updating prescription:', error);
          return throwError(() => error);
        })
      );
  }

  deletePrescription(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => this.refreshPrescriptions()),
        catchError(error => {
          console.error('Error deleting prescription:', error);
          return throwError(() => error);
        })
      );
  }

  updateLocalPrescriptions(prescriptions: PrescriptionResponseI[]): void {
    this.prescriptionsSubject.next(prescriptions);
  }

  refreshPrescriptions(): void {
    this.getAllPrescriptions().subscribe({
      next: prescriptions => this.prescriptionsSubject.next(prescriptions),
      error: err => console.error('Error refreshing prescriptions:', err),
    });
  }
}
