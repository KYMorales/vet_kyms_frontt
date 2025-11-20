import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { VeterinarianI, VeterinarianResponseI } from '../../models/core/veterinarian';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class VeterinarianService {
  private baseUrl = 'http://localhost:8000/api/veterinarians';
  private veterinariansSubject = new BehaviorSubject<VeterinarianResponseI[]>([]);
  public veterinarians$ = this.veterinariansSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllVeterinarians(): Observable<VeterinarianResponseI[]> {
    return this.http.get<PaginatedResponse<VeterinarianResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(vets => this.veterinariansSubject.next(vets)),
        catchError(error => {
          console.error('Error fetching veterinarians:', error);
          return throwError(() => error);
        })
      );
  }

  getVeterinarianById(id: number): Observable<VeterinarianResponseI> {
    return this.http.get<VeterinarianResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching veterinarian:', error);
          return throwError(() => error);
        })
      );
  }

  createVeterinarian(vet: VeterinarianI): Observable<VeterinarianResponseI> {
    return this.http.post<VeterinarianResponseI>(`${this.baseUrl}/`, vet)
      .pipe(
        tap(() => this.refreshVeterinarians()),
        catchError(error => {
          console.error('Error creating veterinarian:', error);
          return throwError(() => error);
        })
      );
  }

  updateVeterinarian(id: number, vet: Partial<VeterinarianI>): Observable<VeterinarianResponseI> {
    return this.http.put<VeterinarianResponseI>(`${this.baseUrl}/${id}/`, vet)
      .pipe(
        tap(() => this.refreshVeterinarians()),
        catchError(error => {
          console.error('Error updating veterinarian:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdateVeterinarian(id: number, vet: Partial<VeterinarianI>): Observable<VeterinarianResponseI> {
    return this.http.patch<VeterinarianResponseI>(`${this.baseUrl}/${id}/`, vet)
      .pipe(
        tap(() => this.refreshVeterinarians()),
        catchError(error => {
          console.error('Error partially updating veterinarian:', error);
          return throwError(() => error);
        })
      );
  }

  deleteVeterinarian(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => this.refreshVeterinarians()),
        catchError(error => {
          console.error('Error deleting veterinarian:', error);
          return throwError(() => error);
        })
      );
  }

  updateLocalVeterinarians(vets: VeterinarianResponseI[]): void {
    this.veterinariansSubject.next(vets);
  }

  refreshVeterinarians(): void {
    this.getAllVeterinarians().subscribe({
      next: vets => this.veterinariansSubject.next(vets),
      error: err => console.error('Error refreshing veterinarians:', err),
    });
  }
}
