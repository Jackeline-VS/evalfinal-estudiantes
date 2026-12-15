# Evaluación Final - Desarrollo de Aplicaciones Web (UNCP)
**Apellidos y Nombres:** Vivanco Solano, Jackeline
**Código:** 2022100549I
**Curso:** Desarrollo de Aplicaciones Web - Semestre IX
**Docente:** Dr. Jaime Suasnábar Terrel
**Facultad de Ingeniería de Sistemas - UNCP**


Aplicación web de gestión de estudiantes con **Spring Boot + MySQL + JWT** (backend) y **React + Vite + Axios** (frontend).

## Requisitos
- Java 17+, Maven (o el wrapper del IDE)
- MySQL en `localhost:3306` (usuario `root`, sin contraseña; cambiar en `application.properties`)
- Node.js 18+

## Ejecutar

### Backend (puerto 8080)
```bash
cd backend
mvn spring-boot:run
```
La base de datos `evalfinal_db` y las tablas se crean automáticamente.

### Frontend (puerto 5173)
```bash
cd frontend
npm install
npm run dev
```
Abrir http://localhost:5173

## Endpoints

| Método | Ruta | Protegido | Descripción |
|---|---|---|---|
| POST | /register | No | Registrar usuario `{username, password}` |
| POST | /login | No | Devuelve `{token, username}` |
| GET | /students | JWT | Listar estudiantes |
| POST | /students | JWT | Registrar estudiante |
| PUT | /students/{id} | JWT | Actualizar estudiante |
| DELETE | /students/{id} | JWT | Eliminar estudiante |

Header para rutas protegidas: `Authorization: Bearer <token>`

## Estructura
```
backend/src/main/java/pe/edu/uncp/evalfinal/
├── model/        Estudiante, Usuario (JPA)
├── repository/   Spring Data JPA
├── security/     JwtUtil, JwtFilter, SecurityConfig (CORS + BCrypt)
└── controller/   AuthController, EstudianteController, ErrorHandler
frontend/src/
├── api.js        Axios + interceptor JWT (LocalStorage)
├── App.jsx
└── pages/        Login.jsx, Estudiantes.jsx
```
## Capturas de funcionamiento

Las evidencias del funcionamiento (MySQL, backend iniciado, login con JWT, CRUD completo, token en LocalStorage y diseño responsive) están en la carpeta `capturas/`.