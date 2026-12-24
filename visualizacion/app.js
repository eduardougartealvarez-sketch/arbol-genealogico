(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  const LAYOUT = {
    cardWidth: 268,
    cardHeight: 146,
    coupleGap: 48,
    siblingGap: 28,
    groupGap: 68,
    rowGap: 98,
    leftGutter: 168,
    topPadding: 54,
    rightPadding: 64,
    bottomPadding: 72,
    cornerRadius: 10,
    minZoom: 0.35,
    maxZoom: 2.2
  };

  const EVIDENCE_META = {
    strong_signal: {
      label: "Evidencia fuerte",
      shortLabel: "Fuerte",
      badgeClass: "badge-strong",
      accentClass: "node-accent-strong",
      pillBg: "#E7F2EC",
      pillStroke: "#B2D2C0",
      pillText: "#1F4E3B"
    },
    moderate_signal: {
      label: "Evidencia moderada",
      shortLabel: "Moderada",
      badgeClass: "badge-moderate",
      accentClass: "node-accent-moderate",
      pillBg: "#FBF1DF",
      pillStroke: "#E4C696",
      pillText: "#824D12"
    },
    speculative: {
      label: "Especulativa",
      shortLabel: "Especulativa",
      badgeClass: "badge-speculative",
      accentClass: "node-accent-speculative",
      pillBg: "#F8EAED",
      pillStroke: "#DFB5BE",
      pillText: "#7A2937"
    }
  };

  const PROFILE_META = {
    complete: { label: "Completo" },
    partial: { label: "Parcial" },
    stub: { label: "Borrador" }
  };

  const VITAL_META = {
    living: {
      label: "Persona viva",
      shortLabel: "Persona viva",
      badgeClass: "badge-living",
      color: "#274C43"
    },
    unknown: {
      label: "Estado desconocido",
      shortLabel: "Estado desconocido",
      badgeClass: "badge-unknown",
      color: "#57534E"
    },
    deceased: {
      label: "Fallecido/a",
      shortLabel: "Fallecido/a",
      badgeClass: "badge-deceased",
      color: "#334155"
    }
  };

  const SOURCE_TIER_META = {
    1: { label: "Nivel 1 · Primaria", badgeClass: "badge-tier-1" },
    2: { label: "Nivel 2 · Secundaria", badgeClass: "badge-tier-2" },
    3: { label: "Nivel 3 · Terciaria", badgeClass: "badge-tier-3" }
  };

  const state = {
    data: null,
    marker: "[COMPLETAR]",
    personsById: new Map(),
    familiesById: new Map(),
    sourcesById: new Map(),
    parentFamiliesOf: new Map(),
    spouseFamiliesOf: new Map(),
    relationCueById: new Map(),
    pendingCountByPerson: new Map(),
    layout: null,
    selectedPersonId: null,
    activeTab: "person",
    searchQuery: "",
    activeFilter: "all",
    transform: { x: 0, y: 0, scale: 1 },
    dragging: false,
    dragMoved: false,
    dragStart: { x: 0, y: 0, tx: 0, ty: 0 }
  };

  const dom = {};

  /* ========================================================================
     Utilidades seguras (escape HTML, normalización de texto, SVG)
     ======================================================================== */

  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeSearch(value) {
    if (!value) return "";
    return String(value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function createSvgEl(tag, attrs, textContent) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (attrs[key] !== undefined && attrs[key] !== null) {
          el.setAttribute(key, String(attrs[key]));
        }
      });
    }
    if (textContent !== undefined && textContent !== null) {
      el.textContent = String(textContent);
    }
    return el;
  }

  const UNCERTAIN_TAG_RE = /(\[\?\]|\[[^\]]*(?:por confirmar|pendiente|verificar|aprox)[^\]]*\])/gi;

  function hasPendingMarker(value, marker) {
    if (typeof value !== "string") return false;
    const target = marker || state.marker || "[COMPLETAR]";
    return value.indexOf(target) !== -1 || value.toUpperCase().indexOf("[COMPLETAR]") !== -1;
  }

  function hasUncertainMarker(value) {
    if (typeof value !== "string") return false;
    UNCERTAIN_TAG_RE.lastIndex = 0;
    return UNCERTAIN_TAG_RE.test(value);
  }

  function formatWithPendingHtml(value, emptyFallback) {
    if (value === null || value === undefined || value === "") {
      return '<span class="empty-inline">' + escapeHtml(emptyFallback || "No registrado") + "</span>";
    }
    const raw = String(value);
    const marker = state.marker || "[COMPLETAR]";
    const escaped = escapeHtml(raw);
    const escapedMarker = escapeHtml(marker);

    // Resaltar [COMPLETAR] primero y luego etiquetas de confirmación ([?], [por confirmar], etc.)
    const parts = escaped.split(escapedMarker);
    return parts
      .map(function (segment) {
        return segment.replace(UNCERTAIN_TAG_RE, function (match) {
          return '<span class="uncertain-chip">' + match + "</span>";
        });
      })
      .join('<span class="pending-chip">' + escapedMarker + "</span>");
  }

  function extractCardNameInfo(rawName, marker) {
    const text = String(rawName || "").trim();
    let hasUncertain = false;
    const uncertainTags = [];

    const withoutUncertain = text.replace(UNCERTAIN_TAG_RE, function (match) {
      hasUncertain = true;
      uncertainTags.push(match);
      return "";
    });

    const hasPending = hasPendingMarker(withoutUncertain, marker);
    let display = withoutUncertain
      .replace(/\(\s*\[COMPLETAR\]\s*\)/gi, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!display) {
      display = marker;
    }

    return {
      display: display,
      hasPending: hasPending,
      hasUncertain: hasUncertain,
      uncertainBadge: uncertainTags.indexOf("[?]") !== -1 ? "[?]" : (hasUncertain ? "Por confirmar" : "")
    };
  }

  function truncateText(text, maxChars) {
    const str = String(text || "");
    if (str.length <= maxChars) return str;
    return str.slice(0, Math.max(1, maxChars - 1)).trimEnd() + "…";
  }

  function wrapLines(text, maxCharsPerLine, maxLines) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return ["Sin nombre"];
    const words = clean.split(" ");
    const lines = [];
    let current = "";

    for (let i = 0; i < words.length; i += 1) {
      const word = words[i];
      const candidate = current ? current + " " + word : word;
      if (candidate.length <= maxCharsPerLine) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
          current = word;
        } else {
          lines.push(truncateText(word, maxCharsPerLine));
          current = "";
        }
        if (lines.length === maxLines - 1) {
          const rest = current ? [current].concat(words.slice(i + 1)).join(" ") : words.slice(i + 1).join(" ");
          if (rest) {
            lines.push(truncateText(rest, maxCharsPerLine));
          }
          return lines;
        }
      }
    }

    if (current) {
      lines.push(truncateText(current, maxCharsPerLine));
    }
    return lines.slice(0, maxLines);
  }

  function getEvidenceInfo(tier) {
    return EVIDENCE_META[tier] || {
      label: tier || "Sin clasificar",
      shortLabel: tier || "Sin dato",
      badgeClass: "badge-profile",
      accentClass: "node-accent-moderate",
      pillBg: "#F1ECE1",
      pillStroke: "#DFD8C8",
      pillText: "#475569"
    };
  }

  function getProfileInfo(status) {
    return PROFILE_META[status] || { label: status || "Sin estado" };
  }

  function getVitalInfo(status) {
    return VITAL_META[status] || VITAL_META.unknown;
  }

  function getSourceTierInfo(nivel) {
    return SOURCE_TIER_META[Number(nivel)] || {
      label: "Nivel " + (nivel || "?"),
      badgeClass: "badge-profile"
    };
  }

  function formatGenerationLabel(gen) {
    const n = Number(gen);
    if (!Number.isFinite(n)) return "Generación sin definir";
    if (n === 0) return "Generación 0 · Raíz";
    if (n === -1) return "Generación −1 · Padres";
    if (n === -2) return "Generación −2 · Abuelos";
    if (n === -3) return "Generación −3 · Bisabuelos";
    if (n === -4) return "Generación −4 · Tatarabuelos";
    if (n === 1) return "Generación +1 · Hijos";
    if (n === 2) return "Generación +2 · Nietos";
    return n < 0 ? "Generación " + n + " · Ancestros" : "Generación +" + n + " · Descendientes";
  }

  function formatGenerationShort(gen) {
    const n = Number(gen);
    if (!Number.isFinite(n)) return "Sin gen.";
    if (n === 0) return "Raíz y hermanos";
    if (n === -1) return "Padres y tíos";
    if (n === -2) return "Abuelos";
    if (n === -3) return "Bisabuelos";
    if (n === -4) return "Tatarabuelos";
    if (n === 1) return "Hijos";
    if (n === 2) return "Nietos";
    return n < 0 ? "Ancestros" : "Descendientes";
  }

  function formatSex(sexo) {
    if (sexo === "M") return "Masculino";
    if (sexo === "F") return "Femenino";
    if (sexo === "U") return "No especificado";
    return sexo;
  }

  /* ========================================================================
     Carga e indexación de datos
     ======================================================================== */

  async function loadTreeData() {
    if (window.ARBOL_DATA && typeof window.ARBOL_DATA === "object" && Array.isArray(window.ARBOL_DATA.personas)) {
      return window.ARBOL_DATA;
    }

    if (typeof window.fetch === "function") {
      try {
        const response = await window.fetch("../datos/arbol.json", { cache: "no-store" });
        if (response.ok) {
          const json = await response.json();
          if (json && typeof json === "object" && Array.isArray(json.personas)) {
            return json;
          }
        }
      } catch (_err) {
        // En file:// fetch suele bloquearse por CORS; mostramos mensaje de ayuda claro.
      }
    }

    return null;
  }

  function countPersonPendingFields(person, marker) {
    const fields = [
      person.nombre,
      person.primer_apellido,
      person.segundo_apellido,
      person.sexo,
      person.nacimiento && person.nacimiento.fecha,
      person.nacimiento && person.nacimiento.lugar,
      person.defuncion && person.defuncion.fecha,
      person.defuncion && person.defuncion.lugar,
      person.origen,
      person.residencia_actual,
      person.ocupacion
    ];

    let count = 0;
    fields.forEach(function (val) {
      if (hasPendingMarker(val, marker)) count += 1;
    });

    const namePartsPending =
      hasPendingMarker(person.nombre, marker) ||
      hasPendingMarker(person.primer_apellido, marker) ||
      hasPendingMarker(person.segundo_apellido, marker);

    if (!namePartsPending && hasPendingMarker(person.nombre_completo, marker)) {
      count += 1;
    }

    if (hasPendingMarker(person.notas, marker) && count === 0) {
      count += 1;
    }

    return count;
  }

  function countTotalPendingFields(data, marker) {
    let total = 0;
    (data.personas || []).forEach(function (person) {
      total += state.pendingCountByPerson.get(person.id) || 0;
    });
    (data.familias || []).forEach(function (fam) {
      if (fam.matrimonio) {
        if (hasPendingMarker(fam.matrimonio.fecha, marker)) total += 1;
        if (hasPendingMarker(fam.matrimonio.lugar, marker)) total += 1;
      }
    });
    return total;
  }

  function inferGenderHint(person) {
    if (person.sexo === "M" || person.sexo === "F") return person.sexo;
    const name = normalizeSearch(person.nombre_completo || person.nombre || "");
    if (/\b(madre|abuela|bisabuela|hermana|tia|prima|hija)\b/.test(name)) return "F";
    if (/\b(padre|abuelo|bisabuelo|hermano|tio|primo|hijo)\b/.test(name)) return "M";
    return "U";
  }

  function genderedLabel(male, female, neutral, person) {
    const g = inferGenderHint(person);
    if (g === "M") return male;
    if (g === "F") return female;
    return neutral;
  }

  function computeRelationCues(data) {
    const cues = new Map();
    const rootId = data.meta && data.meta.persona_raiz;
    if (!rootId || !state.personsById.has(rootId)) return cues;

    cues.set(rootId, "Persona raíz");

    const getParents = function (pid) {
      const result = [];
      const fams = state.parentFamiliesOf.get(pid) || [];
      fams.forEach(function (fam) {
        (fam.progenitores || []).forEach(function (p) {
          if (state.personsById.has(p) && result.indexOf(p) === -1) result.push(p);
        });
      });
      return result;
    };

    const getChildren = function (pid) {
      const result = [];
      const fams = state.spouseFamiliesOf.get(pid) || [];
      fams.forEach(function (fam) {
        (fam.hijos || []).forEach(function (c) {
          if (state.personsById.has(c) && result.indexOf(c) === -1) result.push(c);
        });
      });
      return result;
    };

    const getSiblings = function (pid) {
      const result = [];
      const fams = state.parentFamiliesOf.get(pid) || [];
      fams.forEach(function (fam) {
        (fam.hijos || []).forEach(function (c) {
          if (c !== pid && state.personsById.has(c) && result.indexOf(c) === -1) result.push(c);
        });
      });
      return result;
    };

    const getSpouses = function (pid) {
      const result = [];
      const fams = state.spouseFamiliesOf.get(pid) || [];
      fams.forEach(function (fam) {
        (fam.progenitores || []).forEach(function (p) {
          if (p !== pid && state.personsById.has(p) && result.indexOf(p) === -1) result.push(p);
        });
      });
      return result;
    };

    const assignIfEmpty = function (pid, label) {
      if (!cues.has(pid)) cues.set(pid, label);
    };

    const rootParents = getParents(rootId);
    const sideOfParent = new Map();
    rootParents.forEach(function (pid) {
      const p = state.personsById.get(pid);
      const g = inferGenderHint(p);
      if (g === "M") sideOfParent.set(pid, "paterno");
      else if (g === "F") sideOfParent.set(pid, "materno");
      else sideOfParent.set(pid, "");
      assignIfEmpty(pid, genderedLabel("Padre", "Madre", "Progenitor", p));
    });

    function withSide(male, female, neutral, person, side) {
      const g = inferGenderHint(person);
      if (!side) return genderedLabel(male, female, neutral, person);
      const sideM = side;
      const sideF = side === "paterno" ? "paterna" : "materna";
      if (g === "M") return male + " " + sideM;
      if (g === "F") return female + " " + sideF;
      return neutral;
    }

    getSiblings(rootId).forEach(function (sid) {
      assignIfEmpty(sid, genderedLabel("Hermano", "Hermana", "Hermano/a", state.personsById.get(sid)));
    });

    getSpouses(rootId).forEach(function (spId) {
      assignIfEmpty(spId, "Pareja");
    });

    getChildren(rootId).forEach(function (cid) {
      assignIfEmpty(cid, genderedLabel("Hijo", "Hija", "Hijo/a", state.personsById.get(cid)));
      getChildren(cid).forEach(function (gcId) {
        assignIfEmpty(gcId, genderedLabel("Nieto", "Nieta", "Nieto/a", state.personsById.get(gcId)));
      });
    });

    const grandparents = [];
    rootParents.forEach(function (pid) {
      const side = sideOfParent.get(pid) || "";
      getParents(pid).forEach(function (gpId) {
        if (!grandparents.some(function (g) { return g.id === gpId; })) {
          grandparents.push({ id: gpId, side: side });
        }
        assignIfEmpty(gpId, withSide("Abuelo", "Abuela", "Abuelo/a", state.personsById.get(gpId), side));
      });

      getSiblings(pid).forEach(function (auId) {
        assignIfEmpty(auId, withSide("Tío", "Tía", "Tío/a", state.personsById.get(auId), side));
        getSpouses(auId).forEach(function (spId) {
          assignIfEmpty(spId, genderedLabel("Tío político", "Tía política", "Tío/a", state.personsById.get(spId)));
        });
        getChildren(auId).forEach(function (coId) {
          assignIfEmpty(coId, withSide("Primo", "Prima", "Primo/a", state.personsById.get(coId), side));
        });
      });
    });

    grandparents.forEach(function (gp) {
      getParents(gp.id).forEach(function (ggpId) {
        assignIfEmpty(ggpId, withSide("Bisabuelo", "Bisabuela", "Bisabuelo/a", state.personsById.get(ggpId), gp.side));
      });
    });

    return cues;
  }

  function indexData(data) {
    state.data = data;
    state.marker = (data.meta && data.meta.marcador_pendiente) || "[COMPLETAR]";
    state.personsById = new Map();
    state.familiesById = new Map();
    state.sourcesById = new Map();
    state.parentFamiliesOf = new Map();
    state.spouseFamiliesOf = new Map();
    state.pendingCountByPerson = new Map();

    const personas = Array.isArray(data.personas) ? data.personas : [];
    const familias = Array.isArray(data.familias) ? data.familias : [];
    const fuentes = Array.isArray(data.fuentes) ? data.fuentes : [];

    personas.forEach(function (p) {
      if (!p || !p.id) return;
      state.personsById.set(p.id, p);
      state.parentFamiliesOf.set(p.id, []);
      state.spouseFamiliesOf.set(p.id, []);
      state.pendingCountByPerson.set(p.id, countPersonPendingFields(p, state.marker));
    });

    familias.forEach(function (fam) {
      if (!fam || !fam.id) return;
      state.familiesById.set(fam.id, fam);
      (fam.progenitores || []).forEach(function (pid) {
        if (state.spouseFamiliesOf.has(pid)) {
          state.spouseFamiliesOf.get(pid).push(fam);
        }
      });
      (fam.hijos || []).forEach(function (cid) {
        if (state.parentFamiliesOf.has(cid)) {
          state.parentFamiliesOf.get(cid).push(fam);
        }
      });
    });

    fuentes.forEach(function (src) {
      if (!src || !src.id) return;
      state.sourcesById.set(src.id, src);
    });

    state.relationCueById = computeRelationCues(data);
  }

  /* ========================================================================
     Algoritmo de diseño del árbol (generaciones arriba -> abajo, sin solapes)
     ======================================================================== */

  function computeTreeLayout(data) {
    const personas = Array.isArray(data.personas) ? data.personas : [];
    const familias = Array.isArray(data.familias) ? data.familias : [];

    if (personas.length === 0) {
      return {
        generations: [],
        nodes: new Map(),
        families: [],
        width: 800,
        height: 480
      };
    }

    const byGen = new Map();
    personas.forEach(function (p, idx) {
      const gen = Number.isFinite(Number(p.generacion)) ? Number(p.generacion) : 0;
      if (!byGen.has(gen)) byGen.set(gen, []);
      byGen.get(gen).push({ person: p, order: idx });
    });

    const sortedGens = Array.from(byGen.keys()).sort(function (a, b) {
      return a - b;
    });

    const rowPitch = LAYOUT.cardHeight + LAYOUT.rowGap;
    const genRowY = new Map();
    sortedGens.forEach(function (gen, rowIndex) {
      genRowY.set(gen, LAYOUT.topPadding + rowIndex * rowPitch);
    });

    // Construimos unidades horizontales (parejas en la misma generación o nodos individuales)
    const rowUnits = new Map();
    const unitByPersonId = new Map();

    sortedGens.forEach(function (gen) {
      const entries = byGen.get(gen);
      const genSet = new Set(entries.map(function (e) { return e.person.id; }));
      const used = new Set();
      const units = [];

      entries.forEach(function (entry) {
        const pid = entry.person.id;
        if (used.has(pid)) return;

        // Buscar cónyuge/coprogenitor en la misma generación
        let partnerId = null;
        let coupleFam = null;
        const spouseFams = state.spouseFamiliesOf.get(pid) || [];
        for (let i = 0; i < spouseFams.length; i += 1) {
          const fam = spouseFams[i];
          const others = (fam.progenitores || []).filter(function (id) {
            return id !== pid && genSet.has(id) && !used.has(id);
          });
          if (others.length > 0) {
            partnerId = others[0];
            coupleFam = fam;
            break;
          }
        }

        const members = partnerId ? [pid, partnerId] : [pid];
        members.forEach(function (m) { used.add(m); });

        // Determinar familia parental principal para agrupar hermanos
        let parentFamId = null;
        for (let m = 0; m < members.length; m += 1) {
          const pf = state.parentFamiliesOf.get(members[m]) || [];
          if (pf.length > 0) {
            parentFamId = pf[0].id;
            break;
          }
        }

        const width = members.length === 2
          ? LAYOUT.cardWidth * 2 + LAYOUT.coupleGap
          : LAYOUT.cardWidth;

        const unit = {
          id: "U_" + members.join("_"),
          gen: gen,
          members: members,
          coupleFamId: coupleFam ? coupleFam.id : null,
          parentFamId: parentFamId,
          width: width,
          x: 0,
          order: entry.order
        };

        units.push(unit);
        members.forEach(function (m) { unitByPersonId.set(m, unit); });
      });

      rowUnits.set(gen, units);
    });

    const nodePositions = new Map();

    function syncUnitToNodes(unit, y) {
      if (unit.members.length === 1) {
        const pid = unit.members[0];
        nodePositions.set(pid, {
          id: pid,
          x: unit.x,
          y: y,
          cx: unit.x + LAYOUT.cardWidth / 2,
          cy: y + LAYOUT.cardHeight / 2,
          gen: unit.gen
        });
      } else {
        const leftId = unit.members[0];
        const rightId = unit.members[1];
        nodePositions.set(leftId, {
          id: leftId,
          x: unit.x,
          y: y,
          cx: unit.x + LAYOUT.cardWidth / 2,
          cy: y + LAYOUT.cardHeight / 2,
          gen: unit.gen
        });
        const rightX = unit.x + LAYOUT.cardWidth + LAYOUT.coupleGap;
        nodePositions.set(rightId, {
          id: rightId,
          x: rightX,
          y: y,
          cx: rightX + LAYOUT.cardWidth / 2,
          cy: y + LAYOUT.cardHeight / 2,
          gen: unit.gen
        });
      }
    }

    function getParentHubCenterX(famId) {
      if (!famId) return null;
      const fam = state.familiesById.get(famId);
      if (!fam) return null;
      const xs = (fam.progenitores || [])
        .map(function (pid) { return nodePositions.get(pid); })
        .filter(Boolean)
        .map(function (pos) { return pos.cx; });
      if (xs.length === 0) return null;
      return (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2;
    }

    function getChildrenCenterX(unit) {
      const childXs = [];
      unit.members.forEach(function (pid) {
        const fams = state.spouseFamiliesOf.get(pid) || [];
        fams.forEach(function (fam) {
          (fam.hijos || []).forEach(function (cid) {
            const pos = nodePositions.get(cid);
            if (pos) childXs.push(pos.cx);
          });
        });
      });
      if (childXs.length === 0) return null;
      return (Math.min.apply(null, childXs) + Math.max.apply(null, childXs)) / 2;
    }

    function enforceSpacing(units, y) {
      if (units.length === 0) return;
      for (let i = 1; i < units.length; i += 1) {
        const prev = units[i - 1];
        const curr = units[i];
        const sameSiblings = prev.parentFamId && curr.parentFamId && prev.parentFamId === curr.parentFamId;
        const gap = sameSiblings ? LAYOUT.siblingGap : LAYOUT.groupGap;
        const minX = prev.x + prev.width + gap;
        if (curr.x < minX) {
          curr.x = minX;
        }
      }
      units.forEach(function (u) { syncUnitToNodes(u, y); });
    }

    function getUnitTargetParentX(unit) {
      const xs = [];
      unit.members.forEach(function (pid) {
        const pf = state.parentFamiliesOf.get(pid) || [];
        pf.forEach(function (fam) {
          const hx = getParentHubCenterX(fam.id);
          if (hx !== null) xs.push(hx);
        });
      });
      if (xs.length === 0) return null;
      return xs.reduce(function (sum, v) { return sum + v; }, 0) / xs.length;
    }

    function orientCoupleMembers(unit) {
      if (unit.members.length !== 2) return;
      const a = unit.members[0];
      const b = unit.members[1];
      const pfA = state.parentFamiliesOf.get(a) || [];
      const pfB = state.parentFamiliesOf.get(b) || [];
      const ax = pfA.length > 0 ? getParentHubCenterX(pfA[0].id) : null;
      const bx = pfB.length > 0 ? getParentHubCenterX(pfB[0].id) : null;
      // Si ambos tienen padres colocados y el de la izquierda viene de más a la derecha, invertir para evitar cruces
      if (ax !== null && bx !== null && ax > bx + 1) {
        unit.members = [b, a];
      }
    }

    // Pasada 1: colocación inicial top-down agrupando hermanos por familia parental
    sortedGens.forEach(function (gen) {
      const units = rowUnits.get(gen);
      const y = genRowY.get(gen);

      // Orientar parejas según la posición de sus progenitores superiores para minimizar cruces
      units.forEach(orientCoupleMembers);

      // Ordenar por posición media de progenitores si ya están colocados; mantener hermanos contiguos
      const groupKeyOf = function (u) {
        return u.parentFamId ? "FAM:" + u.parentFamId : "SOLO:" + u.id;
      };
      const groupsMap = new Map();
      units.forEach(function (u) {
        const key = groupKeyOf(u);
        if (!groupsMap.has(key)) {
          groupsMap.set(key, {
            key: key,
            parentFamId: u.parentFamId,
            units: [],
            minOrder: u.order
          });
        }
        const g = groupsMap.get(key);
        g.units.push(u);
        if (u.order < g.minOrder) g.minOrder = u.order;
      });

      const groups = Array.from(groupsMap.values());
      groups.sort(function (a, b) {
        const ax = getParentHubCenterX(a.parentFamId);
        const bx = getParentHubCenterX(b.parentFamId);
        if (ax !== null && bx !== null && Math.abs(ax - bx) > 1) return ax - bx;
        if (ax !== null && bx === null) return -1;
        if (ax === null && bx !== null) return 1;
        return a.minOrder - b.minOrder;
      });

      const ordered = [];
      groups.forEach(function (g) {
        g.units.sort(function (a, b) { return a.order - b.order; });
        g.units.forEach(function (u) { ordered.push(u); });
      });

      rowUnits.set(gen, ordered);

      let cursorX = 0;
      ordered.forEach(function (u, idx) {
        if (idx > 0) {
          const prev = ordered[idx - 1];
          const sameSiblings = prev.parentFamId && u.parentFamId && prev.parentFamId === u.parentFamId;
          cursorX += sameSiblings ? LAYOUT.siblingGap : LAYOUT.groupGap;
        }
        u.x = cursorX;
        cursorX += u.width;
      });

      // Centrar fila alrededor de 0
      const rowCenter = cursorX / 2;
      ordered.forEach(function (u) {
        u.x -= rowCenter;
        syncUnitToNodes(u, y);
      });
    });

    // Pasadas de refinamiento (bottom-up y top-down) para alinear padres e hijos
    for (let pass = 0; pass < 2; pass += 1) {
      // Bottom-up: centrar progenitores sobre sus hijos
      for (let gIdx = sortedGens.length - 2; gIdx >= 0; gIdx -= 1) {
        const gen = sortedGens[gIdx];
        const units = rowUnits.get(gen);
        const y = genRowY.get(gen);
        units.forEach(function (u) {
          const targetCenter = getChildrenCenterX(u);
          if (targetCenter !== null) {
            u.x = targetCenter - u.width / 2;
          }
        });
        enforceSpacing(units, y);
      }

      // Top-down: centrar bloques de hermanos o parejas bajo sus progenitores
      for (let gIdx = 1; gIdx < sortedGens.length; gIdx += 1) {
        const gen = sortedGens[gIdx];
        const units = rowUnits.get(gen);
        const y = genRowY.get(gen);

        let i = 0;
        while (i < units.length) {
          const famId = units[i].parentFamId;
          let j = i;
          while (j + 1 < units.length && famId && units[j + 1].parentFamId === famId) {
            j += 1;
          }
          if (i === j) {
            const targetX = getUnitTargetParentX(units[i]);
            if (targetX !== null) {
              units[i].x = targetX - units[i].width / 2;
            }
          } else if (famId) {
            const hubX = getParentHubCenterX(famId);
            if (hubX !== null) {
              const blockLeft = units[i].x;
              const blockRight = units[j].x + units[j].width;
              const blockCenter = (blockLeft + blockRight) / 2;
              const delta = hubX - blockCenter;
              for (let k = i; k <= j; k += 1) {
                units[k].x += delta;
              }
            }
          }
          i = j + 1;
        }
        enforceSpacing(units, y);
      }
    }

    // Normalizar coordenadas X para dejar espacio a las etiquetas de generación a la izquierda
    let minX = Infinity;
    let maxX = -Infinity;
    nodePositions.forEach(function (pos) {
      if (pos.x < minX) minX = pos.x;
      if (pos.x + LAYOUT.cardWidth > maxX) maxX = pos.x + LAYOUT.cardWidth;
    });

    const shiftX = LAYOUT.leftGutter + 44 - minX;
    nodePositions.forEach(function (pos) {
      pos.x += shiftX;
      pos.cx += shiftX;
    });

    const worldWidth = Math.max(820, maxX + shiftX + LAYOUT.rightPadding);
    const worldHeight = Math.max(
      460,
      LAYOUT.topPadding + sortedGens.length * rowPitch - LAYOUT.rowGap + LAYOUT.bottomPadding
    );

    // Calcular geometría de conectores y nodos de matrimonio/familia
    const familiesByGap = new Map();
    const familyGeoms = [];

    familias.forEach(function (fam) {
      const parentNodes = (fam.progenitores || [])
        .map(function (pid) { return nodePositions.get(pid); })
        .filter(Boolean);
      const childNodes = (fam.hijos || [])
        .map(function (cid) { return nodePositions.get(cid); })
        .filter(Boolean);

      if (parentNodes.length === 0 && childNodes.length === 0) return;

      let hubX = 0;
      let hubY = 0;
      let mode = "couple";

      if (parentNodes.length >= 2) {
        const sortedParents = parentNodes.slice().sort(function (a, b) { return a.x - b.x; });
        const leftP = sortedParents[0];
        const rightP = sortedParents[sortedParents.length - 1];
        if (Math.abs(leftP.y - rightP.y) < 5) {
          hubX = (leftP.x + LAYOUT.cardWidth + rightP.x) / 2;
          hubY = leftP.y + Math.round(LAYOUT.cardHeight * 0.44);
          mode = "couple-same-row";
        } else {
          hubX = (leftP.cx + rightP.cx) / 2;
          hubY = (leftP.cy + rightP.cy) / 2;
          mode = "couple-cross-row";
        }
      } else if (parentNodes.length === 1) {
        hubX = parentNodes[0].cx;
        hubY = parentNodes[0].y + LAYOUT.cardHeight + 18;
        mode = "single-parent";
      } else {
        const minCX = Math.min.apply(null, childNodes.map(function (c) { return c.cx; }));
        const maxCX = Math.max.apply(null, childNodes.map(function (c) { return c.cx; }));
        const minCY = Math.min.apply(null, childNodes.map(function (c) { return c.y; }));
        hubX = (minCX + maxCX) / 2;
        hubY = minCY - 36;
        mode = "siblings-only";
      }

      const geom = {
        family: fam,
        parentNodes: parentNodes,
        childNodes: childNodes,
        hubX: hubX,
        hubY: hubY,
        mode: mode,
        busY: null
      };

      if (childNodes.length > 0) {
        const maxParentBottom = parentNodes.length > 0
          ? Math.max.apply(null, parentNodes.map(function (p) { return p.y + LAYOUT.cardHeight; }))
          : hubY;
        const minChildTop = Math.min.apply(null, childNodes.map(function (c) { return c.y; }));
        const gapKey = Math.round(maxParentBottom) + "_" + Math.round(minChildTop);
        if (!familiesByGap.has(gapKey)) familiesByGap.set(gapKey, []);
        familiesByGap.get(gapKey).push({
          geom: geom,
          baseBusY: (maxParentBottom + minChildTop) / 2,
          minY: maxParentBottom + 22,
          maxY: minChildTop - 22
        });
      }

      familyGeoms.push(geom);
    });

    // Escalonar sutilmente líneas horizontales si varias familias comparten el mismo pasillo
    familiesByGap.forEach(function (items) {
      items.sort(function (a, b) { return a.geom.hubX - b.geom.hubX; });
      const mid = (items.length - 1) / 2;
      items.forEach(function (item, idx) {
        const offset = (idx - mid) * 10;
        const clamped = Math.max(item.minY, Math.min(item.maxY, item.baseBusY + offset));
        item.geom.busY = clamped;
      });
    });

    const generations = sortedGens.map(function (gen, idx) {
      return {
        gen: gen,
        rowIndex: idx,
        y: genRowY.get(gen),
        height: LAYOUT.cardHeight
      };
    });

    return {
      generations: generations,
      nodes: nodePositions,
      families: familyGeoms,
      width: worldWidth,
      height: worldHeight
    };
  }

  /* ========================================================================
     Linaje activo y filtrado
     ======================================================================== */

  function computeActiveLineage(personId) {
    const personIds = new Set();
    const familyIds = new Set();
    if (!personId || !state.personsById.has(personId)) {
      return { personIds: personIds, familyIds: familyIds };
    }

    personIds.add(personId);

    // Ancestros (hacia arriba)
    const upQueue = [personId];
    const upVisited = new Set([personId]);
    while (upQueue.length > 0) {
      const curr = upQueue.shift();
      const pfams = state.parentFamiliesOf.get(curr) || [];
      pfams.forEach(function (fam) {
        familyIds.add(fam.id);
        (fam.progenitores || []).forEach(function (pid) {
          if (state.personsById.has(pid)) {
            personIds.add(pid);
            if (!upVisited.has(pid)) {
              upVisited.add(pid);
              upQueue.push(pid);
            }
          }
        });
      });
    }

    // Hermanos directos del seleccionado
    const directParentFams = state.parentFamiliesOf.get(personId) || [];
    directParentFams.forEach(function (fam) {
      familyIds.add(fam.id);
      (fam.hijos || []).forEach(function (sid) {
        if (state.personsById.has(sid)) personIds.add(sid);
      });
    });

    // Cónyuges y descendientes (hacia abajo)
    const downQueue = [personId];
    const downVisited = new Set([personId]);
    while (downQueue.length > 0) {
      const curr = downQueue.shift();
      const sfams = state.spouseFamiliesOf.get(curr) || [];
      sfams.forEach(function (fam) {
        familyIds.add(fam.id);
        (fam.progenitores || []).forEach(function (spId) {
          if (state.personsById.has(spId)) personIds.add(spId);
        });
        (fam.hijos || []).forEach(function (cid) {
          if (state.personsById.has(cid)) {
            personIds.add(cid);
            if (!downVisited.has(cid)) {
              downVisited.add(cid);
              downQueue.push(cid);
            }
          }
        });
      });
    }

    return { personIds: personIds, familyIds: familyIds };
  }

  function personMatchesCurrentFilter(person) {
    const query = normalizeSearch(state.searchQuery);
    if (query) {
      const haystack = normalizeSearch([
        person.id,
        person.nombre_completo,
        person.nombre,
        person.primer_apellido,
        person.segundo_apellido,
        person.origen,
        person.residencia_actual,
        person.ocupacion,
        person.nacimiento && person.nacimiento.lugar,
        person.defuncion && person.defuncion.lugar,
        person.notas
      ].filter(Boolean).join(" "));

      if (haystack.indexOf(query) === -1) return false;
    }

    if (state.activeFilter === "all") return true;
    if (state.activeFilter === "pending") {
      return (state.pendingCountByPerson.get(person.id) || 0) > 0 ||
        hasUncertainMarker(person.nombre_completo) ||
        hasUncertainMarker(person.origen) ||
        hasUncertainMarker(person.notas);
    }
    return person.nivel_evidencia === state.activeFilter;
  }

  function hasActiveFilter() {
    return Boolean(state.searchQuery.trim()) || state.activeFilter !== "all";
  }

  /* ========================================================================
     Renderizado del SVG
     ======================================================================== */

  function buildRoundedOrthogonalPath(x1, y1, busY, x2, y2, radius) {
    const dx = x2 - x1;
    if (Math.abs(dx) < 2) {
      return "M " + x1 + " " + y1 + " L " + x2 + " " + y2;
    }
    const dir = dx > 0 ? 1 : -1;
    const r = Math.min(radius, Math.abs(dx) / 2, Math.abs(busY - y1) / 2, Math.abs(y2 - busY) / 2);
    if (r < 2) {
      return "M " + x1 + " " + y1 + " L " + x1 + " " + busY + " L " + x2 + " " + busY + " L " + x2 + " " + y2;
    }
    const yBeforeBus = busY > y1 ? busY - r : busY + r;
    const yAfterBus = y2 > busY ? busY + r : busY - r;
    return [
      "M", x1, y1,
      "L", x1, yBeforeBus,
      "Q", x1, busY, x1 + dir * r, busY,
      "L", x2 - dir * r, busY,
      "Q", x2, busY, x2, yAfterBus,
      "L", x2, y2
    ].join(" ");
  }

  function renderTree() {
    const layout = state.layout;
    if (!layout) return;

    dom.layerGenerations.textContent = "";
    dom.layerEdges.textContent = "";
    dom.layerHubs.textContent = "";
    dom.layerNodes.textContent = "";

    const rootId = state.data.meta && state.data.meta.persona_raiz;
    const lineage = computeActiveLineage(state.selectedPersonId);
    const filtering = hasActiveFilter();

    const matchingIds = new Set();
    state.personsById.forEach(function (person, pid) {
      if (personMatchesCurrentFilter(person)) matchingIds.add(pid);
    });

    // Actualizar contador de filtros
    if (filtering) {
      dom.filterStatus.textContent = matchingIds.size + " de " + state.personsById.size + " visibles";
    } else {
      dom.filterStatus.textContent = "";
    }

    // 1. Bandas y etiquetas de generación
    layout.generations.forEach(function (gInfo, idx) {
      const bandTop = gInfo.y - 18;
      const bandHeight = gInfo.height + 36;
      const band = createSvgEl("rect", {
        x: 16,
        y: bandTop,
        width: layout.width - 32,
        height: bandHeight,
        rx: 10,
        class: "gen-band" + (idx % 2 === 1 ? " gen-band-even" : "")
      });
      dom.layerGenerations.appendChild(band);

      const labelTitle = createSvgEl("text", {
        x: 32,
        y: gInfo.y + 56,
        class: "gen-label-title"
      }, "Generación " + (gInfo.gen > 0 ? "+" + gInfo.gen : gInfo.gen));
      dom.layerGenerations.appendChild(labelTitle);

      const labelSub = createSvgEl("text", {
        x: 32,
        y: gInfo.y + 74,
        class: "gen-label-sub"
      }, formatGenerationShort(gInfo.gen));
      dom.layerGenerations.appendChild(labelSub);
    });

    // 2. Conectores y nodos de matrimonio/familia
    layout.families.forEach(function (geom) {
      const fam = geom.family;
      const isLineageFam = lineage.familyIds.has(fam.id);
      const isSpeculativeFam = fam.nivel_evidencia === "speculative";
      const specClass = isSpeculativeFam ? " edge-speculative" : "";
      const anyVisibleInFam = (fam.progenitores || []).some(function (id) { return matchingIds.has(id); }) ||
        (fam.hijos || []).some(function (id) { return matchingIds.has(id); });
      const edgeDimmed = filtering && !anyVisibleInFam;

      const edgeGroup = createSvgEl("g", { "data-family-id": fam.id });

      // Conector entre progenitores
      if (geom.mode === "couple-same-row") {
        const sortedParents = geom.parentNodes.slice().sort(function (a, b) { return a.x - b.x; });
        const leftP = sortedParents[0];
        const rightP = sortedParents[sortedParents.length - 1];
        const spouseLine = createSvgEl("line", {
          x1: leftP.x + LAYOUT.cardWidth,
          y1: geom.hubY,
          x2: rightP.x,
          y2: geom.hubY,
          class: "tree-edge edge-spouse" + specClass + (isLineageFam ? " is-lineage" : "") + (edgeDimmed ? " is-dimmed" : "")
        });
        edgeGroup.appendChild(spouseLine);
      } else if (geom.mode === "couple-cross-row") {
        geom.parentNodes.forEach(function (pNode) {
          const path = createSvgEl("path", {
            d: "M " + pNode.cx + " " + pNode.cy + " Q " + pNode.cx + " " + geom.hubY + " " + geom.hubX + " " + geom.hubY,
            class: "tree-edge edge-spouse" + specClass + (isLineageFam ? " is-lineage" : "") + (edgeDimmed ? " is-dimmed" : "")
          });
          edgeGroup.appendChild(path);
        });
      } else if (geom.mode === "single-parent") {
        const pNode = geom.parentNodes[0];
        const stem = createSvgEl("line", {
          x1: pNode.cx,
          y1: pNode.y + LAYOUT.cardHeight,
          x2: geom.hubX,
          y2: geom.hubY,
          class: "tree-edge" + specClass + (isLineageFam ? " is-lineage" : "") + (edgeDimmed ? " is-dimmed" : "")
        });
        edgeGroup.appendChild(stem);
      }

      // Conectores hacia hijos
      if (geom.childNodes.length > 0) {
        const busY = geom.busY !== null ? geom.busY : geom.hubY + 46;
        geom.childNodes.forEach(function (cNode) {
          const isChildLineage = isLineageFam && lineage.personIds.has(cNode.id);
          const childDimmed = filtering && !matchingIds.has(cNode.id) && !anyVisibleInFam;
          const d = buildRoundedOrthogonalPath(
            geom.hubX,
            geom.hubY,
            busY,
            cNode.cx,
            cNode.y,
            LAYOUT.cornerRadius
          );
          const path = createSvgEl("path", {
            d: d,
            class: "tree-edge edge-child" + specClass + (isChildLineage ? " is-lineage" : "") + (childDimmed ? " is-dimmed" : "")
          });
          edgeGroup.appendChild(path);
        });
      }

      dom.layerEdges.appendChild(edgeGroup);

      // Nodo central de familia / unión
      const hubGroup = createSvgEl("g", {
        class: "family-hub" + (isLineageFam ? " is-lineage" : "") + (edgeDimmed ? " is-dimmed" : "")
      });
      const marriageFecha = fam.matrimonio && fam.matrimonio.fecha ? fam.matrimonio.fecha : "";
      const marriageLugar = fam.matrimonio && fam.matrimonio.lugar ? fam.matrimonio.lugar : "";
      const hubTitleText = fam.id + (fam.tipo ? " (" + fam.tipo + ")" : "") +
        (marriageFecha ? " · Matrimonio: " + marriageFecha : "") +
        (marriageLugar ? " — " + marriageLugar : "");
      hubGroup.appendChild(createSvgEl("title", null, hubTitleText));

      hubGroup.appendChild(createSvgEl("circle", {
        cx: geom.hubX,
        cy: geom.hubY,
        r: 7,
        class: "family-hub-ring"
      }));
      hubGroup.appendChild(createSvgEl("circle", {
        cx: geom.hubX,
        cy: geom.hubY,
        r: 2.5,
        class: "family-hub-dot"
      }));

      dom.layerHubs.appendChild(hubGroup);
    });

    // 3. Tarjetas de personas
    layout.nodes.forEach(function (pos, pid) {
      const person = state.personsById.get(pid);
      if (!person) return;

      const isRoot = pid === rootId;
      const isSelected = pid === state.selectedPersonId;
      const isLineageRel = !isSelected && lineage.personIds.has(pid);
      const isMatch = filtering && matchingIds.has(pid);
      const isDimmed = filtering && !matchingIds.has(pid);

      const evInfo = getEvidenceInfo(person.nivel_evidencia);
      const profInfo = getProfileInfo(person.estado_perfil);
      const vitalInfo = getVitalInfo(person.estado_vital);
      const pendingCount = state.pendingCountByPerson.get(pid) || 0;
      const relationCue = state.relationCueById.get(pid) || ("Gen. " + person.generacion);

      const nodeClasses = ["person-node"];
      if (isRoot) nodeClasses.push("is-root");
      if (isSelected) nodeClasses.push("is-selected");
      if (isLineageRel) nodeClasses.push("is-lineage-rel");
      if (isMatch) nodeClasses.push("is-match");
      if (isDimmed) nodeClasses.push("is-dimmed");

      const g = createSvgEl("g", {
        class: nodeClasses.join(" "),
        transform: "translate(" + pos.x + "," + pos.y + ")",
        tabindex: "0",
        role: "button",
        "data-person-id": pid,
        "aria-label": (person.nombre_completo || pid) + " (" + relationCue + ", " + evInfo.label + ")"
      });

      // Fondo de tarjeta
      g.appendChild(createSvgEl("rect", {
        x: 0,
        y: 0,
        width: LAYOUT.cardWidth,
        height: LAYOUT.cardHeight,
        rx: 8,
        ry: 8,
        class: "node-card-bg"
      }));

      // Barra lateral de nivel de evidencia
      g.appendChild(createSvgEl("rect", {
        x: 0,
        y: 10,
        width: 4.5,
        height: LAYOUT.cardHeight - 20,
        class: "node-accent-bar " + evInfo.accentClass
      }));

      // Fila superior: ID + relación / etiqueta raíz
      g.appendChild(createSvgEl("text", {
        x: 14,
        y: 22,
        class: "node-id-text"
      }, pid));

      if (isRoot) {
        const ribbonW = 84;
        g.appendChild(createSvgEl("rect", {
          x: LAYOUT.cardWidth - ribbonW - 10,
          y: 10,
          width: ribbonW,
          height: 18,
          rx: 9,
          class: "node-root-ribbon"
        }));
        g.appendChild(createSvgEl("text", {
          x: LAYOUT.cardWidth - ribbonW / 2 - 10,
          y: 22.5,
          "text-anchor": "middle",
          class: "node-root-ribbon-text"
        }, "Persona raíz"));
      } else {
        g.appendChild(createSvgEl("text", {
          x: LAYOUT.cardWidth - 12,
          y: 22,
          "text-anchor": "end",
          class: "node-relation-text"
        }, truncateText(relationCue, 24)));
      }

      // Nombre (1 o 2 líneas; destaca [COMPLETAR], [?] y [por confirmar] sin cortes bruscos)
      const rawName = person.nombre_completo || [person.nombre, person.primer_apellido, person.segundo_apellido].filter(Boolean).join(" ") || pid;
      const nameInfo = extractCardNameInfo(rawName, state.marker);
      const nameLines = wrapLines(nameInfo.display, 29, 2);
      nameLines.forEach(function (line, lineIdx) {
        const isLastLine = lineIdx === nameLines.length - 1;
        let lineText = line;
        if (isLastLine && nameInfo.hasUncertain) {
          const maxWithoutBadge = Math.max(12, 30 - nameInfo.uncertainBadge.length - 1);
          lineText = truncateText(lineText, maxWithoutBadge);
        }
        const textEl = createSvgEl("text", {
          x: 14,
          y: 44 + lineIdx * 18,
          class: "node-name-text"
        });
        if (hasPendingMarker(lineText, state.marker)) {
          const parts = lineText.split(state.marker);
          parts.forEach(function (part, pIdx) {
            if (part) {
              textEl.appendChild(createSvgEl("tspan", null, part));
            }
            if (pIdx < parts.length - 1) {
              textEl.appendChild(createSvgEl("tspan", {
                class: "node-name-pending"
              }, state.marker));
            }
          });
        } else {
          textEl.textContent = lineText;
        }
        if (isLastLine && nameInfo.hasUncertain) {
          textEl.appendChild(createSvgEl("tspan", {
            class: "node-name-uncertain"
          }, " " + nameInfo.uncertainBadge));
        }
        g.appendChild(textEl);
      });

      // Línea de ubicación (origen o residencia)
      const locationRaw = buildCardLocationLine(person);
      const locY = nameLines.length > 1 ? 82 : 72;
      const locEl = createSvgEl("text", {
        x: 14,
        y: locY,
        class: "node-meta-text"
      });
      if (hasPendingMarker(locationRaw, state.marker)) {
        const prefix = locationRaw.split(state.marker)[0];
        if (prefix) locEl.appendChild(createSvgEl("tspan", null, prefix));
        locEl.appendChild(createSvgEl("tspan", { class: "node-name-pending" }, state.marker));
      } else if (hasUncertainMarker(locationRaw)) {
        const locClean = locationRaw.replace(UNCERTAIN_TAG_RE, "").replace(/\s+/g, " ").trim();
        locEl.appendChild(createSvgEl("tspan", null, truncateText(locClean, 28) + " "));
        locEl.appendChild(createSvgEl("tspan", { class: "node-name-uncertain" }, "[?]"));
      } else {
        locEl.textContent = truncateText(locationRaw, 38);
      }
      g.appendChild(locEl);

      // Fila de badges: Evidencia + Estado de perfil
      const pillY = 95;
      const evPillW = Math.min(138, Math.max(76, evInfo.label.length * 6.2 + 16));
      g.appendChild(createSvgEl("rect", {
        x: 14,
        y: pillY,
        width: evPillW,
        height: 19,
        fill: evInfo.pillBg,
        stroke: evInfo.pillStroke,
        "stroke-width": 1,
        class: "node-pill-bg"
      }));
      g.appendChild(createSvgEl("text", {
        x: 14 + evPillW / 2,
        y: pillY + 13,
        "text-anchor": "middle",
        fill: evInfo.pillText,
        class: "node-pill-text"
      }, evInfo.label));

      const profX = 14 + evPillW + 6;
      const profW = Math.max(58, profInfo.label.length * 6.3 + 14);
      g.appendChild(createSvgEl("rect", {
        x: profX,
        y: pillY,
        width: profW,
        height: 19,
        fill: "#F1ECE1",
        stroke: "#DDD5C4",
        "stroke-width": 1,
        class: "node-pill-bg"
      }));
      g.appendChild(createSvgEl("text", {
        x: profX + profW / 2,
        y: pillY + 13,
        "text-anchor": "middle",
        fill: "#475569",
        class: "node-pill-text"
      }, profInfo.label));

      // Fila inferior: Estado vital / privacidad + chip [COMPLETAR] si hay campos pendientes
      const bottomY = 132;
      g.appendChild(createSvgEl("circle", {
        cx: 18,
        cy: bottomY - 3.5,
        r: 3.2,
        fill: vitalInfo.color
      }));
      g.appendChild(createSvgEl("text", {
        x: 26,
        y: bottomY,
        fill: vitalInfo.color,
        class: "node-pill-text"
      }, truncateText(vitalInfo.shortLabel, pendingCount > 0 ? 23 : 34)));

      if (pendingCount > 0) {
        const pendLabel = "[COMPLETAR] · " + pendingCount;
        const pendW = Math.max(82, pendLabel.length * 5.7 + 12);
        const pendX = LAYOUT.cardWidth - pendW - 10;
        g.appendChild(createSvgEl("rect", {
          x: pendX,
          y: bottomY - 13,
          width: pendW,
          height: 17,
          rx: 4,
          fill: "#FDF4E3",
          stroke: "#D29B4E",
          "stroke-width": 1,
          "stroke-dasharray": "3 2"
        }));
        g.appendChild(createSvgEl("text", {
          x: pendX + pendW / 2,
          y: bottomY - 1,
          "text-anchor": "middle",
          fill: "#7A470E",
          class: "node-pill-text"
        }, pendLabel));
      }

      g.addEventListener("click", function (ev) {
        if (state.dragMoved) return;
        ev.stopPropagation();
        selectPerson(pid, { openTab: true, panIfHidden: false, openMobileDrawer: true });
      });

      g.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          selectPerson(pid, { openTab: true, panIfHidden: true, openMobileDrawer: true });
        }
      });

      dom.layerNodes.appendChild(g);
    });
  }

  function buildCardLocationLine(person) {
    const origen = person.origen;
    const res = person.residencia_actual;
    if (origen && !hasPendingMarker(origen, state.marker)) {
      if (res && !hasPendingMarker(res, state.marker) && res !== origen) {
        return origen + " → " + res;
      }
      return "Origen: " + origen;
    }
    if (res && !hasPendingMarker(res, state.marker)) {
      return "Residencia: " + res;
    }
    if (person.nacimiento && person.nacimiento.lugar && !hasPendingMarker(person.nacimiento.lugar, state.marker)) {
      return "Nac.: " + person.nacimiento.lugar;
    }
    if (person.ocupacion && !hasPendingMarker(person.ocupacion, state.marker)) {
      return person.ocupacion;
    }
    return "Origen y lugares: " + state.marker;
  }

  /* ========================================================================
     Pan & Zoom
     ======================================================================== */

  function applyTransform() {
    const t = state.transform;
    dom.panZoomLayer.setAttribute("transform", "translate(" + t.x + "," + t.y + ") scale(" + t.scale + ")");
    dom.zoomReadout.textContent = Math.round(t.scale * 100) + "%";
  }

  function fitTreeToViewport() {
    if (!state.layout) return;
    const rect = dom.viewport.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const pad = 28;
    const scaleX = (rect.width - pad * 2) / state.layout.width;
    const scaleY = (rect.height - pad * 2) / state.layout.height;
    const idealScale = Math.min(scaleX, scaleY);
    const clampedScale = Math.max(LAYOUT.minZoom, Math.min(1.02, idealScale));

    const scaledW = state.layout.width * clampedScale;
    const scaledH = state.layout.height * clampedScale;

    state.transform.scale = clampedScale;
    state.transform.x = Math.round((rect.width - scaledW) / 2);
    state.transform.y = Math.round(Math.max(18, (rect.height - scaledH) / 2));
    applyTransform();
  }

  function zoomAtPoint(factor, clientX, clientY) {
    const rect = dom.viewport.getBoundingClientRect();
    const px = clientX !== undefined ? clientX - rect.left : rect.width / 2;
    const py = clientY !== undefined ? clientY - rect.top : rect.height / 2;

    const prevScale = state.transform.scale;
    const nextScale = Math.max(LAYOUT.minZoom, Math.min(LAYOUT.maxZoom, prevScale * factor));
    if (Math.abs(nextScale - prevScale) < 0.0001) return;

    const worldX = (px - state.transform.x) / prevScale;
    const worldY = (py - state.transform.y) / prevScale;

    state.transform.scale = nextScale;
    state.transform.x = px - worldX * nextScale;
    state.transform.y = py - worldY * nextScale;
    applyTransform();
  }

  function centerOnPerson(personId, forceCenter) {
    if (!state.layout) return;
    const pos = state.layout.nodes.get(personId);
    if (!pos) return;

    const rect = dom.viewport.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const screenX = pos.cx * state.transform.scale + state.transform.x;
    const screenY = pos.cy * state.transform.scale + state.transform.y;
    const marginX = 110;
    const marginY = 90;

    const isVisible =
      screenX >= marginX &&
      screenX <= rect.width - marginX &&
      screenY >= marginY &&
      screenY <= rect.height - marginY;

    if (!forceCenter && isVisible) return;

    state.transform.x = Math.round(rect.width / 2 - pos.cx * state.transform.scale);
    state.transform.y = Math.round(rect.height / 2 - pos.cy * state.transform.scale);
    applyTransform();
  }

  function bindPanZoom() {
    dom.viewport.addEventListener("pointerdown", function (ev) {
      if (ev.button !== 0) return;
      state.dragging = true;
      state.dragMoved = false;
      state.dragStart = {
        x: ev.clientX,
        y: ev.clientY,
        tx: state.transform.x,
        ty: state.transform.y
      };
      dom.viewport.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", function (ev) {
      if (!state.dragging) return;
      const dx = ev.clientX - state.dragStart.x;
      const dy = ev.clientY - state.dragStart.y;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        state.dragMoved = true;
      }
      state.transform.x = state.dragStart.tx + dx;
      state.transform.y = state.dragStart.ty + dy;
      applyTransform();
    });

    window.addEventListener("pointerup", function () {
      if (!state.dragging) return;
      state.dragging = false;
      dom.viewport.classList.remove("is-dragging");
      // Permitir que el clic posterior lea dragMoved y limpiarlo en el siguiente ciclo
      window.setTimeout(function () {
        state.dragMoved = false;
      }, 0);
    });

    dom.viewport.addEventListener("wheel", function (ev) {
      ev.preventDefault();
      const factor = ev.deltaY < 0 ? 1.12 : 0.89;
      zoomAtPoint(factor, ev.clientX, ev.clientY);
    }, { passive: false });

    dom.btnZoomIn.addEventListener("click", function () {
      zoomAtPoint(1.18);
    });
    dom.btnZoomOut.addEventListener("click", function () {
      zoomAtPoint(0.84);
    });
    dom.btnZoomReset.addEventListener("click", function () {
      fitTreeToViewport();
    });
  }

  /* ========================================================================
     Renderizado del panel lateral (Ficha, Preguntas abiertas, Fuentes)
     ======================================================================== */

  function selectPerson(personId, options) {
    const opts = options || {};
    if (!state.personsById.has(personId)) return;

    state.selectedPersonId = personId;
    renderTree();
    renderPersonDetail(personId);

    if (opts.openTab) {
      switchTab("person");
    }
    if (opts.panIfHidden) {
      centerOnPerson(personId, Boolean(opts.forceCenter));
    }
    if (opts.openMobileDrawer) {
      setMobileDrawer(true);
    }
  }

  function renderPersonDetail(personId) {
    const person = state.personsById.get(personId);
    if (!person) {
      dom.tabPerson.innerHTML = '<p class="panel-placeholder">Selecciona una persona en el árbol para ver su ficha detallada.</p>';
      return;
    }

    const rootId = state.data.meta && state.data.meta.persona_raiz;
    const isRoot = person.id === rootId;
    const evInfo = getEvidenceInfo(person.nivel_evidencia);
    const profInfo = getProfileInfo(person.estado_perfil);
    const vitalInfo = getVitalInfo(person.estado_vital);
    const pendingCount = state.pendingCountByPerson.get(person.id) || 0;

    // 1. Encabezado
    const badges = [];
    if (isRoot) badges.push('<span class="badge badge-root">Persona raíz</span>');
    badges.push('<span class="badge ' + evInfo.badgeClass + '">' + escapeHtml(evInfo.label) + "</span>");
    badges.push('<span class="badge badge-profile">Perfil: ' + escapeHtml(profInfo.label) + "</span>");
    badges.push('<span class="badge ' + vitalInfo.badgeClass + '">' + escapeHtml(vitalInfo.label) + "</span>");

    // 2. Tabla vital y biográfica
    const nacFecha = person.nacimiento ? person.nacimiento.fecha : null;
    const nacLugar = person.nacimiento ? person.nacimiento.lugar : null;
    const defFecha = person.defuncion ? person.defuncion.fecha : null;
    const defLugar = person.defuncion ? person.defuncion.lugar : null;

    const vitalRows = [
      buildVitalRow("Nombre", person.nombre, "Confirmar nombre oficial completo."),
      buildVitalRow("Primer apellido", person.primer_apellido, "Verificar ortografía en documentación oficial."),
      buildVitalRow("Segundo apellido", person.segundo_apellido, "Confirmar en Registro Civil o Libro de Familia."),
      buildVitalRow("Sexo", formatSex(person.sexo), "Indicar M, F o U."),
      buildVitalRow(
        "Nacimiento (fecha)",
        nacFecha,
        person.estado_vital === "living" && !(state.data && state.data.meta && state.data.meta.privacidad_personas_vivas === false)
          ? "Por privacidad, no guardar fecha exacta de personas vivas (solo año aproximado si hace falta)."
          : "Confirmar fecha con partida de nacimiento o documentación familiar."
      ),
      buildVitalRow("Nacimiento (lugar)", nacLugar, "Localidad, provincia y país."),
      buildVitalRow("Origen familiar", person.origen, "Región o localidad de procedencia."),
      buildVitalRow("Residencia actual", person.residencia_actual, person.estado_vital === "deceased" ? null : "Ciudad o región (sin dirección postal exacta)."),
      buildVitalRow("Ocupación", person.ocupacion, "Oficio o profesión documentada.")
    ];

    if (person.estado_vital !== "living" || defFecha || defLugar) {
      vitalRows.push(buildVitalRow("Defunción (fecha)", defFecha, "Confirmar con acta de defunción o esquela."));
      vitalRows.push(buildVitalRow("Defunción (lugar)", defLugar, "Localidad y provincia de fallecimiento."));
    }

    const privacyOn = !(state.data && state.data.meta && state.data.meta.privacidad_personas_vivas === false);
    const privacyCallout = !privacyOn
      ? ""
      : person.estado_vital === "living"
        ? '<p class="privacy-callout"><strong>Modo privacidad:</strong> Esta persona consta como viva. Evita publicar fechas exactas de nacimiento, direcciones postales o datos de contacto.</p>'
        : person.estado_vital === "unknown"
          ? '<p class="privacy-callout"><strong>Estado vital sin confirmar:</strong> Mientras no se confirme fallecimiento, se aplica el mismo resguardo de privacidad que a personas vivas.</p>'
          : "";

    // 3. Relaciones familiares
    const relationsHtml = buildRelationsSectionHtml(person);

    // 4. Fuentes citadas
    const sourcesHtml = buildPersonSourcesHtml(person);

    // 5. Preguntas abiertas vinculadas
    const questionsHtml = buildPersonQuestionsHtml(person);

    // 6. Discrepancias vinculadas (si existen)
    const discrepanciesHtml = buildPersonDiscrepanciesHtml(person);

    // 7. Notas y ruta en bóveda
    const notesHtml = person.notas
      ? '<p class="notes-text">' + formatWithPendingHtml(person.notas, "") + "</p>"
      : '<p class="empty-inline">Sin notas adicionales registradas.</p>';

    const vaultPathHtml = person.ficha_boveda
      ? '<div class="vault-path-box"><code class="vault-path-code">' + escapeHtml(person.ficha_boveda) + '</code>' +
        '<button type="button" class="copy-btn" data-copy="' + escapeHtml(person.ficha_boveda) + '">Copiar ruta</button></div>'
      : '<p class="empty-inline">Sin archivo de bóveda asignado.</p>';

    dom.tabPerson.innerHTML =
      '<div class="person-head">' +
        '<div class="person-head-top">' +
          '<span class="person-id-tag">' + escapeHtml(person.id) + "</span>" +
          '<span class="person-gen-tag">' + escapeHtml(formatGenerationLabel(person.generacion)) + "</span>" +
        "</div>" +
        '<h2 class="person-name">' + formatWithPendingHtml(person.nombre_completo || person.id, person.id) + "</h2>" +
        '<div class="badge-row">' + badges.join("") + "</div>" +
        '<div class="panel-actions-row">' +
          '<button type="button" class="btn-focus-node" data-focus-person="' + escapeHtml(person.id) + '">Centrar en el árbol</button>' +
        "</div>" +
      "</div>" +

      '<section class="detail-section">' +
        '<h3 class="detail-section-title">Datos vitales y perfil' +
          (pendingCount > 0 ? '<span class="section-count">' + pendingCount + " pendientes</span>" : "") +
        "</h3>" +
        '<table class="vital-table"><tbody>' + vitalRows.join("") + "</tbody></table>" +
        privacyCallout +
      "</section>" +

      relationsHtml +
      sourcesHtml +
      questionsHtml +
      discrepanciesHtml +

      '<section class="detail-section">' +
        '<h3 class="detail-section-title">Notas</h3>' +
        notesHtml +
      "</section>" +

      '<section class="detail-section">' +
        '<h3 class="detail-section-title">Ficha en la bóveda</h3>' +
        vaultPathHtml +
      "</section>";
  }

  function buildVitalRow(label, value, pendingHint) {
    const isPending = hasPendingMarker(value, state.marker);
    const formatted = value === null || value === undefined || value === ""
      ? '<span class="empty-inline">—</span>'
      : formatWithPendingHtml(value, "—");
    const hintHtml = isPending && pendingHint
      ? '<span class="field-hint">' + escapeHtml(pendingHint) + "</span>"
      : "";
    return "<tr><th>" + escapeHtml(label) + "</th><td>" + formatted + hintHtml + "</td></tr>";
  }

  function renderPersonLinkButton(pid, roleSuffix) {
    const target = state.personsById.get(pid);
    if (!target) {
      return '<div class="empty-inline">' + escapeHtml(pid) + " (no encontrado)</div>";
    }
    const displayName = formatWithPendingHtml(target.nombre_completo || target.id, target.id);
    const meta = target.id + (roleSuffix ? " · " + roleSuffix : "");
    return (
      '<button type="button" class="relation-btn" data-jump-person="' + escapeHtml(target.id) + '">' +
        '<span class="relation-btn-name">' + displayName + "</span>" +
        '<span class="relation-btn-meta">' + escapeHtml(meta) + "</span>" +
      "</button>"
    );
  }

  function buildRelationsSectionHtml(person) {
    const parentFams = state.parentFamiliesOf.get(person.id) || [];
    const spouseFams = state.spouseFamiliesOf.get(person.id) || [];

    const parents = [];
    const siblings = [];
    parentFams.forEach(function (fam) {
      (fam.progenitores || []).forEach(function (pid) {
        if (parents.indexOf(pid) === -1) parents.push(pid);
      });
      (fam.hijos || []).forEach(function (sid) {
        if (sid !== person.id && siblings.indexOf(sid) === -1) siblings.push(sid);
      });
    });

    const spouses = [];
    const children = [];
    spouseFams.forEach(function (fam) {
      (fam.progenitores || []).forEach(function (spId) {
        if (spId !== person.id && spouses.indexOf(spId) === -1) spouses.push(spId);
      });
      (fam.hijos || []).forEach(function (cid) {
        if (children.indexOf(cid) === -1) children.push(cid);
      });
    });

    const groups = [];
    if (parents.length > 0) {
      groups.push(
        '<div class="relation-group"><div class="relation-group-label">Progenitores</div><div class="relation-list">' +
          parents.map(function (pid) { return renderPersonLinkButton(pid); }).join("") +
        "</div></div>"
      );
    }
    if (siblings.length > 0) {
      groups.push(
        '<div class="relation-group"><div class="relation-group-label">Hermanos / Hermanas</div><div class="relation-list">' +
          siblings.map(function (sid) { return renderPersonLinkButton(sid); }).join("") +
        "</div></div>"
      );
    }
    if (spouses.length > 0) {
      groups.push(
        '<div class="relation-group"><div class="relation-group-label">Pareja / Coprogenitor</div><div class="relation-list">' +
          spouses.map(function (spId) { return renderPersonLinkButton(spId); }).join("") +
        "</div></div>"
      );
    }
    if (children.length > 0) {
      groups.push(
        '<div class="relation-group"><div class="relation-group-label">Hijos / Hijas</div><div class="relation-list">' +
          children.map(function (cid) { return renderPersonLinkButton(cid); }).join("") +
        "</div></div>"
      );
    }

    // Notas de matrimonio de familias donde es progenitor
    const marriageBoxes = [];
    spouseFams.forEach(function (fam) {
      const mFecha = fam.matrimonio && fam.matrimonio.fecha;
      const mLugar = fam.matrimonio && fam.matrimonio.lugar;
      if (mFecha || mLugar || fam.notas) {
        marriageBoxes.push(
          '<div class="family-note-box">' +
            "<strong>Familia " + escapeHtml(fam.id) + "</strong>" +
            (mFecha ? " · Matrimonio: " + formatWithPendingHtml(mFecha, "") : "") +
            (mLugar ? " (" + formatWithPendingHtml(mLugar, "") + ")" : "") +
            (fam.notas ? "<br>" + formatWithPendingHtml(fam.notas, "") : "") +
          "</div>"
        );
      }
    });

    return (
      '<section class="detail-section">' +
        '<h3 class="detail-section-title">Relaciones familiares</h3>' +
        (groups.length > 0 ? groups.join("") : '<p class="empty-inline">Sin relaciones familiares registradas todavía.</p>') +
        marriageBoxes.join("") +
      "</section>"
    );
  }

  function buildPersonSourcesHtml(person) {
    const sourceIds = Array.isArray(person.fuentes) ? person.fuentes : [];
    const cards = sourceIds.map(function (fid) {
      const src = state.sourcesById.get(fid);
      if (!src) {
        return '<div class="info-card"><div class="info-card-title">' + escapeHtml(fid) + '</div><p class="info-card-text">Fuente referenciada no encontrada en el catálogo.</p></div>';
      }
      return renderSourceCardHtml(src, false);
    });

    return (
      '<section class="detail-section">' +
        '<h3 class="detail-section-title">Fuentes citadas<span class="section-count">' + sourceIds.length + "</span></h3>" +
        (cards.length > 0 ? cards.join("") : '<p class="empty-inline">Sin fuentes vinculadas aún. Añade referencias en datos/arbol.yaml.</p>') +
      "</section>"
    );
  }

  function buildPersonQuestionsHtml(person) {
    const allQuestions = Array.isArray(state.data.preguntas_abiertas) ? state.data.preguntas_abiertas : [];
    const linked = allQuestions.filter(function (q) {
      return Array.isArray(q.persona_ids) && q.persona_ids.indexOf(person.id) !== -1;
    });

    return (
      '<section class="detail-section">' +
        '<h3 class="detail-section-title">Preguntas abiertas vinculadas<span class="section-count">' + linked.length + "</span></h3>" +
        (linked.length > 0
          ? linked.map(function (q) { return renderQuestionCardHtml(q, false); }).join("")
          : '<p class="empty-inline">No hay preguntas abiertas asignadas directamente a esta persona.</p>') +
      "</section>"
    );
  }

  function buildPersonDiscrepanciesHtml(person) {
    const discrepancies = Array.isArray(state.data.discrepancias) ? state.data.discrepancias : [];
    if (discrepancies.length === 0) return "";

    const linked = discrepancies.filter(function (d) {
      if (!d || typeof d !== "object") return false;
      if (d.persona_id === person.id) return true;
      if (Array.isArray(d.persona_ids) && d.persona_ids.indexOf(person.id) !== -1) return true;
      return false;
    });

    if (linked.length === 0) return "";

    return (
      '<section class="detail-section">' +
        '<h3 class="detail-section-title">Discrepancias documentales<span class="section-count">' + linked.length + "</span></h3>" +
        linked.map(renderDiscrepancyCardHtml).join("") +
      "</section>"
    );
  }

  function renderSourceCardHtml(src, includeBacklinks) {
    const tierInfo = getSourceTierInfo(src.nivel);
    let backlinksHtml = "";

    if (includeBacklinks) {
      const citingPersons = [];
      state.personsById.forEach(function (p) {
        if (Array.isArray(p.fuentes) && p.fuentes.indexOf(src.id) !== -1) {
          citingPersons.push(p);
        }
      });
      if (citingPersons.length > 0) {
        backlinksHtml =
          '<div class="person-chip-list">' +
            citingPersons.map(function (p) {
              return (
                '<button type="button" class="person-jump-chip" data-jump-person="' + escapeHtml(p.id) + '">' +
                  '<span class="chip-id">' + escapeHtml(p.id) + "</span>" +
                  "<span>" + escapeHtml(truncateText(p.nombre_completo || p.id, 24)) + "</span>" +
                "</button>"
              );
            }).join("") +
          "</div>";
      }
    }

    return (
      '<article class="info-card">' +
        '<div class="info-card-head">' +
          '<span class="person-id-tag">' + escapeHtml(src.id) + "</span>" +
          '<span class="badge ' + tierInfo.badgeClass + '">' + escapeHtml(tierInfo.label) + "</span>" +
        "</div>" +
        '<h4 class="info-card-title">' + formatWithPendingHtml(src.titulo, "Fuente sin título") + "</h4>" +
        (src.notas ? '<p class="info-card-text">' + formatWithPendingHtml(src.notas, "") + "</p>" : "") +
        '<div class="info-card-meta">' +
          (src.tipo ? "<span>Tipo: " + escapeHtml(src.tipo) + "</span>" : "") +
          (src.fecha_registro ? "<span>Fecha: " + escapeHtml(src.fecha_registro) + "</span>" : "") +
          (src.ubicacion ? "<span>Archivo: <code>" + escapeHtml(src.ubicacion) + "</code></span>" : "") +
        "</div>" +
        backlinksHtml +
      "</article>"
    );
  }

  function renderQuestionCardHtml(q, includePersonChips) {
    const prio = normalizeSearch(q.prioridad || "media");
    const prioClass = prio === "alta" ? "badge-prio-alta" : prio === "baja" ? "badge-prio-baja" : "badge-prio-media";
    const prioLabel = q.prioridad ? "Prioridad " + q.prioridad : "Prioridad media";
    const statusLabel = q.estado || "abierta";

    let chipsHtml = "";
    if (includePersonChips && Array.isArray(q.persona_ids) && q.persona_ids.length > 0) {
      chipsHtml =
        '<div class="person-chip-list">' +
          q.persona_ids.map(function (pid) {
            const p = state.personsById.get(pid);
            const label = p ? truncateText(p.nombre_completo || pid, 24) : pid;
            return (
              '<button type="button" class="person-jump-chip" data-jump-person="' + escapeHtml(pid) + '">' +
                '<span class="chip-id">' + escapeHtml(pid) + "</span>" +
                "<span>" + escapeHtml(label) + "</span>" +
              "</button>"
            );
          }).join("") +
        "</div>";
    }

    return (
      '<article class="info-card">' +
        '<div class="info-card-head">' +
          '<span class="person-id-tag">' + escapeHtml(q.id || "Q") + "</span>" +
          '<span class="badge ' + prioClass + '">' + escapeHtml(prioLabel) + "</span>" +
          '<span class="badge badge-profile">' + escapeHtml(statusLabel) + "</span>" +
        "</div>" +
        '<p class="info-card-title">' + formatWithPendingHtml(q.pregunta, "Pregunta sin redactar") + "</p>" +
        (q.siguiente_paso
          ? '<p class="info-card-text"><strong>Siguiente paso:</strong> ' + formatWithPendingHtml(q.siguiente_paso, "") + "</p>"
          : "") +
        chipsHtml +
      "</article>"
    );
  }

  function renderDiscrepancyCardHtml(d) {
    if (typeof d === "string") {
      return '<article class="info-card"><p class="info-card-text">' + formatWithPendingHtml(d, "") + "</p></article>";
    }
    const title = d.titulo || d.campo || d.id || "Discrepancia registrada";
    const desc = d.descripcion || d.detalle || d.notas || "";
    const status = d.estado || "pendiente";
    return (
      '<article class="info-card">' +
        '<div class="info-card-head">' +
          (d.id ? '<span class="person-id-tag">' + escapeHtml(d.id) + "</span>" : "") +
          '<span class="badge badge-speculative">' + escapeHtml(status) + "</span>" +
        "</div>" +
        '<h4 class="info-card-title">' + formatWithPendingHtml(title, "") + "</h4>" +
        (desc ? '<p class="info-card-text">' + formatWithPendingHtml(desc, "") + "</p>" : "") +
      "</article>"
    );
  }

  function renderQuestionsTab() {
    const questions = Array.isArray(state.data.preguntas_abiertas) ? state.data.preguntas_abiertas.slice() : [];
    const discrepancies = Array.isArray(state.data.discrepancias) ? state.data.discrepancias : [];

    const prioWeight = { alta: 0, media: 1, baja: 2 };
    questions.sort(function (a, b) {
      const aClosed = normalizeSearch(a.estado) === "resuelta" || normalizeSearch(a.estado) === "cerrada" ? 1 : 0;
      const bClosed = normalizeSearch(b.estado) === "resuelta" || normalizeSearch(b.estado) === "cerrada" ? 1 : 0;
      if (aClosed !== bClosed) return aClosed - bClosed;
      const pa = prioWeight[normalizeSearch(a.prioridad)] ?? 1;
      const pb = prioWeight[normalizeSearch(b.prioridad)] ?? 1;
      if (pa !== pb) return pa - pb;
      return String(a.id || "").localeCompare(String(b.id || ""));
    });

    let html =
      '<section class="detail-section">' +
        '<h3 class="detail-section-title">Preguntas abiertas<span class="section-count">' + questions.length + "</span></h3>" +
        (questions.length > 0
          ? questions.map(function (q) { return renderQuestionCardHtml(q, true); }).join("")
          : '<p class="empty-inline">No hay preguntas abiertas registradas.</p>') +
      "</section>";

    if (discrepancies.length > 0) {
      html +=
        '<section class="detail-section">' +
          '<h3 class="detail-section-title">Discrepancias registradas<span class="section-count">' + discrepancies.length + "</span></h3>" +
          discrepancies.map(renderDiscrepancyCardHtml).join("") +
        "</section>";
    }

    dom.tabQuestions.innerHTML = html;
  }

  function renderSourcesTab() {
    const fuentes = Array.isArray(state.data.fuentes) ? state.data.fuentes.slice() : [];
    fuentes.sort(function (a, b) {
      const na = Number(a.nivel) || 9;
      const nb = Number(b.nivel) || 9;
      if (na !== nb) return na - nb;
      return String(a.id || "").localeCompare(String(b.id || ""));
    });

    dom.tabSources.innerHTML =
      '<section class="detail-section">' +
        '<h3 class="detail-section-title">Catálogo de fuentes<span class="section-count">' + fuentes.length + "</span></h3>" +
        (fuentes.length > 0
          ? fuentes.map(function (src) { return renderSourceCardHtml(src, true); }).join("")
          : '<p class="empty-inline">No hay fuentes registradas en el archivo.</p>') +
      "</section>";
  }

  /* ========================================================================
     Cabecera, contadores, pestañas y eventos de UI
     ======================================================================== */

  function renderHeaderAndStats() {
    const meta = state.data.meta || {};
    const title = meta.titulo || "Árbol Genealógico";
    dom.treeTitle.textContent = title;
    document.title = title + " — Visor Interactivo";

    const subtitleParts = [];
    if (meta.actualizado) subtitleParts.push("Actualizado: " + meta.actualizado);
    if (meta.version_esquema) subtitleParts.push("Esquema v" + meta.version_esquema);
    subtitleParts.push("100% offline");
    dom.treeSubtitle.textContent = subtitleParts.join(" · ");

    if (meta.privacidad_personas_vivas === false) {
      if (dom.privacyPill) dom.privacyPill.hidden = true;
    } else {
      if (dom.privacyPill) dom.privacyPill.hidden = false;
      dom.privacyPillText.textContent = "Privacidad activa: fechas exactas de personas vivas protegidas";
    }

    const personasCount = (state.data.personas || []).length;
    const familiasCount = (state.data.familias || []).length;
    const fuentesCount = (state.data.fuentes || []).length;
    const pendingTotal = countTotalPendingFields(state.data, state.marker);
    const openQuestions = (state.data.preguntas_abiertas || []).filter(function (q) {
      const st = normalizeSearch(q.estado || "abierta");
      return st !== "resuelta" && st !== "cerrada";
    }).length;

    dom.statPersonas.textContent = String(personasCount);
    dom.statFamilias.textContent = String(familiasCount);
    dom.statFuentes.textContent = String(fuentesCount);
    dom.statPendientes.textContent = String(pendingTotal);
    dom.statPreguntas.textContent = String(openQuestions);

    dom.tabCountQuestions.textContent = String((state.data.preguntas_abiertas || []).length);
    dom.tabCountSources.textContent = String(fuentesCount);
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    dom.panelTabs.forEach(function (btn) {
      const active = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    const panes = {
      person: dom.tabPerson,
      questions: dom.tabQuestions,
      sources: dom.tabSources
    };
    Object.keys(panes).forEach(function (key) {
      const active = key === tabName;
      panes[key].classList.toggle("is-active", active);
      panes[key].hidden = !active;
    });
  }

  function setMobileDrawer(open) {
    dom.detailPanel.classList.toggle("is-open", open);
    dom.mobilePanelToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function bindUiControls() {
    // Búsqueda
    dom.searchInput.addEventListener("input", function () {
      state.searchQuery = dom.searchInput.value;
      dom.searchClear.hidden = !state.searchQuery;
      renderTree();
    });

    dom.searchClear.addEventListener("click", function () {
      dom.searchInput.value = "";
      state.searchQuery = "";
      dom.searchClear.hidden = true;
      renderTree();
      dom.searchInput.focus();
    });

    // Chips de filtro
    dom.filterChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        const filter = chip.getAttribute("data-filter") || "all";
        state.activeFilter = filter;
        dom.filterChips.forEach(function (btn) {
          const active = btn === chip;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", active ? "true" : "false");
        });
        renderTree();
      });
    });

    // Pestañas del panel lateral
    dom.panelTabs.forEach(function (tabBtn) {
      tabBtn.addEventListener("click", function () {
        switchTab(tabBtn.getAttribute("data-tab") || "person");
      });
    });

    // Delegación de clics dentro del panel lateral (saltar a persona, centrar, copiar ruta)
    dom.detailPanel.addEventListener("click", function (ev) {
      const jumpBtn = ev.target.closest("[data-jump-person]");
      if (jumpBtn) {
        const targetId = jumpBtn.getAttribute("data-jump-person");
        if (targetId && state.personsById.has(targetId)) {
          selectPerson(targetId, { openTab: true, panIfHidden: true, forceCenter: true });
        }
        return;
      }

      const focusBtn = ev.target.closest("[data-focus-person]");
      if (focusBtn) {
        const focusId = focusBtn.getAttribute("data-focus-person");
        if (focusId) centerOnPerson(focusId, true);
        return;
      }

      const copyBtn = ev.target.closest("[data-copy]");
      if (copyBtn) {
        const textToCopy = copyBtn.getAttribute("data-copy") || "";
        copyTextWithFeedback(textToCopy, copyBtn);
      }
    });

    // Drawer móvil
    dom.mobilePanelToggle.addEventListener("click", function () {
      setMobileDrawer(!dom.detailPanel.classList.contains("is-open"));
    });
    dom.mobilePanelClose.addEventListener("click", function () {
      setMobileDrawer(false);
    });

    // Atajos de teclado
    window.addEventListener("keydown", function (ev) {
      const tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : "";
      const typing = tag === "input" || tag === "textarea";

      if (ev.key === "Escape") {
        if (dom.detailPanel.classList.contains("is-open")) {
          setMobileDrawer(false);
        } else if (state.searchQuery) {
          dom.searchInput.value = "";
          state.searchQuery = "";
          dom.searchClear.hidden = true;
          renderTree();
        }
        return;
      }

      if (typing) return;

      if (ev.key === "+" || ev.key === "=") {
        ev.preventDefault();
        zoomAtPoint(1.15);
      } else if (ev.key === "-") {
        ev.preventDefault();
        zoomAtPoint(0.87);
      } else if (ev.key === "0") {
        ev.preventDefault();
        fitTreeToViewport();
      }
    });

    // Redimensionado de ventana
    let resizeTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        applyTransform();
      }, 120);
    });
  }

  function copyTextWithFeedback(text, buttonEl) {
    const original = buttonEl.textContent;
    const markCopied = function () {
      buttonEl.textContent = "Copiado";
      window.setTimeout(function () {
        buttonEl.textContent = original;
      }, 1500);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(markCopied).catch(function () {
        fallbackCopy(text);
        markCopied();
      });
    } else {
      fallbackCopy(text);
      markCopied();
    }
  }

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } catch (_err) {
      // Silencioso si el navegador bloquea execCommand
    }
    document.body.removeChild(area);
  }

  function showEmptyState(title, message) {
    if (title) dom.emptyTitle.textContent = title;
    if (message) dom.emptyMessage.textContent = message;
    dom.emptyState.hidden = false;
  }

  /* ========================================================================
     Inicialización
     ======================================================================== */

  function cacheDom() {
    dom.treeTitle = document.getElementById("tree-title");
    dom.treeSubtitle = document.getElementById("tree-subtitle");
    dom.privacyPillText = document.getElementById("privacy-pill-text");
    dom.statPersonas = document.getElementById("stat-personas");
    dom.statFamilias = document.getElementById("stat-familias");
    dom.statFuentes = document.getElementById("stat-fuentes");
    dom.statPendientes = document.getElementById("stat-pendientes");
    dom.statPreguntas = document.getElementById("stat-preguntas");

    dom.searchInput = document.getElementById("search-input");
    dom.searchClear = document.getElementById("search-clear");
    dom.filterChips = Array.from(document.querySelectorAll(".filter-chip"));
    dom.filterStatus = document.getElementById("filter-status");

    dom.btnZoomIn = document.getElementById("btn-zoom-in");
    dom.btnZoomOut = document.getElementById("btn-zoom-out");
    dom.btnZoomReset = document.getElementById("btn-zoom-reset");
    dom.zoomReadout = document.getElementById("zoom-level");

    dom.viewport = document.getElementById("tree-viewport");
    dom.svg = document.getElementById("tree-svg");
    dom.panZoomLayer = document.getElementById("tree-pan-zoom");
    dom.layerGenerations = document.getElementById("layer-generations");
    dom.layerEdges = document.getElementById("layer-edges");
    dom.layerHubs = document.getElementById("layer-hubs");
    dom.layerNodes = document.getElementById("layer-nodes");

    dom.emptyState = document.getElementById("empty-state");
    dom.emptyTitle = document.getElementById("empty-title");
    dom.emptyMessage = document.getElementById("empty-message");

    dom.detailPanel = document.getElementById("detail-panel");
    dom.mobilePanelToggle = document.getElementById("mobile-panel-toggle");
    dom.mobilePanelClose = document.getElementById("mobile-panel-close");
    dom.panelTabs = Array.from(document.querySelectorAll(".panel-tab"));
    dom.tabPerson = document.getElementById("tab-person");
    dom.tabQuestions = document.getElementById("tab-questions");
    dom.tabSources = document.getElementById("tab-sources");
    dom.tabCountQuestions = document.getElementById("tab-count-questions");
    dom.tabCountSources = document.getElementById("tab-count-sources");
  }

  async function init() {
    cacheDom();
    bindPanZoom();
    bindUiControls();

    const data = await loadTreeData();
    if (!data) {
      showEmptyState();
      return;
    }

    if (!Array.isArray(data.personas) || data.personas.length === 0) {
      showEmptyState(
        "El archivo del árbol no contiene personas todavía",
        "Añade al menos una entrada en datos/arbol.yaml y ejecuta python3 scripts/generar_vistas.py para regenerar la vista."
      );
      return;
    }

    dom.emptyState.hidden = true;
    indexData(data);
    renderHeaderAndStats();
    renderQuestionsTab();
    renderSourcesTab();

    state.layout = computeTreeLayout(data);

    const rootId = data.meta && data.meta.persona_raiz;
    const initialId = rootId && state.personsById.has(rootId)
      ? rootId
      : data.personas[0].id;

    state.selectedPersonId = initialId;
    renderTree();
    renderPersonDetail(initialId);
    fitTreeToViewport();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
