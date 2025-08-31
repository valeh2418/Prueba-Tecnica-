
CREATE DATABASE  PruebaTecnicaFormulario;
USE PruebaTecnicaFormulario;


CREATE TABLE Tipo_Identificacion (
    Cod_Identificacion INT PRIMARY KEY,
    Tipo VARCHAR(50) NOT NULL
);

CREATE TABLE Pais (
    Cod_Pais INT PRIMARY KEY,
    Pais VARCHAR(100) NOT NULL
);


CREATE TABLE Departamento (
    Cod_Departamento INT PRIMARY KEY,
    Departamento VARCHAR(100) NOT NULL,
    Cod_Pais INT,
    FOREIGN KEY (Cod_Pais) REFERENCES Pais(Cod_Pais)
);


CREATE TABLE Ciudad (
    Cod_Ciudad INT PRIMARY KEY,
    Ciudad VARCHAR(100) NOT NULL,
    Cod_Departamento INT,
    FOREIGN KEY (Cod_Departamento) REFERENCES Departamento(Cod_Departamento)
);


CREATE TABLE Marca (
    Id_Marca INT PRIMARY KEY,
    Marca VARCHAR(100) NOT NULL
);


CREATE TABLE Cliente (
    Numero_Identificacion VARCHAR(20) PRIMARY KEY,
    Cod_Identificacion INT,
    Nombres VARCHAR(100) NOT NULL,
    Apellidos VARCHAR(100) NOT NULL,
    Fecha_Nacimiento DATE NOT NULL,
    Direccion VARCHAR(150),
    Cod_Ciudad INT,
    Cod_Departamento INT,
    Cod_Pais INT,
    FOREIGN KEY (Cod_Identificacion) REFERENCES Tipo_Identificacion(Cod_Identificacion),
    FOREIGN KEY (Cod_Ciudad) REFERENCES Ciudad(Cod_Ciudad),
    FOREIGN KEY (Cod_Departamento) REFERENCES Departamento(Cod_Departamento),
    FOREIGN KEY (Cod_Pais) REFERENCES Pais(Cod_Pais)
);


CREATE TABLE Clientes_PorMarca (
    Numero_Identificacion VARCHAR(20),
    Id_Marca INT,
    PRIMARY KEY (Numero_Identificacion, Id_Marca),
    FOREIGN KEY (Numero_Identificacion) REFERENCES Cliente(Numero_Identificacion),
    FOREIGN KEY (Id_Marca) REFERENCES Marca(Id_Marca)
);


INSERT INTO Tipo_Identificacion VALUES
(1, 'Cédula de Ciudadanía'),
(2, 'Pasaporte'),
(3, 'Tarjeta de Identidad');

INSERT INTO Pais VALUES
(1, 'Colombia'),
(2, 'Perú'),
(3, 'Panamá' ),
(4, 'Costa Rica');

INSERT INTO Departamento VALUES
(1, 'Antioquia', 1),
(2, 'Cundinamarca', 1),
(3, 'Valle del Cauca', 1),
(4, 'Lima', 2),
(5, 'Cusco', 2),
(6, 'San José', 3);

INSERT INTO Ciudad VALUES
(1, 'Medellín', 1),
(2, 'Envigado', 1),
(3, 'Bogotá', 2),
(4, 'Cali', 3),
(5, 'Lima', 4),
(6, 'Cusco', 5),
(7, 'San José', 6);

INSERT INTO Marca VALUES
(1, 'Americanino'),
(2, 'American Eagle'),
(3, 'Chevignon'),
(4, 'Esprit'),
(5, 'Naf Naf'),
(6, 'Rifle');


INSERT INTO Cliente 
(Numero_Identificacion, Cod_Identificacion, Nombres, Apellidos, Fecha_Nacimiento, Direccion, Cod_Ciudad, Cod_Departamento, Cod_Pais)
VALUES
('123456789', 1, 'Valeria', 'Higuita', '1995-08-31', 'Calle 123 #45-67', 1, 1, 1);


INSERT INTO Clientes_PorMarca VALUES
('123456789', 1),
('123456789', 3);

SELECT 
    c.Cod_Ciudad,
    c.Ciudad,
    d.Departamento,
    p.Pais
FROM 
    Ciudad c
INNER JOIN Departamento d ON c.Cod_Departamento = d.Cod_Departamento
INNER JOIN Pais p ON d.Cod_Pais = p.Cod_Pais;
