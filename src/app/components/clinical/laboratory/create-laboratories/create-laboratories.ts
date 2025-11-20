import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { LaboratoryService } from '../../../../services/clinical/laboratory';
import { AppointmentService } from '../../../../services/clinical/appointment';

import { LaboratoryI } from '../../../../models/clinical/laboratory';
import { AppointmentResponseI } from '../../../../models/clinical/appointment';

@Component({
  selector: 'app-create-laboratories',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './create-laboratories.html',
  styleUrl: './create-laboratories.css',
  providers: [MessageService]
})
export class CreateLaboratories implements OnInit {
  form: FormGroup;
  loading = false;

  appointments: AppointmentResponseI[] = [];
  appointmentOptions: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private laboratoryService: LaboratoryService,
    private appointmentService: AppointmentService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      appointment_id: [null, Validators.required],
      test_name: ['', [Validators.required, Validators.minLength(3)]],
      result: [''],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.appointmentService.getAllAppointments().subscribe({
      next: (apps) => {
        this.appointments = apps;
        this.appointmentOptions = apps
          .filter(a => a.id != null)
          .map(a => ({
            label: `${a.pet?.name ?? 'Mascota'} - ${a.date}`,
            value: a.id as number
          }));
      },
      error: (err) => {
        console.error('Error cargando citas:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las citas'
        });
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
    const data: LaboratoryI = this.form.value;

    this.laboratoryService.createLaboratory(data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Estudio de laboratorio registrado correctamente'
        });
        setTimeout(() => {
          this.router.navigate(['/laboratories']);
        }, 1000);
      },
      error: (error) => {
        console.error('Error creando estudio de laboratorio:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al registrar el estudio de laboratorio'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/laboratories']);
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
