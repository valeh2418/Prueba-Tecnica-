                                              PROGRAMA DE FIDELIDAD

FRONTED:
permite registrar clientes ingresando su tipo y número de identificación, nombres, apellidos, fecha de nacimiento, dirección, país, departamento, ciudad y marca, con validación de campos y mensaje de éxito al enviar.

Script para el formulario del Programa de Fidelidad que permite registrar clientes con validaciones de campos, mostrando mensajes de error o éxito, y actualiza dinámicamente los departamentos y ciudades según el país seleccionado.

Estilos personalizados para el formulario del Programa de Fidelidad, incluyendo diseño centrado, inputs y selects con borde y enfoque, botones con hover y mensajes de validación visualmente destacados.


BACKEND:
Controlador REST en Spring que recibe los datos del formulario de clientes, los envía al servicio para guardarlos y devuelve una respuesta con estado HTTP según el resultado.

Clase de entidad Cliente que representa los datos del formulario del Programa de Fidelidad, incluyendo identificación, nombres, apellidos, fecha de nacimiento, dirección, ubicación y marca de afiliación, con mapeo JPA para la base de datos.


Registrar clientes en un Programa de Fidelidad, con formulario que captura datos personales, ubicación y marca de afiliación. Incluye validación de campos, mensajes de error/éxito, actualización dinámica de departamentos y ciudades según el país, estilos personalizados para el formulario, y backend en Spring Boot con entidad Cliente, controlador REST y configuración CORS para guardar los datos en la base de datos.


BASE DE DATOS:
Se creó la base de datos PruebaTecnicaFormulario con tablas para Tipo_Identificacion, Pais, Departamento, Ciudad, Marca, Cliente y Clientes_PorMarca. Se insertaron datos iniciales para tipos de identificación, países, departamentos, ciudades, marcas y un cliente de ejemplo con sus marcas afiliadas, permitiendo relacionar clientes con su ubicación y marcas seleccionadas.