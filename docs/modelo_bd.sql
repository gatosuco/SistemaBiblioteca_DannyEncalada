CREATE TABLE autores (
    autor_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    fecha_nacimiento DATE,
    nacionalidad VARCHAR(80)
);

CREATE TABLE libros (
    libro_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    genero VARCHAR(80),
    fecha_publicacion DATE,
    isbn VARCHAR(30) NOT NULL UNIQUE
);

CREATE TABLE libros_autores (
    libro_id BIGINT NOT NULL,
    autor_id BIGINT NOT NULL,
    PRIMARY KEY (libro_id, autor_id),
    CONSTRAINT fk_libros_autores_libro FOREIGN KEY (libro_id) REFERENCES libros(libro_id),
    CONSTRAINT fk_libros_autores_autor FOREIGN KEY (autor_id) REFERENCES autores(autor_id)
);
