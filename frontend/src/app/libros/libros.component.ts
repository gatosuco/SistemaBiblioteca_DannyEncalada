import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Libro, LibroRequest } from '../models/libro.model';
import { Autor } from '../models/autor.model';
import { LibroService } from '../services/libro.service';
import { AutorService } from '../services/autor.service';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="card">
      <h2>Libros</h2>
      <form (ngSubmit)="guardar()">
        <input name="titulo" [(ngModel)]="libro.titulo" placeholder="Titulo" required>
        <input name="genero" [(ngModel)]="libro.genero" placeholder="Genero">
        <input name="fechaPublicacion" [(ngModel)]="libro.fechaPublicacion" type="date">
        <input name="isbn" [(ngModel)]="libro.isbn" placeholder="ISBN" required>
        <select name="autorSeleccionado" [(ngModel)]="autorSeleccionado">
          <option [ngValue]="null">Seleccione autor</option>
          <option *ngFor="let autor of autores" [ngValue]="autor.autorId">
            {{ autor.nombre }} {{ autor.apellido }}
          </option>
        </select>
        <button type="submit">Guardar libro</button>
      </form>
    </section>

    <section class="card">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Titulo</th>
            <th>Genero</th>
            <th>Fecha publicacion</th>
            <th>ISBN</th>
            <th>Autores</th>
            <th>Accion</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let item of libros">
            <td>{{ item.libroId }}</td>
            <td>{{ item.titulo }}</td>
            <td>{{ item.genero }}</td>
            <td>{{ item.fechaPublicacion }}</td>
            <td>{{ item.isbn }}</td>
            <td>{{ nombresAutores(item) }}</td>
            <td><button (click)="eliminar(item.libroId!)">Eliminar</button></td>
          </tr>
        </tbody>
      </table>
    </section>
  `
})
export class LibrosComponent implements OnInit {
  libros: Libro[] = [];
  autores: Autor[] = [];
  autorSeleccionado: number | null = null;
  libro: LibroRequest = { titulo: '', genero: '', fechaPublicacion: '', isbn: '', autoresIds: [] };

  constructor(private libroService: LibroService, private autorService: AutorService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.libroService.listar().subscribe(data => this.libros = data);
    this.autorService.listar().subscribe(data => this.autores = data);
  }

  guardar(): void {
    this.libro.autoresIds = this.autorSeleccionado ? [this.autorSeleccionado] : [];
    this.libroService.crear(this.libro).subscribe(() => {
      this.libro = { titulo: '', genero: '', fechaPublicacion: '', isbn: '', autoresIds: [] };
      this.autorSeleccionado = null;
      this.cargar();
    });
  }

  eliminar(id: number): void {
    this.libroService.eliminar(id).subscribe(() => this.cargar());
  }

  nombresAutores(libro: Libro): string {
    return libro.autores?.map(autor => `${autor.nombre} ${autor.apellido}`).join(', ') || 'Sin autores';
  }
}
