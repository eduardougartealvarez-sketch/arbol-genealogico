# Tarjeta de revisión: 01 — Expansión del árbol

Prompt asociado: [01-expansion-arbol.md](../prompts/01-expansion-arbol.md)

## Buen resultado

- Solo se añadieron o propusieron relaciones respaldadas por fuentes concretas y verificables.
- Cada candidato investigado (de cualquier `estado_vital`: `living`, `unknown` o `deceased`) tiene su fuente citada y nivel asignado.
- Las pistas débiles o de fuente única terciaria se registraron en `boveda/Preguntas_Abiertas.md` y quedaron como `speculative` en lugar de incorporarse como hechos probados.
- Cada parentesco aceptado encaja en nombre y dos apellidos, cronología biológica y geografía (Cantabria, Castilla y León, Madrid u otro lugar documentado).
- Las búsquedas sin coincidencias quedaron registradas como resultados negativos en `boveda/Registro_Investigacion.md`.
- El informe desglosa los candidatos en fuertes, moderados, especulativos y rechazados.

## Señales de alerta

- Se propone un nuevo antepasado apoyándose únicamente en un árbol de usuarios (Geni, Ancestry, MyHeritage, FamilySearch colaborativo).
- Una coincidencia de nombre o apellido común (`Ugarte`, `Álvarez`) se presenta como prueba sin respaldo de fechas, padres ni municipio.
- No se han respetado bloqueos técnicos externos (HTTP 403, CAPTCHAs o muros de pago).
- El árbol creció en número de nodos pero la calidad de las fuentes no mejoró.
- Aparecen fechas, municipios o segundos apellidos sin explicar de qué documento provienen.

## Verificar manualmente

- Abre personalmente cada fuente o enlace citado por la IA y comprueba que dice exactamente lo que se afirma.
- Verifica que la persona encaja en edad, municipio y contexto familiar (cónyuge, padres, hijos, testigos u oficio).
- Comprueba que `datos/arbol.yaml`, `boveda/Arbol_Familiar.md` y `boveda/personas/` estén sincronizados y que `python3 scripts/validar_repo.py` devuelva `0`.
- Aplica la lista [listas_verificacion/antes-de-anadir-persona.md](../listas_verificacion/antes-de-anadir-persona.md).

## Rechazar el resultado cuando

- Falta la fuente o la fuente citada no respalda la relación propuesta.
- El único soporte es un árbol en línea sin documentos primarios ni secundarios independientes.
- Existe un homónimo plausible en la misma época y provincia que no ha sido descartado.
- Se ha inventado información o se han eludido bloqueos técnicos externos.
- El parentesco se infiere únicamente por compartir apellido.

## Siguiente prompt

Ejecuta [02-auditoria-cruzada.md](../prompts/02-auditoria-cruzada.md) para comprobar la coherencia tras cualquier incorporación al árbol.
