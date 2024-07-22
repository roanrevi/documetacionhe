---
sidebar_position: 11
---

# Medicamentos
# Introducción
    Módulo dedicado a administración y parametrización de la información de los medicamentos agregandolos, editandolos y inactivandolos del software.

## En esta página aprenderás:


- ¿Como acceder al aplicativo?
- Buscar medicamentos
- Agregar un medicamento
- Editar un medicamento
- Inactivar un medicamento

### ¿Como acceder al aplicativo?
A la izquierda de la pantalla hay un panel con múltiples opciones, de las cuales seleccionamos **Configuración**, luego oprimimos el botón "**Medicamentos**" para continuar.

![Configuración seleccionada](/img/Configuración/Medicamentos/Medicamentos-selec.png)

Una vez dentro del aplicativo verá la información de las resoluciones tabulada de la siguiente manera:

| # |Codigo|Descripción| Presentación |Vademecum| Estado | Editar | Accion |
|:--|:----:|:---------:|:------------:|:-------:|:------:|:------:|:------:|
|   |      |           |              |         |        |        |        | 

### Buscar Medicamento
Para buscar un medicamento deberemos definir previamente a que Vademecun pertenece el medicamento que deseamos consultar, mediante el boton **Vademecum** ubicado en la esquina superior izquierda. Aparecerán todos los medicamentos pertenecientes al vedemecum seleccionado, para consultar un medicamento en especifico use la barra de busqueda ubicada en la esquina superior derecha de la pantalla, con la cual filtraremos los medicamentos por su numero, codigo, descripción y presentación.
 
![Buscar Medicamento](/img/Configuración/Medicamentos/Buscar-medicamento.gif)

:::info
Podra filtrar por medicamentos activos e inactivos mediante el boton de filtro ubicado del lado izquierdo de **Agregar Nuevo**
:::

### Agregar Medicamento
Para Agregar un medicamento deberá hacer click en el boton que esta ubicado encima de la barra de busqueda **Agregar Nuevo**, seguido a esto se abrirá una ventana, con los siguientes campos:

| Campo                          |  Obligatorio    |   Opcional    |
|:-------------                  |:---------------:| :------------:|
| Descipción                     |       x         |               |      
| Codigo                         |       x         |               |     
| Presentación                   |       x         |               |      
| Cantidad                       |       x         |               |      
| Cantidad maxima                |       x         |               |                 
| Valor                          |       x         |               |  
| Principio activo               |                 |       x       | 
| Vademecum                      |       x         |               | 
| Es insumo?                     |                 |       x       | 

![Agregar Medicamento](/img/Configuración/Medicamentos/Crear-medicamento.png)

### Editar Medicamento
Para editar un medicamento deberá hacer click en el boton ubicado en la columna "Editar", el cual desplegara una ventana identica a la generada por el boton **Agregar nuevo**, donde podra editar 
todos los campos previamente establecidos.

### Inactivar Medicamento
Para inactivar un medicamento deberás usar el boton ubicado en la columna "**Acción**", el cual abrira un mensaje de confirmación que deberas aceptar para finalmente inactivar la el medicamento seleccionado.

:::warning
El medicamento se inactivara directamente, recomendamos verificar el registro antes de proceder.
:::
