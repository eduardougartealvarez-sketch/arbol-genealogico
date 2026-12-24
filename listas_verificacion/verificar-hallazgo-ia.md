# Lista de verificación: verificar un hallazgo de IA

Usa esta lista antes de aceptar cualquier dato, parentesco o fuente sugerida por un asistente de IA.

## Comprobación de la fuente

- [ ] ¿Ha proporcionado la IA un nombre exacto de fuente, referencia de archivo, enlace o transcripción verificable?
- [ ] ¿Has abierto y leído tú mismo la fuente original?
- [ ] ¿Dice la fuente realmente lo que afirma la IA, sin extrapolaciones ni rellenos?
- [ ] ¿Has identificado si la fuente es primaria (Nivel 1), secundaria (Nivel 2) o terciaria (Nivel 3), y distinguido entre **imagen original** e **entrada de índice**?
- [ ] ¿Has comprobado la **independencia real** (`independence_group`) evitando contar índice + imagen o varias relecturas del mismo escaneo como pruebas distintas?
- [ ] ¿Identifica la cita por capas el registro, lo realmente consultado y la referencia de archivo (manteniendo la precisión literal de las fechas sin rellenar mes o día)?
- [ ] ¿Si el resultado es negativo, consta cobertura verificada (sin tablas JS sin cargar, filtros omitidos ni lagunas sin comprobar) y control positivo si procedía?
- [ ] ¿Ha quedado registrada la fuente (o el resultado negativo/parcial/bloqueado) en [boveda/Registro_Investigacion.md](../boveda/Registro_Investigacion.md)?

## Comprobación de identidad

- [ ] ¿Coinciden el nombre y los dos apellidos españoles, considerando variantes ortográficas plausibles?
- [ ] ¿Encajan las fechas en la cronología biológica de padres, hijos y cónyuges?
- [ ] ¿Coincide el municipio y la provincia con el contexto geográfico conocido de la familia?
- [ ] ¿Respaldan la coincidencia otros datos de contexto (cónyuge, padres, hijos, testigos, profesión)?
- [ ] ¿Podría corresponder el registro a otra persona distinta con el mismo nombre y apellidos (homónimo), o mezclar dos personas cuya edad estimada difiere en más de 10 años?
- [ ] ¿Se han distinguido los datos leídos literalmente de las inferencias y los cálculos de edad (sin promediar rangos)?

## Comprobación de política de búsqueda

- [ ] La búsqueda web y documental está habilitada para todos los estados vitales (`living`, `unknown` y `deceased`), siempre respaldada por fuentes verificables.
- [ ] ¿Se han respetado los bloqueos técnicos externos (HTTP 403, CAPTCHAs, muros de pago) sin intentar evadirlos?

## Decisión final

- [ ] Acepta el hallazgo como confirmado (`strong_signal` o `moderate_signal`) solo si fuente, identidad, cronología, geografía y parentesco cuadran.
- [ ] Mantenlo como `speculative` (y en [boveda/Preguntas_Abiertas.md](../boveda/Preguntas_Abiertas.md)) si es una pista útil pero aún no demostrada.
- [ ] Recházalo si falta la fuente, si la fuente no menciona a la persona o si procede únicamente de un árbol sin verificar.
- [ ] Contrasta además la tarjeta de revisión correspondiente en [tarjetas_revision/README.md](../tarjetas_revision/README.md) y ejecuta `python3 scripts/validar_repo.py` tras cualquier edición.
