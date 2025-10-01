# Ejercicio individual

Por Carlos Pizarro Morales.

## Contexto

Desarrollar una aplicación de línea de comandos en Node.js que reciba parámetros para convertir temperaturas entre Celsius y Fahrenheit, aplicando validaciones, colores en consola, mensajes claros de error y el uso del paquete yargs. Se busca que el alumno domine la ejecución controlada de programas y la resolución de errores comunes.

## Instrucciones

### 1. Crear la aplicación

- Crea un proyecto con `npm init`.
- Instala los paquetes necesarios:
    - `yargs` para manejo de argumentos.
    - `chalk` para colorear los mensajes en consola.

> (Opcional) `nodemon` para ejecutar de forma automática en desarrollo.

### 2. Implementación con yargs

- En `app.js`, configura `yargs` para recibir argumentos por consola:
    - `--temp`: valor numérico de temperatura.
    - `--unidad`: puede ser "c" o "f" para Celsius o Fahrenheit.
- Implementa validaciones:
    - Si falta algún parámetro obligatorio, mostrar error en rojo.
    - Si el tipo de unidad no es válido, mostrar advertencia.

### 3. Validación de argumentos

- Usa `yargs.demandOption()` para asegurar la entrada de los parámetros.
- Si el usuario no pasa `--temp` o `--unidad`, muestra error en rojo.

### 4. Conversión de temperatura

- En `helpers/convert.js` crea una función que reciba temp y unidad, y devuelva la conversión contraria:
    - Celsius a Fahrenheit
    - Fahrenheit a Celsius
    - Lanza un error si la unidad no es válida.

### 5. Colores y mensajes legibles

- Usa chalk para:
    - Resultados exitosos en verde.
    - Advertencias en amarillo.
    - Errores en rojo.

## Notas

- Hay una inconsistencia en la solicitud sobre el manejo del error en el tipo de unidad. Se pide que lancemos una advertencia en amarillo, pero luego que mostremos un error al intentar convertir. Si "lanzo un error" (throw Error) la aplicación se crasheará por lo que se ha optado por validar el tipo de unidad mostrando un segundo mensaje emanado desde el helper como un `console.error` para evitar crasheos.
- `nodemon` es enteramente innecesario en este proyecto así que no se ha instalado.

## Implementación

- Se ha creado el proyecto, sus archivos base y las dependencias solicitadas.
- Se ha creado el helper en `/helpers/convert.js` según lo solicitado.
- Se ha implementado `yargs` con las opciones necesarias. 
- Se ha agregado además información extra para el flag `--help`.
- El flag `--unidad` acepta 'C', 'F', 'c', y 'f'.
- Se ha creado un archivo `/msg.js` con los mensajes de usuario para mantener limpio `app.js`.