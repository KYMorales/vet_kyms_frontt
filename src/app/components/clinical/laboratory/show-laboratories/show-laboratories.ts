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

import { LaboratoryService } from '../../../../services/clinical/laboratory';
import { LaboratoryResponseI } from '../../../../models/clinical/laboratory';

@Component({
  selector: 'app-show-laboratories',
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
  templateUrl: './show-laboratories.html',
  styleUrl: './show-laboratories.css',
})
export class ShowLaboratories implements OnInit, OnDestroy {
  laboratories: LaboratoryResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private laboratoryService: LaboratoryService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadLaboratories();

    this.subscription.add(
      this.laboratoryService.laboratories$.subscribe(labs => {
        this.laboratories = labs;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadLaboratories(): void {
    this.loading = true;
    this.subscription.add(
      this.laboratoryService.getAllLaboratories().subscribe({
        next: (labs) => {
          this.laboratories = labs;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando estudios de laboratorio:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los estudios de laboratorio'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(lab: LaboratoryResponseI): void {
    const petName = lab.appointment?.pet?.name ?? 'Mascota desconocida';
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar el estudio "${lab.test_name}" de ${petName}?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteLaboratory(lab.id!);
      }
    });
  }

  deleteLaboratory(id: number): void {
    this.subscription.add(
      this.laboratoryService.deleteLaboratory(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Estudio de laboratorio eliminado correctamente'
          });
        },
        error: (error) => {
          console.error('Error eliminando estudio de laboratorio:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el estudio de laboratorio'
          });
        }
      })
    );
  }
}
