import { actions, names, defaults, bindings, bind, clearSlot, allowed, matches, label, first, useLayout, command } from "./controls.js";
import { teams, forms, layout, realms } from "./teams.js";
import { createView } from "./stadium.js";
import { Match, RULES } from "./match.js";
import { grounds, times } from "./grounds.js";
import { Pad, hints, table, A, B, LB, RB, MENU, UP, DOWN, LEFT, RIGHT } from "./gamepad.js";
const $ = (s) => document.querySelector(s),
  ui = $("#ui"),
  hud = $("#hud"),
  tools = $("#tools");
let home = 0,
  away = 1,
  screen = "",
  game,
  view,
  cup = null,
  focus = 0,
  picked = -1,
  editing = 0,
  backTo = "",
  timer,
  paused = false,
  stick = { x: 0, z: 0 },
  keys = {},
  soundCtx,
  master,
  crowd;
let opts = {
  cam: 1,
  quality: 1,
  level: 1,
  duration: 2,
  sound: true,
  intro: true,
  hints: true,
  replay: true,
  mouse: 2,
  realm: 0,
  stadium: 0,
  time: 2,
  rule: 0,
  recovery: true,
  rumble: true,
};
try {
  let pref = JSON.parse(localStorage.getItem("n26a"));
  if (pref) {
    Object.assign(opts, pref.opts);
    teams.forEach((s, i) => {
      const old = pref.teams?.[i];
      if (!old) return;
      let { form, order, mind } = old;
      if (
        order.length === s.list.length &&
        order.every((n) => s.list.some((p) => p.n === n))
      ) {
        s.list = order.map((n) => s.list.find((p) => p.n === n));
        s.form = form;
        s.mind = mind;
      }
    });
  }
} catch {}
opts.bindings = bindings(opts.bindings);
opts.realm = opts.realm ? 1 : 0;
for (const [k, list] of [["stadium", grounds], ["time", times], ["rule", RULES]]) if (!list[opts[k]]) opts[k] = 0;
const joy = new Pad();
let onPad = false, padId = null, padSpot = "", padWait = 0, padDir = "", padPage = "", padSince = 0;
[home, away] = realms[opts.realm].ids;
navigator.keyboard?.getLayoutMap?.().then(useLayout).catch(() => {});
let capturing = null,
  chargeKey = null,
  chargeId = -1,
  pressStart = null;
const save = () => {
  try {
    localStorage.setItem(
      "n26a",
      JSON.stringify({
        opts,
        teams: teams.map((s) => ({
          form: s.form,
          order: s.list.map((a) => a.n),
          mind: s.mind,
        })),
      }),
    );
  } catch {}
};
function audio() {
  try {
    if (!soundCtx) {
      let a = (soundCtx = new AudioContext()),
        m = (master = a.createGain());
      m.connect(a.destination);
      let src = a.createBufferSource(),
        buf = a.createBuffer(1, a.sampleRate * 5, a.sampleRate),
        data = buf.getChannelData(0),
        j = 0;
      for (let i = 0; i < data.length; i++) {
        j = j * 0.84 + (Math.random() - 0.5) * 0.23;
        data[i] =
          j * (0.8 + 0.15 * Math.sin(i / 5200) + 0.07 * Math.sin(i / 580));
      }
      src.buffer = buf;
      src.loop = true;
      let f = a.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = 890;
      f.Q.value = 0.57;
      crowd = a.createGain();
      crowd.gain.value = 0;
      src.connect(f).connect(crowd).connect(m);
      src.start();
    }
    master.gain.value = opts.sound ? 0.7 : 0;
    if (soundCtx.state === "suspended") soundCtx.resume();
  } catch {}
}
function sfx(name) {
  if (!soundCtx || !opts.sound) return;
  let now = soundCtx.currentTime;
  const tone = (freq, end, len, amp, delay = 0, shape = "sine") => {
    let a = soundCtx,
      o = a.createOscillator(),
      g = a.createGain(),
      t = now + delay;
    o.type = shape;
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(end, t + len);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(amp, t + 0.009);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + len + 0.01);
  };
  if (name === "board") {
    tone(740, 735, 0.16, 0.06);
    tone(988, 980, 0.3, 0.06, 0.17);
  } else if (name === "fulltime") {
    for (const [t, l] of [[0, 0.22], [0.36, 0.22], [0.72, 0.75]]) {
      tone(3100, 3600, l, 0.068, t);
      tone(3270, 3480, l, 0.045, t + 0.02);
    }
  } else if (name === "catch") {
    tone(190, 70, 0.09, 0.3);
    tone(420, 160, 0.05, 0.08, 0.01, "triangle");
  } else if (name === "whistle") {
    tone(3100, 3600, 0.32, 0.068);
    tone(3270, 3480, 0.32, 0.045, 0.02);
  } else if (name === "pass" || name === "shoot") {
    tone(168, 41, 0.19, name === "shoot" ? 0.63 : 0.36);
    tone(310, 73, 0.105, 0.15, 0, "triangle");
  } else if (name === "touch" || name === "bounce") {
    tone(
      name === "touch" ? 133 : 118,
      54,
      0.104,
      name === "touch" ? 0.079 : 0.135,
    );
    tone(387, 125, 0.065, 0.028, 0, "triangle");
  } else if (name === "tackle") {
    // Two boots and a ball: a dull thud with a short scuff.
    tone(142, 48, 0.13, 0.42);
    tone(260, 90, 0.07, 0.16, 0.012, "triangle");
  } else if (name === "slide") {
    for (let i = 0; i < 5; i++) tone(240 - 28 * i, 90, 0.12, 0.05, 0.05 * i, "triangle");
  } else if (name === "post") {
    tone(619, 596, 0.44, 0.12);
    tone(961, 920, 0.228, 0.088, 0.004);
    tone(191, 63, 0.13, 0.2);
  } else if (name === "net") {
    for (let i = 0; i < 6; i++)
      tone(220 + 83 * i, 85, 0.09, 0.04, 0.019 * i, "triangle");
  } else if (name === "coin") {
    tone(1860, 1650, 0.4, 0.12);
    tone(3400, 3150, 0.25, 0.06);
  } else if (name === "goal") {
    crowd.gain.cancelScheduledValues(now);
    crowd.gain.setTargetAtTime(1.7, now, 0.14);
    crowd.gain.setTargetAtTime(0.23, now + 1, 0.65);
  } else tone(490, 200, 0.078, 0.115);
}
const icons = {
  sound:
    '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
  full: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  logo: '<path fill="currentColor" stroke="none" d="M0 19 105 0 84 19zm20 9 61-6-19 14zm17 12 23-3-10 10z"/>',
};
const icon = (k) =>
  '<svg viewBox="0 0 ' +
  (k === "logo" ? "105 47" : "24 24") +
  '" fill="none" stroke="currentColor" stroke-width="2">' +
  icons[k] +
  "</svg>";
const btn = (a, t, c = "btn") =>
  '<button class="' + c + '" data-a="' + a + '">' + t + "</button>";
const go = (a, t) => btn(a, t, "primary"),
  flag = (t) =>
    '<i class="flag" style="background:linear-gradient(' + t.colors + ')"></i>';
const line = (a, b) =>
  '<div class="line"><span>' + a + "</span>" + b + "</div>";
const acts = (...s) => '<div class="actions">' + s.join("") + "</div>",
  title = (s, t = "") => '<div class="top"><h1>' + s + "</h1>" + t + "</div>";
// Key names in the hints follow whatever the player is holding.
const keyOf = (a) => (onPad ? hints[a] : first(opts.bindings, a)),
  enter = () => (onPad ? "A" : "Invio");
