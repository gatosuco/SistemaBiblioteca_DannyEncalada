package com.biblioteca.sistema.service;

import com.biblioteca.sistema.entity.Autor;
import com.biblioteca.sistema.repository.AutorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AutorService {
    private final AutorRepository autorRepository;

    public AutorService(AutorRepository autorRepository) {
        this.autorRepository = autorRepository;
    }

    public List<Autor> listar() {
        return autorRepository.findAll();
    }

    public Autor buscarPorId(Long id) {
        return autorRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Autor no encontrado con id: " + id));
    }

    public Autor guardar(Autor autor) {
        return autorRepository.save(autor);
    }

    public Autor actualizar(Long id, Autor datos) {
        Autor autor = buscarPorId(id);
        autor.setNombre(datos.getNombre());
        autor.setApellido(datos.getApellido());
        autor.setFechaNacimiento(datos.getFechaNacimiento());
        autor.setNacionalidad(datos.getNacionalidad());
        return autorRepository.save(autor);
    }

    public void eliminar(Long id) {
        Autor autor = buscarPorId(id);
        autorRepository.delete(autor);
    }
}
