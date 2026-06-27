import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent) 
  },
  { 
    path: 'estudiantes', 
    loadComponent: () => import('./components/estudiantes/listado-estudiantes/listado-estudiantes.component').then(m => m.ListadoEstudiantesComponent) 
  },
  { 
    path: 'materias', 
    loadComponent: () => import('./components/materias/listado-materias/listado-materias.component').then(m => m.ListadoMateriasComponent) 
  },
  { 
    path: 'matriculas', 
    loadComponent: () => import('./components/matriculas/listado/listado.component').then(m => m.ListadoComponent) 
  },
  { 
    path: 'reportes', 
    loadComponent: () => import('./components/reportes/reportes.component').then(m => m.ReportesComponent) 
  }
];
