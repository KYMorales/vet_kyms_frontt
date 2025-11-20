import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { OwnerI, OwnerResponseI } from '../../models/core/owner';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class OwnerService {
  private baseUrl = 'http://localhost:8000/api/owners';
  private ownersSubject = new BehaviorSubject<OwnerResponseI[]>([]);
  public owners$ = this.ownersSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllOwners(): Observable<OwnerResponseI[]> {
    return this.http.get<PaginatedResponse<OwnerResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(owners => this.ownersSubject.next(owners)),
        catchError(error => {
          console.error('Error fetching owners:', error);
          return throwError(() => error);
        })
      );
  }

  getOwnerById(id: number): Observable<OwnerResponseI> {
    return this.http.get<OwnerResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching owner:', error);
          return throwError(() => error);
        })
      );
  }

  createOwner(owner: OwnerI): Observable<OwnerResponseI> {
    return this.http.post<OwnerResponseI>(`${this.baseUrl}/`, owner)
      .pipe(
        tap(() => this.refreshOwners()),
        catchError(error => {
          console.error('Error creating owner:', error);
          return throwError(() => error);
        })
      );
  }

  updateOwner(id: number, owner: Partial<OwnerI>): Observable<OwnerResponseI> {
    return this.http.put<OwnerResponseI>(`${this.baseUrl}/${id}/`, owner)
      .pipe(
        tap(() => this.refreshOwners()),
        catchError(error => {
          console.error('Error updating owner:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdateOwner(id: number, owner: Partial<OwnerI>): Observable<OwnerResponseI> {
    return this.http.patch<OwnerResponseI>(`${this.baseUrl}/${id}/`, owner)
      .pipe(
        tap(() => this.refreshOwners()),
        catchError(error => {
          console.error('Error partially updating owner:', error);
          return throwError(() => error);
        })
      );
  }

  deleteOwner(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => this.refreshOwners()),
        catchError(error => {
          console.error('Error deleting owner:', error);
          return throwError(() => error);
        })
      );
  }

  updateLocalOwners(owners: OwnerResponseI[]): void {
    this.ownersSubject.next(owners);
  }

  refreshOwners(): void {
    this.getAllOwners().subscribe({
      next: owners => this.ownersSubject.next(owners),
      error: err => console.error('Error refreshing owners:', err),
    });
  }
}
