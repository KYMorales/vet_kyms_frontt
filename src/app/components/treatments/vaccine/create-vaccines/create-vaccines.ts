import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { VaccineService } from '../../../../services/treatments/vaccine';
import { VaccineI } from '../../../../models/treatments/vaccine';

@Component({
  selector: 'app-create-vaccines',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './create-vaccines.html',
  styleUrl: './create-vaccines.css',
  providers: [MessageService]
})
export class CreateVaccines {
  form: FormGroup;
  loading = false;

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private vaccineService: VaccineService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      status: ['active', Validators.required]
    });
  }

  submit(): void {
    if (!this.form.valid) {
      this.markFormGroupTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Campos incompletos',
        detail: 'Por favor complete los campos obligatorios'
      });
      return;
    }

    this.loading = true;
    const data: VaccineI = this.form.value;

    this.vaccineService.createVaccine(data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Vacuna registrada correctamente'
        });
        setTimeout(() => this.router.navigate(['/vaccines']), 800);
      },
      error: (error) => {
        console.error('Error creando vacuna:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo registrar la vacuna'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/vaccines']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.form.controls).forEach(key => {
      this.form.get(key)?.markAsTouched();
    });
  }
}
