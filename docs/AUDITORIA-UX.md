# Auditoria UX - App Notas

## Heuristicas

| Heuristica | Problema original | Solucion aplicada |
|---|---|---|
| Visibilidad del estado | No hay ningun mensaje al agregar una nota | Mensaje despues de cada accion |
| Coincidencia con el mundo real | La lista no tiene titulo ni indica que hacer cuando esta vacia | Titulo "Mis notas" y texto "Aun no tienes notas" |
| Control y libertad | No se pueden eliminar las notas | Boton Eliminar con opcion Deshacer |
| Prevencion de errores | Se pueden agregar notas vacias | Boton desactivado si no hay texto |
| Reconocer, no recordar | El campo solo tiene placeholder, que desaparece al escribir | Etiqueta visible sobre el campo |

## Leyes aplicadas

- **Fitts:** boton Agregar grande (44px o mas) y junto al campo.
- **Hick:** las categorías se agrupan en "Estudios" y "Personal" para elegir más rápido.
- **Miller:** la pantalla se divide en dos bloques: "Nueva nota" y "Mis notas".

## Antes

![Pantalla original](antes.png)
![Lighthouse antes](lighthouse-antes.png)

## Despues

![Pantalla nueva](despues.png)
![Lighthouse despues](lighthouse-despues.png)