---
sidebar_position: 1
---
# Acceso
# introducción
    Módulo dedicado a administración de información del paciente, citas, asignación de citas con y sin ordenamiento.


## En esta página aprenderás:


- ¿Como acceder al aplicativo?
- Buscar un paciente
- Actualizar datos
- Consultar Citas
- Consultar contratos
- Agendar citas
- Cancelar citas
- Facturar Citas
- Agendar por ordenamiento


### ¿Como acceder al aplicativo?
A la izquierda de la pantalla hay un panel con múltiples opciones, de las cuales seleccionamos atención al usuario, luego oprimimos el botón acceso para continuar.


![Acceso Marcado](/img/AtenciónAlUsuario/Acceso/Menu-acceso.jpg)


### Buscar un paciente
Para buscar un paciente se deben llenar los campos EPS, tipo de documento, y número de documento, finalmente oprima el botón buscar, así obtendrá toda la información del paciente con el documento ingresado en la EPS seleccionada.


![Buscar Paciente](/img/AtenciónAlUsuario/Acceso/Acceso-Buscar-paciente.gif)


#### Pacientes repetidos
En caso de que el paciente este repetido, es decir, tenga el mismo tipo de identificación e identificación, saldrá un mensaje de advertencia, para proceder a preguntar a cuál paciente de los que presenten esta información repetida desea consultar:


![Buscar Tickets Para Agendar Cita](/img/AtenciónAlUsuario/Acceso/Duplicados.gif)


### Actualizar datos
Una vez el paciente sea encontrado, se desplegará toda su información previamente cargada, la cual se podrá editar, siguiendo la siguiente **estructura**:




| Campo                          |  Obligatorio    |   Opcional    | Restringido  |
|:-------------                  |:---------------:| :-------------:|:-------------:|
| Nombre                         |                 |               |      x       |
| identificación                 |                 |               |      x       |
| Fecha Nacimiento               |                 |               |      x       |
| Edad                           |                 |               |      x       |
| Sexo                           |                 |               |      x       |
| Género                         |       x         |               |              |
| Orientación sexual             |       x         |               |              |
| Estado civil                   |                 |      x        |              |
| municipio de residencia        |                 |      x        |              |
| Dirección                      |       x         |               |              |
| Teléfono                       |       x         |               |              |
| Celular                        |       x         |               |              |
| Correo electrónico             |       x         |               |              |
| Nivel educativo                |       x         |               |              |
| Ocupación                      |       x         |               |              |
| EPS                            |                 |               |      x       |
| Creencia religiosa             |       x         |               |              |
| Etnia                          |       x         |               |              |
| Es Desplazado por la violencia |                 |      x        |              |
| Beneficio de Familias En acción|       x         |               |              |
| Cuota moderadora               |                 |               |      x       |
| Rango                          |                 |               |      x       |
| Nivel de Sisbén                |                 |               |      x       |
| Régimen                        |                 |               |      x       |
| Estado                         |                 |               |      x       |
| Paciente PAC                   |                 |               |      x       |



Para guardar los cambios realizados, oprima el botón de actualizar datos.


:::info
Al tratarse de información del paciente, **Everest Intelligent** se rige bajo la [ley 1581 del 2012 de política de tratamiento de datos y términos](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981).


Desactive las opciones de la lista en caso de que el paciente desee que no se haga uso de su información de ningún tipo.


![Políticas y envíos](/img/AtenciónAlUsuario/Acceso/Politicas_y_envios.PNG)


:::






![Actualizar Datos](/img/AtenciónAlUsuario/Acceso/Actualizar-datos.gif)


### Consultar contratos
Para consultar los contratos del paciente, oprima el botón de "**Contratos**", el cual abrirá una pestaña que muestra los contratos del paciente.


![Contratos](/img/AtenciónAlUsuario/Acceso/Contrato.gif)


### Consultar Citas
Para consultar las citas oprima el botón de **citas usuario**, se desplegará una ventana mostrando las citas del paciente en todos sus estados,  Activo, cancelado o Facturado, en caso de estar facturado pasa a procesado. Además, se proporciona información como fecha, hora, sede, Sede, atención, Médico, Especialidad, Programa, Etiqueta, Estado, Tipo de consulta, Si es PyM, PES o PAC, creador, observación y, en caso de ser **cancelada**, los campos fecha de cancelación y Cancelador tendrán información.


![Consultar citas](/img/AtenciónAlUsuario/Acceso/Consultar-citas.gif)


### Agendar cita
Para agendar una cita deberás dirigirte a la parte baja de la página donde encontraras el apartado de **datos y servicio**, una vez ahí ingresaras como datos obligatorios la fecha deseada y la especialidad, además puedes definir que **Programa** y **Lugar de atención** deseas filtrar, para conocer la disponibilidad de citas.


:::info
**Programa** se define como un servicio específico que se le asigna a la agenda.


**El lugar de atención** hace referencia a donde será ejecutada la cita.


:::


   
![Buscar Tickets Para Agendar Cita](/img/AtenciónAlUsuario/Acceso/Agendar-busqueda-de-tickets.gif)


Luego aparecerán los turnos de citas **disponibles** con su información:


- Fecha.
- Sede de Atención.
- Programa.
- Etiqueta.
- Especialidad.
- Médico.
- Acceso.
- Agenda día.
- Tipo de agenda.


 Ahora oprima el botón con el número del turno, saldrán las horas disponibles, una vez seleccionada la hora de la cita, aparecerá un mensaje de confirmación para agregar información opcional y una checklist que saldrá preguntado si la cita pertenece a un programa en los siguientes casos:


