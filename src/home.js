import { profile } from "./profile.js";
import { head, icon, dialog, cv } from "./layout.js";
import { timeline } from "./rail.js";
export const home =
  head(
    "Exequiel Gallardo Avila · Liderazgo tecnológico y transformación digital",
    true,
  ) +
  `
<main id="contenido">
<section id="stage" aria-label="Trayectoria interactiva">
 <article class="roomInfo" hidden aria-labelledby="place"><span class="mono" id="dates"></span><h1 tabindex="-1" id="place"></h1><p id="role"></p><div id="brief"><h2>Mi aporte</h2><p></p><a>Ver experiencia y proyectos ↗</a><button id="verZona">Ver estaciones ↓</button></div><div id="related"></div></article>
 <div class="theatre">
 <div class="sceneBar"><button id="backHome">← Inicio</button><div class="roomNav"><button id="previous" aria-label="Etapa anterior">←</button><span id="count"></span><button id="next" aria-label="Etapa siguiente">→</button></div></div>
 <div id="scene">
  <div id="world" tabindex="0" role="group" aria-label="Escenario. Usa flechas o WASD para moverte y E para interactuar.">
   <picture><source id="mobileAvif" type="image/avif" media="(max-width:760px)" srcset="/assets/movil.avif"><source id="portrait" media="(max-width:760px)" srcset="/assets/movil.webp"><img id="back" alt="" width="1728" height="864" fetchpriority="high" srcset="/assets/compacta-inicio.webp 900w, /assets/inicio.webp 1728w" sizes="(max-width: 600px) 450px, 100vw" src="/assets/inicio.webp"></picture>
   <div id="light"></div><canvas id="ambient" width="960" height="480" aria-hidden="true"></canvas>
   <div id="destination" aria-hidden="true" hidden></div><div id="person"><img src="/assets/ega/inicio5.webp" alt="EGA, personaje ilustrado"><canvas width="300" height="300" aria-hidden="true"></canvas><canvas width="300" height="300" aria-hidden="true"></canvas><em>EGA</em></div>
   <div class="plant"></div>
  </div>
  <div id="spots"></div>
 </div>
 <div class="intro">
  <div class="location mono">${icon("pin")} Ingeniero Informático · Santiago, Chile</div>
  <h1>Exequiel<br>Gallardo Avila<span>.</span></h1>
  <h2>${profile.headline}</h2>
  <p><span class="largo">Desde 2010 integro estrategia, dirección de proyectos, arquitectura de soluciones y seguridad de la información.</span><span class="breve">Ingeniero Informático con más de 16 años de trayectoria.</span></p>
  <div class="actions"><button class="btn solid js" id="explore">${icon("play")}Explorar trayectoria</button><a class="btn" href="/perfil.html">${icon("perfil")}Perfil ejecutivo</a></div>
  <div class="proof"><span>${icon("briefcase")}8 años dirigiendo proyectos TI</span><span>${icon("badge")}Auditor Interno ISO 27001</span></div><a class="resumen" href="/perfil.html#sintesis">Presentación breve ↗</a>
 </div>
 <div class="console"><span class="pista">Elige una etapa o toca el suelo para caminar.</span><span id="tutorial">Elige una de las tres estaciones para acercarte.</span><span role="status" id="status"></span><div class="tools js">
 <button id="terminal">${icon("terminal")} Terminal</button>
 <button id="motion" title="Pausar animación" aria-label="Animación" aria-pressed="true">${icon("pause")}${icon("play")}</button>
 <button id="fullscreen" title="Pantalla completa" aria-label="Pantalla completa">${icon("expand")}</button>
 <button id="help" title="Cómo explorar" aria-label="Cómo explorar">${icon("help")}</button>
 </div>
 <div id="walk" hidden><button aria-label="Izquierda" data-step="-1">←</button><button id="use">Interactuar</button><button aria-label="Derecha" data-step="1">→</button></div>
</div></div></section><section id="shortcuts" aria-label="Objetos de la etapa"></section>
<section class="timeline" aria-label="Selector de etapas">
 <div class="bar"><h2>${icon("route")} Trayectoria profesional</h2><div class="actions js"><button id="guide">${icon("play")} Recorrido guiado</button><button data-map>${icon("mapa")} Mapa de competencias <span>↗</span></button></div></div>
 ${timeline(true)}
</section>
<noscript><p><a href="/perfil.html">Abrir el perfil y los proyectos</a></p></noscript>
</main>${dialog}<script type="module" src="/app.js"></script></body></html>`;
