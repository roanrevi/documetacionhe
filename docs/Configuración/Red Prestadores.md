---
sidebar_position: 9
---
# Red prestadores
# Introducción
    Módulo dedicado a administración de información de los prestadores, modificación, inscripción, edición e inactivación de estos, teniendo en cuenta las relaciones existentes entre los contratos y el prestador.


## En esta página aprenderás:




- ¿Cómo acceder al aplicativo?
- Buscar prestadores
- Agregar un prestador
- Editar prestador
- inactivar prestador
- Cargue Masivo Contratos
- Cargue Masivo Relación
- Exportar Relación Contrato-Prestador
- Exportar Red Prestadores


### ¿Como acceder al aplicativo?
A la izquierda de la pantalla hay un panel con múltiples opciones, de las cuales seleccionamos **Configuración**, luego oprimimos el botón "**Red Prestadores**" para continuar.


![Configuración seleccionada](/img/Configuración/Red_prestadores/redPrestadores-selec.png)


Una vez dentro del aplicativo verá la información de las resoluciones tabulada de la siguiente manera:


| # |Nombre |Nit| SGSSS  |Telefono|Estado|Editar|Cups|Acción|
|:--|:-----:|:-:|:------:|:------:|:----:|:----:|:--:|:----:|
|   |       |   |        |        |      |      |    |      |


### Buscar prestadores
Para realizar una búsqueda de prestador deberá usar la barra de búsqueda ubicada en la esquina superior derecha, la cual filtra los prestadores, por su Nombre, Nit, Sgsss y Teléfono.


![Buscar prestadores](/img/Configuración/Red_prestadores/Buscar-prestadores.gif)




### Agregar un prestador
Para agregar un prestador debes usar el botón que se encuentra ubicado arriba de la barra de búsqueda, **Agregar Nuevo** que abrirá una ventana emergente con los siguientes campos obligatorios y opcionales:




| Campo                          |  Obligatorio    |   Opcional    |
|:-------------                  |:---------------:| :------------:|
| Nombre                         |       x         |               |      
| Nit                            |       x         |               |    
| SGSSS                          |       x         |               |      
| Ciudad                         |       x         |               |      
| Tipo contratación              |       x         |               |                
| Dirección                      |                 |       x       |  
| Telefono                       |                 |       x       |
| Celular                        |                 |       x       |
| Nombre Representante           |                 |       x       |
| Cedula Representante           |                 |       x       |


:::info
Recomendamos llenar todos los campos a pesar de ser opcionales, para un mejor manejo de la información.
:::


![Agregar un prestador](/img/Configuración/Red_prestadores/Crear-prestador.png)


#### Agregar GeoReferenciación Prestador
Un prestador requiere de una o más sedes para la prestar el servicio contratado para los cups específicos, por lo que para poder agregarlos usaremos de el pequeño formulario titulado **GeoReferenciación Prestador** que contendrá los siguientes campos de carácter obligatorio.


- Ciudad.
- Dirección.
- Descripción.
- Teléfono.
- Celular.
- Contacto.
- Correo.


![GeoReferenciación](/img/Configuración/Red_prestadores/Geoprestadores-.gif)


:::info
Agregar GeoReferenciación no es de carácter obligatorio, sin embargo recomendamos no dejar el campo vacío.
:::


Una vez llenada la información use el botón **Agregar**, para añadir la Referencia definida al **listado por ciudad** de este prestador en específico, de igual manera podrá eliminar Georeferencias establecidas directamente desde la lista con el botón en la última columna.


#### Tipo de contratación
Existen dos tipos de contratación al momento de agregar un prestador, Evento y global prospectivo que definirán la modalidad de pago.


##### Evento
Modalidad de pago posterior al proceso de atención, en la cual no se conoce con anterioridad el monto final a pagar, y está sujeto a la frecuencia de uso de servicios y tecnologías en salud. [Decreto 441 de 2022](https://www.minsalud.gov.co/Normatividad_Nuevo/Decreto%20No.%20441%20de%202022.pdf)




##### Global Prospectivo
Modalidad de pago en la cual se define por anticipado el valor esperado de la frecuencia de uso de un conjunto de servicios y tecnologías en salud y de su costo, y que permite determinar previamente un pago por caso, persona o global, que tienen características similares en su proceso de atención. [Decreto 441 de 2022](https://www.minsalud.gov.co/Normatividad_Nuevo/Decreto%20No.%20441%20de%202022.pdf)




### Editar prestador
Para editar el prestador oprima el botón ubicado en la columna editar, botón que desplegará una ventana emergente **idéntica** a la generada por el botón "agregar nuevo", donde podrás editar la información previamente establecida para este prestador.


### Inactivar prestador
Para inactivar un prestador oprima el botón ubicado en la columna acción que activará el prestador seleccionado.


![Inactivar un prestador](/img/Configuración/Red_prestadores/Inactivar-prestador.gif)


:::warning
El prestador se inactivara directamente, recomendamos verificar el registro antes de proceder.
:::


### Activar prestador
Para activar a un prestador inactivo debes seleccionar el filtro inactivo ubicado en la esquina superior derecha, para luego consultar el prestador a activar. Finalmente oprima el botón en la columna acción del objeto.


![Activar un prestador](/img/Configuración/Red_prestadores/Activar-prestador.gif)






### Cargue Contratos
Para importar Contratos deberá oprimir el botón que está a la derecha de "Agregar nuevo", el cual abrirá una ventana emergente que con la que podrás buscar el excel manualmente o arrastrar directamente el excel.


![Cargue contratos](/img/Configuración/Red_prestadores/Cargue-Contratos.png)


### Cargue Relación
Para importar relaciones deberá oprimir el botón que está a la derecha de "Cargue masivo contratos", el cual abrirá una ventana emergente que con la que podrás buscar el excel manualmente o arrastrar directamente el excel.


![Cargue relaciones](/img/Configuración/Red_prestadores/Cargue-relaciones.png)


### Exportar Relación Contrato-Prestador
Para exportar las relaciones Contrato-Prestador deberás usar el botón ubicado al **lado derecho** del botón "Cargue relación" el cual te exportará todas las relaciones Contrato-Prestador registradas en el sistema en un archivo xlsx.


### Exportar Red Prestadores
Para exportar la red de prestadores deberás usar el botón ubicado al **lado derecho** del botón "Exportar Relación Contrato-Prestador" el cual se exportará todos los prestadores registrados en el sistema en un archivo xlsx.
