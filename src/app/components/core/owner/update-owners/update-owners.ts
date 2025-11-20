import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { OwnerService } from '../../../../services/core/owner';
import { OwnerI } from '../../../../models/core/owner';

@Component({
  selector: 'app-update-owners',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-owners.html',
  styleUrl: './update-owners.css',
  providers: [MessageService]
})
export class UpdateOwners implements OnInit {
  form: FormGroup;
  loading = false;
  ownerId = 0;

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  private fieldLabels: Record<string, string> = {
    first_name: 'Nombres',
    last_name: 'Apellidos',
    phone: 'Teléfono',
    email: 'Email',
    address: 'Dirección',
    status: 'Estado'
  };

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private ownerService: OwnerService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      first_name: ['', [Validators.required, Validators.minLength(2)]],
      last_name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{7,15}$/)]],
      email: ['', [Validators.email]],             // opcional
      address: ['', [Validators.minLength(5)]],    // opcional
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.ownerId = parseInt(id, 10);
      this.loadOwner();
    }
  }

  loadOwner(): void {
    this.loading = true;
    this.ownerService.getOwnerById(this.ownerId).subscribe({
      next: (owner: any) => {
        // El ResponseI no tiene status tipado, así que usamos any aquí
        this.form.patchValue({
          first_name: owner.first_name,
          last_name: owner.last_name,
          phone: owner.phone,
          email: owner.email,
          address: owner.address,
          status: owner.status ?? 'active'
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Error cargando propietario:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar el propietario'
        });
        this.loading = false;
      }
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      const ownerData: Partial<OwnerI> = this.form.value;

      this.ownerService.updateOwner(this.ownerId, ownerData).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Propietario actualizado correctamente'
          });
          setTimeout(() => {
            this.router.navigate(['/owners']);
          }, 1000);
        },
        error: (error) => {
          console.error('Error actualizando propietario:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al actualizar el propietario'
          });
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor complete todos los campos requeridos'
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/owners']);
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
      if (field.errors['pattern']) return 'Formato no válido';
    }
    return '';
  }
}
