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

import { MedicalRecordService } from '../../../../services/core/medical-record';
import { MedicalRecordResponseI } from '../../../../models/core/medical-record';

@Component({
  selector: 'app-show-medical-records',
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
  templateUrl: './show-medical-records.html',
  styleUrl: './show-medical-records.css',
})
export class ShowMedicalRecords implements OnInit, OnDestroy {
  medicalRecords: MedicalRecordResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private medicalRecordService: MedicalRecordService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadMedicalRecords();

    // Suscribirse al estado local del servicio
    this.subscription.add(
      this.medicalRecordService.medicalRecords$.subscribe(records => {
        this.medicalRecords = records;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadMedicalRecords(): void {
    this.loading = true;
    this.subscription.add(
      this.medicalRecordService.getAllMedicalRecords().subscribe({
        next: (records) => {
          this.medicalRecords = records;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando historias clínicas:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las historias clínicas'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(record: MedicalRecordResponseI): void {
    const petName = record.pet?.name ?? `ID ${record.id}`;
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar la historia clínica de ${petName}?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteMedicalRecord(record.id!);
      }
    });
  }

  deleteMedicalRecord(id: number): void {
    this.subscription.add(
      this.medicalRecordService.deleteMedicalRecord(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Historia clínica eliminada correctamente'
          });
        },
        error: (error) => {
          console.error('Error eliminando historia clínica:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la historia clínica'
          });
        }
      })
    );
  }
}
