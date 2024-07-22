---
sidebar_position: 1
---
# Sede
# Introducción
    Módulo dedicado a administración de información de las sedes, modificación de contrato, inscripción, edición e inactivación de las mismas.




## En esta página aprenderás:




- ¿Cómo acceder al aplicativo?
- Buscar una sede
- Agregar una nueva sede
- Añadir contrato de sede
- Editar sede
- Inactivar sede
- Exportar contratos de sede
- Exportar sedes


### ¿Cómo Acceder al aplicativo?
A la izquierda de la pantalla hay un panel con múltiples opciones, de las cuales seleccionamos **Configuración**, luego oprimimos el botón "**sede**" para continuar.


![Configuración seleccionada](/img/Configuración/Sede/Config_sede.jpg)


### Buscar una sede
Para buscar una sede puedes usar la barra de búsqueda ubicada arriba a la derecha, con la cual podrás filtrar las palabras claves para encontrar la sede de tu interés, se buscará que el texto ingresado se encuentre en alguno de los campos:
- Descripción.
- Zona.
- Ciudad.
- ¿Generar factura?


![Busqueda-de-sede](/img/Configuración/Sede/Busqueda-de-sede.gif)


### Agregar una nueva sede
Para agregar una nueva sede hay una nueve de click en el botón "**Agregar Nuevo**" el cual abrirá un ventana con las siguientes opciones que deberán ser llenadas.


| Campo                                |  Obligatorio    |   Opcional    |
|:-----------------------------------  |:---------------:| :-------------:|
| Descripción                          |       X         |               |        
| Teléfono                             |       X         |               |    
| Dirección                            |       X         |               |
| Horario                              |                 |      X        |  
| Zona                                 |       X         |               |
| Ciudad                               |       X         |               |  
| **Codigo habilitación**              |       x         |               |
| Tipo                                 |       X         |               |
| **¿Generar factura?**                |       X         |               |
| **Resolución Número Inicial**        |       x         |               |
| **¿habilitar sede como Remisora?**   |       X         |               |
| **¿Habilitar sede como Remisora?**   |       x         |               |
| Cantidad Consultorios Remisor        |       X         |               |
| Cantidad Consultorios Referencia    |       x         |               |
#
![Agregar-sede](/img/Configuración/Sede/Agregar-sede.gif)


#### Generar Factura
Cuando la opción "**¿Generar Factura?**" este habilitada, se desplegará el siguiente formulario:


| Campo                                |  Obligatorio    |   Opcional    | Restringido    |
|:-----------------------------------  |:---------------:| :-------------:|:-------------:|
| resolución Número Final              |       X         |               |                |
| Número Actual                        |       X         |               |                |
| Prefijo                              |       X         |               |                |
| Resolución                           |       X         |               |                |
| Correo Electrónico                   |                 |       X       |                |
| Fecha de expedición                  |       X         |               |                |
| Fecha de vencimiento                 |       X         |               |                |


![Generar factura](/img/Configuración/Sede/Facturar.gif)


#### Tel Experticia
Si desea configurar la **tel experticia** de la sede, en la parte baja de la ventada de **agregar sede** se encontrarán dos opciones activables:
    - ¿Habilitar sede como Remisora?.
    - ¿Habilitar sede como referencia?


A la derecha de cada opción activable podrá añadir la cantidad de consultorios disponibles en la sede para ser una sede remisora, referencia o ambas, para agregar los consultorios oprima la opción  de agregar consultorios el cual abrirá una ventana emergente:


Llene la información:


| No.Contrato                       |   Contrato      |
|:--------------------------------- |:---------------:|
|                                   |                 |    


Y oprima el botón "**Agregar**" para finalizar.


![Telexperticia](/img/Configuración/Sede/Telexperticia.gif)




:::info


[.En la resolución 2654 de 2019](https://www.minsalud.gov.co/normatividad_nuevo/resoluci%C3%B3n%20no.%202654%20del%202019.pdf), el Ministerio de Salud establece que el teleapoyo o telexperticia hace referencia “al soporte solicitado por un profesional de la salud a otro profesional de la salud a través de tecnologías de la información y comunicaciones en el marco de relacionamiento entre profesionales.


:::
### Agregar o inactivar contrato de sede
Para agregar un contrato a una sede ya existente, deberá oprimir el botón de la columna "**Contrato**",  acción que desplegará un ventana donde verás:
- Barra de búsqueda de contratos a agregar.
- Botón de guardar los contratos seleccionados a la sede.
- Filtro de contratos ya asignados a sede, activos e inactivos.
- Barra de búsqueda de contratos que están unidos a una sede.
- La siguiente tabla:
    | No.Contrato                       |   Contrato      |
    |:--------------------------------- |:---------------:|
    |                                   |                 |      


![Agregar Contratos](/img/Configuración/Sede/Agregar-Contratos-.gif)        


Para inactivar algún contrato de la sede deberá seguir el mismo flujo de trabajo, posteriormente en el tabla generada oprimir el botón rojo, el cual generará un mensaje de confirmación, una vez aceptada la confirmación se activará el contrato.


![Inactivar Contrato](/img/Configuración/Sede/Eliminar-contratoSede.gif)


### Editar sede
Para editar la sede debemos oprimir el botón en la columna editar, esta acción se desplegará la misma ventana de creación sede, para de esta manera poder editar toda la información que fue definida al momento de su creación.
![Editar sede](/img/Configuración/Sede/Editar-sede.gif)




### Inactivar sede
Para inactivar una sede debemos oprimir el botón en la columna acción, esta acción le mostrará un mensaje de advertencia, pidiendo confirmación para eliminar esta sede, una vez confirmada la intencion de eliminación se confirmara el proceso y la sede habrá sido eliminada.


![Inactivar-sede](/img/Configuración/Sede/Eliminación-de-sede.gif)


:::warning
La sede se inactivara directamente, recomendamos verificar el registro antes de proceder.
:::




### Exportar contratos de sede
Para Exportar los contratos de la sede deberá oprimir el botón "**Exportar Sede-Contrato**", el cual generará automáticamente en un archivo xlsx con los contratos de cada sede.




### Exportar sedes
Para Exportar las sedes deberá oprimir el botón "**Exportar Sede**", el cual generará automáticamente en un archivo xlsx con la información de cada sede.