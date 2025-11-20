import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { PrescriptionMedicationI, PrescriptionMedicationResponseI } from '../../models/treatments/prescription-medication';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class PrescriptionMedicationService {
  private baseUrl = 'http://localhost:8000/api/prescription-medications';
  private prescriptionMedicationsSubject = new BehaviorSubject<PrescriptionMedicationResponseI[]>([]);
  public prescriptionMedications$ = this.prescriptionMedicationsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllPrescriptionMedications(): Observable<PrescriptionMedicationResponseI[]> {
    return this.http.get<PaginatedResponse<PrescriptionMedicationResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(items => this.prescriptionMedicationsSubject.next(items)),
        catchError(error => {
          console.error('Error fetching prescription-medications:', error);
          return throwError(() => error);
        })
      );
  }

  getPrescriptionMedicationById(id: number): Observable<PrescriptionMedicationResponseI> {
    return this.http.get<PrescriptionMedicationResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching prescription-medication:', error);
          return throwError(() => error);
        })
      );
  }

  createPrescriptionMedication(item: PrescriptionMedicationI): Observable<PrescriptionMedicationResponseI> {
    return this.http.post<PrescriptionMedicationResponseI>(`${this.baseUrl}/`, item)
      .pipe(
        tap(() => this.refreshPrescriptionMedications()),
        catchError(error => {
          console.error('Error creating prescription-medication:', error);
          return throwError(() => error);
        })
      );
  }

  updatePrescriptionMedication(id: number, item: Partial<PrescriptionMedicationI>): Observable<PrescriptionMedicationResponseI> {
    return this.http.put<PrescriptionMedicationResponseI>(`${this.baseUrl}/${id}/`, item)
      .pipe(
        tap(() => this.refreshPrescriptionMedications()),
        catchError(error => {
          console.error('Error updating prescription-medication:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdatePrescriptionMedication(id: number, item: Partial<PrescriptionMedicationI>): Observable<PrescriptionMedicationResponseI> {
    return this.http.patch<PrescriptionMedicationResponseI>(`${this.baseUrl}/${id}/`, item)
      .pipe(
        tap(() => this.refreshPrescriptionMedications()),
        catchError(error => {
          console.error('Error partially updating prescription-medication:', error);
          return throwError(() => error);
        })
      );
  }

  deletePrescriptionMedication(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => this.refreshPrescriptionMedications()),
        catchError(error => {
          console.error('Error deleting prescription-medication:', error);
          return throwError(() => error);
        })
      );
  }

  updateLocalPrescriptionMedications(items: PrescriptionMedicationResponseI[]): void {
    this.prescriptionMedicationsSubject.next(items);
  }

  refreshPrescriptionMedications(): void {
    this.getAllPrescriptionMedications().subscribe({
      next: items => this.prescriptionMedicationsSubject.next(items),
      error: err => console.error('Error refreshing prescription-medications:', err),
    });
  }
}
