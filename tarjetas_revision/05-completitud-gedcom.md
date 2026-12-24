# Tarjeta de revisión: 05 — Completitud y validez de GEDCOM

Prompt asociado: [05-completitud-gedcom.md](../prompts/05-completitud-gedcom.md)

## Buen resultado

- `datos/arbol.ged` coincide con `datos/arbol.yaml` y pasa `python3 scripts/generar_vistas.py --check` y `python3 scripts/validar_repo.py`.
- Todas las personas documentadas (`living`, `unknown` y `deceased`) tienen sus eventos vitales, fechas confirmadas, relaciones `FAM` y referencias `SOUR` correctamente reflejados.
- Si `privacidad_personas_vivas` estuviera en `true`, ninguna persona `living` o `unknown` expondría fechas exactas; con `false`, se exportan todas las fechas confirmadas.
- Se distinguen claramente los problemas de formato/exportación de las preguntas de investigación pendientes.
- Si se solicita una copia reducida externa opcional, se indica crearla aparte fuera del repositorio principal.

## Señales de alerta

- Faltan fechas o eventos confirmados de `datos/arbol.yaml` dentro del archivo `.ged`.
- En una exportación externa redactada manualmente, quedan datos que se había pedido omitir.
- Se editó `datos/arbol.ged` manualmente quedando desincronizado respecto a `datos/arbol.yaml`.
- Aparecen marcadores literales `[COMPLETAR]` dentro de etiquetas `2 DATE` o `2 PLAC`.
- Se pierden citas de fuentes o se duplican identificadores `INDI`.

## Verificar manualmente

- Abre `datos/arbol.ged` en un editor de texto y comprueba que los nombres, fechas confirmadas y notas coinciden con `datos/arbol.yaml`.
- Si vas a importar el archivo en Gramps, RootsMagic u otro visor GEDCOM, comprueba en una muestra de personas que padres, hijos y fuentes se enlazan correctamente.
- Verifica que el archivo comienza por `0 HEAD` (con `2 VERS 5.5.1` y `1 CHAR UTF-8`) y termina por `0 TRLR`.
- Aplica la lista [listas_verificacion/compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md) antes de enviar cualquier archivo a terceros.

## Rechazar el resultado cuando

- El archivo GEDCOM no coincide con `datos/arbol.yaml` o incumple el formato GEDCOM 5.5.1 UTF-8.
- Existen identificadores `INDI` o `FAM` duplicados, huérfanos o con relaciones circulares.
- `python3 scripts/generar_vistas.py --check` falla porque se editó el `.ged` a mano en lugar de actualizar `datos/arbol.yaml`.
- Se han modificado hechos históricos del árbol solo para forzar compatibilidad con una herramienta externa.

## Siguiente prompt

Ejecuta [03-auditoria-fuentes.md](../prompts/03-auditoria-fuentes.md) para reforzar las citas antes de la próxima exportación.
