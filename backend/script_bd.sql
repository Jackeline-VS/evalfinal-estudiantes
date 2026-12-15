-- Evaluacion Final - Desarrollo de Aplicaciones Web
-- Vivanco Solano, Jackeline - 2022100549I

CREATE DATABASE IF NOT EXISTS evalfinal_db
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_general_ci;

USE evalfinal_db;

-- Tabla usuarios (autenticacion JWT - Pregunta 1)
CREATE TABLE IF NOT EXISTS usuarios (
    id       BIGINT       NOT NULL AUTO_INCREMENT,
    username VARCHAR(50)  NOT NULL,
    password VARCHAR(255) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uk_usuarios_username (username)
) ENGINE=InnoDB;

-- Tabla estudiantes (entidad Estudiante - Pregunta 2)
CREATE TABLE IF NOT EXISTS estudiantes (
    id        BIGINT       NOT NULL AUTO_INCREMENT,
    codigo    VARCHAR(20)  NOT NULL,
    dni       VARCHAR(8)   NOT NULL,
    nombres   VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo    VARCHAR(120) NOT NULL,
    carrera   VARCHAR(100) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uk_estudiantes_codigo (codigo),
    UNIQUE KEY uk_estudiantes_dni (dni),
    UNIQUE KEY uk_estudiantes_correo (correo)
) ENGINE=InnoDB;

-- Datos de prueba
INSERT INTO estudiantes (codigo, dni, nombres, apellidos, correo, carrera) VALUES
('2022100549I', '71442229', 'Jackeline', 'Vivanco Solano', 'jackeline@gmail.com', 'Ingenieria de Sistemas');