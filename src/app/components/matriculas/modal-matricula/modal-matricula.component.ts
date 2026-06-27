import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { Estudiante, Materia, Matricula, MatriculaData } from '../../../core/models';

@Component({
  selector: 'app-modal-matricula',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './modal-matricula.component.html',
  styleUrl: './modal-matricula.component.scss'
})
export class ModalMatriculaComponent implements OnInit {
  form: FormGroup;
  estudiantes: Estudiante[] = [];
  materias: Materia[] = [];
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private storageService: LocalStorageService,
    private dialogRef: MatDialogRef<ModalMatriculaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Matricula | null
  ) {
    this.isEdit = !!data;
    
    this.form = this.fb.group({
      idMatricula: [data ? data.idMatricula : this.generateId()],
      estudianteId: [{ value: data?.estudiante.idEstudiante, disabled: this.isEdit }, Validators.required],
      materiaId: [{ value: data?.materia.codigo, disabled: this.isEdit }, Validators.required],
      parcial1: [data?.parcial1 || 0, [Validators.required, Validators.min(0), Validators.max(10)]],
      parcial2: [data?.parcial2 || 0, [Validators.required, Validators.min(0), Validators.max(10)]],
      examenRecuperacion: [data?.examenRecuperacion]
    });
  }

  ngOnInit(): void {
    this.estudiantes = this.storageService.getEstudiantes();
    this.materias = this.storageService.getMaterias();
  }

  generateId(): string {
    return 'MAT-' + Math.random().toString(36).substring(2, 9).toUpperCase();
  }

  save(): void {
    if (this.form.invalid) return;

    const val = this.form.getRawValue();
    
    if (!this.isEdit) {
      // Validate duplicates
      const matriculas = this.storageService.getMatriculas();
      const duplicate = matriculas.find(m => m.estudiante.idEstudiante === val.estudianteId && m.materia.codigo === val.materiaId);
      if (duplicate) {
        alert('Error: El estudiante ya se encuentra matriculado en esta materia.');
        return;
      }
    }

    const selectedEstudiante = this.estudiantes.find(e => e.idEstudiante === val.estudianteId)!;
    const selectedMateria = this.materias.find(m => m.codigo === val.materiaId)!;

    const matriculaData: MatriculaData = {
      idMatricula: val.idMatricula,
      estudiante: selectedEstudiante,
      materia: selectedMateria,
      parcial1: Number(val.parcial1),
      parcial2: Number(val.parcial2),
      examenRecuperacion: val.examenRecuperacion !== null && val.examenRecuperacion !== '' && val.examenRecuperacion !== undefined ? Number(val.examenRecuperacion) : null
    };

    this.storageService.saveMatricula(matriculaData);
    this.dialogRef.close(true);
  }
}
