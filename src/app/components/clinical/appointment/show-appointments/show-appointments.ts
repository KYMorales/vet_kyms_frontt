import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { Tooltip } from 'primeng/tooltip';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';

import { AppointmentService } from '../../../../services/clinical/appointment';
import { AppointmentResponseI } from '../../../../models/clinical/appointment';

@Component({
  selector: 'app-show-appointments',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    Button,
    ConfirmDialog,
    Toast,
    Tooltip
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './show-appointments.html',
  styleUrl: './show-appointments.css',
})
export class ShowAppointments implements OnInit, OnDestroy {
  appointments: AppointmentResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private appointmentService: AppointmentService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadAppointments();

    this.subscription.add(
      this.appointmentService.appointments$.subscribe(apps => {
        this.appointments = apps;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadAppointments(): void {
    this.loading = true;
    this.subscription.add(
      this.appointmentService.getAllAppointments().subscribe({
        next: (apps) => {
          this.appointments = apps;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando citas:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las citas'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(appointment: AppointmentResponseI): void {
    const petName = appointment.pet?.name ?? `ID ${appointment.pet_id}`;
    const vetName = appointment.veterinarian
      ? `Dr. ${appointment.veterinarian.first_name} ${appointment.veterinarian.last_name}`
      : '';
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar la cita de ${petName} ${vetName ? 'con ' + vetName : ''}?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteAppointment(appointment.id!);
      }
    });
  }

  deleteAppointment(id: number): void {
    this.subscription.add(
      this.appointmentService.deleteAppointment(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Cita eliminada correctamente'
          });
        },
        error: (error) => {
          console.error('Error eliminando cita:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la cita'
          });
        }
      })
    );
  }
}
