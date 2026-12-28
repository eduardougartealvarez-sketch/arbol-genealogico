---
type: data_inventory
created: "2026-12-23"
updated: "2026-12-28"
tags: [genealogia, inventario, fuentes, documentos, privacidad]
---

# Inventario de datos y fuentes

Control centralizado de las **35 fuentes registradas (`F001`–`F035`)** en [datos/arbol.yaml](../datos/arbol.yaml) y lista de documentación física o familiar pendiente de localizar (`Q006`).

## 1. Fuentes registradas en `datos/arbol.yaml`

| ID | Título y ubicación | Nivel | Tipo | `independence_group` | Originalidad | Calidad de info | Tipo de evidencia | Cobertura principal |
|---|---|---|---|---|---|---|---|---|
| `F001` | Declaración inicial de datos conocidos ([Registro_Investigacion.md](./Registro_Investigacion.md)) | 3 | `historia_oral` | `ORAL-F001` | `derivative` | `primary` (`P001`) / `secondary` (terceros) | `direct` (`P001`) / `lead-only` | Base `P001`–`P004`, Cantabria/Madrid |
| `F002` | Notas dictadas por Eduardo y confirmaciones ([datos-eduardo.md](../datos-eduardo.md)) | 3 | `historia_oral` | `ORAL-F002` *(mismo informante `P001`)* | `transcription` | `secondary` / `primary` (recuerdos directos) | `lead-only` | Dictado 23/12/2026, respuestas nocturnas, descarte *La Barraca* y confirmaciones 24–25/12/2026 (`P014` México 1940–50, `P021` inventos, `P031` viva en Ampuero, fratría Ugarte Ruiz `P120`–`P122`/`P014` de Ramales/Veracruz) |
| `F003` | *Gaceta de Madrid* núm. 129 (09/05/1933), Escalafón de Prisiones (`boe.es`) | 1 | `boletin_oficial` | `OFIC-GACETA-1933-PRIS` | `index` *(cotejar PDF)* | `primary` | `direct` | `P016`: nacimiento 14/03/1901, «Gómez de Zamora» (`D001`) |
| `F004` | BOE 06/03/1939 (órdenes de abril 1937 localizadas en `F031`), Prisiones (`boe.es`) | 1 | `boletin_oficial` | `OFIC-BOE-1939-PRIS` | `original` (PDF) | `primary` | `direct` | `P016`: El Dueso (Santoña), separación 1939; abril 1937 en `F031` |
| `F005` | Esquela de Pilar Núñez-Polo Pellón (12/07/2024, *El Diario Montañés* / Funeraria La Montañesa) | 2 | `prensa_esquela` | `ESQ-2024-PILAR` | `transcription` | `secondary` | `direct` | `P006`, `P005`, `P003`, `P004`, `P001`, `P002`, `P020`, `P021`, Mari |
| `F006` | Esquela de María Dolores Núñez-Polo Pellón (18/01/2023, *El Diario Montañés*) | 2 | `prensa_esquela` | `ESQ-2023-MDOLORES` | `transcription` | `secondary` | `direct` | `P020`: Santander / San Pantaleón de Aras (Voto), 94 años |
| `F007` | OEPM (`ES-0209013-U`, 1975–1976) y BOE (`23/01/1962`) — Alfonso Núñez-Polo Pellón | 1 | `registro_oficial` | `OFIC-OEPM-BOE-ALFONSO` | `original` (PDFs) | `primary` | `direct` | `P021`: Madrid (Reina Victoria 4), *Dispositivo antideslumbrante* (sol. `11/01/1975`, pub. `01/04/1976`, conc. `25/06/1976`), *Productos S. Arango, S.L.* (1957) |
| `F008` | BOE núm. 104 (01/05/1962) y núm. 214 (07/09/1978) — Veterinarios Titulares | 1 | `boletin_oficial` | `OFIC-BOE-VET` | `original` (PDFs) | `primary` | `direct` | `P005`: admitido a oposiciones del Cuerpo de Veterinarios Titulares |
| `F009` | Esquela de Cilinio Álvarez Vidal (05/11/2021, *El Diario Montañés*) | 2 | `prensa_esquela` | `ESQ-2021-CILINIO` | `transcription` | `secondary` | `direct` | `P007`, `P008`, `P004`, `P010`–`P013`, `P003`, `P001`, `P002` |
| `F010` | Esquela y prensa leonesa de Leonisa Vidal y Vidal (2016–2019) | 2 | `prensa_y_esquela` | `ESQ-2019-LEONISA` | `transcription` *(íntegra)* | `secondary` | `direct` | `P009`, `P017`, `P007`, `P023`–`P028` (`P025`/`P026`/`P028` †) en La Mata del Páramo |
| `F011` | BOE núm. 25 (29/01/1993), Res. CHD 11/01/1993 (`688-E`) — Sorriba del Esla | 1 | `boletin_oficial` | `OFIC-BOE-1993-MOLINO` | `original` (PDF BOE) | `primary` | `direct` | `P018`: convocatoria acta previa 02/03/1993, Canal Alto Payuelos (cota 920,80 m) |
| `F012` | *Diario de León* (2008, 2014) y ref. *MOLINUM* n.º 29 (nov-dic 2011; derribo 2016 sin corroborar, `D005`) | 2 | `prensa_y_revista` | `PRENSA-DL-MOLINO` | `derivative` | `secondary` | `indirect` / `direct` | `P008`, `P018`, `P019`, `P022`; `D002`, `D005` (*MOLINUM* n.º 29 en `F032`) |
| `F013` | Pistas terciarias e hipótesis web (24/12/2026) | 3 | `pistas_web_e_hipotesis` | `TERC-WEB-2026` | `derivative` | `indeterminable` | `lead-only` | `P029` (`geneanet.org`), `P019` (Geni 1915–1976 sin confirmar) y homónimos descartados |
| `F014` | *Gaceta de Madrid* núm. 183 (02/07/1929), RO núm. 850 (pág. 15) | 1 | `boletin_oficial` | `OFIC-GACETA-1929-PRIS` | `original` (PDF) | `primary` | `direct` | `P016`: aprobado n.º 7 en oposición a Ayudantes del Cuerpo de Prisiones |
| `F015` | Esquela literal íntegra de María Alicia Ugarte Martínez (16/11/2014, *El Diario Montañés* / `ampuerobrera.blogspot.com`) | 2 | `prensa_esquela` | `ESQ-2014-MALICIA` | `transcription` *(íntegra)* | `secondary` | `direct` | `P030`, `P005` (†<2014), `P032` («Joselín» †<2014), `P033`–`P049` |
| `F016` | BOE 12/02/1980 (Gestión Aduanera) + ref. censo COITMinas 2017 | 1 | `boletin_oficial` | `OFIC-BOE-1980-HACIENDA` | `original` (PDF BOE) | `primary` | `direct` | `P007`: Cilinio Álvarez Vidal (excluido prov. apdo. 2.1.C; DNI omitido) |
| `F017` | BOE 02/09/1982 — Caja General de Depósitos (depósito `22/07/1960`) | 1 | `boletin_oficial` | `OFIC-BOE-1982-DEPOSITOS` | `original` (PDF BOE) | `primary` | `direct` | `P016`: obras Base Aérea de Matacán (Salamanca); vivo en julio de 1960 |
| `F018` | COITMinas (Memoria 2021, colegiados jun. 2021) y Revista MYS n.º 28 (2002) | 1 | `registro_oficial` | `OFIC-COITMINAS-1059` | `original` (PDFs) | `primary` | `direct` | `P007`: Ingeniero Técnico de Minas n.º `1059`, n. `16/09/1936`, alta `29/03/1980`, f. `05/11/2021` |
| `F019` | Esquela de María Alicia Barriocanal Ugarte (21/04/2009, *El Diario Montañés*) | 2 | `prensa_esquela` | `ESQ-2009-MALICIAB` | `transcription` | `secondary` | `direct` | `P034`, `P033` (†<2009), `P038`, `P042`, `P043`, `P035`–`P037` |
| `F020` | Esquela de Bernardo Argos Ortiz (18/05/2021) y registros COIIC/UC | 2 | `prensa_y_registro` | `ESQ-2021-BARGOS` | `transcription` | `secondary` | `direct` | `P038` (71 años, maestro), `P042` (COIIC n.º 1225), `P043`, `P050` |
| `F021` | Esquela de José Eduardo Barriocanal Ugarte (27/11/2020) y crónicas de Ampuero | 2 | `prensa_y_esquela` | `ESQ-2020-JEBARRIOCANAL` | `transcription` | `secondary` | `direct` | `P037` (60 años), `P041`, `P048`, `P049`, `P033` (Encierros 1941 / Fundación 1965) |
| `F022` | BOE 07/09/1977 y esquela de Juan Carlos Ateca Núñez-Polo (31/08/2019) | 1 | `boletin_y_esquela` | `OFIC-BOE-1977-ATECA` | `original` (PDF BOE) + `transcription` | `primary` | `direct` | `P054` (BOE 1977; †31/08/2019 Santander, PP. Franciscanos) |
| `F023` | Registros públicos y culturales de nietos Ateca Núñez-Polo (Madrid, UPV/UV, FELISA) | 1 | `registro_y_publicaciones` | `OFIC-MAD-2026-ATECA` | `original` (PDF) + `secondary` | `primary` | `direct` | `P062` (UPV/UV), `P063` (Comunidad de Madrid 2026), `P064` (FELISA / Premios) |
| `F024` | BOE 24/02/1989 — Teodoro Rodríguez Tagarro (Salto de Peñacorada, río Esla) | 1 | `boletin_oficial` | `OFIC-BOE-1989-PENACORADA` | `original` (PDF BOE) | `primary` | `direct` | `P068`: exp. `CE-739`, aprovechamiento hidroeléctrico Peñacorada (DNI omitido) |
| `F025` | Árbol de antepasados de María Dolores Pilar Pellón García (`LZQ5-D9Q`) en FamilySearch | 3 | `arbol_terceros_familysearch` | `TERC-FS-PELLON` | `derivative` | `indeterminable` | `lead-only` | `P070`–`P099` y vínculo con `P029` (rama Pellón, pendiente de verificación Nivel 1/2) |
| `F026` | Árbol de antepasados de Elvia Tagarro Martínez (`G2K3-MNT`) en FamilySearch | 3 | `arbol_terceros_familysearch` | `TERC-FS-TAGARRO` | `derivative` | `indeterminable` | `lead-only` | `P100`–`P119` y vínculo con `P019` (rama Tagarro, pendiente de verificación Nivel 1/2) |
| `F027` | OEPM / INVENES — Catálogo de 7 patentes y modelos de utilidad de Alfonso Núñez-Polo Pellón (1953–1989) | 1 | `registro_oficial` | `OFIC-OEPM-INVENES-P021` | `original` (PDFs + INVENES) | `primary` | `direct` | `P021`: `ES0038628 U`, `ES0042709 U`, `ES0231456 A1`, `ES0254990 A1`, `ES0297985 A1`, `ES0209013 U`, `ES1007596 U` (Madrid, 1953–1989) |
| `F028` | Padrón de españoles residentes en el distrito consular de Veracruz (31/12/1897) — fondo AGA indexado en `navegante.es` | 2 | `indice_padron_consular` | `IND-AGA-VERACRUZ-1897` | `index` | `secondary` | `direct` | `P120` (Gabriel, 23 años) y `P121` (Pedro, 14 años), naturales de Ramales; `ES. 28005. AGA B-06-021-19669-0001-170` |
| `F029` | *Censo de Represaliados de la UGT* — Ficha `11111`: Manuel Ugarte Ruiz (AGM Guadalajara, Caja 275, Exp. 6684) | 2 | `base_datos_archivistica` | `ARCH-UGT-11111` | `index` | `secondary` | `direct` | `P122`: Guardamino (ver `D004`), prensista, Vocal UGT 1932, concejal Ramales, Consejo Guerra `Santander - 9`, 30 años RM -> 6 años Pm |
| `F030` | BOE `16/12/1940` (`BOE-A-1940-12557`), `26/03/1942` (`BOE-C-1942-53254`) y `16/09/1945` (`BOE-C-1945-53764`) — Manuel Ugarte Ruiz | 1 | `boletin_oficial` | `OFIC-BOE-MANUEL-UR` | `original` (3 PDFs BOE) | `primary` | `direct` | `P122`: libertad condicional El Dueso (1940), labrador casado vecino de Guardamino R. P. `15.543` (1942), sobreseimiento y exención en Ramales (1945) |
| `F031` | BOE núm. 189 (`27/04/1937`) y núm. 192 (`30/04/1937`) + guía AGA Prisiones (`IDD (07)015.003`/`015.004`) | 1 | `boletin_oficial` | `OFIC-BOE-1937-PRIS` | `original` (PDF/imagen) | `primary` | `direct` | `P016`: reintegración como Jefe de Servicios (26/04/1937) y destino a Málaga (27/04/1937); no prueba cuándo ni por qué fue apartado |
| `F032` | *MOLINUM* n.º 29 (nov-dic 2011, texto íntegro CSIC, pág. 9) y `harineras.blogspot.com` (oct. 2011) | 2 | `revista_y_prensa` | `REV-MOLINUM-2011` | `original` (PDF CSIC) / `transcription` | `secondary` | `direct` / `indirect` | `P022`, `P018`, `P019`, `P008`, `P068`, `P069`: Valladares -> Samuel Rodríguez, *Fundiciones del Esla* (1905), IPILE (2009), aviso derribo (14/10/2011), «Emilio Rodríguez» sin 2.º apellido |
| `F033` | CHD — Adenda del Plan Hidrológico del Duero 2022–2027 (medida `ES020_3_DU-6403841`) | 1 | `documento_oficial` | `OFIC-CHD-PHD-2022` | `original` (PDF CHD) | `primary` | `direct` | `P018` (`D005`): medida de demolición (`0,116 M€`, `0,000 M€` 2022–2027); deja sin corroborar derribo de 2016 |
| `F034` | *BOP de León* núm. 26 (`31/01/1991`) — Pagos Canal Alto de los Payuelos en Sorriba | 1 | `boletin_oficial` | `OFIC-BOP-LEON-1991` | `original` (imagen BOP) | `primary` | `indirect` (contexto) | `P018` (`D002`): pagos de expropiación en marcha en Sorriba (no nombra a la familia) |
| `F035` | Pedro Moreno Múgica, *ASCAGEN* n.º 5 (2011), págs. 112, 122 y 137 (`docu.unedcantabria.org`) | 2 | `articulo_historico` | `ART-ASCAGEN-2011` | `original` (PDF) | `secondary` | `lead-only` | `P015` (`Q010`: José Martínez Céspedes, Marrón 1931, NO prueba parentesco); `P122` («Manuel Ugrante ¿¿UGARTE??», lectura dudosa 10/02/1937) |

