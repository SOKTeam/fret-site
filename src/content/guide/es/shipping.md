---
title: Enviar archivos
description: Pegar enlaces, comprobar el envío antes de la salida, elegir su carpeta y su prioridad.
order: 2
---

Un **envío** agrupa enlaces que viajan juntos: misma carpeta, misma prioridad, misma contraseña. Cada enlace se convierte en un **paquete**. Abra la pantalla con **Nuevo envío**, bajo las listas del muelle, o pulse <kbd>N</kbd> desde cualquier pantalla.

## Pegar sus enlaces

Pegue sus enlaces en **Enlaces por enviar**. El campo acepta cualquier texto:

- cada enlace `http` o `https` se convierte en un paquete, en el orden del texto;
- un enlace pegado dos veces solo cuenta una vez;
- el resto (palabras, otros tipos de enlaces) se ignora, y Fret indica cuántos fragmentos ha dejado fuera.

Un envío puede contener hasta 1000 enlaces.

## La comprobación antes de la salida

Menos de un segundo después de que deje de escribir, Fret consulta al transportista de cada enlace. Cada fila muestra el nombre del archivo, su transportista, su peso y su disponibilidad: **Disponible**, **No encontrado** (el paquete se dejará fuera) o **A la salida** (el enlace se comprueba al salir).

Esta comprobación es solo una vista previa: aunque falle, puede enviar.

## Preparar el envío

Bajo los enlaces, cuatro campos, todos opcionales:

| Campo | Para qué sirve |
| --- | --- |
| **Nombre del envío** | Vacío: el nombre del archivo para un solo enlace, si no «Envío de 3 paquetes». |
| **Contraseña** | Para los enlaces protegidos (1fichier, MediaFire, WeTransfer, o a través de un transitario) y para los archivos comprimidos que hay que desempaquetar. |
| **Almacén** | Una carpeta dentro de su carpeta de descargas, como `series/doc`. Vacío: la raíz. |
| **Prioridad** | **Estándar**, **Exprés** o **Nocturno**, ver más abajo. |

A la derecha, la **vista previa de la etiqueta** muestra el envío tal como saldrá: su carpeta, su peso total, sus transportistas y su prioridad. Haga clic en **Enviar 3 paquetes**, o pulse <kbd>Cmd</kbd> + <kbd>Enter</kbd> (<kbd>Ctrl</kbd> + <kbd>Enter</kbd>) en el campo de enlaces.

## Prioridades

| Prioridad | Cuándo salen los paquetes |
| --- | --- |
| **Estándar** | Por turno, en el orden de los envíos. |
| **Exprés** | Antes que todos los demás, en la siguiente puerta libre. |
| **Nocturno** | Durante la franja nocturna de los [horarios del muelle](/es/guide/dock). Sin franja nocturna, después de todos los demás. |

Una transferencia en curso nunca se detiene para hacer sitio: la prioridad solo decide quién toma la **siguiente** puerta libre. Puede cambiar la prioridad de un envío más tarde, desde la página de cualquiera de sus paquetes.

## Enlaces de carpeta

Un enlace de carpeta de MEGA, Google Drive, MediaFire o Pixeldrain es un **grupaje**: al salir, Fret lo abre y lo sustituye por un paquete por archivo, en el mismo envío. El árbol de la carpeta se reconstruye en el almacén. Una carpeta puede contener hasta 1000 archivos.

## Un enlace ya conocido

Fret nunca descarga dos veces lo mismo. Un enlace que ya está en el muelle o ya se ha entregado, o un archivo que ya existe en la carpeta de destino, se convierte en un paquete **Ya en el almacén**, en la lista **Devoluciones**. Nada se sobrescribe.

Para descargarlo de nuevo, primero elimine o cambie el nombre del archivo existente, luego abra el paquete y haga clic en **Devolver al muelle**.

<div class="more"><b>Para ir más lejos</b><p>La documentación técnica (en inglés), para los detalles y los ajustes avanzados: <a href="https://sokteam.github.io/fret/use/new-shipment/">Nuevo envío</a> · <a href="https://sokteam.github.io/fret/use/command-line/">Línea de comandos</a></p></div>
