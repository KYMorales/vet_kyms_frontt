import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { VeterinarianService } from '../../../../services/core/veterinarian';
import { VeterinarianI } from '../../../../models/core/veterinarian';

@Component({
  selector: 'app-update-veterinarians',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-veterinarians.html',
  styleUrl: './update-veterinarians.css',
  providers: [MessageService]
})
export class UpdateVeterinarians implements OnInit {
  form: FormGroup;
  loading = false;
  vetId = 0;

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  private fieldLabels: Record<string, string> = {
    first_name: 'Nombres',
    last_name: 'Apellidos',
    license_id: 'Nº Licencia',
    phone: 'Teléfono',
    email: 'Email',
    status: 'Estado'
  };

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private veterinarianService: VeterinarianService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      first_name: ['', [Validators.required, Validators.minLength(2)]],
      last_name: ['', [Validators.required, Validators.minLength(2)]],
      license_id: ['', [Validators.required, Validators.minLength(3)]],
      phone: [''],
      email: ['', [Validators.email]],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.vetId = parseInt(id, 10);
      this.loadVeterinarian();
    }
  }

  loadVeterinarian(): void {
    this.loading = true;
    this.veterinarianService.getVeterinarianById(this.vetId).subscribe({
      next: (vet: any) => {
        this.form.patchValue({
          first_name: vet.first_name,
          last_name: vet.last_name,
          license_id: vet.license_id,
          phone: vet.phone,
          email: vet.email,
          status: vet.status ?? 'active'
        });
        this.loading = false;
      },
      error: error => {
        console.error('Error cargando veterinario:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar el veterinario'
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
    const vetData: Partial<VeterinarianI> = this.form.value;

    this.veterinarianService.updateVeterinarian(this.vetId, vetData).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Veterinario actualizado correctamente'
        });
        setTimeout(() => {
          this.router.navigate(['/veterinarians']);
        }, 1000);
      },
      error: error => {
        console.error('Error actualizando veterinario:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar el veterinario'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/veterinarians']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.form.controls).forEach(key => {
      this.form.get(key)?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.errors && field?.touched) {
      const label = this.fieldLabels[fieldName] ?? fieldName;
      if (field.errors['required']) return `${label} es requerido`;
      if (field.errors['email']) return 'Email no válido';
      if (field.errors['minlength']) {
        return `${label} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      }
    }
    return '';
  }
}
