import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { MedicationService } from '../../../../services/treatments/medication';
import { MedicationI } from '../../../../models/treatments/medication';

@Component({
  selector: 'app-update-medications',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-medications.html',
  styleUrl: './update-medications.css',
  providers: [MessageService]
})
export class UpdateMedications implements OnInit {
  form: FormGroup;
  loading = false;
  medicationId = 0;

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private medicationService: MedicationService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.medicationId = parseInt(id, 10);
      this.loadMedication();
    }
  }

  loadMedication(): void {
    this.loading = true;
    this.medicationService.getMedicationById(this.medicationId).subscribe({
      next: (med: any) => {
        this.form.patchValue({
          name: med.name,
          description: med.description ?? '',
          status: med.status ?? 'active'
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando medicamento:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar el medicamento'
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
        detail: 'Por favor complete los campos obligatorios'
      });
      return;
    }

    this.loading = true;
    const data: Partial<MedicationI> = this.form.value;

    this.medicationService.updateMedication(this.medicationId, data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Medicamento actualizado correctamente'
        });
        setTimeout(() => this.router.navigate(['/medications']), 1000);
      },
      error: (error) => {
        console.error('Error actualizando medicamento:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar el medicamento'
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
