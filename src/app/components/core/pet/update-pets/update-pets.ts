import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { PetService } from '../../../../services/core/pet';
import { OwnerService } from '../../../../services/core/owner';

import { PetI } from '../../../../models/core/pet';
import { OwnerResponseI } from '../../../../models/core/owner';

@Component({
  selector: 'app-update-pets',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-pets.html',
  styleUrl: './update-pets.css',
  providers: [MessageService]
})
export class UpdatePets implements OnInit {
  form: FormGroup;
  loading = false;
  petId = 0;

  owners: OwnerResponseI[] = [];
  ownerOptions: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  sexOptions = [
    { label: 'Macho', value: 'Macho' },
    { label: 'Hembra', value: 'Hembra' },
    { label: 'Otro', value: 'Otro' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private petService: PetService,
    private ownerService: OwnerService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      species: ['', [Validators.required, Validators.minLength(2)]],
      breed: [''],
      sex: [''],
      birth_date: [''],
      owner_id: [null, Validators.required],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.petId = parseInt(id, 10);
    }

    this.loadOwners();
    if (this.petId) {
      this.loadPet();
    }
  }

  loadOwners(): void {
    this.ownerService.getAllOwners().subscribe({
      next: owners => {
        this.owners = owners;
        this.ownerOptions = owners
          .filter(o => o.id !== undefined && o.id !== null)
          .map(o => ({
            label: `${o.first_name} ${o.last_name}`,
            value: o.id as number
          }));
      },
      error: err => {
        console.error('Error cargando propietarios:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los propietarios'
        });
      }
    });
  }

  loadPet(): void {
    this.loading = true;
    this.petService.getPetById(this.petId).subscribe({
      next: (pet: any) => {
        this.form.patchValue({
          name: pet.name,
          species: pet.species,
          breed: pet.breed,
          sex: pet.sex,
          birth_date: pet.birth_date,
          owner_id: pet.owner_id ?? pet.owner?.id ?? null,
          status: pet.status ?? 'active'
        });
        this.loading = false;
      },
      error: error => {
        console.error('Error cargando mascota:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar la mascota'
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
    const petData: Partial<PetI> = this.form.value;

    this.petService.updatePet(this.petId, petData).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Mascota actualizada correctamente'
        });
        setTimeout(() => this.router.navigate(['/pets']), 1000);
      },
      error: error => {
        console.error('Error actualizando mascota:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al actualizar la mascota'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/pets']);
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
