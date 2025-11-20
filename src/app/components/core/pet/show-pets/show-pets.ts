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

import { PetService } from '../../../../services/core/pet';
import { PetResponseI } from '../../../../models/core/pet';

@Component({
  selector: 'app-show-pets',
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
  templateUrl: './show-pets.html',
  styleUrl: './show-pets.css',
})
export class ShowPets implements OnInit, OnDestroy {
  pets: PetResponseI[] = [];
  loading = false;
  private subscription = new Subscription();

  constructor(
    private petService: PetService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadPets();

    this.subscription.add(
      this.petService.pets$.subscribe(pets => {
        this.pets = pets;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadPets(): void {
    this.loading = true;
    this.subscription.add(
      this.petService.getAllPets().subscribe({
        next: pets => {
          this.pets = pets;
          this.loading = false;
        },
        error: error => {
          console.error('Error cargando mascotas:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudieron cargar las mascotas',
          });
          this.loading = false;
        }
      })
    );
  }

  confirmDelete(pet: PetResponseI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de que desea eliminar a la mascota ${pet.name}?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.deletePet(pet.id!);
      }
    });
  }

  deletePet(id: number): void {
    this.subscription.add(
      this.petService.deletePet(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Mascota eliminada correctamente',
          });
        },
        error: error => {
          console.error('Error eliminando mascota:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo eliminar la mascota',
          });
        }
      })
    );
  }
}
