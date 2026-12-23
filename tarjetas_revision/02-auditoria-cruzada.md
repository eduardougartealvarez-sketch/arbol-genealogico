# Tarjeta de revisión: 02 — Auditoría cruzada

Prompt asociado: [02-auditoria-cruzada.md](../prompts/02-auditoria-cruzada.md)

## Buen resultado

- Todas las discrepancias entre `datos/arbol.yaml`, `boveda/Arbol_Familiar.md`, `boveda/personas/*.md` y transcripciones aparecen agrupadas por persona y campo.
- Cada corrección explica qué fuente prevaleció y por qué según la jerarquía (Nivel 1 > Nivel 2 > Nivel 3).
- Ningún dato contradictorio fue borrado en silencio: los conflictos permanecen visibles en `discrepancias` y en `## Discrepancias de datos`.
- Los conflictos no resueltos se trasladaron a `boveda/Preguntas_Abiertas.md`.
- Se respetó la privacidad de personas `living` y `unknown` y `python3 scripts/validar_repo.py` devuelve `0`.

## Señales de alerta

- La IA elige una grafía de apellido, una fecha o un municipio sin citar la fuente que lo justifica.
- Una nota oral o un árbol de terceros sobrescribe un documento primario (Registro Civil o libro parroquial) sin explicación.
- Una contradicción conocida desaparece del historial en lugar de quedar documentada.
- Dos personas distintas se fusionan porque sus nombres se parecen.

## Verificar manualmente

- Compara lado a lado las fuentes citadas en cada discrepancia resuelta.
- Comprueba que las fuentes que se presentan como corroboración sean realmente independientes.
- Verifica que la fuente elegida sea más cercana en el tiempo al hecho registrado y que ninguna transcripción primaria haya sido alterada para encajar con el árbol.
- Aplica la lista [listas_verificacion/verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md).

## Rechazar el resultado cuando

- La auditoría oculta incertidumbre o borra conflictos en lugar de documentarlos.
- Una corrección contradice una fuente primaria (Nivel 1) sin evidencia superior sólida.
- La IA no puede explicar por qué dos registros corresponden a la misma persona.
- Se han introducido fechas exactas o datos privados en personas `living` o `unknown`.

## Siguiente prompt

Ejecuta [03-auditoria-fuentes.md](../prompts/03-auditoria-fuentes.md) para revisar la calidad e independencia de las citas de cada ficha.
