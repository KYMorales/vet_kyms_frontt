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

import { VaccineApplicationService } from '../../../../services/treatments/vaccine-application';
import { VaccineApplicationResponseI } from '../../../../models/treatments/vaccine-application';

@Component({
  selector: 'app-show-vaccine-applications',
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
  templateUrl: './show-vaccine-applications.html',
  styleUrl: './show-vaccine-applications.css'
})
export class ShowVaccineApplications implements OnInit, OnDestroy {
  applications: VaccineApplicationResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private vaccineApplicationService: VaccineApplicationService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadApplications();

    this.subscription.add(
      this.vaccineApplicationService.vaccineApplications$.subscribe(data => {
        this.applications = data;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadApplications(): void {
    this.loading = true;
    this.subscription.add(
      this.vaccineApplicationService.getAllVaccineApplications().subscribe({
        next: (data) => {
          this.applications = data;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando aplicaciones de vacuna:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las aplicaciones de vacuna'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(app: VaccineApplicationResponseI): void {
    const petName = app.appointment?.pet?.name ?? 'Mascota';
    const vaccineName = app.vaccine?.name ?? 'Vacuna';
    this.confirmationService.confirm({
      message: `¿Eliminar la aplicación de ${vaccineName} para ${petName}?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => this.delete(app.id!)
    });
  }

  delete(id: number): void {
    this.subscription.add(
      this.vaccineApplicationService.deleteVaccineApplication(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Aplicación de vacuna eliminada correctamente'
          });
        },
        error: (error) => {
          console.error('Error eliminando aplicación de vacuna:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la aplicación de vacuna'
          });
        }
      })
    );
  }
}
