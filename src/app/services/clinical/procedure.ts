import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { ProcedureI, ProcedureResponseI } from '../../models/clinical/procedure';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class ProcedureService {
  private baseUrl = 'http://localhost:8000/api/procedures';
  private proceduresSubject = new BehaviorSubject<ProcedureResponseI[]>([]);
  public procedures$ = this.proceduresSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllProcedures(): Observable<ProcedureResponseI[]> {
    return this.http.get<PaginatedResponse<ProcedureResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(procedures => this.proceduresSubject.next(procedures)),
        catchError(error => {
          console.error('Error fetching procedures:', error);
          return throwError(() => error);
        })
      );
  }

  getProcedureById(id: number): Observable<ProcedureResponseI> {
    return this.http.get<ProcedureResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching procedure:', error);
          return throwError(() => error);
        })
      );
  }

  createProcedure(procedure: ProcedureI): Observable<ProcedureResponseI> {
    return this.http.post<ProcedureResponseI>(`${this.baseUrl}/`, procedure)
      .pipe(
        tap(() => this.refreshProcedures()),
        catchError(error => {
          console.error('Error creating procedure:', error);
          return throwError(() => error);
        })
      );
  }

  updateProcedure(id: number, procedure: Partial<ProcedureI>): Observable<ProcedureResponseI> {
    return this.http.put<ProcedureResponseI>(`${this.baseUrl}/${id}/`, procedure)
      .pipe(
        tap(() => this.refreshProcedures()),
        catchError(error => {
          console.error('Error updating procedure:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdateProcedure(id: number, procedure: Partial<ProcedureI>): Observable<ProcedureResponseI> {
    return this.http.patch<ProcedureResponseI>(`${this.baseUrl}/${id}/`, procedure)
      .pipe(
        tap(() => this.refreshProcedures()),
        catchError(error => {
          console.error('Error partially updating procedure:', error);
          return throwError(() => error);
        })
      );
  }

  deleteProcedure(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => this.refreshProcedures()),
        catchError(error => {
          console.error('Error deleting procedure:', error);
          return throwError(() => error);
        })
      );
  }

  updateLocalProcedures(procedures: ProcedureResponseI[]): void {
    this.proceduresSubject.next(procedures);
  }

  refreshProcedures(): void {
    this.getAllProcedures().subscribe({
      next: procedures => this.proceduresSubject.next(procedures),
      error: err => console.error('Error refreshing procedures:', err),
    });
  }
}
