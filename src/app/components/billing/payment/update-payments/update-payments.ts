import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { PaymentService } from '../../../../services/billing/payment';
import { OwnerService } from '../../../../services/core/owner';

import { PaymentI } from '../../../../models/billing/payment';
import { OwnerResponseI } from '../../../../models/core/owner';

@Component({
  selector: 'app-update-payments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-payments.html',
  styleUrl: './update-payments.css',
  providers: [MessageService]
})
export class UpdatePayments implements OnInit {
  form: FormGroup;
  loading = false;
  paymentId = 0;

  owners: OwnerResponseI[] = [];
  ownerOptions: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private paymentService: PaymentService,
    private ownerService: OwnerService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      owner_id: [null, Validators.required],
      amount: [null, [Validators.required, Validators.min(0.01)]],
      description: [''],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.paymentId = parseInt(id, 10);
    }

    this.loadOwners();
    if (this.paymentId) {
      this.loadPayment();
    }
  }

  loadOwners(): void {
    this.ownerService.getAllOwners().subscribe({
      next: (owners) => {
        this.owners = owners;
        this.ownerOptions = owners
          .filter(o => o.id !== undefined && o.id !== null)
          .map(o => ({
            label: `${o.first_name} ${o.last_name}`,
            value: o.id as number
          }));
      },
      error: (err) => {
        console.error('Error cargando propietarios:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los propietarios'
        });
      }
    });
  }

  loadPayment(): void {
    this.loading = true;
    this.paymentService.getPaymentById(this.paymentId).subscribe({
      next: (payment: any) => {
        this.form.patchValue({
          owner_id: payment.owner_id ?? payment.owner?.id ?? null,
          amount: payment.amount,
          description: payment.description ?? '',
          status: payment.status ?? 'active'
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando pago:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar el pago'
        });
        this.loading = false;
      }
    });
  }

  submit(): void {
    if (!this.form.valid) {
      this.markFormGroupTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor complete todos los campos requeridos'
      });
      return;
    }

    this.loading = true;
    const paymentData: Partial<PaymentI> = this.form.value;

    this.paymentService.updatePayment(this.paymentId, paymentData).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Pago actualizado correctamente'
        });
        setTimeout(() => this.router.navigate(['/payments']), 1000);
      },
      error: (error) => {
        console.error('Error actualizando pago:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar el pago'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/payments']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.form.controls).forEach(key => {
      this.form.get(key)?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.errors && field?.touched) {
      if (field.errors['required']) return 'Este campo es obligatorio';
      if (field.errors['min']) return 'El monto debe ser mayor a 0';
    }
    return '';
  }
}
