import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { ProcedureService } from '../../../../services/clinical/procedure';
import { AppointmentService } from '../../../../services/clinical/appointment';

import { ProcedureI } from '../../../../models/clinical/procedure';
import { AppointmentResponseI } from '../../../../models/clinical/appointment';

@Component({
  selector: 'app-update-procedures',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule
  ],
  templateUrl: './update-procedures.html',
  styleUrl: './update-procedures.css',
  providers: [MessageService]
})
export class UpdateProcedures implements OnInit {
  form!: FormGroup;
  loading = false;
  procedureId!: number;

  appointments: AppointmentResponseI[] = [];
  appointmentOptions: { label: string; value: number }[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private procedureService: ProcedureService,
    private appointmentService: AppointmentService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.procedureId = Number(this.route.snapshot.paramMap.get('id'));

    this.form = this.fb.group({
      appointment_id: [null, Validators.required],
      name: ['', Validators.required],
      description: [''],
      status: ['active', Validators.required]
    });

    this.loadAppointments();
    this.loadProcedure();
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

  loadProcedure(): void {
    this.procedureService.getProcedureById(this.procedureId).subscribe({
      next: (p) => this.form.patchValue({
        appointment_id: p.appointment_id,
        name: p.name,
        description: p.description,
      })
    });
  }

  submit(): void {
    if (this.form.invalid) return;

    this.loading = true;
    const data: ProcedureI = this.form.value;

    this.procedureService.updateProcedure(this.procedureId, data).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Actualizado',
          detail: 'Procedimiento actualizado correctamente'
        });

        setTimeout(() => this.router.navigate(['/procedures']), 800);
      },
      error: () => {
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar'
        });
      }
    });
  }
}
