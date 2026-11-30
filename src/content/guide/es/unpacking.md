---
title: Desempaquetado
description: Archivos comprimidos que se abren solos, contraseñas, y qué hacer cuando falla.
order: 6
---

Cuando un paquete entregado es un archivo comprimido, Fret lo **desempaqueta** en la misma carpeta, en cuanto han llegado todos sus volúmenes. El paquete pasa entonces a la lista **Desempaquetado** del muelle.

## Archivos comprimidos admitidos

| Formato | Nombres reconocidos | Con contraseña |
| --- | --- | --- |
| ZIP | `nombre.zip` | No: los ZIP cifrados se rechazan |
| RAR, RAR5 | `nombre.rar`, o en volúmenes `nombre.part1.rar`, `nombre.part2.rar`… o `nombre.r00`, `nombre.r01`… | Sí |
| 7z | `nombre.7z`, o en volúmenes `nombre.7z.001`, `nombre.7z.002`… | Sí |

Un archivo en varios volúmenes se desempaqueta una sola vez, desde el primero, cuando **todos** sus volúmenes se han entregado. Primero se abre fuera de la vista, en una carpeta oculta, y luego se coloca de una vez: nunca verá un archivo extraído a medias.

## Contraseñas

Fret prueba, por orden:

1. la **contraseña del envío**, indicada en el nuevo envío;
2. sus **contraseñas guardadas**, en **Ajustes › Recogida y desempaque**, una por línea;
3. ninguna contraseña.

La primera que abre el archivo gana.

## Opciones

En **Ajustes › Recogida y desempaque**:

- **Desempaque automático**, activado por defecto: desempaquetar en cuanto un archivo comprimido está completo. Desactivado, los archivos se quedan como están hasta que usted lo pida.
- **Tirar las cajas**, desactivado por defecto: eliminar el archivo comprimido y sus volúmenes tras un desempaquetado **correcto**. Un desempaquetado fallido nunca elimina nada.

## Cuando el desempaquetado falla

El paquete sigue **Entregado**, y su página muestra **Desempaque pendiente** con el motivo:

| Motivo | Qué hacer |
| --- | --- |
| Contraseña ausente o incorrecta | Escríbala en **Contraseña del archivo**, y luego **Desempaquetar**. |
| Falta un volumen | Compruebe que todos los volúmenes forman parte del envío, y luego **Desempaquetar**. |
| ZIP cifrado | Fret no puede abrirlo: desempaquételo usted mismo. |
| Archivo dañado | El paquete pasa a **Paquete dañado**: **Devolver al muelle** lo descarga de nuevo. |

La contraseña que escribe pasa a ser la contraseña del envío. La misma acción existe en el almacén: **Desempaquetar de nuevo**.

<div class="more"><b>Para ir más lejos</b><p>La documentación técnica (en inglés), para los detalles y los ajustes avanzados: <a href="https://sokteam.github.io/fret/use/unpacking/">Desempaquetado</a></p></div>
