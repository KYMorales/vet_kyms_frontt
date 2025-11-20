import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { Tooltip } from 'primeng/tooltip';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';

import { PaymentService } from '../../../../services/billing/payment';
import { PaymentResponseI } from '../../../../models/billing/payment';

@Component({
  selector: 'app-show-payments',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    Button,
    ConfirmDialog,
    Toast,
    Tooltip
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './show-payments.html',
  styleUrl: './show-payments.css',
})
export class ShowPayments implements OnInit, OnDestroy {
  payments: PaymentResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private paymentService: PaymentService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadPayments();

    this.subscription.add(
      this.paymentService.payments$.subscribe(payments => {
        this.payments = payments;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadPayments(): void {
    this.loading = true;
    this.subscription.add(
      this.paymentService.getAllPayments().subscribe({
        next: (payments) => {
          this.payments = payments;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando pagos:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los pagos'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(payment: PaymentResponseI): void {
    const ownerName = payment.owner
      ? `${payment.owner.first_name} ${payment.owner.last_name}`
      : `ID ${payment.owner_id}`;
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar el pago de ${ownerName} por ${payment.amount}?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deletePayment(payment.id!);
      }
    });
  }

  deletePayment(id: number): void {
    this.subscription.add(
      this.paymentService.deletePayment(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Pago eliminado correctamente'
          });
        },
        error: (error) => {
          console.error('Error eliminando pago:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el pago'
          });
        }
      })
    );
  }
}
