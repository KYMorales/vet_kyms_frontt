import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PanelMenu } from 'primeng/panelmenu';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [PanelMenu, RouterModule],
  templateUrl: './aside.html',
  styleUrl: './aside.css',
})
export class Aside {
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      // ================= CORE =================
      {
        label: 'Core',
        icon: 'pi pi-fw pi-home',
        items: [
          {
            label: 'Propietarios',
            icon: 'pi pi-fw pi-id-card',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/owners' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/owners/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/owners' },
            ],
          },
          {
            label: 'Veterinarios',
            icon: 'pi pi-fw pi-user',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/veterinarians' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/veterinarians/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/veterinarians' },
            ],
          },
          {
            label: 'Mascotas',
            icon: 'pi pi-fw pi-github',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/pets' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/pets/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/pets' },
            ],
          },
          {
            label: 'Historias clínicas',
            icon: 'pi pi-fw pi-book',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/medical-records' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/medical-records/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/medical-records' },
            ],
          },
        ],
      },

      // ================= CLÍNICA =================
      {
        label: 'Clínica',
        icon: 'pi pi-fw pi-briefcase',
        items: [
          {
            label: 'Citas',
            icon: 'pi pi-fw pi-calendar',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/appointments' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/appointments/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/appointments' },
            ],
          },
          {
            label: 'Procedimientos',
            icon: 'pi pi-fw pi-cog',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/procedures' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/procedures/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/procedures' },
            ],
          },
          {
            label: 'Laboratorios',
            icon: 'pi pi-fw pi-building',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/laboratories' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/laboratories/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/laboratories' },
            ],
          },
        ],
      },

      // ================= TRATAMIENTOS =================
      {
        label: 'Tratamientos',
        icon: 'pi pi-fw pi-heart',
        items: [
          {
            label: 'Vacunas',
            icon: 'pi pi-fw pi-shield',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/vaccines' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/vaccines/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/vaccines' },
            ],
          },
          {
            label: 'Aplicación de vacunas',
            icon: 'pi pi-fw pi-check-square',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/vaccine-applications' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/vaccine-applications/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/vaccine-applications' },
            ],
          },
          {
            label: 'Medicamentos',
            icon: 'pi pi-fw pi-box',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/medications' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/medications/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/medications' },
            ],
          },
          {
            label: 'Prescripciones',
            icon: 'pi pi-fw pi-clipboard',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/prescriptions' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/prescriptions/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/prescriptions' },
            ],
          },
          {
            label: 'Medicamentos por prescripción',
            icon: 'pi pi-fw pi-list',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/prescription-medications' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/prescription-medications/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/prescription-medications' },
            ],
          },
        ],
      },

      // ================= FACTURACIÓN =================
      {
        label: 'Facturación',
        icon: 'pi pi-fw pi-wallet',
        items: [
          {
            label: 'Pagos',
            icon: 'pi pi-fw pi-dollar',
            items: [
              { label: 'Mostrar', icon: 'pi pi-fw pi-list', routerLink: '/payments' },
              { label: 'Crear', icon: 'pi pi-fw pi-plus', routerLink: '/payments/create' },
              { label: 'Actualizar', icon: 'pi pi-fw pi-pencil', routerLink: '/payments' },
            ],
          },
        ],
      },
    ];
  }
}
