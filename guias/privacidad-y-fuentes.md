# Privacidad, jerarquía de fuentes y niveles de evidencia

Esta guía reúne las tres reglas metodológicas que garantizan que el árbol genealógico de **Eduardo Ugarte Álvarez** sea **seguro para las personas vivas** y **fiable desde el punto de vista histórico**.

## 1. Modo Privacidad (personas `living` y `unknown`)

La genealogía combina historia pública de antepasados fallecidos con datos personales sensibles de familiares vivos. En este repositorio la privacidad se aplica por defecto y se comprueba automáticamente con `python3 scripts/validar_repo.py`.

### Estados vitales permitidos

Toda persona debe declarar explícitamente su `estado_vital` (en `datos/arbol.yaml`) y `life_status` (en `boveda/personas/*.md`):

- `living`: persona viva confirmada.
- `unknown`: persona cuyo fallecimiento no está confirmado. **Se protege con las mismas restricciones estrictas que `living`.**
- `deceased`: persona cuyo fallecimiento consta con certeza. Solo estas personas son aptas para búsquedas web autónomas y exportación completa.

### Qué NO guardar ni pegar nunca para `living` o `unknown`

- Fechas exactas de nacimiento (`AAAA-MM-DD`, `DD/MM/AAAA` ni `DD mes AAAA`) en `datos/arbol.yaml`, en fichas `boveda/personas/*.md` ni en prompts enviados a IA. Usa `[COMPLETAR]`.
- Domicilios concretos, teléfonos, correos electrónicos, perfiles sociales, centros de estudio o puestos de trabajo actuales.
- Escaneos de DNI, pasaportes, tarjetas sanitarias o páginas del Libro de Familia donde aparezcan personas vivas.
- Información médica, legal, financiera, de adopción o conflictos familiares sin consentimiento explícito.

### Reglas de privacidad para IA y exportaciones

- **Búsquedas autónomas:** todo prompt en [prompts/](../prompts/README.md) prohíbe expresamente buscar en internet a personas `living` o `unknown`.
- **Exportación GEDCOM:** `scripts/generar_vistas.py` omite fechas exactas de nacimiento y añade una nota de protección para personas `living` y `unknown`. Antes de compartir cualquier archivo fuera de tu equipo, revisa [listas_verificacion/compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md).
- **Lista local de términos prohibidos (`.private/denylist.txt`):** puedes crear un archivo local (ignorado por `.gitignore`) en `.private/denylist.txt` con un término sensible por línea (por ejemplo un domicilio, teléfono o correo que nunca deba aparecer). Cuando existe, `python3 scripts/validar_repo.py` escanea el repositorio para detectar cualquier fuga accidental. **Nunca subas `.private/` a Git.**

```text
# Ejemplo local (NO subir a Git): .private/denylist.txt
calle-ejemplo-privada
correo-privado@ejemplo.test
```

## 2. Jerarquía de fuentes (niveles 1 a 3)

Cuando dos fuentes no coinciden, esta jerarquía determina qué documento tiene mayor peso probatorio.

### Nivel 1: Fuentes primarias (creadas cerca del hecho por una autoridad o testigo directo)

- Certificados literales del Registro Civil español (nacimiento, matrimonio, defunción, desde 1871).
- Libro de Familia oficial.
- Libros sacramentales / parroquiales (bautismo, matrimonio, defunción) en su imagen o transcripción literal verificada.
- Padrones municipales y censos originales.
- Protocolos notariales (testamentos, escrituras, particiones de herencia), expedientes judiciales y militares.

**Matiz importante:** incluso una fuente primaria puede tener errores (por ejemplo, una edad aproximada en una defunción declarada por un vecino). Comprueba siempre quién fue el informante y cuánto tiempo pasó entre el hecho y el registro.

### Nivel 2: Fuentes secundarias (compiladas a partir de fuentes primarias)

