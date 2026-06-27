import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { LocalStorageService } from '../../core/services/local-storage.service';
import { RouterLink } from '@angular/router';
import { Matricula } from '../../core/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  totalEstudiantes = 0;
  totalMatriculas = 0;
  tasaAprobacion = 0;
  mejorMateria = '';

  constructor(private storage: LocalStorageService) {}

  ngOnInit(): void {
    this.calculateMetrics();
  }

  calculateMetrics() {
    const matriculas: Matricula[] = this.storage.getMatriculas();
    this.totalEstudiantes = this.storage.getEstudiantes().length;
    this.totalMatriculas = matriculas.length;
    
    if (this.totalMatriculas > 0) {
      const aprobados = matriculas.filter((m: Matricula) => m.estadoAprobatorio === 'Aprobado').length;
      this.tasaAprobacion = (aprobados / this.totalMatriculas) * 100;

      // Calculate best subject
      const subjectStats: Record<string, { total: number, approved: number }> = {};
      matriculas.forEach((m: Matricula) => {
        if (!subjectStats[m.materia.nombre]) {
          subjectStats[m.materia.nombre] = { total: 0, approved: 0 };
        }
        subjectStats[m.materia.nombre].total++;
        if (m.estadoAprobatorio === 'Aprobado') {
          subjectStats[m.materia.nombre].approved++;
        }
      });

      let maxRate = -1;
      let topSub = '-';
      for (const sub of Object.keys(subjectStats)) {
        const stat = subjectStats[sub];
        const rate = stat.approved / stat.total;
        if (rate > maxRate) {
          maxRate = rate;
          topSub = sub;
        }
      }
      this.mejorMateria = topSub;
    }
  }
}
