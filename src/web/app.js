import { seen, keys, saveProgress } from "./progress.js";
import { tone, ambiente } from "./audio.js";
import { rooms, discoveries, career, projects } from "./data.js";
import { approach, cancel, moving, enter } from "./navigation.js";
let engine,
  epoch = 0;
function scene(config, index) {
  const version = ++epoch;
  enter(config, index);
  const load = () => {
    if (version !== epoch) return;
    engine ??= import("./engine.js");
    engine.then((m) => {
      if (version === epoch) m.scene(config);
    });
  };
  if (index || engine) load();
  else requestAnimationFrame(load);
}
import { scenes } from "./scenes.js";

const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const dialog = $("dialog"),
  panel = $("#panel"),
  rail = all("[data-room]");
let room = -1,
  guided = false,
  opener,
  readingPosition,
  pending = 0;
// El desplazamiento solo ocurre al seleccionar una etapa o revelar un destino oculto.
function positionPage(y) {
  if (Math.abs(scrollY - y) > 0.5) scrollTo({ top: y, behavior: "instant" });
}
function revealFloor(force = false) {
  const floor = $("#world").getBoundingClientRect(),
    edge = $(".timeline").getBoundingClientRect().top;
  const feet = floor.top + floor.height * 0.92;
  if (!force && feet <= edge && floor.top + floor.height * 0.42 >= 0) return;
  positionPage(Math.max(0, scrollY + floor.bottom - edge + 4));
}
function clearStation() {
  for (const a of all("[data-interacting]")) delete a.dataset.interacting;
}
function remember() {
  history.replaceState({ ...history.state, reading: scrollY }, "");
}
const sayings = [
  [
    "¿Cómo se prueba un requisito?",
    "Pídele al docente un ejemplo concreto y acuerden qué debería mostrar la aplicación.",
  ],
  [
    "¿Cómo se responde a un atraso?",
    "Identifica la dependencia crítica, reúne al equipo y acuerden qué entrega se puede proteger.",
  ],
  [
    "¿Qué sistema conserva el dato?",
    "Define quién es responsable de actualizarlo. Después puedes diseñar cómo lo consultan los demás.",
  ],
  [
    "¿Qué hacemos con una fila incompleta?",
    "Sepárala para revisión y registra el motivo. Así es posible reconciliar el lote.",
  ],
  [
    "¿Dónde conviene automatizar?",
    "Empieza por una revisión repetitiva con reglas claras. Conserva quién decidió y con qué antecedentes.",
  ],
];
function update() {
  rail.forEach((a, n) => {
    const count = rooms[n].objects.filter((o) => seen.has(o.id)).length;
    a.classList.toggle("visited", count > 0);
    a.querySelector("span").textContent =
      (n === 4 ? "2023–Actualidad" : rooms[n].year) +
      (count ? " · " + count + "/3" : "");
  });
  if (room >= 0) {
    all("#lista button").forEach((b, i) => {
      const item = rooms[room].objects[i];
      const done = seen.has(item.id);
      b.classList.toggle("visited", done);
      b.setAttribute(
        "aria-label",
        item.title + (done ? " · Explorada" : " · Disponible"),
      );
    });
    $("#count").textContent = room + 1 + " / 5";
    all(".spot[data-id]").forEach((b) => {
      const done = seen.has(b.dataset.id);
      b.setAttribute(
        "aria-label",
        b.dataset.label +
          (b.title === b.dataset.label ? "" : " · " + b.title) +
          (done ? " · Explorada" : " · Disponible"),
      );
      b.classList.toggle("visited", done);
    });
  }
  $("[data-map] span").textContent = seen.size ? seen.size + "/15" : "↗";
  $("#guide").classList.remove("busy");
  $("#guide").lastChild.textContent =
    seen.size === 15
      ? " Repetir guía"
      : seen.size
        ? " Continuar guía"
        : " Recorrido guiado";
}
async function openMap() {
  guided = false;
  const id = ++pending;
  const { mapPanel } = await import("./map.js");
  if (id !== pending) return;
  clearStation();
  mapPanel(show, update, [0, 1, 2, 3, 5][room] ?? 0);
}
let switching = false;
function leaveDialog() {
  if (!dialog.open) return;
  switching = true;
  clearStation();
  opener = null;
  readingPosition = undefined;
  dialog.close();
}
function door(direction, then, destination = (room + direction + 5) % 5) {
  const exit = direction > 0 ? 92 : 8;
  approach(
    direction > 0 ? "Salida derecha" : "Salida izquierda",
    exit,
    () => {
      change(destination, !then);
      then?.();
    },
    null,
    true,
  );
}
function goObject(i, inGuide = false, trigger) {
  cancel("otro objeto");
  readingPosition = trigger ? scrollY : undefined;
  revealFloor();
  const button = all(".spot[data-id]")[i];
  guided = inGuide;
  if (guided) {
    $("#guide").classList.add("busy");
    $("#guide").lastChild.textContent = " Pausar guía";
    opener = $("#guide");
  } else opener = trigger || button;
  approach(
    button.dataset.label,
    Number(button.dataset.x),
    () => openItem(i),
    button,
  );
}
function guide(n) {
  if (n === 15) {
    openMap();
    return;
  }
  leaveDialog();
  guided = true;
  const index = Math.floor(n / 3);
  const next = () => goObject(n % 3, true);
  revealFloor();
  if (room !== index) {
    $("#guide").classList.add("busy");
    $("#guide").lastChild.textContent = " Pausar guía";
    door(Math.sign(index - room), next, index);
  } else next();
}
document.addEventListener("ega:nav", (e) => {
  if (e.detail.type === "solicitud") pending++;
  if (e.detail.type === "cancelación") {
    readingPosition = undefined;
    opener = null;
    if (guided) {
      guided = false;
      update();
    }
  }
});
$("#guide").onclick = () => {
  if (guided && moving()) {
    cancel("pausa");
    return;
  }
  cancel("guía");
  guide(
    Math.max(
      0,
      keys.findIndex((key) => !seen.has(key)),
    ),
  );
};
$("[data-map]").onclick = () => {
  cancel("mapa");
  openMap();
};
$("#previous").onclick = () => {
  revealFloor();
  door(-1);
};
$("#next").onclick = () => {
  revealFloor();
  door(1);
};
async function terminalPanel() {
  const id = ++pending;
  const { terminal } = await import("./terminal.js");
  if (id !== pending) return;
  terminal(show, openMap, tone);
}
$("#terminal").onclick = () =>
  approach(
    "Terminal",
    scenes[room + 1].screens[0][0],
    terminalPanel,
    $("#terminal"),
  );
