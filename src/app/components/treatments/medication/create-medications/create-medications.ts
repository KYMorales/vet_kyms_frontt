import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { MedicationService } from '../../../../services/treatments/medication';
import { MedicationI } from '../../../../models/treatments/medication';

@Component({
  selector: 'app-create-medications',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './create-medications.html',
  styleUrl: './create-medications.css',
  providers: [MessageService]
})
export class CreateMedications {
  form: FormGroup;
  loading = false;

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private medicationService: MedicationService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      status: ['active', Validators.required]
    });
  }

  submit(): void {
    if (!this.form.valid) {
      this.markFormGroupTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor complete los campos obligatorios'
      });
      return;
    }

    this.loading = true;
    const data: MedicationI = this.form.value;

    this.medicationService.createMedication(data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Medicamento creado correctamente'
        });
        setTimeout(() => this.router.navigate(['/medications']), 1000);
      },
      error: (error) => {
        console.error('Error creando medicamento:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al crear el medicamento'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/medications']);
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
      if (field.errors['minlength']) {
        return `Debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      }
    }
    return '';
  }
}
