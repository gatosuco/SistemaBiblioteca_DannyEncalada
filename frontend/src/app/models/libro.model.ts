import { Autor } from './autor.model';

export interface Libro {
  libroId?: number;
  titulo: string;
  genero?: string;
  fechaPublicacion?: string;
  isbn: string;
  autores?: Autor[];
}

export interface LibroRequest {
  titulo: string;
  genero?: string;
  fechaPublicacion?: string;
  isbn: string;
  autoresIds: number[];
}
