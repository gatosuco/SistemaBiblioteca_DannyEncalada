INSERT INTO autores (nombre, apellido, fecha_nacimiento, nacionalidad) VALUES
('Gabriel', 'Garcia Marquez', '1927-03-06', 'Colombiana'),
('Isabel', 'Allende', '1942-08-02', 'Chilena');

INSERT INTO libros (titulo, genero, fecha_publicacion, isbn) VALUES
('Cien anos de soledad', 'Realismo magico', '1967-05-30', '9780307474728'),
('La casa de los espiritus', 'Novela', '1982-01-01', '9780553383805');

INSERT INTO libros_autores (libro_id, autor_id) VALUES
(1, 1),
(2, 2);