$("#help").onclick = () =>
  show(
    "Ayuda",
    `<h2 id="title">Cómo explorar</h2>
 <p>Selecciona una etapa de la línea del tiempo o inicia el recorrido guiado. Pulsa los rombos para caminar hasta los objetos y conversa con los personajes que tienen un globo de diálogo.</p>
 <p>Haz clic o toca el suelo para caminar. Con el escenario enfocado, usa las flechas o WASD y pulsa E o Intro para abrir el objeto más cercano.</p>
 <p>El mapa enlaza competencias con los proyectos. El progreso se conserva en este navegador cuando el almacenamiento está disponible. Puedes reiniciarlo desde el mapa.</p>
 <p>El avatar EGA interpreta mi evolución profesional. La ropa, los espacios y las conversaciones son ficticios. Las demostraciones usan datos de ejemplo.</p><a class="btn" href="/perfil.html">Ir al perfil ejecutivo →</a>`,
  );
$("#fullscreen").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    show(
      "Visualización",
      '<h2 id="title">Pantalla completa no disponible</h2><p>Este navegador no permite ampliar la página.</p>',
    );
  }
};
document.addEventListener(
  "fullscreenchange",
  () =>
    ($("#fullscreen").title = document.fullscreenElement
      ? "Salir de pantalla completa"
      : "Pantalla completa"),
);
dialog.addEventListener("close", () => {
  if (switching) {
    switching = false;
    return;
  }
  if (dialog.open) return;
  cancel("diálogo");
  guided = false;
  pending++;
  clearStation();
  if (readingPosition !== undefined) positionPage(readingPosition);
  readingPosition = undefined;
  if (opener?.isConnected && opener !== document.activeElement)
    opener.focus({ preventScroll: true });
  opener = null;
});
dialog.onclick = (e) => {
  if (e.target !== dialog) return;
  const b = dialog.getBoundingClientRect();
  if (
    e.clientX < b.left ||
    e.clientX > b.right ||
    e.clientY < b.top ||
    e.clientY > b.bottom
  )
    dialog.close();
};
function show(context, html) {
  pending++;
  cancel("panel");
  $("#face").hidden = room < 0;
  if (!dialog.open) opener ??= document.activeElement;
  $("#context").textContent = context;
  panel.innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  if (document.activeElement !== $("#close"))
    $("#close").focus({ preventScroll: true });
}
$("#close").onclick = () => dialog.close();
function openItem(i) {
  const id = rooms[room].objects[i].id,
    [title, body, projectId] = discoveries[id],
    project = projects.find((p) => p.id === projectId);
  const n = room * 3 + i;
  all(".spot[data-id]")[i].dataset.interacting = "true";
  seen.add(id);
  saveProgress();
  update();
  tone(560);
  const dest = id === "formacion" ? "formacion" : "etapa-" + (room + 1);
  const controls = guided
    ? `<div class="guidebar"><button id="prevGuide" ${n ? "" : "disabled"}>← Anterior</button><button id="pauseGuide">Pausar</button><button id="nextGuide" class="btn solid">${n === 14 ? "Ver mapa" : "Siguiente →"}</button></div>`
    : "";
  show(
    (guided ? "Guía " + (n + 1) + "/15 · " : "") + rooms[room].place,
    `<div class="ficha"><span class="mono">${rooms[room].year}</span><h2 id="title">${title}</h2><p>${body}</p></div><details class="expediente"><summary>Ficha del proyecto relacionado</summary><h3>${project.title}</h3><dl>${[
      ["Desafío", project.challenge],
      ["Mi aporte", project.role],
      ["Solución", project.approach],
      ["Herramientas y prácticas", project.tech.join(" · ")],
    ]
      .map(([key, val]) => `<dt>${key}</dt><dd>${val}</dd>`)
      .join(
        "",
      )}</dl><a href="/casos/${projectId}.html">Ver caso completo ↗</a></details><div class="demo"></div><div class="links"><a href="/casos/${projectId}.html">${project.title} ↗</a><a href="/perfil.html#${dest}">${id === "formacion" ? "Formación" : "Ver experiencia"} ↗</a><button id="seeMap">Ver mapa · ${seen.size}/15 ↗</button></div>${controls}`,
  );
  const station = $(".demo");
  station.textContent = "Preparando la estación…";
  import("./demos.js")
    .then(({ renderDemo }) => {
      if (station.isConnected && dialog.open) renderDemo(station, id);
    })
    .catch(() => {
      station.textContent =
        "No se pudo cargar la demostración. Puedes consultar el caso completo.";
    });
  $("#seeMap").onclick = openMap;
  if (guided) {
    $("#prevGuide").onclick = () => guide(n - 1);
    $("#nextGuide").onclick = () => guide(n + 1);
    $("#pauseGuide").onclick = () => dialog.close();
  }
}
const compact = matchMedia("(max-width:970px)");
function placeChat(chat) {
  if (!chat) return;
  if (compact.matches) $(".tools").prepend(chat);
  else $("#spots").append(chat);
}
compact.onchange = () => placeChat($(".chat"));
function change(i, focus = true, record = true, reading = 0) {
  pending++;
  if (record && focus) remember();
  if (focus) guided = false;
  clearStation();
  opener = null;
  readingPosition = undefined;
  cancel("capítulo");
  room = i;
  ambiente(i + 1);
  const c = scenes[i + 1],
    job = career[4 - i],
    playing = i >= 0;
  document.body.classList.toggle("playing", playing);
  $(".roomInfo").hidden = $("#walk").hidden = !playing;
  if (playing) {
    $("#dates").textContent = job.period;
    $("#place").textContent = rooms[i].place;
    $("#role").textContent = job.role;
    $("#brief p").textContent = job.body;
    $("#related").innerHTML = projects
      .filter((p) => p.stage === i + 1)
      .slice(0, 2)
      .map((p) => `<a href="/casos/${p.id}.html">${p.title} ↗</a>`)
      .join("");
    $("#brief a").href = "/perfil.html#etapa-" + (i + 1);
  }
  rail.forEach((a, n) =>
    n === i
      ? a.setAttribute("aria-current", "step")
      : a.removeAttribute("aria-current"),
  );
  $("#spots").replaceChildren();
  for (const [j, [label, x, y, link, quiet]] of c.spots.entries()) {
    const a = document.createElement(link?.startsWith("/") ? "a" : "button");
    if (a.tagName === "A") {
      a.href = link;
      if (link.endsWith("pdf")) a.download = "";
    }
    if (playing) {
      a.dataset.id = rooms[i].objects[j].id;
      a.dataset.label = label;
      a.title = rooms[i].objects[j].title;
    }
    a.className = "spot";
    a.style.left = x + "%";
    a.style.top = y + "%";

    a.dataset.x = x;
    if (quiet) a.setAttribute("aria-label", label);
    a.innerHTML = `<b aria-hidden="true"></b><span>${label}</span>`;
    a.onclick = (e) => {
      e.preventDefault();
      if (playing) {
        goObject(j);
        return;
      }
      approach(
        label,
        x,
        () => {
          if (link === "terminal") terminalPanel();
          else if (link.endsWith(".pdf")) $("header .cv").click();
          else location.assign(link);
        },
        a,
      );
    };
    $("#spots").append(a);
  }
  $(".npc")?.remove();
  $(".chat")?.remove();
  if (c.npc) {
    const [n, x] = c.npc;
    const npc = document.createElement("div");
    npc.className = "npc";
    npc.style.left = x + "%";
    npc.style.top = "81%";
    npc.innerHTML = `<div class="colega" style="background-position-y:${(n * 100) / 3}%"></div>`;
    $("#world").insertBefore(npc, $("#person"));
    const chat = document.createElement("button");
    chat.className = "chat";
    chat.dataset.x = x;
    chat.style.left = x + "%";
    chat.setAttribute("aria-label", "Conversar con el equipo");
    chat.textContent = "···";
    chat.title = "Conversar con el equipo";
    chat.onclick = () =>
      approach(
        "Conversar",
        x,
        () => {
          tone();
          show(
            "Diálogo ficticio",
            `<h2 id="title">${sayings[i][0]}</h2><p>${sayings[i][1]}</p><button class="btn" id="try">Probar en la sala →</button>`,
          );
          $("#try").onclick = () => {
            leaveDialog();
            goObject([0, 0, 1, 1, 0][i]);
          };
        },
        chat,
      );
    placeChat(chat);
  }
  const shortcuts = $("#shortcuts");
  shortcuts.replaceChildren();
  if (playing) {
    shortcuts.innerHTML = `<div id="lista"><span class="mono">Estaciones</span></div>`;
    rooms[i].objects.forEach((o, index) => {
      const b = document.createElement("button");
      b.textContent = o.title;
      b.onclick = () => goObject(index, false, b);
      $("#lista").append(b);
    });
  }
  document.dispatchEvent(new Event("ega:stage"));
  scene(c, i + 1);
  update();
  if (playing) import("./demos.js").catch(() => {});
  if (focus) tone(330 + 40 * i);
  const url = i < 0 ? "/" : "/?etapa=" + (i + 1);
  if (
    record &&
    (focus || guided) &&
    location.pathname + location.search !== url
  )
    history[guided ? "replaceState" : "pushState"](null, "", url);
  if (!guided) positionPage(reading);
  if (playing && !guided) $("#place").focus({ preventScroll: true });
  else if (focus && !playing) $("#explore").focus({ preventScroll: true });
}
rail.forEach(
  (a, i) =>
    (a.onclick = (e) => {
      e.preventDefault();
      change(i);
    }),
);
$("#verZona").onclick = () => {
  const terrain = $("#world");
  terrain.focus({ preventScroll: true });
  revealFloor(true);
};
$("#explore").onclick = () => change(0);
$("#backHome").onclick = () => change(-1);
function restore(event) {
  leaveDialog();
  guided = false;
  const start = Number(new URLSearchParams(location.search).get("etapa"));
  change(
    Number.isInteger(start) && start > 0 && start <= 5 ? start - 1 : -1,
    false,
    false,
    event?.state?.reading ?? 0,
  );
  const initial = new URLSearchParams(location.search).get("guia");
  if (keys.includes(initial)) guide(keys.indexOf(initial));
}
history.scrollRestoration = "manual";
addEventListener("popstate", restore);
restore();
document.addEventListener("click", (event) => {
  const link = event.target.closest('dialog a[href^="/?etapa="]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  remember();
  history.pushState(null, "", link.href);
  restore();
});
