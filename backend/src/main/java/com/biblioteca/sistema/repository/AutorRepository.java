package com.biblioteca.sistema.repository;

import com.biblioteca.sistema.entity.Autor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AutorRepository extends JpaRepository<Autor, Long> {
}
