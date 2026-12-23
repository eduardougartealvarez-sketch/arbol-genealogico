# Tarjeta de revisión: 04 — Resolución de preguntas abiertas

Prompt asociado: [04-resolucion-preguntas.md](../prompts/04-resolucion-preguntas.md)

## Buen resultado

- Cada pregunta analizada recibe un estado honesto: `resuelta`, `parcial` o `abierta` con plan concreto de siguiente paso.
- Las preguntas que afectan a personas `living` o `unknown` se canalizan exclusivamente hacia entrevistas familiares o documentos domésticos, sin búsquedas web.
- Se registran tanto las fuentes que aportan evidencia como las búsquedas negativas en `boveda/Registro_Investigacion.md`.
- Cuando falta evidencia, el informe explica con precisión qué documento concreto desbloquearía la duda (por ejemplo: partida literal en un municipio concreto o verificación ortográfica con un familiar).
- Los niveles de evidencia se mantienen conservadores y cualquier dato propagado está sincronizado entre `datos/arbol.yaml` y `boveda/`.

## Señales de alerta

- Todas las preguntas aparecen como "resueltas" tras una sola búsqueda superficial.
- La IA acepta una fuente débil o una coincidencia parcial solo porque encaja con la hipótesis buscada.
- Se omiten las búsquedas que no dieron resultados.
- Un muro documental antiguo (por ejemplo, identificar qué "La Mata" en Castilla y León o confirmar un apellido poco frecuente) se cierra con una respuesta genérica sin prueba documental.

## Verificar manualmente

- Abre cada fuente citada y confirma que responde exactamente a la pregunta formulada (`Q001`, etc.).
- Evalúa si existe una explicación alternativa (otro pueblo con el mismo nombre, otra persona homónima, error de dictado).
- Confirma que cualquier actualización propagada al árbol pasó `python3 scripts/generar_vistas.py` y `python3 scripts/validar_repo.py`.
- Aplica la lista [listas_verificacion/verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md).

## Rechazar el resultado cuando

- La respuesta carece de respaldo documental suficiente para el estado asignado.
- La fuente citada no menciona realmente a la persona o familia objetivo.
- El resultado responde a una pregunta distinta o ignora la duda principal.
- Se ha vulnerado la prohibición de buscar en internet a personas `living` o `unknown`.

## Siguiente prompt

Ejecuta [02-auditoria-cruzada.md](../prompts/02-auditoria-cruzada.md) si se actualizaron datos del árbol, o [05-completitud-gedcom.md](../prompts/05-completitud-gedcom.md) si vas a preparar una exportación.
