---
title: El almacén
description: Dónde llegan sus archivos, cómo se guardan los envíos y cómo encontrarlos.
order: 7
---

El **almacén** son dos cosas:

- en su disco, su **carpeta de descargas**, donde se entrega cada paquete;
- en la interfaz, la pantalla **Almacén**: el **registro** de los envíos que han llegado y el **estado** de su disco.

El muelle guarda lo que se mueve, el almacén lo que ha llegado.

## Adónde van los archivos

Cada envío se entrega en la carpeta elegida en el nuevo envío (`series/doc`, por ejemplo), o en la raíz. Un enlace de carpeta reconstruye su propio árbol.

Un archivo que se está descargando lleva la extensión `.fret`, y toma su nombre real al entregarse. Un archivo que ya existe **nunca se sobrescribe**: el paquete se marca **Ya en el almacén** en su lugar.

## Guardar los envíos

Un envío se **guarda**, deja el muelle por el registro, cuando **todos** sus paquetes se han entregado:

- solo, tras el plazo elegido en **Ajustes › Guardar los envíos entregados**: 1 día por defecto, de 1 hora a 7 días, o **Nunca**;
- al instante, con **Guardar 2 envíos entregados** en el muelle, o **Guardar en el almacén** en la página de uno de sus paquetes.

Un envío con una devolución al remitente o un paquete dañado se queda en el muelle, para que usted lo vea. Guardar no cambia nada en el disco: el envío solo cambia de pantalla.

## El registro

Los envíos guardados se listan del más reciente al más antiguo.

- **Buscar en el registro**: una palabra del nombre de un envío, de un paquete o de un enlace, o un número de paquete como `FR-0042`.
- **Todos los transportistas**: mostrar solo los envíos de un transportista.

Haga clic en un envío: aparece su etiqueta, con sus paquetes y su carpeta. Puede entonces:

| Acción | Efecto |
| --- | --- |
| **Desempaquetar de nuevo** | Vuelve a lanzar el desempaquetado de sus archivos comprimidos, con una contraseña si hace falta. |
| **Quitar del registro** | El envío sale del registro; los archivos se quedan en el disco. |
| **Eliminar los archivos** | Borra también sus archivos del disco. Fret pide confirmación. |

## El estado del disco

A la derecha de la pantalla, **Tu disco** muestra el espacio usado y el espacio libre, y las carpetas más pesadas del almacén.

<div class="more"><b>Para ir más lejos</b><p>La documentación técnica (en inglés), para los detalles y los ajustes avanzados: <a href="https://opalehq.github.io/fret/use/warehouse/">El almacén</a></p></div>
