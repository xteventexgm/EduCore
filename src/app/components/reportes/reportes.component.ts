import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { LocalStorageService } from '../../core/services/local-storage.service';
import { Matricula, Materia } from '../../core/models';

interface ReporteGeneral {
  estado: string;
  cantidad: number;
  porcentaje: number;
}

interface ReporteMateria {
  materia: string;
  aprobados: number;
  reprobados: number;
  porcentajeAprobacion: number;
  porcentajeReprobacion: number;
}

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  templateUrl: './reportes.component.html',
  styleUrl: './reportes.component.scss'
})
export class ReportesComponent implements OnInit {
  reporteGeneral: ReporteGeneral[] = [];
  reporteMaterias: ReporteMateria[] = [];
  
  displayedColumnsGeneral: string[] = ['estado', 'cantidad', 'porcentaje', 'visual'];
  displayedColumnsMaterias: string[] = ['materia', 'aprobados', 'reprobados', 'porcA', 'porcR'];

  constructor(private storageService: LocalStorageService) {}

  ngOnInit(): void {
    this.generarReportes();
  }

  generarReportes(): void {
    const matriculas = this.storageService.getMatriculas();
    const materias = this.storageService.getMaterias();
    const total = matriculas.length;

    if (total === 0) return;

    let aprobados = 0;
    let reprobados = 0;

    matriculas.forEach(m => {
      if (m.estadoAprobatorio === 'Aprobado') aprobados++;
      else reprobados++;
    });

    this.reporteGeneral = [
      { estado: 'Aprobado', cantidad: aprobados, porcentaje: (aprobados/total)*100 },
      { estado: 'Reprobado', cantidad: reprobados, porcentaje: (reprobados/total)*100 },
      { estado: 'Total', cantidad: total, porcentaje: 100 }
    ];

    this.reporteMaterias = materias.map(mat => {
      const matMatriculas = matriculas.filter(m => m.materia.codigo === mat.codigo);
      const mTotal = matMatriculas.length;
      if (mTotal === 0) {
        return {
          materia: mat.nombre,
          aprobados: 0,
          reprobados: 0,
          porcentajeAprobacion: 0,
          porcentajeReprobacion: 0
        };
      }

      let mAprobados = 0;
      let mReprobados = 0;
      matMatriculas.forEach(m => {
        if (m.estadoAprobatorio === 'Aprobado') mAprobados++;
        else mReprobados++;
      });

      return {
        materia: mat.nombre,
        aprobados: mAprobados,
        reprobados: mReprobados,
        porcentajeAprobacion: (mAprobados/mTotal)*100,
        porcentajeReprobacion: (mReprobados/mTotal)*100
      };
    });
  }
}
