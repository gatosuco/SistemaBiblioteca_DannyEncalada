import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <header>
      <h1>Sistema de Gestion de Biblioteca</h1>
      <p>Gestion de libros, autores y sus relaciones</p>
      <nav>
        <a routerLink="/libros">Libros</a>
        <a routerLink="/autores">Autores</a>
      </nav>
    </header>
    <main>
      <router-outlet></router-outlet>
    </main>
  `
})
export class AppComponent {}
