import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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
  selector: 'app-update-appointments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-appointments.html',
  styleUrl: './update-appointments.css',
  providers: [MessageService]
})
export class UpdateAppointments implements OnInit {
  form: FormGroup;
  loading = false;
  appointmentId = 0;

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
    private route: ActivatedRoute,
    private appointmentService: AppointmentService,
    private petService: PetService,
    private veterinarianService: VeterinarianService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      pet_id: [null, Validators.required],
      veterinarian_id: [null, Validators.required],
      date: ['', Validators.required],
      reason: [''],
      notes: [''],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.appointmentId = parseInt(id, 10);
    }

    this.loadPets();
    this.loadVeterinarians();

    if (this.appointmentId) {
      this.loadAppointment();
    }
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

  loadAppointment(): void {
    this.loading = true;
    this.appointmentService.getAppointmentById(this.appointmentId).subscribe({
      next: (appointment: any) => {
        this.form.patchValue({
          pet_id: appointment.pet_id ?? appointment.pet?.id ?? null,
          veterinarian_id: appointment.veterinarian_id ?? appointment.veterinarian?.id ?? null,
          date: this.toDateTimeLocal(appointment.date),
          reason: appointment.reason ?? '',
          notes: appointment.notes ?? '',
          status: appointment.status ?? 'active'
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando cita:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar la cita'
        });
        this.loading = false;
      }
    });
  }

  private toDateTimeLocal(iso: string): string {
    if (!iso) return '';
    const d = new Date(iso);
    const pad = (n: number) => n.toString().padStart(2, '0');
    const year = d.getFullYear();
    const month = pad(d.getMonth() + 1);
    const day = pad(d.getDate());
    const hours = pad(d.getHours());
    const minutes = pad(d.getMinutes());
    return `${year}-${month}-${day}T${hours}:${minutes}`;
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
    const data: Partial<AppointmentI> = this.form.value;

    this.appointmentService.updateAppointment(this.appointmentId, data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Cita actualizada correctamente'
        });
        setTimeout(() => {
          this.router.navigate(['/appointments']);
        }, 1000);
      },
      error: (error) => {
        console.error('Error actualizando cita:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar la cita'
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
