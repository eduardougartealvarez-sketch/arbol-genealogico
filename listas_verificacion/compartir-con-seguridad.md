# Lista de verificación: compartir con seguridad

Usa esta lista antes de compartir un archivo GEDCOM, una captura del visor interactivo, un prompt, notas de la bóveda o cualquier exportación fuera de tu equipo personal.

## Proteger a personas vivas (`living`) y sin confirmar (`unknown`)

- [ ] Elimina cualquier fecha exacta de nacimiento de personas `living` o `unknown`.
- [ ] Elimina domicilios, teléfonos, correos electrónicos, centros de estudio, puestos de trabajo actuales y notas privadas.
- [ ] Sustituye nombres de personas vivas (incluidos **informantes y corresponsales** que no estén en el árbol) por etiquetas genéricas (`Persona Viva A`, `Informante 1`, etc.) en cualquier ejemplo o consulta pública.
- [ ] Neutraliza títulos de fuentes y nombres de archivos reveladores (por ejemplo, cambia referencias con nombres propios de familiares vivos en copias compartidas, manteniendo el mapa privado en local).
- [ ] Revisa capturas de pantalla del navegador o del editor para evitar que se vean pestañas, rutas locales, barras laterales o nombres privados.
- [ ] Recuerda la **trampa de las fechas de exportación**: la fecha de archivo de una foto reenviada por mensajería no indica cuándo se tomó la foto histórica.
- [ ] No uses reconocimiento facial ni búsquedas inversas de imagen con fotos de personas vivas.
- [ ] No compartas el archivo local `datos-eduardo.md` ni transcripciones de entrevistas orales crudas con personas vivas mencionadas.

## Proteger contexto sensible

- [ ] Retira información médica, legal, financiera, de adopción o conflictos familiares sin consentimiento explícito de los implicados.
- [ ] En consultas con herramientas de IA públicas, usa únicamente datos de antepasados `deceased` o anonimiza por completo a las personas vivas.
- [ ] No compartas escaneos completos de documentos oficiales donde aparezcan personas vivas.
- [ ] Mantén `.private/` y `auditorias-privacidad/` siempre locales y fuera de Git (verifica que siguen en `.gitignore`).

## Comprobación técnica antes de exportar o publicar

- [ ] Si mantienes una lista local de términos prohibidos en `.private/denylist.txt`, comprueba que está actualizada.
- [ ] Ejecuta `python3 scripts/generar_vistas.py --check` y `python3 scripts/validar_repo.py` y confirma que pasan sin errores.
- [ ] Si compartes un archivo GEDCOM (`.ged`), ábrelo en un editor de texto y haz un barrido completo —incluyendo líneas `CONC`/`CONT`, notas `NOTE`, títulos `SOUR` y nombres de adjuntos— buscando nombres de personas vivas, variantes, apellidos de soltera, años recientes, residencias actuales y correos.
- [ ] No ejecutes `git push` de este repositorio con datos familiares reales hacia un repositorio público.

## Regla ante la duda

- [ ] Comparte el método antes que los datos reales.
- [ ] Comparte registros de antepasados fallecidos (`deceased`) antes que cualquier dato de personas vivas.
- [ ] Si tienes la más mínima duda sobre si un dato puede identificar o incomodar a un familiar vivo, **no lo compartas**.
