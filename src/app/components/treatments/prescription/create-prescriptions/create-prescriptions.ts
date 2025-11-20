import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { PrescriptionService } from '../../../../services/treatments/prescription';
import { PetService } from '../../../../services/core/pet';
import { AppointmentService } from '../../../../services/clinical/appointment';
import { MedicationService } from '../../../../services/treatments/medication';

import { PrescriptionI } from '../../../../models/treatments/prescription';
import { PetResponseI } from '../../../../models/core/pet';
import { AppointmentResponseI } from '../../../../models/clinical/appointment';
import { MedicationResponseI } from '../../../../models/treatments/medication';
import { MultiSelectModule } from 'primeng/multiselect';

@Component({
  selector: 'app-create-prescriptions',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule, MultiSelectModule
  ],
  templateUrl: './create-prescriptions.html',
  styleUrl: './create-prescriptions.css',
  providers: [MessageService]
})
export class CreatePrescriptions implements OnInit {
  form: FormGroup;
  loading = false;

  pets: PetResponseI[] = [];
  petOptions: { label: string; value: number }[] = [];

  appointments: AppointmentResponseI[] = [];
  appointmentOptions: { label: string; value: number }[] = [];

  medications: MedicationResponseI[] = [];
  medicationOptions: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activa', value: 'active' },
    { label: 'Inactiva', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private prescriptionService: PrescriptionService,
    private petService: PetService,
    private appointmentService: AppointmentService,
    private medicationService: MedicationService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      pet_id: [null, Validators.required],
      appointment_id: [null, Validators.required],
      medication_ids: [[], Validators.required],
      notes: [''],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadPets();
    this.loadAppointments();
    this.loadMedications();
  }

  loadPets(): void {
    this.petService.getAllPets().subscribe({
      next: pets => {
        this.pets = pets;
        this.petOptions = pets
          .filter(p => p.id != null)
          .map(p => ({
            label: p.name,
            value: p.id as number
          }));
      },
      error: err => {
        console.error('Error cargando mascotas:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las mascotas'
        });
      }
    });
  }

  loadAppointments(): void {
    this.appointmentService.getAllAppointments().subscribe({
      next: apps => {
        this.appointments = apps;
        this.appointmentOptions = apps
          .filter(a => a.id != null)
          .map(a => ({
            label: `${a.pet?.name ?? 'Mascota'} - ${a.date}`,
            value: a.id as number
          }));
      },
      error: err => {
        console.error('Error cargando citas:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las citas'
        });
      }
    });
  }

  loadMedications(): void {
    this.medicationService.getAllMedications().subscribe({
      next: meds => {
        this.medications = meds;
        this.medicationOptions = meds
          .filter(m => m.id != null)
          .map(m => ({
            label: m.name,
            value: m.id as number
          }));
      },
      error: err => {
        console.error('Error cargando medicamentos:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los medicamentos'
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
        detail: 'Por favor complete los campos requeridos'
      });
      return;
    }

    this.loading = true;
    const data: PrescriptionI = this.form.value;

    this.prescriptionService.createPrescription(data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Receta creada correctamente'
        });
        setTimeout(() => this.router.navigate(['/prescriptions']), 1000);
      },
      error: (error) => {
        console.error('Error creando receta:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al crear la receta'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/prescriptions']);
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