const select = (key, values, val) =>
  '<select aria-label="' +
  key +
  '" data-k="' +
  key +
  '">' +
  values
    .map(
      (v, i) =>
        v && '<option value="' +
        i +
        '" ' +
        (i === val ? "selected" : "") +
        ">" +
        v +
        "</option>",
    )
    .filter(Boolean)
    .join("") +
  "</select>";
function note(msg) {
  clearTimeout(timer);
  $("#note").innerText = msg;
  timer = setTimeout(() => ($("#note").innerText = ""), 2400);
}
function layer(name, html) {
  screen = name;
  tools.innerHTML = "";
  ui.innerHTML =
    '<div class="layer in-' + name + '"><div class="wrap">' + html + "</div></div>";
}
function iconsTop() {
  tools.innerHTML =
    '<button data-a="audio" aria-label="Audio">' +
    icon(opts.sound ? "sound" : "mute") +
    '</button><button data-a="full" aria-label="Schermo intero">' +
    icon("full") +
    "</button>";
}
function menu() {
  paused = false;
  game = null;
  cup = null;
  screen = "menu";
  document.body.className = onPad ? "withpad" : "";
  hud.innerHTML = "";
  iconsTop();
  if (crowd) {
    crowd.gain.cancelScheduledValues(soundCtx.currentTime);
    crowd.gain.setTargetAtTime(0, soundCtx.currentTime, 0.12);
  }
  ui.innerHTML =
    '<div class="brand">' +
    icon("logo") +
    "NATIONS<b>26</b></div><nav>" +
    ["Gioca ora", "Torneo", "Formazioni", "Impostazioni"]
      .map((t, i) => btn("main" + i, t, i === focus ? "chosen" : ""))
      .join("") +
    '</nav><div class="legend"><kbd>▲</kbd><kbd>▼</kbd><span>Naviga</span><kbd>' + enter() + '</kbd>Seleziona</div>';
  document
    .querySelectorAll("nav button")
    .forEach((el, i) => (el.onpointerenter = () => choose(i)));
}
function choose(i) {
  focus = (i + 4) % 4;
  document
    .querySelectorAll("nav button")
    .forEach((b, j) => b.classList.toggle("chosen", focus === j));
}
const ruleText = [
  "Dopo 90 minuti il pareggio resta un pareggio.",
  "Due tempi supplementari da 15 minuti, poi i rigori.",
  "Dopo 90 minuti si va direttamente ai rigori.",
  "Nei supplementari il primo gol chiude la partita. Poi rigori.",
  "Se una squadra è avanti dopo il primo supplementare, vince. Poi rigori.",
  "Niente partita: solo la serie dei rigori.",
  "Il primo gol, in qualsiasi momento, chiude la partita.",
];
function setup() {
  let final = cup?.round === 2;
  const side = (id, num) => {
    let t = teams[id];
    return (
      '<div class="side"><div class="label">' +
      (num ? "Avversario · CPU" : "La tua squadra") +
      '</div><div class="line">' +
      (final ? "" : btn("prev" + num, "‹", "")) +
      flag(t) +
      (final ? "" : btn("next" + num, "›", "")) +
      "</div><h2>" +
      t.name +
      '</h2><span class="small">' +
      forms[t.form] +
      " &nbsp; / &nbsp; " +
      ["Difensiva", "Equilibrata", "Offensiva"][t.mind] +
      "</span><div>" +
      btn("edit" + num, "Formazione") +
      "</div></div>"
    );
  };
  const pool = realms[opts.realm].ids;
  if (cup && !final && (!cup.others || cup.others.some((i) => i === home || i === away || !pool.includes(i)))) {
    // The other semifinal is drawn among the remaining teams.
    const rest = pool.filter((i) => i !== home && i !== away);
    cup.others = [0, 1].map(() => rest.splice(Math.floor(Math.random() * rest.length), 1)[0]);
  }
  let others = (cup?.others || []).map((i) => teams[i]);
  const tabs = final ? "" : '<div class="tabs">' + realms.map((r, i) => btn("realm" + i, r.name, i === opts.realm ? "btn on" : "btn")).join("") + "</div>";
  layer(
    "setup",
    title(
      cup ? (final ? "Finale" : "Semifinale") : "Amichevole",
      '<div class="small">' + grounds[opts.stadium].name + " &nbsp; · &nbsp; " + times[opts.time].name + "</div>",
    ) +
      tabs +
      '<div class="pair">' +
      side(home, 0) +
      "<h2><b>VS</b></h2>" +
      side(away, 1) +
      "</div>" +
      (cup
        ? line(
            final ? "Altra semifinale" : "Altra semifinale · simulata",
            final
              ? cup.result
              : others.map((t) => flag(t) + t.name).join(" &nbsp; – &nbsp; "),
          )
        : "") +
      '<div class="opts two"><section>' +
      line("Stadio", select("stadium", grounds.map((s) => s.name), opts.stadium)) +
      line("Orario", select("time", times.map((t) => t.name), opts.time)) +
      line("Difficoltà", select("level", ["Esordiente", "Normale", "Campione"], opts.level)) +
      "</section><section>" +
      // A knock-out match needs a winner.
      line("Se è pari", select("rule", cup ? [null, ...RULES.slice(1)] : RULES, cup ? opts.rule || 1 : opts.rule)) +
      line("Recupero", select("recovery", ["No", "Sì"], +opts.recovery)) +
      line("Durata di un tempo", select("duration", ["1 minuto", "2 minuti", "3 minuti", "5 minuti", "10 minuti"], [1, 2, 3, 5, 10].indexOf(opts.duration))) +
      "</section></div>" +
      '<div class="small">' + ruleText[cup ? opts.rule || 1 : opts.rule] + "</div>" +
      acts(
        btn("back", "Indietro"),
        btn("settings", "Comandi e opzioni"),
        go("launch", "Gioca &nbsp; ▸"),
      ),
  );
}
function changeTeam(n, step) {
  let v = n ? away : home;
  const pool = realms[opts.realm].ids, size = pool.length;
  do {
    v = pool[(pool.indexOf(v) + step + size) % size];
  } while (v === (n ? home : away));
  if (n) away = v;
  else home = v;
  setup();
}
function tactics() {
  let inGame = !!game,
    t = inGame ? game.sides[0] : teams[editing],
    list = t.list;
  let sel =
    backTo === "menu"
      ? select(
          "national",
          teams.map((t) => t.name),
          editing,
        )
      : flag(t) + t.name;
  let header =
    title("Formazione", '<div class="row">' + sel + "</div>") +
    '<div class="top"><div class="row">' +
    select("form", forms, t.form) +
    select("mind", ["Difensiva", "Equilibrata", "Offensiva"], t.mind) +
    '</div><span class="small">' +
    (game
      ? "Cambi &nbsp; " + t.out.length + " / 5"
      : "Convocati &nbsp; " + list.length) +
    "</span></div>";
  let board =
    '<div class="tactics"><div class="pitch"><svg viewBox="0 0 600 500" preserveAspectRatio="none" stroke="white" fill="none" stroke-width="2"><path d="M0 250h600M152 0v76h296V0M152 500v-76h296v76M227 0v27h146V0M227 500v-27h146v27"/><circle cx="300" cy="250" r="52"/></svg>';
  let positions = layout(t.form);
  board += positions
    .map(([x, z, l], i) => {
      let a = list[i],
        wide = positions.filter((p) => p[2] === l).length,
        xx = 50 + z * (wide === 5 ? 1.8 : wide === 2 ? 2.45 : 1.75),
        yy = i ? 68 - (l - 1) * 56 : 89;
      return (
        '<button class="pos ' +
        (picked === i ? "sel" : "") +
        '" data-a="slot' +
        i +
        '" style="left:' +
        xx +
        "%;top:" +
        yy +
        '%"><i style="background:' +
        (i ? t.shirt : "#ffd652") +
        ";color:" +
        (!i || t.code === "GER" || t.light ? "#051329" : "white") +
        '">' +
        a.n +
        "</i><span>" +
        a.name +
        "</span>" +
        (game
          ? '<div class="bar" style="width:' +
            (game.energy.get(a) ?? 1) * 100 +
            '%"></div>'
          : "") +
        "</button>"
      );
    })
    .join("");
  board +=
    '</div><div class="bench"><div class="label">Panchina</div>' +
    list
      .slice(11)
      .map((a, i) =>
        btn(
          "slot" + (i + 11),
          "<small>" +
            a.r +
            "</small><span>" +
            a.name +
            "</span>" +
            (t.out?.includes(a) ? "Uscito" : "<b>" + a.v + "</b>"),
          t.out?.includes(a) ? "muted" : picked === i + 11 ? "sel" : "",
        ),
      )
      .join("") +
    "</div></div>";
  let a = list[picked],
    scroll = $(".bench")?.scrollTop || 0;
  layer(
    "tactics",
    header +
      board +
      '<div class="top"><div>' +
      (a
        ? "<b>" +
          a.name +
          " · " +
          a.r +
          " · " +
          a.v +
          "</b> &nbsp; Scegli con chi scambiarlo"
        : "Seleziona due giocatori per scambiarli.") +
      "</div>" +
      go("back", "Fatto") +
      "</div>",
  );
  $(".bench").scrollTop = scroll;
}
function swap(i) {
  let s = game ? game.sides[0] : teams[editing],
    l = s.list;
  if (s.out?.includes(l[i])) return note("Giocatore già sostituito");
  if (picked === -1 || picked === i) {
    picked = picked === i ? -1 : i;
    return tactics();
  }
  let j = picked;
  if (game && [i, j].some((n) => game.teams[0][n]?.off)) return note("Un espulso non può essere sostituito");
  if ((l[i].r === "POR") !== (l[j].r === "POR"))
    return note("Scegli un altro portiere");
  if (game && i < 11 !== j < 11) {
    if (s.out.length >= 5) return note("Hai esaurito le cinque sostituzioni");
    s.out.push(l[minIndex(i, j)]);
  }
  [l[i], l[j]] = [l[j], l[i]];
  picked = -1;
  if (game) game.updateLineup();
  else save();
  tactics();
}
const minIndex = Math.min;
let optBack;
function settings() {
  const on = ["No", "Sì"],
    row = (name, k, vs, v = opts[k]) => line(name, select(k, vs, +v));
  layer(
    "settings",
    title("Impostazioni") +
      '<div class="opts"><section><h2>Partita</h2>' +
      row("Telecamera", "cam", ["Vicina", "TV", "Panoramica", "Bordo campo"]) +
      row("Grafica", "quality", ["Fluida", "Alta", "Ultra"]) +
      row("Audio", "sound", on) +
      row("Intro", "intro", on) +
      row("Replay gol", "replay", on) +
      row("Suggerimenti", "hints", on) +
      line("Schermo", btn("full", "Schermo intero")) +
      "</section><section><h2>Comandi</h2>" +
      line("Controller Xbox", btn("padview", "Vedi i comandi")) +
      row("Vibrazione", "rumble", on) +
      line("Tastiera e mouse", btn("controls", "Configura")) +
      row("Mouse", "mouse", ["Spento", "Solo pulsanti", "Pulsanti e mira", "Mira e movimento"]) +
      '<div class="small">' +
      ["Il mouse non fa nulla in partita.",
        "I pulsanti del mouse funzionano come tasti.",
        "Passaggi e tiri col mouse vanno verso il cursore. Nelle punizioni il cursore sposta il bersaglio.",
        "Il giocatore corre verso il cursore. Passaggi e tiri vanno verso il cursore. I tasti di movimento hanno la precedenza."][opts.mouse] +
      "</div></section></div>" +
      acts(go("back", "Fatto")),
  );
}
function controlsScreen() {
  const slot = (n, i) => {
    const on = capturing?.name === n && capturing.slot === i, code = opts.bindings[n][i];
    return btn("bind-" + n + "-" + i, on ? "Premi…" : label(code), "binding" + (on ? " waiting" : code ? "" : " none"));
  };
  const group = (g) => "<h2>" + g + "</h2>" + names.filter((n) => actions[n].group === g)
    .map((n) => line(actions[n].name, '<span class="slots">' + slot(n, 0) + slot(n, 1) + "</span>")).join("");
  const scroll = $(".wrap")?.scrollTop || 0;
  layer(
    "controls",
    title("Comandi") +
      '<div class="small">' +
      (capturing
        ? "<b>Premi un tasto, un pulsante del mouse o gira la rotella.</b> Esc annulla." +
          (opts.bindings[capturing.name][capturing.slot] ? " " + btn("unbind", "Lascia vuoto", "binding") : "")
        : "Ogni azione ha due assegnazioni. Clicca su una per cambiarla. Lo stesso tasto può servire sia in attacco sia in difesa.") +
      '</div><div class="opts keys"><section>' + group("Movimento") + group("Partita") + "</section><section>" + group("Attacco") + group("Difesa") +
      "</section></div>" +
      acts(btn("defaults", "Ripristina tutto"), go("back", "Fatto")),
  );
  if ($(".wrap")) $(".wrap").scrollTop = scroll;
}
function padScreen() {
  const cell = (k) => k.split(/( \+ | o | poi | \/ | e |Tieni )/).filter(Boolean).map((s) => (/^( |Tieni)/.test(s) ? s : "<kbd>" + s + "</kbd>")).join("");
  const box = ([name, rows]) => "<h2>" + name + "</h2>" + rows.map(([a, b]) => line(a, '<span class="combo">' + cell(b) + "</span>")).join("");
  layer(
    "padview",
    title("Controller Xbox", '<span class="small">' + (padId === null ? "Collega il controller e premi un tasto" : "Collegato") + "</span>") +
      '<div class="opts keys padkeys"><section>' + [0, 1].map((i) => box(table[i])).join("") + "</section><section>" + table.slice(2).map(box).join("") +
      "</section></div>" +
      acts(go("back", "Fatto")),
  );
}
// Any key, button or wheel turn lands here while a slot is waiting.
function capture(code) {
  const { name, slot } = capturing;
  if (code !== "Escape") {
    if (!allowed(code, name)) {
      note(code.startsWith("Wheel") ? "La rotella non si può tenere premuta. Scegli un tasto." : "Tasto non riconosciuto dal browser.");
      return;
    }
    const other = bind(opts.bindings, name, slot, code);
    if (typeof other === "string") note("Tasto già usato: cambiato anche " + actions[other].name);
    else if (/^(Control|Alt|Meta)/.test(code)) note("Attento: Ctrl, Alt e Cmd insieme ad altri tasti attivano le scorciatoie del browser");
    save();
  }
  capturing = null;
  controlsScreen();
}
function start() {
  cache = "";
  clear();
  screen = "loading";
  tools.innerHTML = "";
  ui.innerHTML = '<div class="layer"><h2>Ingresso in campo…</h2></div>';
  setTimeout(() => {
    try {
      if (view?.place !== opts.stadium + "/" + opts.time) {
        view?.dispose();
        view = null;
        view = createView($("#world"), { stadium: opts.stadium, time: opts.time });
      }
      game = new Match(home, away, opts, notify, effect, !!cup);
      document.body.className = onPad ? "live withpad" : "live";
      ui.innerHTML = "";
      screen = "match";
      paused = false;
      if (crowd) crowd.gain.setTargetAtTime(0.23, soundCtx.currentTime, 0.2);
      joy.reset();
      if (opts.intro) notify("intro");
      else game.begin();
      lastFrame = performance.now();
      view(game, 0, opts);
    } catch (e) {
      console.error(e);
      menu();
      layer(
        "failed",
        title("Grafica 3D") +
          "<div>WebGL 2 non è disponibile. Apri il gioco in Chrome o Edge con accelerazione grafica attiva.</div>" +
          acts(btn("menu", "Menu principale")),
      );
    }
  }, 65);
}
function notify(mode) {
  let g = game;
  if (mode === "play" && hud.querySelector(".banner") && $("#clock")) {
    hud.querySelector(".banner").remove();
    return;
  }
  if (mode !== "play") clear();
  if (mode === "half" || mode === "end") {
    results();
    return;
  }
  if (mode === "pens") {
    let msg = g.shot?.done
      ? g.shot.aim === g.shot.save
        ? "Parato!"
        : "Gol!"
      : g.penTurn
        ? "Scegli dove tuffarti"
        : "Scegli dove tirare";
    hud.innerHTML =
      '<div class="banner">' +
      g.sides[0].code +
      " &nbsp; <b>" +
      g.pen.join(" – ") +
      "</b> &nbsp; " +
      g.sides[1].code +
      '</div><div class="introtext">Rigori &nbsp; / &nbsp; ' +
      msg +
      "</div>" +
      (onPad ? '<div class="skip aim">' + (g.penTurn ? "<kbd>RS</kbd> tuffo" : "<kbd>LS</kbd> direzione &nbsp; <kbd>B</kbd> tira") + "</div>" : "") +
      '<div class="skip' + (onPad ? " gone" : "") + '">' +
      btn("left", "← Sinistra") +
      btn("center", "↑ Centro") +
      btn("right", "→ Destra") +
      "</div>";
    return;
  }
  if (mode === "replay" || mode === "goal") {
    let text =
      mode === "replay"
        ? "<b>▶︎ &nbsp; Replay</b> &nbsp; / &nbsp; " + g.scorer.player.name
        : "<b>Gol &nbsp; · &nbsp; " +
          g.sides[g.winnerGoal].name +
          "</b> &nbsp; " +
          g.scorer.player.name +
          " " +
          g.goals.at(-1).minute +
          "′";
    hud.innerHTML =
      '<div class="cinema"><div class="introtext">' +
      text +
      "</div>" +
      btn("advance", "Salta &nbsp; <kbd>" + enter() + "</kbd>", "skip") +
      "</div>";
    return;
  }
  if (mode === "close") {
    const next = { half: ["Fine primo tempo", "Fine tempi regolamentari", "Fine primo supplementare"][g.half - 1], pens: "Si va ai rigori", end: g.golden() && !g.pen ? "Partita chiusa dal gol" : "Fine partita" }[g.after];
    hud.innerHTML =
      '<div class="cinema"><div class="introtext"><b>' + next + "</b> &nbsp; / &nbsp; " +
      g.sides[0].code + " " + g.score.join(" – ") + " " + g.sides[1].code + (g.pen ? " &nbsp; (" + g.pen.join(" – ") + " d.c.r.)" : "") +
      "</div>" + btn("advance", "Salta &nbsp; <kbd>" + enter() + "</kbd>", "skip") + "</div>";
    if (g.after === "end" && crowd) crowd.gain.setTargetAtTime(0.9, soundCtx.currentTime, 0.5);
    return;
  }
  if (mode === "foul") {
    const { p, q, card, pen } = g.offence;
    hud.innerHTML =
      '<div class="cinema"><div class="introtext">' +
      (card ? '<i class="card ' + card + '"></i>' : "") +
      "<b>" + (pen ? "Rigore" : "Fallo") + "</b> &nbsp; / &nbsp; " +
      p.player.name + " su " + q.player.name +
      (card === "red" ? " &nbsp; / &nbsp; Espulso" : card ? " &nbsp; / &nbsp; Ammonito" : "") +
      "</div>" +
      btn("advance", "Salta &nbsp; <kbd>" + enter() + "</kbd>", "skip") +
      "</div>";
    return;
  }
  if (mode === "intro") {
    hud.innerHTML =
      '<div class="cinema"><div class="introtext" id="caption"></div>' +
      btn("skip", "Salta &nbsp; <kbd>" + enter() + "</kbd>", "skip") +
      "</div>";
    return;
  }
  let t = g.sides;
  hud.innerHTML =
    '<div class="score"><span id="clock"></span><span>' +
    flag(t[0]) +
    t[0].code +
    "</span><strong>" +
    g.score.join(" &nbsp;–&nbsp; ") +
    "</strong><span>" +
    t[1].code +
    " " +
    flag(t[1]) +
    '</span><span id="added"></span></div>' +
    btn("pause", "Ⅱ &nbsp; " + (onPad ? "Menu" : "Esc"), "pause") +
    '<div id="who"><div id="name"></div><div id="energy"></div></div><canvas id="radar" width="320" height="196"></canvas>' +
    (mode === "restart"
      ? '<div class="banner">' +
        g.kind +
        " &nbsp; · &nbsp; <b>" +
        t[g.last].name +
        "</b>" +
        (g.fk && g.last === 0
          ? '<div class="aim">' + aimWith() + ': mira &nbsp; · &nbsp; Tieni <kbd>' + keyOf("shoot") + "</kbd> e rilascia: tira" +
            (g.fk.pen ? "" : " &nbsp; · &nbsp; <kbd>" + keyOf("pass") + "</kbd> passa") + "</div>"
          : g.kind === "Rimessa laterale" && g.last === 0
            ? '<div class="aim">' + aimWith() + ": scegli il compagno &nbsp; · &nbsp; <kbd>" + keyOf("pass") + "</kbd> corta &nbsp; · &nbsp; " +
              (onPad ? "tieni <kbd>A</kbd>" : "<kbd>" + keyOf("long") + "</kbd>") + " lunga</div>"
          : onPad && g.kind === "Calcio d’angolo" && g.last === 0
            ? '<div class="aim"><kbd>X</kbd> cross &nbsp; · &nbsp; <kbd>A</kbd> corto</div>'
          : "") +
        "</div>"
      : mode === "goal"
        ? '<div class="banner celebrate"><h2>GOOOL!</h2><b>' +
          g.scorer.player.name +
          " &nbsp; " +
          g.goals.at(-1).minute +
          "′</b></div>"
        : "") +
    (opts.hints ? '<div class="tip" id="tip"></div>' : "") +
    '<div id="touch"><div id="pad"><i></i></div><section>' +
    ["sprint", "long", "pass", "shoot"]
      .map((key) => '<button data-hold="' + key + '"></button>')
      .join("") +
    "</section></div>";
  pad();
}
const aimWith = () => (onPad ? "<kbd>LS</kbd>" : opts.mouse > 1 ? "Direzioni o mouse" : "Direzioni");
let cache = "";
function updateHud() {
  let g = game,
    t = g.sides,
    p = g.selected;
  if (g.mode === "intro") {
    let e = g.elapsed,
      s =
        e < 4.2
          ? grounds[opts.stadium].name + " &nbsp; / &nbsp; <b>" +
            t[0].name +
            " – " +
            t[1].name +
            "</b>"
          : e < 7.7
            ? "La terna arbitrale"
            : e < 11
              ? "Sorteggio &nbsp; · &nbsp; " +
                t[0].code +
                " testa &nbsp; / &nbsp; " +
                t[1].code +
                " croce"
              : (g.first ? "Croce" : "Testa") +
                " &nbsp; / &nbsp; Inizia <b>" +
                t[g.first].name +
                "</b>";
    if (cache !== s) {
      $("#caption").innerHTML = s;
      cache = s;
    }
    return;
  }
  if (!$("#clock")) return;
  const [now, more, extra] = g.clock();
  $("#clock").textContent = now;
  $("#added").textContent = more ? more + "  " + (g.expired() && g.mode === "play" ? "Ultima azione" : extra) : "";
  $("#name").textContent =
    p.number + "  " + p.player.name + "  " + (g.dir[0] === 1 ? "→" : "←");
  $("#energy").style.width = 100 * (g.charge || p.energy) + "%";
  $("#energy").style.background = g.charge
    ? g.charge > 0.82
      ? "orange"
      : "white"
    : "var(--lime)";
  const attack = g.attacking();
  let padEl = $("#touch"),
    status = g.held === p ? "keeper" : g.owner === p && !p.idx ? "feet" : attack ? "attack" : "defend";
  if (padEl.dataset.status !== status) {
    padEl.dataset.status = status;
    const touchNames = attack
      ? ["Scatto", "Filtra", "Passa", "Tira"]
      : ["Scatto", "Pressa", "Cambia", "Contrasto"];
    padEl.querySelectorAll("button").forEach((el, i) => {
      el.textContent = touchNames[i];
      el.dataset.hold = (
        attack
          ? ["sprint", "long", "pass", "shoot"]
          : ["sprint", "press", "switch", "shoot"]
      )[i];
    });
    let tip = $("#tip");
    if (tip) {
      const key = (a) => "<kbd>" + keyOf(a) + "</kbd> ";
      tip.innerHTML =
        "<div>" +
        key("sprint") +
        " Scatto</div>" +
        (status === "keeper" || status === "feet"
          ? "<div>" + key("pass") + (status === "feet" ? "Passa " : "Con le mani ") + key("shoot") + "Lancio lungo (tieni: più forza)</div>"
          : attack
          ? "<div>" +
            key("pass") +
            "Passa " +
            key("shoot") +
            "Tira " +
            key("long") +
            "Filtrante</div>"
          : "<div>" +
            key("switch") +
            "Cambia (freccia bianca)" + (onPad ? " <kbd>A</kbd> Tieni: contieni" : " · Tieni per pressare") + "</div><div>" +
            key("tackle") + "Contrasto " + key("slide") + "Scivolata</div>");
    }
  }
  const who = $("#who");
  who.classList.toggle("pressing", !attack && (onPad ? joy.held(A, 0.08) : movement().press));
  // The map would cover the ball while aiming a set piece.
  $("#radar").style.visibility = g.fk ? "hidden" : "";
  let c = $("#radar").getContext("2d");
  c.clearRect(0, 0, 320, 196);
  c.lineWidth = 1.5;
  c.strokeStyle = "#ffffff99";
  c.strokeRect(0, 0, 160, 196);
  c.strokeRect(0, 41, 46, 114);
  c.strokeRect(274, 41, 46, 114);
  c.beginPath();
  c.arc(160, 98, 25, 0, Math.PI * 2);
  c.stroke();
  for (let a of [...g.all.filter((q) => !q.off), g.orb]) {
    c.beginPath();
    c.arc(160 + a.x * 2.99, 98 + a.z * 2.8, a === p ? 7 : 4.7, 0, Math.PI * 2);
    c.fillStyle =
      a === g.orb
        ? "#ffcd42"
        : a === p
          ? "#ceff04"
          : a.team
            ? "#ff5463"
            : "#ecfeff";
    c.fill();
    c.strokeStyle = "#061521";
    c.stroke();
  }
}
function results() {
  let g = game,
    [a, b] = g.stats,
    total = a.pos + b.pos || 1,
    p = Math.round((a.pos * 100) / total),
    end = g.mode === "end",
    half = g.mode === "half",
    won = (g.pen || g.score)[0] > (g.pen || g.score)[1];
  let heading = end
    ? cup
      ? won
        ? cup.round === 1
          ? "Sei in finale!"
          : "Campioni!"
        : "Eliminazione"
      : g.pen && g.rule === 5 ? "Fine dei rigori" : g.golden() && !g.pen ? (g.half > 2 ? "Golden gol!" : "Chi segna vince: finita!") : g.half > 2 && g.rule === 4 && g.half === 3 ? "Silver gol!" : "Fine partita"
    : half
      ? ["Intervallo", "Si va ai supplementari", "Intervallo dei supplementari"][g.half - 1]
      : "Pausa";
  let next = end
    ? cup
      ? won && cup.round === 1
        ? go("final", "Vai alla finale")
        : go("again", "Nuovo torneo")
      : go("launch", "Rivincita")
    : go("resume", half ? ["Secondo tempo", "Primo supplementare", "Secondo supplementare"][g.half - 1] : "Riprendi");
  let t = g.sides;
  const stat = (l, n, r) =>
    line(l, '<span class="label">' + n + "</span><span>" + r + "</span>");
  layer(
    end ? "end" : half ? "half" : "pause",
    title(
      heading,
      '<span class="small">' +
        (cup ? (cup.round === 1 ? "Semifinale" : "Finale") : "Amichevole") +
        " &nbsp; / &nbsp; " +
        (g.pen && g.rule === 5 ? "Solo rigori" : g.stamp() + "′") +
        "</span>",
    ) +
      '<section class="stat"><h2>' +
      flag(t[0]) +
      t[0].name +
      " &nbsp; <b>" +
      g.score.join(" – ") +
      "</b> &nbsp; " +
      t[1].name +
      " " +
      flag(t[1]) +
      "</h2>" +
      (g.pen ? "<p>Rigori &nbsp; " + g.pen.join(" – ") + "</p>" : "") +
      '<p class="small">' +
      g.goals
        .slice(-6)
        .map((q) => t[q.team].code + " " + q.name + " " + q.minute + "′")
        .join(" &nbsp; · &nbsp; ") +
      "</p>" +
      stat(p + "%", "Possesso", 100 - p + "%") +
      stat(a.shots, "Tiri", b.shots) +
      stat(a.passes, "Passaggi", b.passes) +
      stat(a.corners, "Angoli", b.corners) +
      stat(a.fouls, "Falli", b.fouls) +
      stat(a.cards, "Cartellini", b.cards) +
      "</section>" +
      (half ? "<b>" + (g.half === 2 && g.rule === 3 ? "Golden gol: chi segna vince. " : g.half === 2 && g.rule === 4 ? "Silver gol: decide chi è avanti a fine tempo. " : "") + (g.half % 2 ? "Ora attacchi verso sinistra ←" : "Ora attacchi verso destra →") + "</b>" : "") +
      acts(
        btn(end ? "menu" : "leave", "Menu principale"),
        ...(end
          ? []
          : [
              btn("settings", "Opzioni"),
              ...(["goal", "replay", "pens", "foul"].includes(game.mode)
                ? []
                : [btn("subs", "Formazione")]),
            ]),
        next,
      ),
  );
}
function pause() {
  if (!game || paused || screen !== "match" || ["intro", "close"].includes(game.mode)) return;
  paused = true;
  clear();
  results();
}
function resume() {
  ui.innerHTML = "";
  paused = false;
  screen = "match";
  clear();
  if (game.mode === "half") game.second();
  else notify(game.mode);
}
function back() {
  if (screen === "menu" || screen === "loading") return;
  if (screen === "match") {
    if (game.mode === "intro") game.begin();
    else if (["goal", "replay", "close"].includes(game.mode))
      game.control("skip", movement());
    else pause();
    return;
  }
  if (screen === "controls" || screen === "padview") {
    capturing = null;
    settings();
    return;
  }
  if (screen === "settings") {
    capturing = null;
    if (optBack === "setup") setup();
    else if (game) results();
    else menu();
    return;
  }
  if (screen === "tactics") {
    picked = -1;
    if (game) results();
    else if (backTo === "setup") setup();
    else menu();
    return;
  }
  if (screen === "leave") {
    results();
    return;
  }
  if (screen === "pause" || screen === "half") {
    resume();
    return;
  }
  if (screen === "setup" && cup?.round === 2) {
    layer(
      "leaveFinal",
      title("Uscire dal torneo?") +
        acts(btn("menu", "Esci"), go("returnFinal", "Continua")),
    );
    return;
  }
  if (screen === "leaveFinal") return setup();
  menu();
}
function act(a) {
  if (a.startsWith("bind-")) {
    const [, name, slot] = a.split("-");
    capturing = capturing?.name === name && capturing.slot === +slot ? null : { name, slot: +slot };
    controlsScreen();
    return;
  }
  if (a === "unbind" && capturing) {
    if (!clearSlot(opts.bindings, capturing.name, capturing.slot)) note("Serve almeno un tasto per ogni azione");
    capturing = null;
    save();
    controlsScreen();
    return;
  }
  if (a === "defaults") {
    capturing = null;
    opts.bindings = defaults();
    save();
    controlsScreen();
    return;
  }
  if (a === "controls") {
    controlsScreen();
    return;
  }
  if (a === "padview") return padScreen();
  if (a.startsWith("realm")) {
    opts.realm = +a[5];
    [home, away] = realms[opts.realm].ids;
    if (cup) cup = { round: 1 };
    save();
    setup();
    return;
  }
  capturing = null;
  audio();
  sfx("select");
  if (a.startsWith("main")) {
    focus = +a[4];
    if (focus < 2) {
      cup = focus ? { round: 1 } : null;
      setup();
    } else if (focus === 2) {
      editing = home;
      backTo = "menu";
      tactics();
    } else {
      optBack = "menu";
      settings();
    }
    return;
  }
  if (a === "settings") {
    optBack = screen;
    settings();
  } else if (a === "audio") {
    opts.sound = !opts.sound;
    audio();
    save();
    iconsTop();
  } else if (a === "full") {
    try {
      (document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen()
      ).catch(() => note("Schermo intero non disponibile"));
    } catch {
      note("Schermo intero non disponibile");
    }
  } else if (a === "back") back();
  else if (a === "menu") menu();
  else if (a === "leave")
    layer(
      "leave",
      title("Lasciare la partita?") +
        "Il risultato andrà perso." +
        acts(btn("menu", "Esci"), go("back", "Annulla")),
    );
  else if (a === "returnFinal") setup();
  else if (a === "subs") {
    backTo = screen;
    game.energy = new Map(game.all.map((p) => [p.player, p.energy]));
    tactics();
  } else if (a.startsWith("edit")) {
    editing = +a[4] ? away : home;
    backTo = "setup";
    tactics();
  } else if (a.startsWith("slot")) swap(+a.slice(4));
  else if (a.startsWith("next") || a.startsWith("prev"))
    changeTeam(+a[4], a.startsWith("prev") ? -1 : 1);
  else if (a === "launch") start();
  else if (a === "pause") pause();
  else if (a === "resume") resume();
  else if (a === "skip") game.begin();
  else if (a === "advance") game.control("skip", movement());
  else if (a === "again") {
    menu();
    focus = 1;
    cup = { round: 1 };
    setup();
  } else if (a === "final") {
    let [i, j] = cup.others;
    let x = Math.floor(Math.random() * 4),
      y = Math.floor(Math.random() * 4);
    if (x === y) {
      if (Math.random() < 0.5) x++;
      else y++;
    }
    cup = {
      round: 2,
      result: teams[i].code + " " + x + " – " + y + " " + teams[j].code,
    };
    away = x > y ? i : j;
    let keep = cup;
    menu();
    cup = keep;
    setup();
  } else if (["left", "center", "right"].includes(a))
    game.penalty(["left", "center", "right"].indexOf(a) - 1);
}
document.addEventListener("click", (e) => {
  let b = e.target.closest("button[data-a]");
  if (b) {
    b.blur();
    act(b.dataset.a);
  }
});
document.addEventListener("change", (e) => {
  let k = e.target.dataset.k,
    v = +e.target.value;
  if (k === "national") {
    editing = v;
    picked = -1;
    tactics();
  } else if (k === "form" || k === "mind") {
    let t = game ? game.sides[0] : teams[editing];
    t[k] = v;
    if (game) game.updateLineup();
    tactics();
  } else {
    opts[k] =
      k === "duration"
        ? [1, 2, 3, 5, 10][v]
        : typeof opts[k] === "boolean"
          ? !!v
          : v;
    audio();
    if (k === "mouse") settings();
    if (["stadium", "time", "rule"].includes(k)) setup();
    if (k === "rumble" && v) shake(0.4, 0.4, 160);
  }
  save();
  e.target.blur();
});
function clear() {
  keys = {};
  chargeKey = null;
  pressStart = null;
  stick = { x: 0, z: 0 };
  if (game) game.charge = 0;
}
let tapped = null, tapTime = 0;
const cursor = { x: 0.5, y: 0.5, moved: -1e9 };
function held(name) {
  return Object.keys(keys).some((k) => keys[k] && matches(opts.bindings, name, k));
}
// Direction from the player to the point under the cursor.
function pointer() {
  return view?.point(cursor.x, cursor.y);
}
function movement(code = "") {
  let x = stick.x + held("right") - held("left"),
    z = stick.z + held("down") - held("up");
  let d = Math.hypot(x, z) || 1;
  const m = {
    x: x / d,
    z: z / d,
    fast: held("sprint"),
    shoot: chargeKey !== null && !!keys[chargeKey] &&
      (chargeId === game.possessionId || (game.mode === "restart" && (!!game.fk || game.kind === "Rinvio dal fondo"))),
    press:
      pressStart !== null &&
      game.time - pressStart >= 0.14 &&
      (held("switch") || held("press")),
  };
  if (opts.mouse > 1 && game.fk && game.last === 0 && game.fk.t === null && performance.now() - cursor.moved < 250)
    m.target = view?.goal(cursor.x, cursor.y, 52.5 * game.dir[0]);
  else if (opts.mouse === 3 && !x && !z && !game.fk && cursor.moved > 0) {
    const at = pointer(), p = game.selected, u = at ? at.x - p.x : 0, v = at ? at.z - p.z : 0, l = Math.hypot(u, v);
    // A dead zone around the feet lets the player stand still.
    if (l > 1.1) Object.assign(m, { x: u / l, z: v / l });
  }
  if (opts.mouse > 1 && game.toss === null && game.kind === "Rimessa laterale" && game.mode === "restart" && performance.now() - cursor.moved < 1500) m.aim = pointer();
  if (opts.mouse > 1 && (/^(Mouse|Wheel)/.test(code) || (opts.mouse === 3 && code && cursor.moved > 0))) m.aim = pointer();
  return m;
}
function action(k, down) {
  if (!game || screen !== "match") return;
  keys[k] = down;
  const attack = game.attacking(), cmd = command(opts.bindings, k, attack);
  if (down && cmd === "pause") return pause();
  if (down && cmd === "camera") {
    opts.cam = (opts.cam + 1) % 4;
    note("Telecamera: " + ["Vicina", "TV", "Panoramica", "Bordo campo"][opts.cam]);
    save();
    return;
  }
  if (["intro", "goal", "replay", "foul", "close"].includes(game.mode)) {
    if (down && (["Space", "Enter"].includes(k) || ["pass", "shoot"].some((n) => matches(opts.bindings, n, k))))
      game.control("skip", movement());
    return;
  }
  if (game.mode === "pens") {
    if (!down) return;
    const on = (n) => matches(opts.bindings, n, k);
    if (on("left")) game.penalty(-1);
    else if (on("right")) game.penalty(1);
    else if (on("up") || k === "Space" || (on("shoot") && !k.startsWith("Mouse"))) game.penalty(0);
    return;
  }
  // Letting go of the shot is judged first: possession may have changed.
  if (!down && chargeKey === k) {
    chargeKey = null;
    const restart = game.mode === "restart" && attack;
    if (chargeId !== game.possessionId + (restart ? 1 : 0)) return;
    if (game.owner === game.selected || restart) game.control("shoot", movement(k));
    return;
  }
  if (!down) {
    // A tap moves on to the next man, a longer press closes down with this one.
    if (tapped === k && game.time - tapTime < 0.22) game.control("switch", movement());
    if (tapped === k) tapped = null;
    if (!held("switch") && !held("press")) pressStart = null;
    return;
  }
  if (cmd === "switch" || cmd === "press") {
    if (!attack) pressStart = game.time - (cmd === "press" ? 0.15 : 0);
    const m = movement(/^Mouse/.test(k) ? k : ""), best = game.mode === "play" && game.selected === game.closestDefender();
    if (cmd === "switch" && best && !(m.aim && game.outfield.some((p) => Math.hypot(p.x - m.aim.x, p.z - m.aim.z) < 2.5))) {
      tapped = k;
      tapTime = game.time;
    } else if (!best || cmd === "switch") game.control("switch", m);
  } else if (cmd === "shoot") {
    if (game.owner === game.selected || game.mode === "restart") {
      chargeKey = k;
      chargeId = game.possessionId + (game.mode === "restart" ? 1 : 0);
    }
  } else if (["pass", "long", "tackle", "slide"].includes(cmd)) game.control(cmd, movement(k));
}
document.addEventListener("keydown", (e) => {
  let k = e.code;
  usePad(false);
  if (screen === "controls" && capturing) {
    e.preventDefault();
    if (!e.repeat) capture(k);
    return;
  }
  // Leave browser shortcuts alone, unless that very key was chosen for the game.
  const bound = names.some((n) => matches(opts.bindings, n, k));
  if ((e.metaKey || e.ctrlKey || e.altKey) && !(screen === "match" && bound)) return;
  if (k === "Escape") {
    e.preventDefault();
    if (!e.repeat) back();
    return;
  }
  if (
    e.target.tagName === "SELECT" ||
    (e.target.tagName === "BUTTON" && ["Enter", "Space"].includes(k))
  )
    return;
  if (
    screen === "menu" &&
    ["ArrowUp", "ArrowDown", "KeyW", "KeyS", "Enter", "Space"].includes(k)
  ) {
    e.preventDefault();
    if (e.repeat) return;
    if (k === "Enter" || k === "Space") act("main" + focus);
    else {
      choose(focus + (["ArrowUp", "KeyW"].includes(k) ? -1 : 1));
      audio();
      sfx("select");
    }
    return;
  }
  if (screen === "match") {
    if (bound || !/^(Tab|F\d+)$/.test(k)) e.preventDefault();
    if (!e.repeat) action(k, true);
  } else if (k === "Enter" && !e.repeat) {
    let el = $(".primary");
    if (el) el.click();
  }
});
document.addEventListener("keyup", (e) => {
  if (keys[e.code]) action(e.code, false);
  keys[e.code] = false;
});
// --- mouse
let swallow = 0;
document.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  cursor.x = e.clientX / innerWidth;
  cursor.y = e.clientY / innerHeight;
  cursor.moved = performance.now();
});
const onField = (e) => screen === "match" && opts.mouse > 0 && !e.target.closest?.("button,select,#pad");
// Mouse events, not pointer events: those report only the first button held.
document.addEventListener("mousedown", (e) => {
  usePad(false);
  if (e.sourceCapabilities?.firesTouchEvents) return;
  swallow = 0;
  const code = "Mouse" + e.button;
  if (screen === "controls" && capturing) {
    if (e.target.closest?.('[data-a="unbind"]')) return;
    e.preventDefault();
    e.stopPropagation();
    swallow = Infinity;
    capture(code);
  } else if (onField(e)) {
    e.preventDefault();
    action(code, true);
  }
}, true);
document.addEventListener("mouseup", (e) => {
  const code = "Mouse" + e.button;
  // The click that follows a captured press must not reach the new screen.
  if (swallow === Infinity) swallow = performance.now() + 60;
  // Side buttons would otherwise leave the page.
  if (e.button > 2 && (screen === "match" || screen === "controls")) e.preventDefault();
  if (keys[code]) action(code, false);
  keys[code] = false;
}, true);
for (const type of ["click", "auxclick"])
  document.addEventListener(type, (e) => {
    if (performance.now() < swallow) {
      swallow = 0;
      e.preventDefault();
      e.stopPropagation();
    } else if (type === "auxclick" && screen === "match") e.preventDefault();
  }, true);
