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

import { MedicationService } from '../../../../services/treatments/medication';
import { MedicationResponseI } from '../../../../models/treatments/medication';

@Component({
  selector: 'app-show-medications',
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
  templateUrl: './show-medications.html',
  styleUrl: './show-medications.css',
})
export class ShowMedications implements OnInit, OnDestroy {
  medications: MedicationResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private medicationService: MedicationService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadMedications();

    this.subscription.add(
      this.medicationService.medications$.subscribe(meds => {
        this.medications = meds;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadMedications(): void {
    this.loading = true;
    this.subscription.add(
      this.medicationService.getAllMedications().subscribe({
        next: (meds) => {
          this.medications = meds;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando medicamentos:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los medicamentos'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(med: MedicationResponseI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar el medicamento "${med.name}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteMedication(med.id!);
      }
    });
  }

  deleteMedication(id: number): void {
    this.subscription.add(
      this.medicationService.deleteMedication(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Medicamento eliminado correctamente'
          });
        },
        error: (error) => {
          console.error('Error eliminando medicamento:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el medicamento'
          });
        }
      })
    );
  }
}
