import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { Tooltip } from 'primeng/tooltip';
import { MessageService, ConfirmationService } from 'primeng/api';
import { Subscription } from 'rxjs';

import { ProcedureService } from '../../../../services/clinical/procedure';
import { ProcedureResponseI } from '../../../../models/clinical/procedure';

@Component({
  selector: 'app-show-procedures',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    Button,
    ConfirmDialog,
    Toast,
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './show-procedures.html',
  styleUrl: './show-procedures.css'
})
export class ShowProcedures implements OnInit, OnDestroy {
  procedures: ProcedureResponseI[] = [];
  loading = false;
  subscription = new Subscription();

  constructor(
    private procedureService: ProcedureService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadProcedures();
    this.subscription.add(
      this.procedureService.procedures$.subscribe(data => (this.procedures = data))
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadProcedures(): void {
    this.loading = true;
    this.subscription.add(
      this.procedureService.getAllProcedures().subscribe({
        next: (data) => {
          this.procedures = data;
          this.loading = false;
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los procedimientos'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(proc: ProcedureResponseI): void {
    this.confirmationService.confirm({
      message: `¿Eliminar el procedimiento "${proc.name}"?`,
      header: 'Confirmar',
      acceptLabel: 'Eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => this.delete(proc.id!)
    });
  }

  delete(id: number): void {
    this.subscription.add(
      this.procedureService.deleteProcedure(id).subscribe({
        next: () =>
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Procedimiento eliminado'
          }),
        error: () =>
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar'
          })
      })
    );
  }
}