## 2. Documentos físicos y de archivo pendientes de localizar (`Q006`, `Q008`, `Q009`)

| Categoría | Documento a localizar | Personas / familias objetivo | Preguntas | Estado |
|---|---|---|---|---|
| **Libro de Familia** | Libro de Familia de `FAM001`, `FAM002` y `FAM003` | `P001`–`P010` | `Q001`–`Q003`, `Q006` | pendiente `[COMPLETAR]` |
| **Certificados literales** | Nacimiento y matrimonio de `P003`, `P004`, `P005`, `P006`, `P007`, `P016`, y fratría `P120`/`P121`/`P122`/`P014` (Ramales de la Victoria) | `FAM001`–`FAM004`, `FAM006`, `FAM007`, `FAM049` | `Q001`–`Q004`, `Q008`, `Q009` | pendiente `[COMPLETAR]` |
| **Expediente AGA (Prisiones y Padrón Veracruz)** | Expedientes gubernativos DGP (1936–1980), inventarios **`IDD (07)015.003`** y **`015.004`** (`P016`, `F031`), y copia íntegra del Padrón consular de Veracruz `31/12/1897` (`ES. 28005. AGA B-06-021-19669-0001-170`) | `P016`, `P120`, `P121` | `Q008`, `Q009` | pendiente `[COMPLETAR]` |
| **Expediente militar Guadalajara** | Archivo General Militar de Guadalajara, Sección Ordinarias, Caja `275`, Expediente `6684` | `P122` (y progenitores `FAM049`, esposa) | `Q009` | pendiente `[COMPLETAR]` |
| **PDFs oficiales** | Columnas literales de `F003` (1933) y `F004` (1939). *(Los BOE de abril de 1937 se localizaron el `2026-12-28` en `F031`.)* | `P005`, `P016`, `P018` | `Q008`, `Q009` | parcial (abril 1937 localizado) |
| **Artículo revista** | Texto íntegro de *MOLINUM* n.º 29 (nov-dic 2011, pág. 9, Beatriz Rodríguez Rodríguez) | `P008`, `P018`, `P019`, `P022`, `P068`, `P069` | `Q009`, `D002` | **localizado (`2026-12-28`, CSIC, `F032`)** |
| **Colegio Veterinarios / bibliografía** | Expediente colegial de `P005` en Cantabria y libro offline **Losada Varea, *Un siglo de profesión veterinaria en Cantabria*** (Colegio Oficial Veterinario de Cantabria, 2009) | `P005` | `Q002`, `Q004`, `Q006` | pendiente `[COMPLETAR]` |
| **Fotografías y cartas** | Álbumes familiares, orlas escolares (Laredo/Limpias/Mercedarias), títulos de magisterio (`P008`) y veterinaria (`P005`) | `P003`–`P010`, Mari | `Q002`, `Q006`, `Q007` | pendiente `[COMPLETAR]` |

## 3. Política de registro para documentos y escaneos

1. Con `privacidad_personas_vivas: false`, puedes registrar datos, transcripciones y fechas exactas verificadas tanto de personas fallecidas (`deceased`) como vivas (`living`) o de estado desconocido (`unknown`).
2. Mantén `.private/` y `auditorias-privacidad/` fuera de Git si guardas copias locales temporales o un archivo opcional `denylist.txt`.

## Enlaces relacionados

- [Registro_Investigacion.md](./Registro_Investigacion.md) · [Preguntas_Abiertas.md](./Preguntas_Abiertas.md) · [Red_Testigos.md](./Red_Testigos.md) · [privacidad-y-fuentes.md](../guias/privacidad-y-fuentes.md)
