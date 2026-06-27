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
import { Estudiante } from '../../../core/models';
import { ModalEstudianteComponent } from '../modal-estudiante/modal-estudiante.component';

@Component({
  selector: 'app-listado-estudiantes',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatSnackBarModule, MatFormFieldModule, MatInputModule],
  templateUrl: './listado-estudiantes.component.html',
  styleUrl: './listado-estudiantes.component.scss'
})
export class ListadoEstudiantesComponent implements OnInit {
  displayedColumns: string[] = ['idEstudiante', 'cedula', 'nombres', 'apellidos', 'sexo', 'fechaNacimiento', 'acciones'];
  dataSource: MatTableDataSource<Estudiante>;

  constructor(
    private storageService: LocalStorageService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.dataSource = new MatTableDataSource<Estudiante>();
  }

  ngOnInit(): void {
    this.dataSource.filterPredicate = (data: Estudiante, filter: string) => {
      const dataStr = `${data.cedula} ${data.nombres} ${data.apellidos}`.toLowerCase();
      return dataStr.indexOf(filter) !== -1;
    };
    this.loadEstudiantes();
  }

  loadEstudiantes(): void {
    this.dataSource.data = this.storageService.getEstudiantes();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  openDialog(estudiante?: Estudiante): void {
    const dialogRef = this.dialog.open(ModalEstudianteComponent, {
      width: '500px',
      data: estudiante ? { ...estudiante } : null,
      panelClass: 'glass-dialog'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadEstudiantes();
        this.snackBar.open('Estudiante guardado exitosamente', 'Cerrar', { duration: 3000 });
      }
    });
  }

  deleteEstudiante(id: string): void {
    if(confirm('¿Está seguro de eliminar este estudiante?')) {
      try {
        this.storageService.deleteEstudiante(id);
        this.loadEstudiantes();
        this.snackBar.open('Estudiante eliminado', 'Cerrar', { duration: 3000 });
      } catch(e: any) {
        this.snackBar.open(e.message, 'Cerrar', { duration: 5000 });
      }
    }
  }
}
