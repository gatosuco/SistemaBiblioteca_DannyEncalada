# Sistema de Gestion de Biblioteca

**Autor:** Danny Encalada  
**Asignatura/Deber:** Sistema de Gestion de Biblioteca

## Nota de la actividad

Sistema de Gestion de Biblioteca: Disena un sistema para gestionar libros y autores, incluyendo las relaciones entre ellos. Tablas: `Libros` (`libro_id`, `titulo`, `genero`, `fecha_publicacion`, `isbn`), `Autores` (`autor_id`, `nombre`, `apellido`, `fecha_nacimiento`, `nacionalidad`). BackEnd libre. FrontEnd Angular. Subir a un versionador de codigo.

## Descripcion

Este proyecto implementa un sistema basico para administrar libros y autores. El backend expone una API REST desarrollada con Spring Boot y el frontend esta desarrollado con Angular. La relacion entre libros y autores es de muchos a muchos, ya que un libro puede tener varios autores y un autor puede estar asociado a varios libros.

## Tecnologias utilizadas

### Backend

- Java 17
- Spring Boot
- Spring Web
- Spring Data JPA
- H2 Database
- Maven

### Frontend

- Angular
- TypeScript
- HTML
- CSS

## Estructura del proyecto

```text
SistemaBiblioteca_DannyEncalada/
  backend/
    src/main/java/com/biblioteca/sistema/
    src/main/resources/
    pom.xml
  frontend/
    src/app/
    angular.json
    package.json
  docs/
    modelo_bd.sql
  VERSIONADOR.md
  README.md
```

## Modelo de base de datos

### Tabla `libros`

| Campo | Tipo | Descripcion |
|---|---|---|
| `libro_id` | BIGINT | Identificador primario del libro |
| `titulo` | VARCHAR | Titulo del libro |
| `genero` | VARCHAR | Genero literario |
| `fecha_publicacion` | DATE | Fecha de publicacion |
| `isbn` | VARCHAR | Codigo ISBN unico |

### Tabla `autores`

| Campo | Tipo | Descripcion |
|---|---|---|
| `autor_id` | BIGINT | Identificador primario del autor |
| `nombre` | VARCHAR | Nombre del autor |
| `apellido` | VARCHAR | Apellido del autor |
| `fecha_nacimiento` | DATE | Fecha de nacimiento |
| `nacionalidad` | VARCHAR | Nacionalidad del autor |

### Tabla intermedia `libros_autores`

Permite relacionar libros y autores mediante una relacion muchos a muchos.

```text
libros_autores
- libro_id
- autor_id
```

## Endpoints principales

### Autores

```text
GET    /api/autores
GET    /api/autores/{id}
POST   /api/autores
PUT    /api/autores/{id}
DELETE /api/autores/{id}
```

### Libros

```text
GET    /api/libros
GET    /api/libros/{id}
POST   /api/libros
PUT    /api/libros/{id}
DELETE /api/libros/{id}
```

## Ejecutar backend

Desde la carpeta `backend`:

```bash
mvn spring-boot:run
```

El backend se ejecuta en:

```text
http://localhost:8080
```

Consola H2:

```text
http://localhost:8080/h2-console
```

Datos de conexion H2:

```text
JDBC URL: jdbc:h2:mem:biblioteca_db
Usuario: sa
Contrasena: vacia
```

## Ejecutar frontend

Desde la carpeta `frontend`:

```bash
npm install
npm start
```

El frontend se ejecuta en:

```text
http://localhost:4200
```

## Evidencia de cumplimiento

- Se incluye tabla `libros` con los campos solicitados.
- Se incluye tabla `autores` con los campos solicitados.
- Se implementa la relacion muchos a muchos entre libros y autores.
- El backend es libre y fue desarrollado con Spring Boot.
- El frontend fue desarrollado con Angular.
- Se incluye archivo `VERSIONADOR.md` con los pasos para subir el proyecto a GitHub u otro versionador de codigo.
