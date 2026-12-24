# Lista de verificación: antes de añadir una persona

Usa esta lista antes de incorporar un nuevo familiar o antepasado a [datos/arbol.yaml](../datos/arbol.yaml) y `boveda/personas/`.

## Evidencia mínima

- [ ] Has consultado la fuente personalmente (documento, transcripción o entrevista anotada) en lugar de aceptar un resumen sin verificar.
- [ ] La fuente conecta claramente a la nueva persona con alguien que ya existe en el árbol.
- [ ] El rango de fechas (o la generación estimada) es biológica e históricamente coherente.
- [ ] La geografía (Cantabria, Castilla y León, Madrid u otro lugar) encaja con la historia documentada de la familia.
- [ ] El parentesco se apoya en evidencia o en testimonio directo claramente etiquetado, no solo en coincidir en un apellido.
- [ ] Cada progenitor (padre y madre) se evalúa **arista por arista** por separado: un apellido o convivencia no prueba filiación, y un campo en blanco en un registro no equivale a «desconocido» ni a negación explícita.
- [ ] Si existen candidatos homónimos, se han comparado en una tabla multi-atributo (dos apellidos, fechas/edades, municipio/parroquia, progenitores, cónyuge, oficio, testigos/padrinos) y se han mantenido separados mientras persista la duda.

## Bloqueos (no añadir como hecho confirmado si ocurre esto)

- [ ] No añadas un antepasado basándote únicamente en un árbol de usuarios en internet (Geni, Ancestry, MyHeritage, FamilySearch colaborativo).
- [ ] No asignes un padre o madre solo porque los nombres o apellidos coincidan.
- [ ] No fusiones dos personas distintas solo porque compartan año aproximado o provincia.
- [ ] No trates un índice sin imagen, una historia oral sin contrastar ni un pie de foto como prueba definitiva de Nivel 1.
- [ ] No cuentes copias, índices y árboles derivados del mismo documento como pruebas independientes (comparten un solo `independence_group`).
- [ ] No promedies edades contradictorias ni conviertas un rango estimado en una fecha exacta de nacimiento.
- [ ] Registra con precisión el `estado_vital` (`living`, `deceased` o `unknown`) según la evidencia disponible (no hay restricciones de búsqueda ni de fechas por estado vital).

## Después de añadir la persona

- [ ] Añade la fuente en `fuentes` de [datos/arbol.yaml](../datos/arbol.yaml) y en `Fuentes documentales` de su ficha.
- [ ] Asigna con honestidad `nivel_evidencia` (`strong_signal`, `moderate_signal` o `speculative`) y `estado_perfil` (`complete`, `partial` o `stub`).
- [ ] Deja como `[COMPLETAR]` cualquier dato que no conozcas; no rellenes huecos con suposiciones.
- [ ] Crea la ficha en `boveda/personas/` desde [boveda/plantillas/persona.md](../boveda/plantillas/persona.md) y actualiza [boveda/Arbol_Familiar.md](../boveda/Arbol_Familiar.md).
- [ ] Registra dudas pendientes en [boveda/Preguntas_Abiertas.md](../boveda/Preguntas_Abiertas.md) y búsquedas sin éxito en [boveda/Registro_Investigacion.md](../boveda/Registro_Investigacion.md).
- [ ] Ejecuta `python3 scripts/generar_vistas.py`, `python3 scripts/validar_repo.py` y `python3 scripts/localizador_arbol.py --boveda boveda --check`.
- [ ] Si fue una incorporación amplia, ejecuta [prompts/02-auditoria-cruzada.md](../prompts/02-auditoria-cruzada.md).
