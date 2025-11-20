import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { VaccineI, VaccineResponseI } from '../../models/treatments/vaccine';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class VaccineService {
  private baseUrl = 'http://localhost:8000/api/vaccines';
  private vaccinesSubject = new BehaviorSubject<VaccineResponseI[]>([]);
  public vaccines$ = this.vaccinesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllVaccines(): Observable<VaccineResponseI[]> {
    return this.http.get<PaginatedResponse<VaccineResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(vaccines => this.vaccinesSubject.next(vaccines)),
        catchError(error => {
          console.error('Error fetching vaccines:', error);
          return throwError(() => error);
        })
      );
  }

  getVaccineById(id: number): Observable<VaccineResponseI> {
    return this.http.get<VaccineResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching vaccine:', error);
          return throwError(() => error);
        })
      );
  }

  createVaccine(vaccine: VaccineI): Observable<VaccineResponseI> {
    return this.http.post<VaccineResponseI>(`${this.baseUrl}/`, vaccine)
      .pipe(
        tap(() => this.refreshVaccines()),
        catchError(error => {
          console.error('Error creating vaccine:', error);
          return throwError(() => error);
        })
      );
  }

  updateVaccine(id: number, vaccine: Partial<VaccineI>): Observable<VaccineResponseI> {
    return this.http.put<VaccineResponseI>(`${this.baseUrl}/${id}/`, vaccine)
      .pipe(
        tap(() => this.refreshVaccines()),
        catchError(error => {
          console.error('Error updating vaccine:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdateVaccine(id: number, vaccine: Partial<VaccineI>): Observable<VaccineResponseI> {
    return this.http.patch<VaccineResponseI>(`${this.baseUrl}/${id}/`, vaccine)
      .pipe(
        tap(() => this.refreshVaccines()),
        catchError(error => {
          console.error('Error partially updating vaccine:', error);
          return throwError(() => error);
        })
      );
  }

  deleteVaccine(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => this.refreshVaccines()),
        catchError(error => {
          console.error('Error deleting vaccine:', error);
          return throwError(() => error);
        })
      );
  }

  updateLocalVaccines(vaccines: VaccineResponseI[]): void {
    this.vaccinesSubject.next(vaccines);
  }

  refreshVaccines(): void {
    this.getAllVaccines().subscribe({
      next: vaccines => this.vaccinesSubject.next(vaccines),
      error: err => console.error('Error refreshing vaccines:', err),
    });
  }
}