document.addEventListener("contextmenu", (e) => {
  if (screen === "match" || screen === "controls") e.preventDefault();
});
let lastWheel = 0;
document.addEventListener("wheel", (e) => {
  const code = e.deltaY < 0 ? "WheelUp" : "WheelDown", wait = performance.now() - lastWheel;
  const waiting = screen === "controls" && capturing;
  if (!waiting && !onField(e)) return;
  e.preventDefault();
  // One notch is one press, however many events the touchpad sends.
  lastWheel = performance.now();
  if (wait < 160 || !e.deltaY) return;
  if (waiting) capture(code);
  else {
    action(code, true);
    action(code, false);
    keys[code] = false;
  }
}, { passive: false });
window.addEventListener("blur", () => {
  clear();
  pause();
});
function pad() {
  let p = $("#pad"),
    finger = null;
  function move(e) {
    if (finger !== e.pointerId) return;
    let a = p.getBoundingClientRect(),
      x = e.clientX - a.left - a.width / 2,
      z = e.clientY - a.top - a.height / 2,
      h = Math.hypot(x, z) || 1,
      f = Math.min(h, a.width * 0.31);
    stick = h < 5 ? { x: 0, z: 0 } : { x: x / h, z: z / h };
    p.firstChild.style.transform =
      "translate(" + (x / h) * f + "px," + (z / h) * f + "px)";
  }
  p.onpointerdown = (e) => {
    p.setPointerCapture(e.pointerId);
    finger = e.pointerId;
    move(e);
  };
  p.onpointermove = move;
  p.onlostpointercapture = () => {
    stick = { x: 0, z: 0 };
    finger = null;
    p.firstChild.style.transform = "";
  };
  for (let b of document.querySelectorAll("[data-hold]")) {
    let k;
    b.onpointerdown = (e) => {
      k = "Touch" + b.dataset.hold;
      b.setPointerCapture(e.pointerId);
      action(k, true);
    };
    b.onlostpointercapture = () => {
      if (keys[k]) action(k, false);
    };
  }
}
// --- controller
function usePad(on) {
  if (onPad === on) return;
  onPad = on;
  document.body.classList.toggle("withpad", on);
  if (!on) document.querySelectorAll(".padfocus").forEach((e) => e.classList.remove("padfocus"));
  // Rewrite whatever hint is on screen.
  if (screen === "menu") $(".legend kbd:last-of-type").textContent = enter();
  else if (screen === "match" && game && !["half", "end"].includes(game.mode)) {
    const charge = game.charge, k = { ...keys }, c = chargeKey;
    cache = "";
    hud.innerHTML = "";
    notify(game.mode);
    game.charge = charge;
    keys = k;
    chargeKey = c;
    if (game.mode === "play") hud.querySelector(".banner")?.remove();
  }
}
function shake(strong, weak, ms) {
  if (!opts.rumble || !onPad) return;
  const p = navigator.getGamepads?.()[padId];
  p?.vibrationActuator?.playEffect?.("dual-rumble", { duration: ms, strongMagnitude: strong, weakMagnitude: weak }).catch?.(() => {});
}
function effect(name) {
  sfx(name);
  const v = { shoot: [0.25, 0.45, 110], tackle: [0.6, 0.3, 140], post: [0.7, 0.9, 260], goal: [1, 1, 700] }[name];
  if (v) shake(...v);
}
const focusables = () => [...document.querySelectorAll("#ui button, #ui select")].filter((e) => e.offsetParent && !e.disabled);
const nameOf = (e) => e.dataset.a || "k:" + e.dataset.k;
const spotOf = (e) => {
  const r = e.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
};
function focusOn(e, follow = true) {
  document.querySelectorAll(".padfocus").forEach((b) => b.classList.remove("padfocus"));
  if (!e) return;
  padSpot = nameOf(e);
  e.classList.add("padfocus");
  if (follow) e.scrollIntoView({ block: "nearest" });
}
// Menus: the stick or the D-pad moves to the nearest control that way.
function padMenu(now) {
  const list = focusables();
  if (padPage !== screen) {
    // A new page starts from its main button and waits for the stick to rest:
    // whoever was running at the whistle must not move the selection.
    padPage = screen;
    padSince = now;
    padSpot = "";
    padDir = "wait";
  }
  let at = list.find((e) => nameOf(e) === padSpot);
  if (screen === "menu") at = list[focus];
  else if (!at) at = $("#ui .primary") || list[0];
  if (at && !at.classList.contains("padfocus")) focusOn(at, screen !== "padview");
  // These two open by themselves: a pass at the whistle is not an answer.
  if (["half", "end"].includes(screen) && now - padSince < 0.6) return;
  if (joy.down(B)) return back();
  if (joy.down(MENU) && ["pause", "half"].includes(screen)) return back();
  if (joy.down(A) && at) {
    if (at.tagName === "SELECT") cycle(at, 1);
    else at.click();
    return;
  }
  const scroller = $(".layer");
  if (joy.right[2] > 0.3 && scroller) scroller.scrollTop += joy.right[1] * joy.right[2] * 14;
  if (joy.down(LB) || joy.down(RB)) {
    // The shoulders change tab, or side on a page with two columns.
    const dir = joy.down(RB) ? 1 : -1, tabs = [...document.querySelectorAll(".tabs button")];
    if (tabs.length) return tabs[(tabs.findIndex((t) => t.classList.contains("on")) + dir + tabs.length) % tabs.length].click();
    const side = document.querySelectorAll(".opts > section")[dir > 0 ? 1 : 0], next = side && focusables().find((e) => side.contains(e));
    if (next) focusOn(next);
    return;
  }
  // One push is one step along one axis, until the stick comes back.
  const [x, y, k] = joy.left, ax = Math.abs(x), ay = Math.abs(y);
  let dir = joy.on[RIGHT] ? "right" : joy.on[LEFT] ? "left" : joy.on[DOWN] ? "down" : joy.on[UP] ? "up" : "";
  if (!dir && k > (padDir ? 0.3 : 0.5)) {
    dir = ax > ay ? (x > 0 ? "right" : "left") : y > 0 ? "down" : "up";
    if (padDir && dir !== padDir && Math.max(ax, ay) < 1.7 * Math.min(ax, ay)) dir = padDir;
  }
  if (!dir) {
    padDir = "";
    return;
  }
  if (padDir === "wait" || (dir === padDir && now < padWait)) return;
  padWait = now + (dir === padDir ? 0.15 : 0.4);
  padDir = dir;
  const dx = dir === "right" ? 1 : dir === "left" ? -1 : 0, dy = dir === "down" ? 1 : dir === "up" ? -1 : 0;
  if (screen === "menu") {
    if (dy) choose(focus + dy);
    focusOn(focusables()[focus]);
    return;
  }
  if (!at) return;
  if (dx && at.tagName === "SELECT") return cycle(at, dx);
  const [px, py] = spotOf(at), box = at.getBoundingClientRect();
  if (dx) {
    // Left and right stay on the row and go round it.
    const row = list.filter((e) => Math.abs(spotOf(e)[1] - py) < box.height * 0.6).sort((a, c) => spotOf(a)[0] - spotOf(c)[0]);
    if (row.length > 1) return focusOn(row[(row.indexOf(at) + dx + row.length) % row.length]);
  }
  let best = null, low = 1e9;
  for (const e of list) {
    if (e === at) continue;
    const [u, v] = spotOf(e), along = dx ? (u - px) * dx : (v - py) * dy, off = Math.abs(dx ? v - py : u - px);
    if (along < 8) continue;
    const cost = along + off * (dx ? 2.4 : 0.55);
    if (cost < low) [best, low] = [e, cost];
  }
  if (best) return focusOn(best);
  if (!dy) return;
  // Nothing that way: scroll what is left of the page, then go round.
  if (scroller) {
    const from = scroller.scrollTop;
    scroller.scrollTop += dy * 90;
    if (scroller.scrollTop !== from) return;
  }
  focusOn(list[(list.indexOf(at) + dy + list.length) % list.length]);
}
// Returns the movement for this frame when the controller is in charge.
function pollPad(now) {
  let gp = null;
  try {
    const all = [...(navigator.getGamepads?.() || [])].filter((p) => p?.connected && p.buttons.length >= 16);
    gp = all.find((p) => p.index === padId) || all.find((p) => p.buttons.some((b) => b.pressed)) || null;
  } catch {}
  if (!gp) return null;
  if (padId !== gp.index) {
    padId = gp.index;
    joy.on = [];
    note("Controller collegato");
    if (screen === "padview") padScreen();
  }
  if (joy.read(gp, now / 1000)) usePad(true);
  if (!onPad) return null;
  if (screen !== "match") {
    joy.reset();
    padMenu(now / 1000);
    return null;
  }
  if (!game || paused) return null;
  return joy.play(game, (what, text) => {
    if (what === "note") note(text);
    else if (what === "camera") {
      opts.cam = (opts.cam + 1) % 4;
      note("Telecamera: " + ["Vicina", "TV", "Panoramica", "Bordo campo"][opts.cam]);
      save();
    } else if (what === "pause") pause();
    else if (what === "squad") {
      pause();
      if (screen === "pause") act("subs");
    }
  });
}
window.addEventListener("gamepaddisconnected", (e) => {
  if (e.gamepad.index !== padId) return;
  padId = null;
  note("Controller scollegato");
  if (onPad) {
    usePad(false);
    pause();
  }
});
let lastFrame = performance.now();
function frame(now) {
  let dt = Math.max(
    0,
    Math.min(game?.mode === "intro" ? 0.45 : 0.125, (now - lastFrame) / 1000),
  );
  lastFrame = now;
  const fromPad = pollPad(now);
  if (game && screen === "match" && !paused) {
    let move = fromPad || movement();
    for (let left = dt; left > 0 && screen === "match"; left -= 1 / 90)
      game.tick(Math.min(left, 1 / 90), move);
    if (screen === "match") {
      view(game, dt, opts);
      updateHud();
    }
  }
  requestAnimationFrame(frame);
}
menu();
requestAnimationFrame(frame);
