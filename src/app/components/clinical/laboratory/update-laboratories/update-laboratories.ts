import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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
  selector: 'app-update-laboratories',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-laboratories.html',
  styleUrl: './update-laboratories.css',
  providers: [MessageService]
})
export class UpdateLaboratories implements OnInit {
  form: FormGroup;
  loading = false;
  laboratoryId = 0;

  appointments: AppointmentResponseI[] = [];
  appointmentOptions: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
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
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.laboratoryId = parseInt(id, 10);
    }

    this.loadAppointments();
    if (this.laboratoryId) {
      this.loadLaboratory();
    }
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

  loadLaboratory(): void {
    this.loading = true;
    this.laboratoryService.getLaboratoryById(this.laboratoryId).subscribe({
      next: (lab: any) => {
        this.form.patchValue({
          appointment_id: lab.appointment_id ?? lab.appointment?.id ?? null,
          test_name: lab.test_name,
          result: lab.result ?? '',
          status: lab.status ?? 'active'
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando estudio de laboratorio:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar el estudio de laboratorio'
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
    const data: Partial<LaboratoryI> = this.form.value;

    this.laboratoryService.updateLaboratory(this.laboratoryId, data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Estudio de laboratorio actualizado correctamente'
        });
        setTimeout(() => {
          this.router.navigate(['/laboratories']);
        }, 1000);
      },
      error: (error) => {
        console.error('Error actualizando estudio de laboratorio:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar el estudio de laboratorio'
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
