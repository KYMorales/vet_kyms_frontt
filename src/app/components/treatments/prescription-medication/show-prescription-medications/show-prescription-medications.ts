// components/treatments/prescription-medication/show-prescription-medications/show-prescription-medications.ts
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

import { PrescriptionMedicationService } from '../../../../services/treatments/prescription-medication';
import { PrescriptionMedicationResponseI } from '../../../../models/treatments/prescription-medication';

@Component({
  selector: 'app-show-prescription-medications',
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
  templateUrl: './show-prescription-medications.html',
  styleUrl: './show-prescription-medications.css',
})
export class ShowPrescriptionMedications implements OnInit, OnDestroy {
  items: PrescriptionMedicationResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private pmService: PrescriptionMedicationService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadItems();

    this.subscription.add(
      this.pmService.prescriptionMedications$.subscribe(data => {
        this.items = data;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadItems(): void {
    this.loading = true;
    this.subscription.add(
      this.pmService.getAllPrescriptionMedications().subscribe({
        next: (data) => {
          this.items = data;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando relaciones receta-medicamento:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las relaciones receta-medicamento'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(item: PrescriptionMedicationResponseI): void {
    const petName = item.prescription?.pet?.name ?? 'Mascota';
    const medName = item.medication?.name ?? 'Medicamento';
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar la relación de ${petName} con ${medName}?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => this.delete(item.id!)
    });
  }

  delete(id: number): void {
    this.subscription.add(
      this.pmService.deletePrescriptionMedication(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Relación eliminada correctamente'
          });
        },
        error: (error) => {
          console.error('Error eliminando relación:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la relación'
          });
        }
      })
    );
  }
}
