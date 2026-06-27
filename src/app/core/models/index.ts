export interface Persona {
  cedula: string;
  nombres: string;
  apellidos: string;
  sexo: string;
  fechaNacimiento: string;
}

export interface Estudiante extends Persona {
  idEstudiante: string;
}

export interface Materia {
  codigo: string;
  nombre: string;
  creditos: number;
}

export interface MatriculaData {
  idMatricula: string;
  estudiante: Estudiante;
  materia: Materia;
  parcial1: number;
  parcial2: number;
  examenRecuperacion: number | null;
}

export class Matricula implements MatriculaData {
  idMatricula: string;
  estudiante: Estudiante;
  materia: Materia;
  parcial1: number;
  parcial2: number;
  examenRecuperacion: number | null;

  constructor(data: MatriculaData) {
    this.idMatricula = data.idMatricula;
    this.estudiante = data.estudiante;
    this.materia = data.materia;
    this.parcial1 = data.parcial1;
    this.parcial2 = data.parcial2;
    this.examenRecuperacion = data.examenRecuperacion;
  }

  get calificacionFinal(): number {
    return (this.parcial1 + this.parcial2) / 2;
  }

  get notaDefinitiva(): number {
    const cf = this.calificacionFinal;
    if (cf >= 7 || cf < 5.5) {
      return cf;
    }
    return (cf * 0.4) + ((this.examenRecuperacion || 0) * 0.6);
  }

  get estadoAprobatorio(): string {
    const cf = this.calificacionFinal;
    if (cf >= 7) return 'Aprobado';
    if (cf < 5.5) return 'Reprobado';
    const nd = this.notaDefinitiva;
    return nd >= 7 ? 'Aprobado' : 'Reprobado';
  }
}
