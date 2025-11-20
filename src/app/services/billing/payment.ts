import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { PaymentI, PaymentResponseI } from '../../models/billing/payment';

// Respuesta paginada estándar de Django REST Framework
interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private baseUrl = 'http://localhost:8000/api/payments';
  private paymentsSubject = new BehaviorSubject<PaymentResponseI[]>([]);
  public payments$ = this.paymentsSubject.asObservable();

  constructor(private http: HttpClient) {}

  getAllPayments(): Observable<PaymentResponseI[]> {
    return this.http.get<PaginatedResponse<PaymentResponseI>>(`${this.baseUrl}/`)
      .pipe(
        map(r => r.results),
        tap(payments => {
          console.log('Fetched payments:', payments);
          this.paymentsSubject.next(payments);
        }),
        catchError(error => {
          console.error('Error fetching payments:', error);
          return throwError(() => error);
        })
      );
  }

  getPaymentById(id: number): Observable<PaymentResponseI> {
    return this.http.get<PaymentResponseI>(`${this.baseUrl}/${id}/`)
      .pipe(
        catchError(error => {
          console.error('Error fetching payment:', error);
          return throwError(() => error);
        })
      );
  }

  createPayment(payment: PaymentI): Observable<PaymentResponseI> {
    return this.http.post<PaymentResponseI>(`${this.baseUrl}/`, payment)
      .pipe(
        tap(response => {
          console.log('Payment created:', response);
          this.refreshPayments();
        }),
        catchError(error => {
          console.error('Error creating payment:', error);
          return throwError(() => error);
        })
      );
  }

  updatePayment(id: number, payment: Partial<PaymentI>): Observable<PaymentResponseI> {
    return this.http.put<PaymentResponseI>(`${this.baseUrl}/${id}/`, payment)
      .pipe(
        tap(response => {
          console.log('Payment updated:', response);
          this.refreshPayments();
        }),
        catchError(error => {
          console.error('Error updating payment:', error);
          return throwError(() => error);
        })
      );
  }

  partialUpdatePayment(id: number, payment: Partial<PaymentI>): Observable<PaymentResponseI> {
    return this.http.patch<PaymentResponseI>(`${this.baseUrl}/${id}/`, payment)
      .pipe(
        tap(response => {
          console.log('Payment partially updated:', response);
          this.refreshPayments();
        }),
        catchError(error => {
          console.error('Error partially updating payment:', error);
          return throwError(() => error);
        })
      );
  }

  deletePayment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}/`)
      .pipe(
        tap(() => {
          console.log('Payment deleted:', id);
          this.refreshPayments();
        }),
        catchError(error => {
          console.error('Error deleting payment:', error);
          return throwError(() => error);
        })
      );
  }

  // Actualizar el estado local manualmente si lo necesitas
  updateLocalPayments(payments: PaymentResponseI[]): void {
    this.paymentsSubject.next(payments);
  }

  refreshPayments(): void {
    this.getAllPayments().subscribe({
      next: payments => this.paymentsSubject.next(payments),
      error: error => console.error('Error refreshing payments:', error),
    });
  }
}
