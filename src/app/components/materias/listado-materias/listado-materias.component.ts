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
import { Materia } from '../../../core/models';
import { ModalMateriaComponent } from '../modal-materia/modal-materia.component';

@Component({
  selector: 'app-listado-materias',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatSnackBarModule, MatFormFieldModule, MatInputModule],
  templateUrl: './listado-materias.component.html',
  styleUrl: './listado-materias.component.scss'
})
export class ListadoMateriasComponent implements OnInit {
  displayedColumns: string[] = ['codigo', 'nombre', 'creditos', 'acciones'];
  dataSource: MatTableDataSource<Materia>;

  constructor(
    private storageService: LocalStorageService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.dataSource = new MatTableDataSource<Materia>();
  }

  ngOnInit(): void {
    this.dataSource.filterPredicate = (data: Materia, filter: string) => {
      const dataStr = `${data.codigo} ${data.nombre}`.toLowerCase();
      return dataStr.indexOf(filter) !== -1;
    };
    this.loadMaterias();
  }

  loadMaterias(): void {
    this.dataSource.data = this.storageService.getMaterias();
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  openDialog(materia?: Materia): void {
    const dialogRef = this.dialog.open(ModalMateriaComponent, {
      width: '400px',
      data: materia ? { ...materia } : null,
      panelClass: 'glass-dialog'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadMaterias();
        this.snackBar.open('Materia guardada exitosamente', 'Cerrar', { duration: 3000 });
      }
    });
  }

  deleteMateria(codigo: string): void {
    if(confirm('¿Está seguro de eliminar esta materia?')) {
      try {
        this.storageService.deleteMateria(codigo);
        this.loadMaterias();
        this.snackBar.open('Materia eliminada', 'Cerrar', { duration: 3000 });
      } catch(e: any) {
        this.snackBar.open(e.message, 'Cerrar', { duration: 5000, panelClass: ['error-snackbar'] });
      }
    }
  }
}
