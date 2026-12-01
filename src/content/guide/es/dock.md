---
title: Seguir sus paquetes en el muelle
description: Las etapas de cada paquete, las puertas, la velocidad, los horarios del muelle.
order: 3
---

**El muelle** es la pantalla principal de Fret: todo lo que espera, viaja o acaba de llegar. Se actualiza en directo, no hay nada que recargar.

## Leer el muelle

El título dice lo que importa ahora mismo: «4 paquetes en tránsito.», «2 paquetes en el muelle.»… Debajo, una línea da la velocidad total, las puertas libres y la hora prevista de la última llegada.

La primera sección de la lista, **En las puertas**, muestra las puertas del muelle: cada puerta lleva un paquete a la vez, con su avance y el tiempo restante. Una puerta libre sigue en la lista, atenuada, **esperando un paquete**.

Los demás paquetes se ordenan por etapa:

| Lista | Paquetes |
| --- | --- |
| **En el muelle** | Esperando una puerta, retenidos o esperando un nuevo intento. |
| **En tránsito** | Recogidos, retenidos en aduana, en control o desempaquetándose. |
| **Entregado** | Llegados al almacén. |
| **Desempaquetado** | Archivos comprimidos entregados cuyo contenido se ha extraído. |
| **Devoluciones** | Enlaces muertos, paquetes dañados y archivos que ya están en el almacén. |

Haga clic en una puerta o un paquete: su **etiqueta** aparece a la derecha, con su número, su destino, su peso, su transportista y un resguardo sellado con sus últimas etapas.

## Qué significa cada etapa

| Etapa | Qué ocurre |
| --- | --- |
| **En el muelle** | El paquete espera una puerta libre. |
| **Recogido** | Fret busca la mejor ruta para este archivo. |
| **En tránsito** | El archivo se está descargando. |
| **Retenido en aduana** | El alojamiento impone una espera: el paquete vuelve a salir solo a la hora indicada. |
| **Entrega fallida** | La red o el servidor han fallado: Fret lo vuelve a intentar solo, cada vez más espaciado. |
| **Retenido en el muelle** | El paquete espera algo de usted; su motivo dice qué. |
| **Control a la llegada** | Fret comprueba el tamaño del archivo que ha llegado. |
| **Entregado** | El archivo está en el almacén. |
| **Devuelto al remitente** | El enlace está muerto o el acceso se ha denegado. |
| **Paquete dañado** | El tamaño no coincide a la llegada. |

Qué hacer cuando un paquete está retenido se explica en [Preguntas y solución de problemas](/es/guide/faq).

## Actuar sobre un paquete

**Abrir el paquete** muestra su página: sus trozos descargándose uno al lado del otro, el historial de su viaje y sus acciones.

| Botón | Efecto |
| --- | --- |
| **Retener en el muelle** | Aparta el paquete; en tránsito, conserva lo que ya ha recibido. |
| **Liberar** | Lo devuelve al muelle: se reanuda donde se detuvo. |
| **Devolver al muelle** | Le da una nueva oportunidad, ahora mismo. |
| **Quitar del muelle** | Para un paquete entregado: deja el muelle, el archivo se queda en el almacén. |

Para un envío entero, **Pasar al frente** lo hace salir antes que los demás envíos de la misma prioridad.

## Cerrar el muelle

**Cerrar el muelle**, bajo las listas, detiene todas las salidas: los paquetes en tránsito vuelven al muelle conservando lo que han recibido, y se reanudan cuando hace clic en **Abrir el muelle**. Un corte, un reinicio o una actualización tienen el mismo efecto: no se pierde nada.

## Horarios del muelle

En **Ajustes › Horarios del muelle**, puede programar franjas cada semana. Cada franja tiene sus días, su hora de inicio y de fin, y una acción:

| Acción | Durante la franja |
| --- | --- |
| **Franja nocturna** | Los envíos **Nocturno** pueden salir. |
| **Limitar el gálibo** | La velocidad del muelle se limita al valor elegido. |
| **Cerrar el muelle** | No sale nada. |

Una franja que termina antes de empezar pasa la medianoche: `22:00 → 06:00` cubre la noche. Los cambios se aplican tras **Guardar los horarios**.

> **Ejemplo** Para dejar libre su conexión durante el día: de lunes a viernes, de 08:00 a 19:00, **Limitar el gálibo** a 2 MB/s.

<div class="more"><b>Para ir más lejos</b><p>La documentación técnica (en inglés), para los detalles y los ajustes avanzados: <a href="https://opalehq.github.io/fret/use/dock/">El muelle</a> · <a href="https://opalehq.github.io/fret/use/dock-hours/">Horarios del muelle</a> · <a href="https://opalehq.github.io/fret/reference/statuses/">Estados</a></p></div>
