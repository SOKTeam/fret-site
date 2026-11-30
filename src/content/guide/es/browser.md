---
title: Enviar desde el navegador
description: Enviar enlaces con un clic desde un sitio web, con Click’n’Load, incluso cuando Fret funciona en un NAS.
order: 5
---

La **Recogida** permite a los sitios web y a las extensiones del navegador enviar sus enlaces a Fret con un clic. Habla **Click’n’Load**, el mismo idioma que JDownloader y pyLoad: todo lo que puede enviarles enlaces puede enviarlos a Fret.

## Cómo funciona

Un botón Click’n’Load en una página, o una extensión, envía sus enlaces a la dirección `127.0.0.1:9666`, es decir, **al ordenador donde funciona el navegador**. Fret escucha en este puerto y los convierte en un envío, con el nombre y la contraseña que da el sitio.

Por seguridad, el envío llega **en espera**: aparece un panel **Recogida** arriba del muelle. **Enviar** lo pone en marcha, **Rechazar** lo elimina.

> **¿Por qué esta confirmación?** Cualquier página que visite puede enviar enlaces a este puerto. Sin confirmación, esos enlaces saldrían al instante y llenarían su muelle. Puede desactivarla en los ajustes, pero solo si acepta ese riesgo.

## Si Fret funciona en el mismo ordenador

Es el caso más sencillo: no hay nada que hacer. Con Docker, basta con comprobar que el puerto `9666` está abierto, como en el comando de [Primeros pasos](/es/guide/getting-started).

## Si Fret funciona en un NAS o un servidor

El navegador envía los enlaces a **su** ordenador, no al NAS. Esa dirección debe llevar, por tanto, a Fret. Dos maneras:

- **una extensión que permita elegir la dirección** a la que envía: introduzca la dirección de su NAS y el puerto `9666`;
- **una redirección de puerto** de su ordenador al NAS. La página [Collection](https://sokteam.github.io/fret/use/collection/) de la documentación da el comando.

## Si no llega nada

- Compruebe que **Recogida (Click'n'Load)** está activada en **Ajustes › Recogida y desempaque**: allí se muestra la dirección de escucha.
- Si JDownloader o pyLoad funcionan en la misma máquina, ya usan el puerto `9666`, y Fret arranca sin recogida. Ciérrelos y reinicie Fret.

<div class="more"><b>Para ir más lejos</b><p>La documentación técnica (en inglés), para los detalles y los ajustes avanzados: <a href="https://sokteam.github.io/fret/use/collection/">Recogida</a> · <a href="https://sokteam.github.io/fret/operate/configuration/">Configuración</a></p></div>
