import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { VaccineApplicationI, VaccineApplicationResponseI } from '../../models/treatments/vaccine-application';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class VaccineApplicationService {
  private baseUrl = 'http://localhost:8000/api/vaccine-applications';
  private vaccineApplicationsSubject = new BehaviorSubject<VaccineApplicationResponseI[]>([]);
  public vaccineApplications$ = this.vaccineApplicationsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllVaccineApplications(): Observable<VaccineApplicationResponseI[]> {
    return this.http.get<PaginatedResponse<VaccineApplicationResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(apps => this.vaccineApplicationsSubject.next(apps)),
        catchError(error => {
          console.error('Error fetching vaccine applications:', error);
          return throwError(() => error);
        })
      );
  }

  getVaccineApplicationById(id: number): Observable<VaccineApplicationResponseI> {
    return this.http.get<VaccineApplicationResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching vaccine application:', error);
          return throwError(() => error);
        })
      );
  }

  createVaccineApplication(app: VaccineApplicationI): Observable<VaccineApplicationResponseI> {
    return this.http.post<VaccineApplicationResponseI>(`${this.baseUrl}/`, app)
      .pipe(
        tap(() => this.refreshVaccineApplications()),
        catchError(error => {
          console.error('Error creating vaccine application:', error);
          return throwError(() => error);
        })
      );
  }

  updateVaccineApplication(id: number, app: Partial<VaccineApplicationI>): Observable<VaccineApplicationResponseI> {
    return this.http.put<VaccineApplicationResponseI>(`${this.baseUrl}/${id}/`, app)
      .pipe(
        tap(() => this.refreshVaccineApplications()),
        catchError(error => {
          console.error('Error updating vaccine application:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdateVaccineApplication(id: number, app: Partial<VaccineApplicationI>): Observable<VaccineApplicationResponseI> {
    return this.http.patch<VaccineApplicationResponseI>(`${this.baseUrl}/${id}/`, app)
      .pipe(
        tap(() => this.refreshVaccineApplications()),
        catchError(error => {
          console.error('Error partially updating vaccine application:', error);
          return throwError(() => error);
        })
      );
  }

  deleteVaccineApplication(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => this.refreshVaccineApplications()),
        catchError(error => {
          console.error('Error deleting vaccine application:', error);
          return throwError(() => error);
        })
      );
  }

  updateLocalVaccineApplications(apps: VaccineApplicationResponseI[]): void {
    this.vaccineApplicationsSubject.next(apps);
  }

  refreshVaccineApplications(): void {
    this.getAllVaccineApplications().subscribe({
      next: apps => this.vaccineApplicationsSubject.next(apps),
      error: err => console.error('Error refreshing vaccine applications:', err),
    });
  }
}
