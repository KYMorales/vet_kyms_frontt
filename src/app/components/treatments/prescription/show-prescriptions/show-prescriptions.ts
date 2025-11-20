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

import { PrescriptionService } from '../../../../services/treatments/prescription';
import { PrescriptionResponseI } from '../../../../models/treatments/prescription';

@Component({
  selector: 'app-show-prescriptions',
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
  templateUrl: './show-prescriptions.html',
  styleUrl: './show-prescriptions.css'
})
export class ShowPrescriptions implements OnInit, OnDestroy {
  prescriptions: PrescriptionResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private prescriptionService: PrescriptionService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadPrescriptions();

    this.subscription.add(
      this.prescriptionService.prescriptions$.subscribe(pres => {
        this.prescriptions = pres;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadPrescriptions(): void {
    this.loading = true;
    this.subscription.add(
      this.prescriptionService.getAllPrescriptions().subscribe({
        next: (pres) => {
          this.prescriptions = pres;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando recetas:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las recetas'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(pres: PrescriptionResponseI): void {
    const petName = pres.pet?.name ?? `ID ${pres.pet_id}`;
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar la receta de ${petName}?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => this.deletePrescription(pres.id!)
    });
  }

  deletePrescription(id: number): void {
    this.subscription.add(
      this.prescriptionService.deletePrescription(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Receta eliminada correctamente'
          });
        },
        error: (error) => {
          console.error('Error eliminando receta:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la receta'
          });
        }
      })
    );
  }
}
