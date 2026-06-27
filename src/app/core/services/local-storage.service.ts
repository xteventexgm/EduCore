import { Injectable } from '@angular/core';
import { Estudiante, Materia, Matricula, MatriculaData } from '../models';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  constructor() {
    this.initMockData();
  }

  private initMockData() {
    if (!localStorage.getItem('sys_estudiantes')) {
      const mockEstudiantes: Estudiante[] = [
        { idEstudiante: 'E01', cedula: '1111111111', nombres: 'Juan', apellidos: 'Castro', sexo: 'M', fechaNacimiento: '2000-01-01' },
        { idEstudiante: 'E02', cedula: '2222222222', nombres: 'Maria', apellidos: 'Perez', sexo: 'F', fechaNacimiento: '2001-02-02' },
        { idEstudiante: 'E03', cedula: '3333333333', nombres: 'Bruno', apellidos: 'Diaz', sexo: 'M', fechaNacimiento: '1999-03-03' },
        { idEstudiante: 'E04', cedula: '4444444444', nombres: 'Lia', apellidos: 'Pinta', sexo: 'F', fechaNacimiento: '2002-04-04' },
        { idEstudiante: 'E05', cedula: '5555555555', nombres: 'Carlos', apellidos: 'Bravo', sexo: 'M', fechaNacimiento: '2000-05-05' }
      ];
      localStorage.setItem('sys_estudiantes', JSON.stringify(mockEstudiantes));
    }

    if (!localStorage.getItem('sys_materias')) {
      const mockMaterias: Materia[] = [
        { codigo: 'M01', nombre: 'POO', creditos: 4 },
        { codigo: 'M02', nombre: 'PM', creditos: 4 },
        { codigo: 'M03', nombre: 'Fisica', creditos: 3 },
        { codigo: 'M04', nombre: 'Matematica', creditos: 5 },
        { codigo: 'M05', nombre: 'Base datos', creditos: 4 }
      ];
      localStorage.setItem('sys_materias', JSON.stringify(mockMaterias));
    }

    if (!localStorage.getItem('sys_matriculas')) {
      localStorage.setItem('sys_matriculas', JSON.stringify([]));
    }
  }

  getEstudiantes(): Estudiante[] {
    return JSON.parse(localStorage.getItem('sys_estudiantes') || '[]');
  }

  getMaterias(): Materia[] {
    return JSON.parse(localStorage.getItem('sys_materias') || '[]');
  }

  getMatriculas(): Matricula[] {
    const data: MatriculaData[] = JSON.parse(localStorage.getItem('sys_matriculas') || '[]');
    return data.map(m => new Matricula(m));
  }

  saveMatricula(matriculaData: MatriculaData): void {
    const matriculas = this.getMatriculas();
    // Validate duplicates
    const index = matriculas.findIndex(m => m.idMatricula === matriculaData.idMatricula);
    if (index > -1) {
      matriculas[index] = new Matricula(matriculaData);
    } else {
      matriculas.push(new Matricula(matriculaData));
    }
    localStorage.setItem('sys_matriculas', JSON.stringify(matriculas));
  }

  deleteMatricula(idMatricula: string): void {
    const matriculas = this.getMatriculas();
    const filtered = matriculas.filter(m => m.idMatricula !== idMatricula);
    localStorage.setItem('sys_matriculas', JSON.stringify(filtered));
  }

  // --- CRUD Estudiantes ---
  saveEstudiante(estudiante: Estudiante): void {
    const estudiantes = this.getEstudiantes();
    const index = estudiantes.findIndex(e => e.idEstudiante === estudiante.idEstudiante);
    if (index > -1) {
      estudiantes[index] = estudiante;
    } else {
      estudiantes.push(estudiante);
    }
    localStorage.setItem('sys_estudiantes', JSON.stringify(estudiantes));
  }

  deleteEstudiante(idEstudiante: string): void {
    const matriculas = this.getMatriculas();
    if (matriculas.some(m => m.estudiante.idEstudiante === idEstudiante)) {
      throw new Error('No se puede eliminar el estudiante porque tiene matrículas activas.');
    }
    const estudiantes = this.getEstudiantes();
    const filtered = estudiantes.filter(e => e.idEstudiante !== idEstudiante);
    localStorage.setItem('sys_estudiantes', JSON.stringify(filtered));
  }

  // --- CRUD Materias ---
  saveMateria(materia: Materia): void {
    const materias = this.getMaterias();
    const index = materias.findIndex(m => m.codigo === materia.codigo);
    if (index > -1) {
      materias[index] = materia;
    } else {
      materias.push(materia);
    }
    localStorage.setItem('sys_materias', JSON.stringify(materias));
  }

  deleteMateria(codigo: string): void {
    const matriculas = this.getMatriculas();
    if (matriculas.some(m => m.materia.codigo === codigo)) {
      throw new Error('No se puede eliminar la materia porque existen matrículas asociadas.');
    }
    const materias = this.getMaterias();
    const filtered = materias.filter(m => m.codigo !== codigo);
    localStorage.setItem('sys_materias', JSON.stringify(filtered));
  }
}
