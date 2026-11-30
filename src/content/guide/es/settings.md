---
title: Ajustes
description: Todos los ajustes de Fret en palabras sencillas. Todo se aplica al instante, sin reiniciar.
order: 8
---

Abra los ajustes con el engranaje, arriba a la derecha. Todo lo que cambie se aplica **al instante**, sin reiniciar Fret.

## Gálibo

El **gálibo** es la velocidad máxima de todo el muelle, repartida entre las descargas. Elija un valor propuesto, **Sin límite**, u **otro** para escribir el suyo. Las descargas en curso se frenan o se aceleran al instante.

> **Conviene saber** Para dejar sitio en su conexión, elija un gálibo un poco por debajo de su ancho de banda. Los [horarios del muelle](/es/guide/dock) también pueden bajarlo solo a ciertas horas.

## Puertas del muelle

- **Puertas del muelle**: cuántos paquetes viajan a la vez, de 1 a 12. Por defecto: 3.
- **Segmentos por paquete**: en cuántos trozos se descarga a la vez un archivo grande, de 1 a 16. Por defecto: 4. Algunos servicios aceptan menos.
- **Muelle abierto**: desactivado, no sale nada, y los paquetes en tránsito vuelven al muelle conservando lo que han recibido.

## Horarios del muelle

Franjas semanales para cerrar el muelle, limitar el gálibo o abrir la franja de los envíos **Nocturno**. Ver [Seguir sus paquetes en el muelle](/es/guide/dock).

## Guardar los envíos entregados

Cuánto tiempo se queda en el muelle un envío completamente entregado antes de pasar al [almacén](/es/guide/warehouse): 1 hora, 6 horas, 1 día (por defecto), 3 días, 7 días, o **Nunca**.

## Recogida y desempaque

- **Recogida (Click'n'Load)**: recibir los enlaces de los sitios web y de las extensiones. Ver [Enviar desde el navegador](/es/guide/browser).
- **Confirmar los envíos recogidos**: los envíos recogidos esperan su visto bueno en el muelle. Activado por defecto, y mejor dejarlo así.
- **Desempaque automático** y **Tirar las cajas**: ver [Desempaquetado](/es/guide/unpacking).
- **Contraseñas guardadas**: una por línea, probadas después de la del envío.

## Apariencia

Estas opciones solo se aplican **a este navegador**:

- **Tema**: **Muelle de noche** (oscuro), **Muelle de día** (claro) o **Auto** para seguir a su sistema;
- **Idioma**: por defecto, el de su navegador.

## Acceso al muelle

**Cambiar la contraseña**: escriba la actual y luego la nueva, de al menos 8 caracteres. Todos los dispositivos tienen que volver a iniciar sesión, este incluido.

## Tokens de API

Los tokens permiten a la línea de comandos y a sus scripts usar Fret sin navegador. Dé un nombre al token, haga clic en **Crear** y luego en **Copiar**: se muestra **una sola vez**. **Revocar** lo elimina, y los scripts que lo usaban pierden el acceso al instante.

<div class="more"><b>Para ir más lejos</b><p>La documentación técnica (en inglés), para los detalles y los ajustes avanzados: <a href="https://sokteam.github.io/fret/use/settings/">Ajustes</a> · <a href="https://sokteam.github.io/fret/operate/configuration/">Configuración</a> · <a href="https://sokteam.github.io/fret/api/">API</a></p></div>
