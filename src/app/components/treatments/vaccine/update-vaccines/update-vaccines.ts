import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { VaccineService } from '../../../../services/treatments/vaccine';
import { VaccineI } from '../../../../models/treatments/vaccine';

@Component({
  selector: 'app-update-vaccines',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, Select, ToastModule],
  templateUrl: './update-vaccines.html',
  styleUrl: './update-vaccines.css',
  providers: [MessageService]
})
export class UpdateVaccines implements OnInit {
  form: FormGroup;
  loading = false;
  vaccineId = 0;

  statusOptions = [
    { label: 'Activo', value: 'active' },
    { label: 'Inactivo', value: 'inactive' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private vaccineService: VaccineService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.vaccineId = parseInt(id);
      this.loadVaccine();
    }
  }

  loadVaccine(): void {
    this.loading = true;
    this.vaccineService.getVaccineById(this.vaccineId).subscribe({
      next: (vaccine) => {
        this.form.patchValue(vaccine);
        this.loading = false;
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la vacuna'
        });
        this.loading = false;
      }
    });
  }

  submit(): void {
    if (!this.form.valid) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Por favor complete los campos requeridos'
      });
      return;
    }

    this.loading = true;
    const data: Partial<VaccineI> = this.form.value;

    this.vaccineService.updateVaccine(this.vaccineId, data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Vacuna actualizada correctamente'
        });
        setTimeout(() => this.router.navigate(['/vaccines']), 800);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar la vacuna'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/vaccines']);
  }
}
