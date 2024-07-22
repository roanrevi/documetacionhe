---
sidebar_position: 7
---
## Introducción
En esta pagina encontraras el Analisis y Plan, Diagnostico e Incapacidad los cuales se elaboran con base a la evaluacion del paciente y el concepto del profesional de la salud.

## En esta pagina aprenderás:

- A registrar Análisis y Plan
- A registrar Diagnósticos
- A generar Incapacidades
- A gestionar de Riesgo

## Análisis y Plan

En esta sección podrás realizar el análisis y plan el cual  deberá basarse en la evaluación del paciente y la descripción  de sus motivos de consulta. Tendrás un botón de **Historial**  donde podrá consultar los análisis anteriores que haya tenido el paciente, dado el caso que el paciente noha tenido atenciones previas  mostrara un mensaje informando que no encontró ningún histórico. Podrás escribir en el recuadro la cantidad de caracteres que consideres permites para el análisis y plan.

![Analisis](/img/Asistencial/Analisis.gif)


## Diagnóstico

En esta sección podrás escoger los diagnósticos relacionados que requiere la consulta, en la casilla podrás escribir al menos 3 letras para que te arroje la búsqueda de diagnósticos relacionados, podrás escoger cuantos diagnósticos consideres y luego debes presionar el botón de la derecha de **Agregar**, para eliminar uno de estos diagnósticos podrás presionar la **X** que se encuentra a la derecha del nombre.
De igual manera tendrá que  escoger el tipo diagnostico principal, finalidad de consulta y causa externa de las múltiples  opciones que se tienen, estos datos son de carácter  obligatorio, muestra de esto es el subrayado de color rojo alrededor de cada casilla.


-  Tipo diagnóstico principal:
    - Confirmado Nuevo
    - Confirmado Repetido
    - Impresion Diagnostica

- Finalidad de consulta
    - Valoracion integral 

![Diagnostico](/img/Asistencial/Diagnostico.gif)
## Incapacidad

En esta sección podrás generar una incapacidad si así lo requiere el paciente,  la incapacidad  se realiza por los días que considere se pertinente según su diagnostico,
seleccionamos el checkbox de **¿Tiene Incapacidad?** inmediatamente se desplegarán múltiples  opciones, la primera de estas un otro checkbox indicando si es una  prórroga  se seleccionara según sea el caso, luego vendrá el  diagnostico principal el cual está relacionado con el diagnostico el cual se escogió en la secciona anterior, en diagnostico relacionado tendremos la posibilidad de dejarlo vacío o usar uno de los diagnósticos que se hayan agregado adicionales en la sección anterior.
El tipo de incapacidad se seleccionra segun el profesional  considere pertinente, este campo es obligatorio.
La **Fecha de inicio** de la incapacidad esta seleccionada por defecto con la fecha del día de atencion pero puede ser modificada por el profesional según criterio, este campo es obligatorio.
Los **Numeros Dias** se define por estándar según el diagnóstico principal y puede ser modificado por el profesional según su criterio.
La **Fecha Final** se calcula automaticamente segun el Numero de dias que el profesional considero.
Por ultimo es necesario una observación para cerrar la incapacidad ya que es un campo obligatorio


| Campo                          |  Modificable    |  No Modificable  | 
|:-------------                  |:---------------:| :-------------:|
| ¿Tiene incapacidad?            |        x         |              |
| Prórroga                       |        x         |              |
| Diagnóstico Principal          |        x         |              |
| Tipo Incapacidad               |        x         |              |
| Fecha Incapacidad              |        x         |              |
| Número Días                    |       x          |              |
| Fecha Final                    |                  |       x      |
| Grupo de servicios             |       x          |              |
| Modalidad de la prestación del servicio|       x  |              |
| Observación                    |       x          |              |


En los casos donde el **Tipo Incapacidad** se escoga Enfermedad General, Enfermedad Profesional se desplegaran los campos de **Grupo de servicios**, **Modalidad de la prestación del servicio** los cuales son campos obligatorios.

Para el campo de **Licencia de Maternidad** al momento de seleccionarlo se activaran los siguientes campos los cuales son obligatorios:

| Campo                          |  Campo           |  
|:-------------                  |:---------------: | 
| Prestador Servicio de salud    |  Fecha Probable de parto                 |   
| Edad Gestacional               |        Embarazo Múltiple                 |              
| Número de nacidos vivos        |      Número de cetificado nacidos vivos  |             


![Incapacidad](/img/Asistencial/Incapacidad.gif)
