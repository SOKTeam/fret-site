---
title: Transportistas y cuentas
description: Añadir un servicio debrid o una cuenta premium, y entender cómo elige Fret su ruta.
order: 4
---

Fret recoge sus archivos en dos tipos de servicios:

- los **transportistas** son los propios alojamientos: 1fichier, Rapidgator, MEGA, Google Drive, Dropbox, MediaFire, Pixeldrain, WeTransfer;
- los **transitarios** son los servicios debrid, AllDebrid y Real-Debrid: con una suscripción, desbloquean los enlaces de muchos alojamientos y los entregan a toda velocidad.

Cualquier otro enlace `http` o `https` se descarga tal cual, como **enlace directo**. La pantalla **Transportistas** los muestra todos, con el estado de sus cuentas.

## Cómo elige Fret la ruta

Cuando un paquete sale, Fret prueba en este orden:

1. **sus transitarios** que admiten el alojamiento del enlace;
2. **su cuenta premium** en ese alojamiento;
3. **el modo gratuito** del alojamiento, cuando lo tiene;
4. **el propio enlace**, cuando ningún transportista lo conoce.

Cuando una ruta falla por la cuenta (clave rechazada, cuota agotada), Fret pasa solo a la siguiente. Cuando el problema es el propio archivo (enlace muerto, contraseña errónea), se detiene: otra ruta obtendría la misma respuesta.

## Añadir una cuenta

En la pantalla **Transportistas**, haga clic en el servicio, introduzca su clave o sus datos de acceso, y luego **Añadir**. Fret los comprueba al instante con el servicio, y después cada 12 horas.

| Servicio | Qué necesita | Dónde encontrarlo |
| --- | --- | --- |
| AllDebrid | Clave de API | En alldebrid.com, la sección «API keys» de su cuenta. |
| Real-Debrid | Token de API | En real-debrid.com/apitoken. |
| 1fichier | Clave de API | En los ajustes de su cuenta (suscriptores). Sin clave: modo gratuito. |
| Rapidgator | Usuario y contraseña | Los de su cuenta de Rapidgator. |
| Pixeldrain | Clave de API, opcional | En pixeldrain.com/user/api_keys. Sin clave: modo gratuito. |

MEGA, Google Drive, Dropbox, MediaFire y WeTransfer no necesitan cuenta: Fret descarga sus enlaces públicos.

Sus claves se cifran en el servidor y nunca vuelven a mostrarse completas, solo sus cuatro últimos caracteres. **Sustituir** cambia una clave, **Quitar** la borra, **Probar** la comprueba al momento y **Desactivar** la conserva sin usarla.

## El estado de sus cuentas

| Sello | Qué significa | Se usa para descargar |
| --- | --- | --- |
| **Autorizada** | Cuenta premium válida. | Sí |
| **Por comprobar** | Guardada, aún no comprobada. | Sí |
| **No premium** | Clave válida, pero sin suscripción. | No |
| **Caducada** | La suscripción ha terminado. | No |
| **Rechazada** | El servicio rechaza la clave o la contraseña. | No |
| **Inaccesible** | La comprobación ha fallado (servicio caído, red). | Si era premium en la última comprobación |
| **Desactivada** | Apartada con **Desactivar**. | No |

Cuando un servicio rechaza la clave durante una descarga, la cuenta pasa a **Rechazada** al instante. Cuando indica una cuota agotada, la cuenta se aparta durante una hora. En ambos casos, el paquete pasa a la siguiente ruta.

## Modo gratuito

Sin suscripción, algunos alojamientos solo aceptan unos pocos paquetes a la vez: uno para 1fichier, MEGA y Rapidgator, dos para Pixeldrain. Sus demás paquetes esperan su turno sin bloquear el resto del muelle. Un transitario autorizado o una cuenta premium eliminan este límite.

Algunos alojamientos imponen además una espera antes de cada descarga gratuita: el paquete queda entonces **Retenido en aduana** hasta la hora indicada, y después vuelve a salir solo.

> **Rapidgator** En modo gratuito, Rapidgator pide un captcha, que Fret no resuelve: sus enlaces esperan una cuenta o un transitario que lo admita.

<div class="more"><b>Para ir más lejos</b><p>La documentación técnica (en inglés), para los detalles y los ajustes avanzados: <a href="https://opalehq.github.io/fret/use/carriers/">Transportistas y transitarios</a> · <a href="https://opalehq.github.io/fret/reference/services/">Servicios compatibles</a></p></div>
