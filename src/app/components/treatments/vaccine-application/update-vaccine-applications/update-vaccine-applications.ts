import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { VaccineApplicationService } from '../../../../services/treatments/vaccine-application';
import { AppointmentService } from '../../../../services/clinical/appointment';
import { VaccineService } from '../../../../services/treatments/vaccine';

import { VaccineApplicationI, VaccineApplicationResponseI } from '../../../../models/treatments/vaccine-application';
import { AppointmentResponseI } from '../../../../models/clinical/appointment';
import { VaccineResponseI } from '../../../../models/treatments/vaccine';

@Component({
  selector: 'app-update-vaccine-applications',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule
  ],
  templateUrl: './update-vaccine-applications.html',
  styleUrl: './update-vaccine-applications.css',
  providers: [MessageService]
})
export class UpdateVaccineApplications implements OnInit {
  form: FormGroup;
  loading = false;
  applicationId = 0;

  appointments: AppointmentResponseI[] = [];
  appointmentOptions: { label: string; value: number }[] = [];

  vaccines: VaccineResponseI[] = [];
  vaccineOptions: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activa', value: 'active' },
    { label: 'Inactiva', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private vaccineApplicationService: VaccineApplicationService,
    private appointmentService: AppointmentService,
    private vaccineService: VaccineService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      appointment_id: [null, Validators.required],
      vaccine_id: [null, Validators.required],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.applicationId = parseInt(id, 10);
    }

    this.loadAppointments();
    this.loadVaccines();

    if (this.applicationId) {
      this.loadApplication();
    }
  }

  loadAppointments(): void {
    this.appointmentService.getAllAppointments().subscribe({
      next: (data) => {
        this.appointments = data;
        this.appointmentOptions = data
          .filter(a => a.id != null)
          .map(a => ({
            label: `${a.pet?.name ?? 'Mascota'} - ${a.date}`,
            value: a.id as number
          }));
      },
      error: (error) => {
        console.error('Error cargando citas:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las citas'
        });
      }
    });
  }

  loadVaccines(): void {
    this.vaccineService.getAllVaccines().subscribe({
      next: (data) => {
        this.vaccines = data;
        this.vaccineOptions = data
          .filter(v => v.id != null)
          .map(v => ({
            label: v.name,
            value: v.id as number
          }));
      },
      error: (error) => {
        console.error('Error cargando vacunas:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las vacunas'
        });
      }
    });
  }

  loadApplication(): void {
    this.loading = true;
    this.vaccineApplicationService.getVaccineApplicationById(this.applicationId).subscribe({
      next: (app: VaccineApplicationResponseI) => {
        this.form.patchValue({
          appointment_id: app.appointment_id ?? app.appointment?.id ?? null,
          vaccine_id: app.vaccine_id ?? app.vaccine?.id ?? null,
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando aplicación:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la aplicación de vacuna'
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
        detail: 'Por favor complete los campos requeridos'
      });
      return;
    }

    this.loading = true;
    const data: Partial<VaccineApplicationI> = this.form.value;

    this.vaccineApplicationService.updateVaccineApplication(this.applicationId, data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Aplicación de vacuna actualizada correctamente'
        });
        setTimeout(() => this.router.navigate(['/vaccine-applications']), 1000);
      },
      error: (error) => {
        console.error('Error actualizando aplicación de vacuna:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar la aplicación de vacuna'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/vaccine-applications']);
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
    }
    return '';
  }
}
