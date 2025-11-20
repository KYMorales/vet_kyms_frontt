import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { AppointmentService } from '../../../../services/clinical/appointment';
import { PetService } from '../../../../services/core/pet';
import { VeterinarianService } from '../../../../services/core/veterinarian';

import { AppointmentI } from '../../../../models/clinical/appointment';
import { PetResponseI } from '../../../../models/core/pet';
import { VeterinarianResponseI } from '../../../../models/core/veterinarian';

@Component({
  selector: 'app-create-appointments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './create-appointments.html',
  styleUrl: './create-appointments.css',
  providers: [MessageService]
})
export class CreateAppointments implements OnInit {
  form: FormGroup;
  loading = false;

  pets: PetResponseI[] = [];
  petOptions: { label: string; value: number }[] = [];

  veterinarians: VeterinarianResponseI[] = [];
  vetOptions: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activa', value: 'active' },
    { label: 'Inactiva', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private appointmentService: AppointmentService,
    private petService: PetService,
    private veterinarianService: VeterinarianService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      pet_id: [null, Validators.required],
      veterinarian_id: [null, Validators.required],
      date: ['', Validators.required],    // datetime-local string
      reason: [''],
      notes: [''],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadPets();
    this.loadVeterinarians();
  }

  loadPets(): void {
    this.petService.getAllPets().subscribe({
      next: (pets) => {
        this.pets = pets;
        this.petOptions = pets
          .filter(p => p.id != null)
          .map(p => ({
            label: p.name,
            value: p.id as number
          }));
      },
      error: (err) => {
        console.error('Error cargando mascotas:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las mascotas'
        });
      }
    });
  }

  loadVeterinarians(): void {
    this.veterinarianService.getAllVeterinarians().subscribe({
      next: (vets) => {
        this.veterinarians = vets;
        this.vetOptions = vets
          .filter(v => v.id != null)
          .map(v => ({
            label: `Dr. ${v.first_name} ${v.last_name}`,
            value: v.id as number
          }));
      },
      error: (err) => {
        console.error('Error cargando veterinarios:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los veterinarios'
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
    const data: AppointmentI = this.form.value;

    this.appointmentService.createAppointment(data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Cita creada correctamente'
        });
        setTimeout(() => {
          this.router.navigate(['/appointments']);
        }, 1000);
      },
      error: (error) => {
        console.error('Error creando cita:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al crear la cita'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/appointments']);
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
