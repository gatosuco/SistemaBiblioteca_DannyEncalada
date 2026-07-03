import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Autor } from '../models/autor.model';
import { AutorService } from '../services/autor.service';

@Component({
  selector: 'app-autores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="card">
      <h2>Autores</h2>
      <form (ngSubmit)="guardar()">
        <input name="nombre" [(ngModel)]="autor.nombre" placeholder="Nombre" required>
        <input name="apellido" [(ngModel)]="autor.apellido" placeholder="Apellido" required>
        <input name="fechaNacimiento" [(ngModel)]="autor.fechaNacimiento" type="date">
        <input name="nacionalidad" [(ngModel)]="autor.nacionalidad" placeholder="Nacionalidad">
        <button type="submit">Guardar autor</button>
      </form>
    </section>

    <section class="card">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Fecha nacimiento</th>
            <th>Nacionalidad</th>
            <th>Accion</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let item of autores">
            <td>{{ item.autorId }}</td>
            <td>{{ item.nombre }}</td>
            <td>{{ item.apellido }}</td>
            <td>{{ item.fechaNacimiento }}</td>
            <td>{{ item.nacionalidad }}</td>
            <td><button (click)="eliminar(item.autorId!)">Eliminar</button></td>
          </tr>
        </tbody>
      </table>
    </section>
  `
})
export class AutoresComponent implements OnInit {
  autores: Autor[] = [];
  autor: Autor = { nombre: '', apellido: '', fechaNacimiento: '', nacionalidad: '' };

  constructor(private autorService: AutorService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.autorService.listar().subscribe(data => this.autores = data);
  }

  guardar(): void {
    this.autorService.crear(this.autor).subscribe(() => {
      this.autor = { nombre: '', apellido: '', fechaNacimiento: '', nacionalidad: '' };
      this.cargar();
    });
  }

  eliminar(id: number): void {
    this.autorService.eliminar(id).subscribe(() => this.cargar());
  }
}
