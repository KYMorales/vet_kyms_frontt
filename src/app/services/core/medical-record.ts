import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { MedicalRecordI, MedicalRecordResponseI } from '../../models/core/medical-record';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class MedicalRecordService {
  private baseUrl = 'http://localhost:8000/api/medical-records';
  private medicalRecordsSubject = new BehaviorSubject<MedicalRecordResponseI[]>([]);
  public medicalRecords$ = this.medicalRecordsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllMedicalRecords(): Observable<MedicalRecordResponseI[]> {
    return this.http.get<PaginatedResponse<MedicalRecordResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(records => this.medicalRecordsSubject.next(records)),
        catchError(error => {
          console.error('Error fetching medical records:', error);
          return throwError(() => error);
        })
      );
  }

  getMedicalRecordById(id: number): Observable<MedicalRecordResponseI> {
    return this.http.get<MedicalRecordResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching medical record:', error);
          return throwError(() => error);
        })
      );
  }

  createMedicalRecord(record: MedicalRecordI): Observable<MedicalRecordResponseI> {
    return this.http.post<MedicalRecordResponseI>(`${this.baseUrl}/`, record)
      .pipe(
        tap(() => this.refreshMedicalRecords()),
        catchError(error => {
          console.error('Error creating medical record:', error);
          return throwError(() => error);
        })
      );
  }

  updateMedicalRecord(id: number, record: Partial<MedicalRecordI>): Observable<MedicalRecordResponseI> {
    return this.http.put<MedicalRecordResponseI>(`${this.baseUrl}/${id}/`, record)
      .pipe(
        tap(() => this.refreshMedicalRecords()),
        catchError(error => {
          console.error('Error updating medical record:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdateMedicalRecord(id: number, record: Partial<MedicalRecordI>): Observable<MedicalRecordResponseI> {
    return this.http.patch<MedicalRecordResponseI>(`${this.baseUrl}/${id}/`, record)
      .pipe(
        tap(() => this.refreshMedicalRecords()),
        catchError(error => {
          console.error('Error partially updating medical record:', error);
          return throwError(() => error);
        })
      );
  }

  deleteMedicalRecord(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => this.refreshMedicalRecords()),
        catchError(error => {
          console.error('Error deleting medical record:', error);
          return throwError(() => error);
        })
      );
  }

  updateLocalMedicalRecords(records: MedicalRecordResponseI[]): void {
    this.medicalRecordsSubject.next(records);
  }

  refreshMedicalRecords(): void {
    this.getAllMedicalRecords().subscribe({
      next: records => this.medicalRecordsSubject.next(records),
      error: err => console.error('Error refreshing medical records:', err),
    });
  }
}