- Paciente perteneciente a un programa
- Paciente perteneciente a PyM  
- Paciente perteneciente a un programa PES
- Paciente perteneciente a PyM y PES


Finalmente, saldrá un recuadro de texto donde deberás digitar el número de teléfono del paciente para enviar un mensaje vía SMS a modo de recordatorio de la cita.


![Agendar Cita Encontrada](/img/AtenciónAlUsuario/Acceso/Agendar-cita-encontrada.gif)

Si el paciente ya tiene una cita asignada con esa especialidad, saldrá el siguiente mensaje de **advertencia**:

![Agendar Cita Encontrada](/img/AtenciónAlUsuario/Acceso/Cita-Asignada-Previamente.gif)

En casos **especiales**, Everest Inteligent tiene una configuracion **interna** para permitir que algunas especialidades puedan agendar multiples citas, un buen ejemplo de esto seria la especialidad de fisioterapia.


#### Agendar por ordenamiento
Hay especialidades que requieren órdenes para agendar su cita, para escoger la orden que desea usar oprima el botón de ordenamientos, el cual desplegará por filas la siguiente información:
 
 - Fecha de vencimiento de la orden.


 - Estado de la orden:


 - **Cups** de la orden.


  - Procedimiento asociado a la orden.


 - Cantidad de órdenes asignadas al paciente de un tipo.


 - Cantidad de órdenes ejecutadas de un tipo.




|     Vence    | Estado       |     Cups           |   Procedimiento   | Cantidad  | Cant ejecutada |
|:-------------|:------------ |:------------------:| :----------------:|:---------:|:--------------:|
|              |              |                    |                   |           |                |


Adicionalmente saldrá:
- Botón para mostrar todas las ordenes.
- botón para seleccionar el ordenamiento con el que se agendará su cita.


:::info


Un cups es la Clasificación Única de Procedimientos en Salud - CUPS corresponde a un ordenamiento lógico y detallado de los procedimientos en salud que se realizan en el país, identificados por un código y una descripción validada por los expertos, independientemente de la profesión o disciplina del sector salud que los realice. [**Resolución No. 2775 de 2022**](https://www.minsalud.gov.co/Normatividad_Nuevo/Resoluci%C3%B3n%20No.%202775%20de%202022.pdf)


:::


 Seleccione la orden de su interés para agendar la cita, ahora busque la cita con la especialidad derivada del ordenamiento, para finalmente continuar con el proceso normal de agendar cita.


![Agendar por ordenamiento](/img/AtenciónAlUsuario/Acceso/Agendar-Cita-Ordenamiento.gif)


:::info


Recuerde que la orden deben **coincidir** con la cita a asignar.


:::


Si no coinciden le puede ocurrir alguno de los siguientes **casos**:


#### Especialidad que necesita orden obligatoria
Si trata de asignar cita de una especialidad que requiere una orden obligatoria, verá el siguiente mensaje de error:


![Orden Obligatoria Error](/img/AtenciónAlUsuario/Acceso/Necesita-orden.png)


:::note


Pacientes con régimen subsidiado o contributivo no necesitarán órdenes para algunas especialidades que requieren orden obligatoria.


:::


#### Orden inválida para cita
Si selecciona una orden con **cups** incompatible con la especialidad tomada, saldrá el siguiente mensaje de error.






![Ordenamiento erróneo](/img/AtenciónAlUsuario/Acceso/Ordenamiento-erroneo.png)




#### Orden innecesaria
Si selecciona una orden para una especialidad que no la necesita, saldrá el siguiente mensaje de advertencia:


![Orden innecesaria advertencia](/img/AtenciónAlUsuario/Acceso/Orden-inecesaria.gif)




### Cancelar cita
Para cancelar una cita simplemente debes presionar el botón "**Citas usuario**" e identificar la cita a cancelar.


![Cancelar Cita](/img/AtenciónAlUsuario/Acceso/Cancelar-Cita.gif)


Posteriormente, aparecerá este mensaje de confirmación de cancelación de cita, preguntando la razón por la que será cancelada, si la razón no encaja con las opciones emergentes, puede seleccionar otra, para así escribir la razón adecuada.


![Razón Cancelación](/img/AtenciónAlUsuario/Acceso/Razones-cancelacion.jpg)


### Facturar citas
Para facturar una cita simplemente debes presionar el botón "Citas usuario" e identificar la cita a facturar, presionas el botón de acción para proceder, saldrá una ventana emergente que te indicará la **cuota moderadora**, el valor entregado por el paciente y las vueltas del pago facturación, vueltas que son calculadas automáticamente por el sistema. En pacientes con condiciones especiales saldrá un pequeño texto que lo informe. Finalmente, le das al botón facturar para enviar el resumen de la factura vía SMS y correo electrónico.


:::info


Las cuotas moderadoras son un aporte en dinero que corresponden al valor que deben cancelar los afiliados cotizantes y sus beneficiarios del Régimen Contributivo por la utilización de los servicios de salud con el objetivo de racionalizar y estimular el buen uso de estos, los valores se determinan dependiendo del rango A - B - C.  **ministerio de salud**


:::


![Facturación Acceso](/img/AtenciónAlUsuario/Acceso/fcPorCuotaModerador.gif)


#### Casos Exentos de pago


En algunos casos, el paciente será exentó del pago de la cuota moderadora de la cita por alguno de los siguientes motivos:


1. Exento de pago por marcación de PyM.
2. Exento de pago por orden ya pagada.
3. Exento de pago por cita marcada como programa especial.
4. CUPS Exento de pago.
5. Paciente que pertenece a régimen subsidiado.


![Facturación Acceso](/img/AtenciónAlUsuario/Acceso/Facturar-Excento.gif)














