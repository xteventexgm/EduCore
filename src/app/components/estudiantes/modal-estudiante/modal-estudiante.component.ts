import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { Estudiante } from '../../../core/models';

@Component({
  selector: 'app-modal-estudiante',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatButtonModule, MatInputModule, 
    MatFormFieldModule, MatSelectModule, MatDatepickerModule, MatNativeDateModule, MatDialogModule
  ],
  templateUrl: './modal-estudiante.component.html',
  styleUrl: './modal-estudiante.component.scss'
})
export class ModalEstudianteComponent implements OnInit {
  estudianteForm!: FormGroup;
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private storage: LocalStorageService,
    private dialogRef: MatDialogRef<ModalEstudianteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Estudiante | null
  ) {
    this.isEdit = !!data;
  }

  ngOnInit(): void {
    this.estudianteForm = this.fb.group({
      idEstudiante: [{ value: this.data?.idEstudiante || `E${new Date().getTime().toString().slice(-4)}`, disabled: this.isEdit }, Validators.required],
      cedula: [this.data?.cedula || '', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      nombres: [this.data?.nombres || '', Validators.required],
      apellidos: [this.data?.apellidos || '', Validators.required],
      sexo: [this.data?.sexo || 'M', Validators.required],
      fechaNacimiento: [this.data?.fechaNacimiento ? new Date(this.data.fechaNacimiento + 'T00:00:00') : '', Validators.required]
    });
  }

  save(): void {
    if (this.estudianteForm.valid) {
      const formValue = this.estudianteForm.getRawValue();
      const estudiante: Estudiante = {
        ...formValue,
        fechaNacimiento: formValue.fechaNacimiento instanceof Date ? formValue.fechaNacimiento.toISOString().split('T')[0] : formValue.fechaNacimiento
      };
      this.storage.saveEstudiante(estudiante);
      this.dialogRef.close(true);
    }
  }

  close(): void {
    this.dialogRef.close(false);
  }
}
