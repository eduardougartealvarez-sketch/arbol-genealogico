# Tarjeta de revisión: 05 — Completitud y seguridad de GEDCOM

Prompt asociado: [05-completitud-gedcom.md](../prompts/05-completitud-gedcom.md)

## Buen resultado

- `datos/arbol.ged` coincide con `datos/arbol.yaml` y pasa `python3 scripts/generar_vistas.py --check` y `python3 scripts/validar_repo.py`.
- Todos los antepasados `deceased` documentados tienen sus eventos vitales, relaciones `FAM` y referencias `SOUR` correctamente reflejados.
- Ninguna persona `living` o `unknown` expone fechas exactas de nacimiento, domicilios, contactos ni datos sensibles.
- Se distinguen claramente los problemas de formato/exportación de las preguntas de investigación pendientes.
- Si el destino es compartir externamente, se indica explícitamente la necesidad de crear una versión redactada adicional fuera del repositorio principal.

## Señales de alerta

- Aparecen fechas exactas de nacimiento, correos electrónicos, teléfonos o domicilios de personas `living` o `unknown` dentro del archivo `.ged`.
- En una exportación pensada para compartir fuera de casa, los enlaces `FAM` o notas siguen identificando a personas vivas, sus centros de trabajo o relaciones privadas.
- Se editó `datos/arbol.ged` manualmente quedando desincronizado respecto a `datos/arbol.yaml`.
- Aparecen marcadores literales `[COMPLETAR]` dentro de etiquetas `2 DATE` o `2 PLAC`.
- Se pierden citas de fuentes o se duplican identificadores `INDI`.

## Verificar manualmente

- Abre `datos/arbol.ged` en un editor de texto y busca nombres de personas vivas, fechas recientes, correos, teléfonos y notas privadas.
- Si vas a importar el archivo en Gramps, RootsMagic u otro visor GEDCOM, comprueba en una muestra de personas que padres, hijos y fuentes se enlazan correctamente.
- Verifica que el archivo comienza por `0 HEAD` (con `2 VERS 5.5.1` y `1 CHAR UTF-8`) y termina por `0 TRLR`.
- Aplica la lista [listas_verificacion/compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md) antes de enviar cualquier archivo a terceros.

## Rechazar el resultado cuando

- El archivo GEDCOM expone datos privados o fechas exactas de personas `living` o `unknown`.
- Existen identificadores `INDI` o `FAM` duplicados, huérfanos o con relaciones circulares.
- `python3 scripts/generar_vistas.py --check` falla porque se editó el `.ged` a mano en lugar de actualizar `datos/arbol.yaml`.
- Se han modificado hechos históricos del árbol solo para forzar compatibilidad con una herramienta externa.

## Siguiente prompt

Ejecuta [03-auditoria-fuentes.md](../prompts/03-auditoria-fuentes.md) para reforzar las citas antes de la próxima exportación.
