import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { MedicationI, MedicationResponseI } from '../../models/treatments/medication';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class MedicationService {
  private baseUrl = 'http://localhost:8000/api/medications';
  private medicationsSubject = new BehaviorSubject<MedicationResponseI[]>([]);
  public medications$ = this.medicationsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllMedications(): Observable<MedicationResponseI[]> {
    return this.http.get<PaginatedResponse<MedicationResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(medications => this.medicationsSubject.next(medications)),
        catchError(error => {
          console.error('Error fetching medications:', error);
          return throwError(() => error);
        })
      );
  }

  getMedicationById(id: number): Observable<MedicationResponseI> {
    return this.http.get<MedicationResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching medication:', error);
          return throwError(() => error);
        })
      );
  }

  createMedication(medication: MedicationI): Observable<MedicationResponseI> {
    return this.http.post<MedicationResponseI>(`${this.baseUrl}/`, medication)
      .pipe(
        tap(() => this.refreshMedications()),
        catchError(error => {
          console.error('Error creating medication:', error);
          return throwError(() => error);
        })
      );
  }

  updateMedication(id: number, medication: Partial<MedicationI>): Observable<MedicationResponseI> {
    return this.http.put<MedicationResponseI>(`${this.baseUrl}/${id}/`, medication)
      .pipe(
        tap(() => this.refreshMedications()),
        catchError(error => {
          console.error('Error updating medication:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdateMedication(id: number, medication: Partial<MedicationI>): Observable<MedicationResponseI> {
    return this.http.patch<MedicationResponseI>(`${this.baseUrl}/${id}/`, medication)
      .pipe(
        tap(() => this.refreshMedications()),
        catchError(error => {
          console.error('Error partially updating medication:', error);
          return throwError(() => error);
        })
      );
  }

  deleteMedication(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => this.refreshMedications()),
        catchError(error => {
          console.error('Error deleting medication:', error);
          return throwError(() => error);
        })
      );
  }

  updateLocalMedications(medications: MedicationResponseI[]): void {
    this.medicationsSubject.next(medications);
  }

  refreshMedications(): void {
    this.getAllMedications().subscribe({
      next: medications => this.medicationsSubject.next(medications),
      error: err => console.error('Error refreshing medications:', err),
    });
  }
}
