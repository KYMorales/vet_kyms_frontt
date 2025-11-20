import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { MedicalRecordService } from '../../../../services/core/medical-record';
import { PetService } from '../../../../services/core/pet';

import { PetResponseI } from '../../../../models/core/pet';
import { MedicalRecordI } from '../../../../models/core/medical-record';

@Component({
  selector: 'app-create-medical-records',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule
  ],
  templateUrl: './create-medical-records.html',
  styleUrl: './create-medical-records.css',
  providers: [MessageService]
})
export class CreateMedicalRecords implements OnInit {
  form: FormGroup;
  loading = false;

  pets: PetResponseI[] = [];
  petOptions: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private medicalRecordService: MedicalRecordService,
    private petService: PetService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      pet_id: [null, Validators.required],
      notes: ['', []],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadPets();
  }

  loadPets(): void {
    this.petService.getAllPets().subscribe({
      next: (pets) => {
        this.pets = pets;
        // preparar opciones para el p-select
        this.petOptions = pets
          .filter(p => p.id !== undefined && p.id !== null)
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

  submit(): void {
    if (!this.form.valid) {
      this.markFormGroupTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Validación',
        detail: 'Complete todos los campos requeridos'
      });
      return;
    }

    this.loading = true;
    const data: MedicalRecordI = this.form.value;

    this.medicalRecordService.createMedicalRecord(data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Historia clínica creada correctamente'
        });

        setTimeout(() => {
          this.router.navigate(['/medical-records']);
        }, 1000);
      },
      error: (err) => {
        console.error('Error creando historia clínica:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al crear la historia clínica'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/medical-records']);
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
