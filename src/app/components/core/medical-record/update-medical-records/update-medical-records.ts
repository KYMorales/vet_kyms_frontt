import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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
  selector: 'app-update-medical-records',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule
  ],
  templateUrl: './update-medical-records.html',
  styleUrl: './update-medical-records.css',
  providers: [MessageService]
})
export class UpdateMedicalRecords implements OnInit {
  form: FormGroup;
  loading = false;
  recordId = 0;

  pets: PetResponseI[] = [];
  petOptions: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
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
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.recordId = parseInt(id, 10);
    }

    // cargar mascotas para el select
    this.loadPets();

    // cargar registro médico
    if (this.recordId) {
      this.loadMedicalRecord();
    }
  }

  loadPets(): void {
    this.petService.getAllPets().subscribe({
      next: (pets) => {
        this.pets = pets;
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

  loadMedicalRecord(): void {
    this.loading = true;
    this.medicalRecordService.getMedicalRecordById(this.recordId).subscribe({
      // usamos any porque el ResponseI no trae status tipado
      next: (record: any) => {
        this.form.patchValue({
          pet_id: record.pet_id ?? record.pet?.id ?? null,
          notes: record.notes ?? '',
          status: record.status ?? 'active'
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando historia clínica:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar la historia clínica'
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
    const data: Partial<MedicalRecordI> = this.form.value;

    this.medicalRecordService.updateMedicalRecord(this.recordId, data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Historia clínica actualizada correctamente'
        });
        setTimeout(() => {
          this.router.navigate(['/medical-records']);
        }, 1000);
      },
      error: (error) => {
        console.error('Error actualizando historia clínica:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar la historia clínica'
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
