package com.biblioteca.sistema.dto;

import jakarta.validation.constraints.NotBlank;

import java.time.LocalDate;
import java.util.Set;

public record LibroRequest(
    @NotBlank String titulo,
    String genero,
    LocalDate fechaPublicacion,
    @NotBlank String isbn,
    Set<Long> autoresIds
) {
}
