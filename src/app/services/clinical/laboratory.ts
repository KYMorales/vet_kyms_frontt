import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { LaboratoryI, LaboratoryResponseI } from '../../models/clinical/laboratory';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class LaboratoryService {
  private baseUrl = 'http://localhost:8000/api/laboratories';
  private laboratoriesSubject = new BehaviorSubject<LaboratoryResponseI[]>([]);
  public laboratories$ = this.laboratoriesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllLaboratories(): Observable<LaboratoryResponseI[]> {
    return this.http.get<PaginatedResponse<LaboratoryResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(labs => this.laboratoriesSubject.next(labs)),
        catchError(error => {
          console.error('Error fetching laboratories:', error);
          return throwError(() => error);
        })
      );
  }

  getLaboratoryById(id: number): Observable<LaboratoryResponseI> {
    return this.http.get<LaboratoryResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching laboratory:', error);
          return throwError(() => error);
        })
      );
  }

  createLaboratory(laboratory: LaboratoryI): Observable<LaboratoryResponseI> {
    return this.http.post<LaboratoryResponseI>(`${this.baseUrl}/`, laboratory)
      .pipe(
        tap(() => this.refreshLaboratories()),
        catchError(error => {
          console.error('Error creating laboratory:', error);
          return throwError(() => error);
        })
      );
  }

  updateLaboratory(id: number, laboratory: Partial<LaboratoryI>): Observable<LaboratoryResponseI> {
    return this.http.put<LaboratoryResponseI>(`${this.baseUrl}/${id}/`, laboratory)
      .pipe(
        tap(() => this.refreshLaboratories()),
        catchError(error => {
          console.error('Error updating laboratory:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdateLaboratory(id: number, laboratory: Partial<LaboratoryI>): Observable<LaboratoryResponseI> {
    return this.http.patch<LaboratoryResponseI>(`${this.baseUrl}/${id}/`, laboratory)
      .pipe(
        tap(() => this.refreshLaboratories()),
        catchError(error => {
          console.error('Error partially updating laboratory:', error);
          return throwError(() => error);
        })
      );
  }

  deleteLaboratory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => this.refreshLaboratories()),
        catchError(error => {
          console.error('Error deleting laboratory:', error);
          return throwError(() => error);
        })
      );
  }

  updateLocalLaboratories(laboratories: LaboratoryResponseI[]): void {
    this.laboratoriesSubject.next(laboratories);
  }

  refreshLaboratories(): void {
    this.getAllLaboratories().subscribe({
      next: laboratories => this.laboratoriesSubject.next(laboratories),
      error: err => console.error('Error refreshing laboratories:', err),
    });
  }
}
