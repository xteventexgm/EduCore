import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { Materia } from '../../../core/models';

@Component({
  selector: 'app-modal-materia',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatInputModule, MatFormFieldModule, MatDialogModule],
  templateUrl: './modal-materia.component.html',
  styleUrl: './modal-materia.component.scss'
})
export class ModalMateriaComponent implements OnInit {
  materiaForm!: FormGroup;
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private storage: LocalStorageService,
    private dialogRef: MatDialogRef<ModalMateriaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Materia | null
  ) {
    this.isEdit = !!data;
  }

  ngOnInit(): void {
    this.materiaForm = this.fb.group({
      codigo: [{ value: this.data?.codigo || `M${new Date().getTime().toString().slice(-3)}`, disabled: this.isEdit }, Validators.required],
      nombre: [this.data?.nombre || '', Validators.required],
      creditos: [this.data?.creditos || '', [Validators.required, Validators.min(1), Validators.max(10)]]
    });
  }

  save(): void {
    if (this.materiaForm.valid) {
      this.storage.saveMateria(this.materiaForm.getRawValue());
      this.dialogRef.close(true);
    }
  }

  close(): void {
    this.dialogRef.close(false);
  }
}
