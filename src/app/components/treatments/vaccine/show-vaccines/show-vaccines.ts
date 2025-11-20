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

import { VaccineService } from '../../../../services/treatments/vaccine';
import { VaccineResponseI } from '../../../../models/treatments/vaccine';

@Component({
  selector: 'app-show-vaccines',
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
  templateUrl: './show-vaccines.html',
  styleUrl: './show-vaccines.css'
})
export class ShowVaccines implements OnInit, OnDestroy {
  vaccines: VaccineResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private vaccineService: VaccineService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadVaccines();

    this.subscription.add(
      this.vaccineService.vaccines$.subscribe(data => {
        this.vaccines = data;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadVaccines(): void {
    this.loading = true;
    this.subscription.add(
      this.vaccineService.getAllVaccines().subscribe({
        next: (data) => {
          this.vaccines = data;
          this.loading = false;
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las vacunas'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(vaccine: VaccineResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar la vacuna "${vaccine.name}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => this.deleteVaccine(vaccine.id!)
    });
  }

  deleteVaccine(id: number): void {
    this.subscription.add(
      this.vaccineService.deleteVaccine(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Vacuna eliminada correctamente'
          });
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la vacuna'
          });
        }
      })
    );
  }
}
