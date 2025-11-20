// components/treatments/prescription-medication/update-prescription-medications/update-prescription-medications.ts
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { PrescriptionMedicationService } from '../../../../services/treatments/prescription-medication';
import { PrescriptionService } from '../../../../services/treatments/prescription';
import { MedicationService } from '../../../../services/treatments/medication';

import { PrescriptionMedicationI, PrescriptionMedicationResponseI } from '../../../../models/treatments/prescription-medication';
import { PrescriptionResponseI } from '../../../../models/treatments/prescription';
import { MedicationResponseI } from '../../../../models/treatments/medication';

@Component({
  selector: 'app-update-prescription-medications',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule
  ],
  templateUrl: './update-prescription-medications.html',
  styleUrl: './update-prescription-medications.css',
  providers: [MessageService]
})
export class UpdatePrescriptionMedications implements OnInit {
  form: FormGroup;
  loading = false;
  itemId = 0;

  prescriptions: PrescriptionResponseI[] = [];
  prescriptionOptions: { label: string; value: number }[] = [];

  medications: MedicationResponseI[] = [];
  medicationOptions: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private pmService: PrescriptionMedicationService,
    private prescriptionService: PrescriptionService,
    private medicationService: MedicationService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      prescription_id: [null, Validators.required],
      medication_id: [null, Validators.required],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.itemId = parseInt(id, 10);
    }

    this.loadPrescriptions();
    this.loadMedications();
    if (this.itemId) {
      this.loadItem();
    }
  }

  loadPrescriptions(): void {
    this.prescriptionService.getAllPrescriptions().subscribe({
      next: (data) => {
        this.prescriptions = data;
        this.prescriptionOptions = data
          .filter(p => p.id != null)
          .map(p => ({
            label: `${p.pet?.name ?? 'Mascota'} - Receta #${p.id}`,
            value: p.id as number
          }));
      },
      error: (error) => {
        console.error('Error cargando recetas:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las recetas'
        });
      }
    });
  }

  loadMedications(): void {
    this.medicationService.getAllMedications().subscribe({
      next: (data) => {
        this.medications = data;
        this.medicationOptions = data
          .filter(m => m.id != null)
          .map(m => ({
            label: m.name,
            value: m.id as number
          }));
      },
      error: (error) => {
        console.error('Error cargando medicamentos:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los medicamentos'
        });
      }
    });
  }

  loadItem(): void {
    this.loading = true;
    this.pmService.getPrescriptionMedicationById(this.itemId).subscribe({
      next: (item: PrescriptionMedicationResponseI) => {
        this.form.patchValue({
          prescription_id: item.prescription?.id ?? null,
          medication_id: item.medication?.id ?? null,
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando relación:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar la relación'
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
    const data: Partial<PrescriptionMedicationI> = this.form.value;

    this.pmService.updatePrescriptionMedication(this.itemId, data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Relación actualizada correctamente'
        });
        setTimeout(() => this.router.navigate(['/prescription-medications']), 1000);
      },
      error: (error) => {
        console.error('Error actualizando relación:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar la relación'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/prescription-medications']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.form.controls).forEach(key => {
      this.form.get(key)?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    const control = this.form.get(fieldName);
    if (control?.errors && control?.touched) {
      if (control.errors['required']) {
        return 'Este campo es obligatorio';
      }
    }
    return '';
  }
}
