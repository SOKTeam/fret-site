---
title: Primeros pasos
description: De la instalación a su primer archivo entregado, en unos diez minutos.
order: 1
---

## Lo que necesita

- **Una máquina que siga encendida** mientras descarga: un servidor, un NAS, una Raspberry Pi o su ordenador.
- **Docker** en esa máquina. En Linux, también funciona solo el programa.
- **Los enlaces** de los archivos que quiere descargar.

## Instalar Fret

En la máquina elegida, abra un terminal y ejecute este comando:

```
docker run -d --name fret --restart unless-stopped \
  -p 8080:8080 -p 9666:9666 \
  -v fret-data:/data -v fret-downloads:/downloads \
  ghcr.io/opalehq/fret:latest
```

Fret se inicia, y vuelve a iniciarse solo con la máquina. Si su NAS tiene una interfaz para Docker, puede crear el contenedor allí, sin terminal, con los mismos datos: la imagen `ghcr.io/opalehq/fret:latest`, el puerto `8080` y las dos carpetas `/data` y `/downloads`.

> **Conviene saber** Sus archivos llegan a la carpeta montada en `/downloads`. Para encontrarlos directamente en su máquina, monte allí una de sus carpetas: la página [Installation](https://opalehq.github.io/fret/guide/installation/) de la documentación explica cómo.

## Abrir el muelle

En su navegador, abra `http://localhost:8080`, o la dirección de la máquina seguida de `:8080` si Fret funciona en otro sitio, por ejemplo `http://192.168.1.20:8080`.

En la primera visita, Fret muestra la pantalla **Primer arranque**. Elija una contraseña de al menos 8 caracteres, confírmela y haga clic en **Abrir el muelle**. Esta contraseña se pide en cada dispositivo nuevo.

Llega a **El muelle**: está vacío y listo.

## Añadir sus cuentas

Este paso es opcional. Si tiene un servicio debrid (AllDebrid, Real-Debrid) o una cuenta premium en un alojamiento (1fichier, Rapidgator, Pixeldrain), abra **Transportistas** en la barra superior y añada su clave. Fret la comprueba al instante:

| Sello | Qué significa |
| --- | --- |
| **Autorizada** | La clave es válida, Fret la usará. |
| **Rechazada** | La clave no se ha aceptado: compruébela y péguela de nuevo. |

Sin ninguna cuenta, Fret ya descarga los enlaces directos y el modo gratuito de los alojamientos que lo permiten.

## Enviar sus primeros enlaces

Haga clic en **Nuevo envío**, o pulse <kbd>N</kbd>, y pegue sus enlaces en **Enlaces por enviar**. Puede pegar un bloque de texto entero, un mensaje por ejemplo: Fret se queda con los enlaces e ignora el resto.

Un momento después, cada enlace se ha comprobado con su transportista:

| Estado | Qué significa |
| --- | --- |
| **Disponible** | El archivo está en línea. |
| **No encontrado** | El enlace está muerto: se dejará fuera del envío. |
| **A la salida** | El servicio no ha dicho nada por adelantado; el enlace se comprobará al salir. |

Bajo los enlaces, todo es opcional: el nombre del envío, una contraseña para los enlaces o archivos comprimidos protegidos, una carpeta del almacén (por ejemplo `series/doc`) y la prioridad. Por último, haga clic en **Enviar 3 paquetes**: el botón cuenta los paquetes de su envío.

## Seguir el viaje

Vuelve al muelle. Sus paquetes esperan en **En el muelle**, luego toman una puerta en cuanto queda una libre: pasan a **Recogido**, luego a **En tránsito**, con su velocidad y el tiempo restante.

Haga clic en un paquete: aparece su etiqueta, sellada en cada etapa. **Abrir el paquete** muestra los detalles, trozo a trozo, y el historial de su viaje.

A la llegada, Fret comprueba el archivo (**Control a la llegada**) y lo marca como **Entregado**. Si es un archivo comprimido, se desempaqueta en cuanto han llegado todos sus volúmenes.

## Encontrar el archivo

El archivo está en su carpeta de descargas, en la raíz o en la carpeta elegida para el envío.

Cuando todos los paquetes de un envío se han entregado, el envío deja el muelle por el **Almacén**: 24 horas después de su último paquete, o al instante si hace clic en **Guardar**. Puede encontrarlo allí en cualquier momento con la búsqueda.

## ¿Y ahora?

- [Enviar archivos](/es/guide/shipping): todo lo que permite un nuevo envío, prioridades y enlaces de carpeta incluidos.
- [Transportistas y cuentas](/es/guide/carriers): cómo elige Fret la mejor ruta para cada archivo.
- [Enviar desde el navegador](/es/guide/browser): enviar con un clic desde un sitio web.

<div class="more"><b>Para ir más lejos</b><p>La documentación técnica (en inglés), para los detalles y los ajustes avanzados: <a href="https://opalehq.github.io/fret/guide/installation/">Instalación detallada</a> · <a href="https://opalehq.github.io/fret/operate/configuration/">Configuración</a> · <a href="https://opalehq.github.io/fret/guide/installation/#as-a-systemd-service">Servicio systemd</a></p></div>
