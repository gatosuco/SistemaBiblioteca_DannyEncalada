package com.biblioteca.sistema.service;

import com.biblioteca.sistema.dto.LibroRequest;
import com.biblioteca.sistema.entity.Autor;
import com.biblioteca.sistema.entity.Libro;
import com.biblioteca.sistema.repository.AutorRepository;
import com.biblioteca.sistema.repository.LibroRepository;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class LibroService {
    private final LibroRepository libroRepository;
    private final AutorRepository autorRepository;

    public LibroService(LibroRepository libroRepository, AutorRepository autorRepository) {
        this.libroRepository = libroRepository;
        this.autorRepository = autorRepository;
    }

    public List<Libro> listar() {
        return libroRepository.findAll();
    }

    public Libro buscarPorId(Long id) {
        return libroRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Libro no encontrado con id: " + id));
    }

    public Libro crear(LibroRequest request) {
        if (libroRepository.existsByIsbn(request.isbn())) {
            throw new IllegalArgumentException("Ya existe un libro con el ISBN: " + request.isbn());
        }
        Libro libro = new Libro();
        asignarDatos(libro, request);
        return libroRepository.save(libro);
    }

    public Libro actualizar(Long id, LibroRequest request) {
        Libro libro = buscarPorId(id);
        asignarDatos(libro, request);
        return libroRepository.save(libro);
    }

    public void eliminar(Long id) {
        Libro libro = buscarPorId(id);
        libroRepository.delete(libro);
    }

    private void asignarDatos(Libro libro, LibroRequest request) {
        libro.setTitulo(request.titulo());
        libro.setGenero(request.genero());
        libro.setFechaPublicacion(request.fechaPublicacion());
        libro.setIsbn(request.isbn());

        Set<Autor> autores = new HashSet<>();
        if (request.autoresIds() != null) {
            autores.addAll(autorRepository.findAllById(request.autoresIds()));
        }
        libro.setAutores(autores);
    }
}
