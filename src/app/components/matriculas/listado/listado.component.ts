import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { Matricula } from '../../../core/models';
import { ModalMatriculaComponent } from '../modal-matricula/modal-matricula.component';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatSnackBarModule, MatFormFieldModule, MatInputModule],
  templateUrl: './listado.component.html',
  styleUrl: './listado.component.scss'
})
export class ListadoComponent implements OnInit {
  displayedColumns: string[] = ['estudiante', 'materia', 'p1', 'p2', 'cf', 'er', 'nd', 'estado', 'acciones'];
  dataSource: MatTableDataSource<Matricula>;

  constructor(
    private storageService: LocalStorageService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.dataSource = new MatTableDataSource<Matricula>();
  }

  ngOnInit(): void {
    this.dataSource.filterPredicate = (data: Matricula, filter: string) => {
      const dataStr = `${data.estudiante.nombres} ${data.estudiante.apellidos} ${data.estudiante.cedula} ${data.materia.nombre}`.toLowerCase();
      return dataStr.indexOf(filter) !== -1;
    };
    this.loadMatriculas();
  }

  loadMatriculas(): void {
    this.dataSource.data = this.storageService.getMatriculas();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  openDialog(matricula?: Matricula): void {
    const dialogRef = this.dialog.open(ModalMatriculaComponent, {
      width: '500px',
      data: matricula ? { ...matricula } : null,
      panelClass: 'glass-dialog'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadMatriculas();
        this.snackBar.open('Matrícula guardada exitosamente', 'Cerrar', { duration: 3000 });
      }
    });
  }

  deleteMatricula(id: string): void {
    if(confirm('¿Está seguro de eliminar esta matrícula?')) {
      this.storageService.deleteMatricula(id);
      this.loadMatriculas();
      this.snackBar.open('Matrícula eliminada', 'Cerrar', { duration: 3000 });
    }
  }
}
