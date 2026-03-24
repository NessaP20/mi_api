CREATE DATABASE IF NOT EXISTS mi_base;
USE mi_base;


CREATE TABLE usuarios (
    id_usuario VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    nombre VARCHAR(200),
    documento VARCHAR(50),
    carnet VARCHAR(50),
    email VARCHAR(250),
    contrasenia VARCHAR(50),
    bloqueado CHAR(1),
    ultimo_login TIMESTAMP NULL,
    activo CHAR(1) DEFAULT 'A',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO usuarios (nombre, documento, carnet, email, contrasenia, bloqueado)
VALUES ('Juan Pérez', '12345678', 'CARNET001', 'juan.perez@gmail.com', '123456', 'N');

INSERT INTO usuarios (nombre, documento, carnet, email, contrasenia, bloqueado)
VALUES ('María López', '87654321', 'CARNET002', 'maria.lopez@gmail.com', 'abc123', 'N');

INSERT INTO usuarios (nombre, documento, carnet, email, contrasenia, bloqueado)
VALUES ('Carlos Gómez', '11223344', 'CARNET003', 'carlos.gomez@gmail.com', 'pass123', 'S');

INSERT INTO usuarios (nombre, documento, carnet, email, contrasenia, bloqueado)
VALUES ('Ana Martínez', '44332211', 'CARNET004', 'ana.martinez@gmail.com', 'clave456', 'N');

INSERT INTO usuarios (nombre, documento, carnet, email, contrasenia, bloqueado)
VALUES ('Luis Rodríguez', '55667788', 'CARNET005', 'luis.rodriguez@gmail.com', 'luis789', 'N');

INSERT INTO usuarios (nombre, documento, carnet, email, contrasenia, bloqueado)
VALUES ('Sofía Hernández', '66778899', 'CARNET006', 'sofia.hernandez@gmail.com', 'sofia123', 'S');

INSERT INTO usuarios (nombre, documento, carnet, email, contrasenia, bloqueado)
VALUES ('Pedro Ramírez', '77889900', 'CARNET007', 'pedro.ramirez@gmail.com', 'pedro456', 'N');

INSERT INTO usuarios (nombre, documento, carnet, email, contrasenia, bloqueado)
VALUES ('Lucía Torres', '88990011', 'CARNET008', 'lucia.torres@gmail.com', 'lucia789', 'N');

INSERT INTO usuarios (nombre, documento, carnet, email, contrasenia, bloqueado)
VALUES ('Diego Flores', '99001122', 'CARNET009', 'diego.flores@gmail.com', 'diego123', 'S');

INSERT INTO usuarios (nombre, documento, carnet, email, contrasenia, bloqueado)
VALUES ('Elena Castro', '10101010', 'CARNET010', 'elena.castro@gmail.com', 'elena456', 'N');