import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { PetI, PetResponseI } from '../../models/core/pet';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class PetService {
  private baseUrl = 'http://localhost:8000/api/pets';
  private petsSubject = new BehaviorSubject<PetResponseI[]>([]);
  public pets$ = this.petsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllPets(): Observable<PetResponseI[]> {
    return this.http.get<PaginatedResponse<PetResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(pets => this.petsSubject.next(pets)),
        catchError(error => {
          console.error('Error fetching pets:', error);
          return throwError(() => error);
        })
      );
  }

  getPetById(id: number): Observable<PetResponseI> {
    return this.http.get<PetResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching pet:', error);
          return throwError(() => error);
        })
      );
  }

  createPet(pet: PetI): Observable<PetResponseI> {
    return this.http.post<PetResponseI>(`${this.baseUrl}/`, pet)
      .pipe(
        tap(() => this.refreshPets()),
        catchError(error => {
          console.error('Error creating pet:', error);
          return throwError(() => error);
        })
      );
  }

  updatePet(id: number, pet: Partial<PetI>): Observable<PetResponseI> {
    return this.http.put<PetResponseI>(`${this.baseUrl}/${id}/`, pet)
      .pipe(
        tap(() => this.refreshPets()),
        catchError(error => {
          console.error('Error updating pet:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdatePet(id: number, pet: Partial<PetI>): Observable<PetResponseI> {
    return this.http.patch<PetResponseI>(`${this.baseUrl}/${id}/`, pet)
      .pipe(
        tap(() => this.refreshPets()),
        catchError(error => {
          console.error('Error partially updating pet:', error);
          return throwError(() => error);
        })
      );
  }

  deletePet(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => this.refreshPets()),
        catchError(error => {
          console.error('Error deleting pet:', error);
          return throwError(() => error);
        })
      );
  }

  updateLocalPets(pets: PetResponseI[]): void {
    this.petsSubject.next(pets);
  }

  refreshPets(): void {
    this.getAllPets().subscribe({
      next: pets => this.petsSubject.next(pets),
      error: err => console.error('Error refreshing pets:', err),
    });
  }
}