- Esquelas, anuncios de boda y crónicas en prensa histórica (Hemeroteca Digital BNE, prensa cántabra).
- Índices compilados y transcripciones de bases de datos (como índices de FamilySearch sin haber visto la imagen original).
- Historias locales, diccionarios biográficos y estudios genealógicos publicados con citas.

**Matiz importante:** son muy útiles para orientar la búsqueda y corroborar datos, pero siempre conviene localizar el registro primario subyacente.

### Nivel 3: Fuentes terciarias (compiladas de memoria o a partir de otras compilaciones)

- Historia oral y entrevistas familiares.
- Árboles creados por usuarios en plataformas públicas (Geni, Ancestry, MyHeritage, WikiTree, árbol colaborativo de FamilySearch).
- Anotaciones manuscritas en el reverso de fotografías, álbumes o recuerdos familiares sin documento adjunto.

**Matiz importante:** la historia oral es el motor inicial de toda investigación, pero nunca constituye prueba genealógica definitiva por sí sola. Trátala como pista de alta prioridad para localizar fuentes de Nivel 1 o 2.

### Estándar de confirmación (regla de las dos fuentes independientes)

Un dato o parentesco se considera sólidamente confirmado cuando cuenta con:

- **Una fuente primaria (Nivel 1) clara y sin contradicciones**, o
- **Al menos dos fuentes independientes** que concuerden (dos árboles de internet copiados entre sí NO son independientes; cuentan como una sola fuente terciaria).

## 3. Niveles de evidencia vs. estado del perfil

En este repositorio se mantienen **dos campos separados** para no confundir "cuánta evidencia tenemos" con "cuántos campos hemos rellenado". Nunca uses una clave única ambigua como `confidence`.

### `nivel_evidencia` (`evidence_tier` en la bóveda)

| Valor | Significado | Cuándo asignarlo |
|---|---|---|
| `strong_signal` | Señal fuerte | Fuente primaria decisiva sin contradicciones, o dos o más fuentes independientes concordantes. |
| `moderate_signal` | Señal moderada | Evidencia creíble pero incompleta, indirecta, declaración directa del titular o coincidencia de varias fuentes secundarias con ambigüedad menor. |
| `speculative` | Especulativo | Fuente única terciaria, inferencia (por ejemplo, suponer el apellido del padre a partir del hijo) o contradicción sin resolver. |

### `estado_perfil` (`profile_status` en la bóveda)

| Valor | Significado | Cuándo asignarlo |
|---|---|---|
| `complete` | Completo | La mayoría de los datos vitales (respetando privacidad) y las relaciones clave están documentados. |
| `partial` | Parcial | Existen varios datos documentados, pero faltan piezas relevantes. |
| `stub` | Borrador | Solo existe un nombre, un hueco `[COMPLETAR]` o una pista mínima. |

Una ficha puede tener `evidence_tier: strong_signal` y `profile_status: stub` (por ejemplo, un antepasado del que solo conocemos un certificado de bautismo indudable pero aún ningún otro dato), o `evidence_tier: speculative` y `profile_status: partial` (muchos datos recogidos de memoria oral todavía sin contrastar con documentos).

## 4. Resultados negativos obligatorios

Una búsqueda que no devuelve resultados es información valiosa:

- Evita repetir búsquedas costosas en el mismo archivo o rango de años.
- Ayuda a replantear hipótesis (por ejemplo, descubrir que la familia no estaba inscrita en Santander capital sino en un municipio vecino).
- Debe anotarse siempre en [boveda/Registro_Investigacion.md](../boveda/Registro_Investigacion.md) indicando exactamente qué se buscó, en qué archivo y con qué resultado negativo.

## Enlaces relacionados

- Lista para verificar hallazgos de IA: [listas_verificacion/verificar-hallazgo-ia.md](../listas_verificacion/verificar-hallazgo-ia.md)
- Lista para compartir con seguridad: [listas_verificacion/compartir-con-seguridad.md](../listas_verificacion/compartir-con-seguridad.md)
- Manual paso a paso: [como-investigar-y-anadir-personas.md](como-investigar-y-anadir-personas.md)
