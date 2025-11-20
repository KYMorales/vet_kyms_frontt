import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { ProcedureService } from '../../../../services/clinical/procedure';
import { AppointmentService } from '../../../../services/clinical/appointment';
import { AppointmentResponseI } from '../../../../models/clinical/appointment';
import { ProcedureI } from '../../../../models/clinical/procedure';

@Component({
  selector: 'app-create-procedures',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule
  ],
  templateUrl: './create-procedures.html',
  styleUrl: './create-procedures.css',
  providers: [MessageService]
})
export class CreateProcedures implements OnInit {
  form: FormGroup;
  loading = false;

  appointments: AppointmentResponseI[] = [];
  appointmentOptions: { label: string; value: number }[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private procedureService: ProcedureService,
    private appointmentService: AppointmentService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      appointment_id: [null, Validators.required],
      name: ['', Validators.required],
      description: [''],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.appointmentService.getAllAppointments().subscribe({
      next: (data) => {
        this.appointments = data;

        this.appointmentOptions = data.map(a => ({
          label: `${a.pet?.name} - ${a.veterinarian?.first_name}`,
          value: a.id
        }));
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      Object.values(this.form.controls).forEach(c => c.markAsTouched());
      return;
    }
    this.loading = true;

    const data: ProcedureI = this.form.value;

    this.procedureService.createProcedure(data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Registrado',
          detail: 'Procedimiento creado correctamente'
        });

        setTimeout(() => this.router.navigate(['/procedures']), 1000);
      },
      error: () => {
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo registrar'
        });
      }
    });
  }
}
