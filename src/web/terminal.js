import {
  career,
  profile,
  projects,
  education,
  certifications,
} from "./data.js";
import { normalize, seen } from "./progress.js";
export function terminal(show, openMap, tone) {
  const commands = {
    ayuda: [
      "Selecciona un comando o completa su nombre con Tab. Usa las flechas arriba y abajo para revisar el historial.",
    ],
    perfil: [profile.description, "/perfil.html", "Perfil ejecutivo"],
    experiencia: [
      career.map((j) => j.period + " · " + j.role + " — " + j.org).join("\n\n"),
      "/perfil.html#trayectoria",
      "Trayectoria",
    ],
    formación: [
      education.map((e) => e.join(" · ")).join("\n") +
        "\n\n" +
        certifications.join("\n"),
      "/perfil.html#formacion",
      "Estudios y certificaciones",
    ],
    seguridad: [
      certifications[0] +
        " · " +
        education[0][1] +
        "\nGestión de riesgos, integridad de datos y continuidad operacional.",
      "/casos/certificates.html",
      "Certificados digitales",
    ],
    proyectos: [projects.length + " casos profesionales"],
    contacto: [
      profile.name + " · " + profile.location + "\n" + profile.email,
      profile.linkedin,
      "Conectar en LinkedIn",
    ],
    cv: [
      "Currículum profesional · PDF",
      "/assets/cv-exequiel-gallardo.pdf",
      "Descargar CV",
    ],
    archivo: [
      seen.size +
        " de 15 hallazgos · Ingeniería, dirección, arquitectura, datos, seguridad e innovación.",
    ],
    origen: [
      "Mi primera estación está en Temuco. En la pizarra del IIE empieza una historia de compras, evaluaciones y código.",
      "/?etapa=1",
      "Volver al IIE",
    ],
    limpiar: [],
  };
  const names = Object.keys(commands),
    history = [];
  let cursor = 0;
  show(
    "Consulta local",
    `<h2 id="title">Terminal EGA</h2><div id="output" role="log" aria-label="Resultados" tabindex="0"></div>
 <form id="term"><label for="command">ega &gt;</label><input id="command" aria-label="Comando" autocomplete="off" maxlength="100" placeholder="Escribe ayuda"><button>Ejecutar ↵</button></form>
 <div class="quick">${names
   .filter((n) => n !== "origen")
   .map((n) => `<button>${n}</button>`)
   .join("")}</div>`,
  );
  const input = document.querySelector("#command"),
    out = document.querySelector("#output");
  function add(tag, str, href) {
    const el = document.createElement(tag);
    el.textContent = str;
    if (href) {
      el.href = href;
      if (href.endsWith(".pdf")) el.download = "";
    }
    out.append(el);
    return el;
  }
  function execute(q) {
    if (!q.trim()) return;
    const k = names.find((n) => normalize(n) === normalize(q));
    input.value = "";
    history.push(q);
    cursor = history.length;
    tone(490);
    if (k === "limpiar") {
      out.replaceChildren();
      return;
    }
    add("strong", "ega > " + q);
    const [text, href, label] = commands[k] || [
      "Comando desconocido. Prueba ayuda.",
    ];
    add("p", text);
    if (href) add("a", label + " ↗", href);
    if (k === "contacto")
      add("a", "Escribir por correo ↗", "mailto:" + profile.email);
    if (k === "proyectos")
      for (const p of projects)
        add("a", p.number + " · " + p.title, "/casos/" + p.id + ".html");
    if (k === "archivo") add("button", "Abrir mapa →").onclick = openMap;
    while (out.children.length > 100) out.firstElementChild.remove();
    out.scrollTop = out.scrollHeight;
  }
  add(
    "p",
    "Consulta los antecedentes de Exequiel. Escribe ayuda o selecciona una opción.",
  );
  document.querySelector("#term").onsubmit = (e) => {
    e.preventDefault();
    execute(input.value);
  };
  document
    .querySelectorAll(".quick button")
    .forEach((b) => (b.onclick = () => execute(b.textContent)));
  input.onkeydown = (e) => {
    if (e.key === "Tab" && !e.shiftKey && input.value) {
      const match = names.find((n) =>
        normalize(n).startsWith(normalize(input.value)),
      );
      if (match && match !== input.value) {
        e.preventDefault();
        input.value = match;
      }
    }
    if (["ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      cursor = Math.min(
        history.length,
        Math.max(0, cursor + (e.key === "ArrowUp" ? -1 : 1)),
      );
      input.value = history[cursor] ?? "";
    }
  };
  input.focus({ preventScroll: true });
}
