CREATE DATABASE puma;

use puma;

CREATE TABLE Categoria(
idCategoria INT primary key auto_increment,
nombreCategoria varchar(20)
);

CREATE TABLE Producto(
idProducto INT primary key auto_increment,
idCategoria INT,
nombreProducto varchar(40),
talleProducto varchar(20),
precioProducto decimal(10,2)
);
ALTER TABLE Producto 
ADD CONSTRAINT FK_Producto_Categoria foreign key (idCategoria) references Categoria(idCategoria);

CREATE TABLE Usuario (
idUsuario INT primary key auto_increment,
nombreUsuario varchar(30),
claveUsuario int
);

INSERT INTO Categoria values(1,'Zapatillas'),(2,'Botines'),(3,'Camperas');
INSERT INTO Producto values (1,1,'Puma Force','XL',20000),(2,1,'Zapatillas puma Lite','42',213000);
INSERT INTO Usuario values(1,'admin',123),(2,'Agustin',456);

SELECT*FROM Categoria;
SELECT*FROM Producto;
SELECT*FROM Usuario;


SELECT * FROM Categoria C
inner join Producto P
on C.idCategoria=P.idCategoria