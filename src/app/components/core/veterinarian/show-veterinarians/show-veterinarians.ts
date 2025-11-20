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

import { VeterinarianService } from '../../../../services/core/veterinarian';
import { VeterinarianResponseI } from '../../../../models/core/veterinarian';

@Component({
  selector: 'app-show-veterinarians',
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
  templateUrl: './show-veterinarians.html',
  styleUrl: './show-veterinarians.css',
})
export class ShowVeterinarians implements OnInit, OnDestroy {
  veterinarians: VeterinarianResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private veterinarianService: VeterinarianService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadVeterinarians();

    this.subscription.add(
      this.veterinarianService.veterinarians$.subscribe(vets => {
        this.veterinarians = vets;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadVeterinarians(): void {
    this.loading = true;
    this.subscription.add(
      this.veterinarianService.getAllVeterinarians().subscribe({
        next: vets => {
          this.veterinarians = vets;
          this.loading = false;
        },
        error: err => {
          console.error('Error cargando veterinarios:', err);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar los veterinarios'
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(vet: VeterinarianResponseI): void {
    const fullName = `Dr. ${vet.first_name} ${vet.last_name}`;
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar al veterinario ${fullName}?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deleteVeterinarian(vet.id!);
      }
    });
  }

  deleteVeterinarian(id: number): void {
    this.subscription.add(
      this.veterinarianService.deleteVeterinarian(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Veterinario eliminado correctamente'
          });
        },
        error: err => {
          console.error('Error eliminando veterinario:', err);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar el veterinario'
          });
        }
      })
    );
  }
}
