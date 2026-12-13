import { projects, education } from "./data.js";
import { normalize } from "./progress.js";
export function renderDemo(root, id) {
  root.innerHTML =
    '<span class="mono">Simulación · datos ficticios</span><p></p><div class="actions"></div><output aria-live="polite"></output>';
  const prompt = root.querySelector("p"),
    bar = root.querySelector(".actions"),
    out = root.querySelector("output");
  function button(label, fn) {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => fn(b);
    bar.append(b);
    return b;
  }
  const reset = document.createElement("button");
  reset.textContent = "Reiniciar";
  reset.className = "restart";
  root.append(reset);
  reset.onclick = () => {
    renderDemo(root, id);
    root.querySelector("button,select,input")?.focus();
  };
  if (id === "software") {
    prompt.textContent =
      "Ordena esta evaluación de ejemplo. Después valida una respuesta de opción múltiple.";
    const steps = [
        "Preparar pauta",
        "Aplicar prueba",
        "Validar respuestas",
        "Consolidar",
      ],
      chosen = [];
    for (const i of [2, 0, 3, 1])
      button(steps[i], (b) => {
        if (i !== chosen.length) {
          out.textContent =
            "Falta un paso. Ahora corresponde " +
            steps[chosen.length].toLowerCase() +
            ".";
          return;
        }
        b.disabled = true;
        chosen.push(steps[i]);
        out.textContent = chosen.join(" → ");
        if (chosen.length === 4) {
          prompt.textContent =
            "La pregunta permite una sola marca entre A, B y C. ¿Qué respuesta se puede consolidar?";
          bar.replaceChildren();
          for (const a of ["A y C", "Vacía", "B"])
            button(
              a,
              () =>
                (out.textContent =
                  a === "B"
                    ? "✓ Respuesta válida. Se puede consolidar en el lote."
                    : "Revisar. Debe haber exactamente una marca."),
            );
        }
      });
    return;
  }
  if (id === "diseno") {
    prompt.textContent =
      "Compra de ejemplo para un laboratorio. Revisa el historial y marca la inconsistencia.";
    const states = ["Solicitud", "Orden emitida", "Aprobación", "Recepción"];
    states.forEach((label, i) =>
      button(
        i + 1 + " · " + label,
        () =>
          (out.textContent = [
            "La solicitud inicia el expediente. Revisa qué pasó antes de aprobarla.",
            "✓ La orden se emitió antes de la aprobación. Detén el envío y verifica la autorización.",
            "Existe una aprobación, pero revisa qué se hizo antes de obtenerla.",
            "Hay recepción. La anomalía ocurre al emitir la orden.",
          ][i]),
      ),
    );
    return;
  }
  function choice(question, options) {
    prompt.textContent = question;
    for (const [label, feedback] of options)
      button(label, (b) => {
        for (const node of bar.children)
          node.setAttribute("aria-pressed", node === b);
        out.textContent = feedback;
      });
  }
  function select(label, options) {
    const l = document.createElement("label"),
      s = document.createElement("select");
    l.textContent = label;
    for (const option of options) s.add(new Option(option));
    l.append(s);
    bar.append(l);
    return s;
  }
  function checks(question, items, summary) {
    prompt.textContent = question;
    const flags = new Set();
    for (const [i, item] of items.entries()) {
      const b = button(item, () => {
        if (flags.has(i)) flags.delete(i);
        else flags.add(i);
        b.setAttribute("aria-pressed", flags.has(i));
        out.textContent = summary(flags);
      });
      b.setAttribute("aria-pressed", false);
    }
    out.textContent = summary(flags);
  }
  function browse(items) {
    for (const i of items) {
      const p = projects[i],
        a = document.createElement("a");
      a.className = "btn";
      a.href = "/casos/" + p.id + ".html";
      a.textContent = p.title + " ↗";
      bar.append(a);
    }
  }
  function amount(label, start) {
    const box = document.createElement("label"),
      field = document.createElement("input");
    box.textContent = label;
    field.type = "number";
    field.min = 1;
    field.max = 99999999;
    field.value = start;
    box.append(field);
    bar.append(box);
    return field;
  }
  function flow(steps, done) {
    let at = 0;
    const route = document.createElement("ol");
    route.className = "mini-route";
    route.innerHTML = steps.map((t) => `<li>${t}</li>`).join("");
    root.insertBefore(route, bar);
    for (const i of [1, 0, 2])
      button(steps[i], (b) => {
        if (at !== i) {
          out.textContent = "Antes debes completar «" + steps[at] + "».";
          return;
        }
        route.children[i].className = "complete";
        b.disabled = true;
        at++;
        out.textContent =
          at === 3 ? "✓ " + done : "Siguiente paso · " + steps[at];
      });
  }
  switch (id) {
    case "formacion":
      root.firstChild.textContent = "Archivo académico";
      prompt.textContent = "Selecciona un año para ver el antecedente.";
      for (const [date, name, org] of [...education].reverse())
        button(date.slice(-4), () => (out.textContent = name + " · " + org));
      break;
    case "riesgos":
      choice(
        "Un proveedor se retrasa. Hay una entrega cercana y una prueba de continuidad pendiente. ¿Qué priorizas?",
        [
          [
            "Mantener todo el alcance",
            "El plazo queda expuesto. Coordina con el proveedor una entrega parcial y comunica el riesgo.",
          ],
          [
            "Reducir las pruebas",
            "Recuperas tiempo a costa de no verificar la continuidad del servicio.",
          ],
          [
            "Acordar una entrega parcial",
            "Conservas las pruebas críticas y el plazo para el alcance acordado. Documenta qué quedará para la siguiente entrega.",
          ],
        ],
      );
      riskBoard();
      break;
    case "gestion":
      {
        prompt.textContent =
          "Ordena la solicitud de ejemplo. El ejercicio termina en revisión y no determina si corresponde el beneficio.";
        flow(
          ["Crear solicitud", "Adjuntar respaldo", "Enviar a revisión"],
          "Solicitud lista para revisión. La decisión corresponde a Comisión Ingresa.",
        );
        break;
      }
      function riskBoard() {
        const question = document.createElement("p");
        question.textContent =
          "Estima el riesgo de retraso de 1 a 3 por dimensión. El despliegue requiere pruebas aprobadas.";
        bar.append(question);
        const p = select("Probabilidad", ["Baja", "Media", "Alta"]),
          v = select("Impacto", ["Bajo", "Medio", "Alto"]);
        const grid = document.createElement("div");
        grid.className = "risk";
        grid.setAttribute("aria-hidden", "true");
        bar.append(grid);
        function calc() {
          const score = (p.selectedIndex + 1) * (v.selectedIndex + 1);
          grid.innerHTML = Array.from(
            { length: 9 },
            (_, i) =>
              `<i class="${i === p.selectedIndex * 3 + v.selectedIndex ? "current" : ""}">${(Math.floor(i / 3) + 1) * ((i % 3) + 1)}</i>`,
          ).join("");
          out.textContent =
            "Riesgo " +
            score +
            "/9 · " +
            (score >= 6
              ? "Alto. Prioriza una alternativa con el equipo."
              : score >= 3
                ? "Medio. Acordar mitigación y fecha de revisión."
                : "Bajo. Mantén seguimiento periódico.");
        }
        p.onchange = v.onchange = calc;
        calc();
        const dep = select("Pruebas", ["Pendientes", "Aprobadas"]);
        button("Verificar despliegue", () => {
          out.textContent = dep.selectedIndex
            ? "✓ Dependencia cubierta. Registra el resultado de las pruebas."
            : "Bloqueado. Primero deben aprobarse las pruebas.";
        });
      }
    case "continuidad": {
      prompt.textContent =
        "Solo datos de ejemplo en pesos. Compara una cuota con el 10 % de la renta bruta promedio mensual. No constituye un cálculo oficial ni determina elegibilidad.";
      const income = amount("Renta promedio", 800000),
        quota = amount("Cuota", 110000);
      const fmt = (n) =>
        n.toLocaleString("es-CL", { style: "currency", currency: "CLP" });
      function compare() {
        if (![income, quota].every((f) => f.value && f.validity.valid)) {
          out.textContent = "Ingresa montos enteros entre 1 y 99.999.999.";
          return;
        }
        const value = Number(income.value) / 10,
          diff = Number(quota.value) - value;
        out.textContent =
          fmt(+income.value) +
          " × 10 % = " +
          fmt(value) +
          " (redondeado al peso). " +
          (diff > 0
            ? "La cuota de ejemplo supera esa referencia en " + fmt(diff) + "."
            : "La cuota no supera esa referencia.");
      }
      button("Comparar", compare);
      compare();
      break;
    }
    case "arquitectura": {
      prompt.textContent =
        "Prueba el flujo conceptual de venta de un artículo de $2.000 desde un POS móvil. Todo ocurre en tu navegador.";
      flow(
        ["Registrar venta", "Validar monto", "Emitir ejemplo"],
        "Boleta ficticia · 1 × $2.000. Sin valor tributario ni envío al SII.",
      );
      break;
    }
    case "integracion": {
      prompt.textContent =
        "El enlace rural dispone de 8 Mb/s. Una aplicación operativa necesita 5 y un respaldo solicita 6. Elige qué tráfico atender primero.";
      const priority = select("Prioridad", ["Respaldo", "Operación"]);
      button("Distribuir", () => {
        const op = priority.selectedIndex ? 5 : 2;
        out.textContent = `Operación · ${op} Mb/s | Respaldo · ${8 - op} Mb/s. ${op === 5 ? "✓ Se cubre la operación y se posterga parte de la copia." : "Faltan 3 Mb/s para la operación. Revisa la prioridad."}`;
      });
      break;
    }
    case "consultoria": {
      prompt.textContent =
        "Conecta el portal con los datos a través de una capa de servicios y decide cómo tratar reintentos.";
      const first = select("Acceso", ["Base directa", "API"]),
        last = select("Destino", ["Portal", "Repositorio"]),
        policy = select("Reintento", ["Insertar siempre", "Actualizar por ID"]);
      button("Conectar", () => {
        out.textContent = !first.selectedIndex
          ? "Conexión directa. Falta una capa para validar."
          : !last.selectedIndex
            ? "La solicitud vuelve al portal. Elige dónde guardar los datos."
            : !policy.selectedIndex
              ? "Cada reintento duplicaría la fila."
              : "✓ Portal → API → Repositorio. Actualizar por ID evita duplicar el registro.";
      });
      break;
    }
    case "datos": {
      const source = [" a1 ", "A1", "b2", ""],
        clean = source.map((x) => x.trim().toUpperCase());
      let ready = false;
      prompt.textContent =
        "Lote ficticio 04. Conserva la primera clave válida y registra las excepciones.";
      const strip = document.createElement("ol");
      strip.className = "mini-route";
      strip.innerHTML =
        "<li class='complete'>Extraer</li><li>Transformar</li><li>Cargar</li>";
      root.insertBefore(strip, bar);
      out.textContent = "01 · “ a1 ”   02 · A1   03 · b2   04 · sin clave";
      button("Normalizar", () => {
        ready = true;
        strip.children[1].className = "complete";
        out.textContent =
          clean.join(" · ") + "∅. Revisa el duplicado y la clave ausente.";
      });
      button("Cargar", () => {
        if (!ready) {
          out.textContent =
            "Primero unifica las mayúsculas y elimina espacios.";
          return;
        }
        strip.children[2].className = "complete";
        out.textContent =
          "✓ Lote 04 · " +
          [...new Set(clean.filter(Boolean))].join(" y ") +
          " cargadas. Fila 02 repetida de 01, fila 04 sin clave. 4 entradas = 2 aceptadas + 2 en revisión.";
      });
      break;
    }
    case "auditoria":
      checks(
        "Selecciona las dos filas con problemas. El código debe ser único y la cantidad obligatoria.",
        ["01 · A1 · 5", "02 · B2 · 7", "03 · A1 · 5", "04 · C3 · —"],
        (s) =>
          s.has(0) || s.has(1)
            ? "Conserva la primera aparición de cada código válido."
            : s.size === 2
              ? "✓ Dos filas en revisión. Conciliación de las filas válidas · 5 + 7 = 12."
              : s.has(2)
                ? "Código repetido. Revisa si faltan campos."
                : s.has(3)
                  ? "Campo ausente. Busca también un duplicado."
                  : "Lote de prueba · fila, código, cantidad.",
      );
      break;
    case "seguridad": {
      prompt.textContent =
        "Plano ficticio en kilómetros. Elige una ubicación y compara distancias en línea recta. No considera capacidad ni rutas reales.";
      const sector = select("Punto de origen", [
        "Oeste",
        "Este",
        "Sin coordenadas",
      ]);
      const geo = document.createElement("div");
      geo.className = "territorio";
      root.insertBefore(geo, bar);
      function calculate() {
        const i = sector.selectedIndex,
          x = [2, 8, null][i];
        geo.innerHTML = `<svg viewBox="0 0 300 96" aria-hidden="true"><path d="M0 16L300 58M0 86L150 5L300 88M90 0V96M221 0V96" stroke="#637280" fill="none"/><g fill="#b4ffd9"><circle cx="30" cy="60" r="6"/><circle cx="270" cy="60" r="6"/><text x="17" y="42">A</text><text x="265" y="42">B</text></g>${x == null ? "" : `<path d="M${30 * x} 30L${i ? 270 : 30} 60" stroke="#ffc479" stroke-width="2" stroke-dasharray="4 2"/><circle cx="${x * 30}" cy="30" r="6" fill="#ffc479"/>`}</svg>`;
        out.textContent =
          x == null
            ? "Falta una coordenada verificable. Solicita revisión antes de asignar."
            : `A · ${Math.hypot(x - 1, 1)
                .toFixed(2)
                .replace(".", ",")} km. B · ${Math.hypot(x - 9, 1)
                .toFixed(2)
                .replace(".", ",")} km. Más cercano · ${i ? "B" : "A"}.`;
      }
      sector.onchange = calculate;
      calculate();
      break;
    }
    case "registro":
      checks(
        "Compara el circuito manual con un registro digital. Activa los controles que deseas incorporar.",
        ["Validar al ingresar", "Asignar responsable", "Guardar evidencia"],
        (s) =>
          "Antes · Correo → Planilla → Archivo\nDespués · " +
          [
            s.has(0) ? "Ingreso validado" : "Ingreso sin revisar",
            s.has(1) ? "Revisión asignada" : "Bandeja común",
            s.has(2) ? "Cierre con historial" : "Cierre sin registro",
          ].join(" → ") +
          (s.size === 3 ? " ✓" : ""),
      );
      break;
    case "proyectos": {
      prompt.textContent =
        "Obra ficticia. Para este ejercicio se piden dos antecedentes y un presupuesto adjunto. No se asignan categorías oficiales.";
      const num = select("Antecedentes", ["Uno", "Dos"]),
        file = select("Presupuesto", ["Ausente", "Adjunto"]);
      button(
        "Comprobar",
        () =>
          (out.textContent = !num.selectedIndex
            ? "Falta un antecedente de ejemplo."
            : !file.selectedIndex
              ? "Falta el presupuesto."
              : "✓ Carpeta completa para este ejercicio. Consulta el simulador público para orientación real."),
      );
      browse([0, 1, 2, 3]);
      break;
    }
    case "ia": {
      prompt.textContent =
        "Busca por palabras en tres documentos de ejemplo. Prueba “riesgos” o “firma”.";
      const search = document.createElement("input");
      search.setAttribute("aria-label", "Buscar documentos");
      search.type = "search";
      bar.append(search);
      const docs = [
        "Guía 01 · Para evaluar riesgos, registra probabilidad e impacto.",
        "Guía 02 · La firma se revisa antes de emitir el certificado.",
        "Guía 03 · Asigna un responsable al proceso y revisa los riesgos pendientes.",
      ];
      const query = () => {
        const term = normalize(search.value);
        out.textContent =
          docs.filter((d) => term && normalize(d).includes(term)).join("\n") ||
          "Sin coincidencias en el índice local.";
      };
      button("Buscar", query);
      search.onkeydown = (e) => {
        if (e.key === "Enter") query();
      };
      browse([4]);
      break;
    }
  }
}
