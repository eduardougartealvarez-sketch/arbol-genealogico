# Tarjetas de revisión humana

Cada prompt numerado de [prompts/](../prompts/README.md) tiene aquí una tarjeta compañera con el mismo nombre. **Nunca aceptes la salida de un prompt de IA sin pasar antes por su tarjeta de revisión.**

La IA acelera la búsqueda y el contraste de archivos, pero el criterio genealógico y la protección de privacidad son responsabilidad humana.

## Cómo usar una tarjeta

1. Ejecuta el prompt correspondiente en `prompts/`.
2. Abre la tarjeta del mismo número en esta carpeta.
3. Comprueba si el resultado cumple **Buen resultado** y no dispara ninguna **Señal de alerta**.
4. Haz las comprobaciones de **Verificar manualmente** (abriendo las fuentes originales cuando existan).
5. Si se cumple cualquier criterio de **Rechazar el resultado cuando**, descarta la propuesta, registra por qué en [boveda/Registro_Investigacion.md](../boveda/Registro_Investigacion.md) y no la incorpores a [datos/arbol.yaml](../datos/arbol.yaml).
6. Si aceptas los cambios, regenera vistas (`python3 scripts/generar_vistas.py`), valida (`python3 scripts/validar_repo.py`) y continúa con el **Siguiente prompt**.

## Índice de tarjetas

| Tarjeta | Prompt asociado | Lista de apoyo |
|---|---|---|
| [01-expansion-arbol.md](01-expansion-arbol.md) | [prompts/01-expansion-arbol.md](../prompts/01-expansion-arbol.md) | [listas_verificacion/antes-de-anadir-persona.md](../listas_verificacion/antes-de-anadir-persona.md) |
| [02-auditoria-cruzada.md](02-auditoria-cruzada.md) | [prompts/02-auditoria-cruzada.md](../prompts/02-auditoria-cruzada.md) | [listas_verificacion/verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md) |
| [03-auditoria-fuentes.md](03-auditoria-fuentes.md) | [prompts/03-auditoria-fuentes.md](../prompts/03-auditoria-fuentes.md) | [listas_verificacion/verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md) |
| [04-resolucion-preguntas.md](04-resolucion-preguntas.md) | [prompts/04-resolucion-preguntas.md](../prompts/04-resolucion-preguntas.md) | [listas_verificacion/verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md) |
| [05-completitud-gedcom.md](05-completitud-gedcom.md) | [prompts/05-completitud-gedcom.md](../prompts/05-completitud-gedcom.md) | [listas_verificacion/compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md) |
