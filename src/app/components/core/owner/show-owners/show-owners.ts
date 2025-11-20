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

import { OwnerService } from '../../../../services/core/owner';
import { OwnerResponseI } from '../../../../models/core/owner';

@Component({
  selector: 'app-show-owners',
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
  templateUrl: './show-owners.html',
  styleUrl: './show-owners.css',
})
export class ShowOwners implements OnInit, OnDestroy {
  owners: OwnerResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private ownerService: OwnerService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadOwners();

    // Suscribirse a cambios en propietarios
    this.subscription.add(
      this.ownerService.owners$.subscribe(owners => {
        this.owners = owners;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadOwners(): void {
    this.loading = true;
    this.subscription.add(
      this.ownerService.getAllOwners().subscribe({
        next: (owners) => {
          this.owners = owners;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error cargando propietarios:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los propietarios'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(owner: OwnerResponseI): void {
    const fullName = `${owner.first_name} ${owner.last_name}`;
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar al propietario ${fullName}?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteOwner(owner.id!);
      }
    });
  }

  deleteOwner(id: number): void {
    this.subscription.add(
      this.ownerService.deleteOwner(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Propietario eliminado correctamente'
          });
        },
        error: (error) => {
          console.error('Error eliminando propietario:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el propietario'
          });
        }
      })
    );
  }
}
