---
title: Preguntas y solución de problemas
description: Respuestas a las preguntas frecuentes, y qué hacer cuando un paquete no sale o no llega.
order: 9
---

## General

### ¿Fret es gratuito?

Sí. Fret es software libre, su código es abierto, bajo la licencia AGPL-3.0. No hay versión de pago ni cuenta que crear.

### ¿Necesito un servicio debrid?

No. Sin él, Fret pasa por sus cuentas premium, el modo gratuito de los alojamientos o el enlace directo. Con AllDebrid o Real-Debrid, abre además todos los alojamientos de su suscripción.

### ¿Fret gestiona torrents o captchas?

No. Fret se dedica a las descargas directas: los torrents y los enlaces magnet no están previstos, y no resuelve captchas. Un alojamiento que pide uno, como Rapidgator en modo gratuito, pasa por una cuenta o un transitario.

### ¿Pueden usarlo varias personas?

Fret está hecho para una persona: una sola contraseña protege todo el muelle. Varios dispositivos pueden iniciar sesión con esa contraseña.

### ¿Qué pasa si Fret se reinicia en medio de una descarga?

No se pierde nada. Los paquetes en tránsito se reanudan exactamente donde estaban, siempre que el servidor de origen acepte enviar el resto del archivo. Si no, el paquete vuelve a empezar, antes que arriesgarse a un archivo dañado.

### ¿Cómo actualizo Fret?

Con Docker Compose, dos comandos: `docker compose pull`, luego `docker compose up -d`. Sus ajustes y sus envíos se conservan, y las transferencias en curso se reanudan.

## Un paquete no sale o no llega

Fret reconoce cada problema y actúa solo cuando puede. Abra el paquete: su **motivo** dice lo que pasa.

| Lo que ve | Por qué | Qué hacer |
| --- | --- | --- |
| **Entrega fallida** | Corte de red o servidor saturado. | Nada: Fret lo vuelve a intentar solo, cada vez más espaciado. Tras 5 intentos, el paquete queda retenido; **Liberar** lo pone en marcha de nuevo. |
| **Retenido en aduana** | El alojamiento impone una espera en modo gratuito. | Nada: el paquete vuelve a salir solo a la hora indicada. |
| **Devuelto al remitente** | El enlace está muerto, o el acceso se ha denegado. | Compruebe el enlace. Si vuelve a funcionar, **Devolver al muelle**. |
| **Retenido en el muelle**, contraseña | El enlace está protegido. | Elimine el paquete y envíe de nuevo el enlace con la contraseña correcta. |
| **Retenido en el muelle**, solo suscriptores | El archivo necesita una cuenta premium. | Añada una cuenta o un transitario, y luego **Liberar**. |
| **Retenido en el muelle**, clave rechazada o cuota | Su cuenta ha sido rechazada. | Fret ya ha probado las otras rutas. Corrija la cuenta en **Transportistas**, y luego **Liberar**. |
| **Paquete dañado** | El tamaño no coincide a la llegada. | **Devolver al muelle** lo descarga de nuevo, desde el principio. |
| **Ya en el almacén** | El archivo ya existe. | No se ha sobrescrito nada. Para descargarlo de nuevo, elimine o cambie el nombre del antiguo, y luego **Devolver al muelle**. |

## Otros problemas

### No sale nada del muelle

Mire la línea encima del título: **MUELLE CERRADO** significa que el muelle se cerró a mano o por los **horarios del muelle**. Vuelva a abrirlo con **Abrir el muelle**, o revise sus franjas en los ajustes. Compruebe también que los envíos **Nocturno** no están simplemente esperando su franja.

### Todo va lento

Mire el **gálibo** en los ajustes y en los horarios del muelle: se aplica el más bajo de los límites. En modo gratuito, un alojamiento también puede limitar la velocidad o aceptar solo un paquete a la vez.

### La interfaz muestra «Conexión perdida»

Fret ya no responde: se está reiniciando, o la red se ha caído. La interfaz se vuelve a conectar sola en cuanto vuelve, y el muelle se recarga.

### He olvidado mi contraseña

La página [Troubleshooting](https://opalehq.github.io/fret/operate/troubleshooting/) de la documentación explica cómo borrarla del servidor. Fret le pide entonces una nueva, como en el primer arranque: sus envíos, sus cuentas y sus tokens se conservan.

<div class="more"><b>Para ir más lejos</b><p>La documentación técnica (en inglés), para los detalles y los ajustes avanzados: <a href="https://opalehq.github.io/fret/reference/statuses/">Estados</a> · <a href="https://opalehq.github.io/fret/operate/troubleshooting/">Solución de problemas</a> · <a href="https://opalehq.github.io/fret/operate/upgrading/">Actualizar</a></p></div>
