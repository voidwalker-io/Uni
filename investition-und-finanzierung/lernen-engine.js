/* Lern-Engine: Lektionen und Praxis-Sessions im Stil von Brilliant und simpleclub.
   Inhalte werden in lernen-inhalte.js und lernen-praxis.js über lesson() und praxis() registriert.
   Nutzt zur Laufzeit globale Helfer der Hauptseite: data, save, go, paint, $, fmt, euro, percent, chapters. */
'use strict';
const LESSONS = [];
const PRAXIS = [];
const lesson = def => LESSONS.push({ kind: 'lesson', ...def });
const praxis = def => PRAXIS.push({ kind: 'praxis', ...def });

/* ---------- Hilfsfunktionen ---------- */
const lxTodayKey = (offset = 0) => {
  const d = new Date(Date.now() - offset * 864e5);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const LX_DAILY_GOAL = 60;
function lxStore() {
  data.lx ??= { done: {}, xp: 0, streak: 0, day: null, today: null, todayXp: 0 };
  return data.lx;
}
function lxStreak() {
  const s = lxStore();
  return s.day === lxTodayKey() || s.day === lxTodayKey(1) ? s.streak : 0;
}
function lxTodayXp() {
  const s = lxStore();
  return s.today === lxTodayKey() ? s.todayXp : 0;
}
function lxAddXp(points) {
  const s = lxStore();
  const today = lxTodayKey();
  if (s.today !== today) { s.today = today; s.todayXp = 0; }
  if (s.day !== today) { s.streak = s.day === lxTodayKey(1) ? s.streak + 1 : 1; s.day = today; }
  s.xp += points;
  s.todayXp += points;
  lx.xp += points;
  save();
}
function lxParse(raw) {
  let s = String(raw ?? '').trim().replace(/[€%\s ]/g, '').replace(/^\+/, '').replace('−', '-');
  if (!s) return NaN;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if ((s.match(/\./g) || []).length > 1 || /^-?\d{1,3}\.\d{3}$/.test(s)) s = s.replace(/\./g, '');
  return Number(s);
}
const lxShow = (n, u) => u === '€' ? euro(n) : u === '%' ? percent(n) : fmt(n, Number.isInteger(n) ? 0 : 2) + (u ? ' ' + u : '');
const lxTol = card => card.tol ?? Math.max(0.006, Math.abs(card.a) * 0.002);
const lxEsc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LX_INTERACTIVE = ['mc', 'num', 'order', 'sort'];
const lxFind = id => LESSONS.find(l => l.id === id) || PRAXIS.find(l => l.id === id);
const lxStarsHtml = n => `<span class="lx-stars" aria-label="${n} von 3 Sternen">${[1, 2, 3].map(k => `<span class="${k <= n ? '' : 'off'}">★</span>`).join('')}</span>`;

/* ---------- Spielerzustand ---------- */
let lx = { id: null, i: 0, cs: [], xp: 0, finished: false };
function lxCardState(card) {
  const cs = { sel: [], tries: 0, solved: false, shown: false, revealed: 1, input: '', hint: false, result: null };
  if (card.t === 'widget') cs.w = lxWidgetInit(card);
  if (card.t === 'order') {
    const idx = card.items.map((_, k) => k);
    do { idx.sort(() => Math.random() - .5); } while (idx.length > 1 && idx.every((v, k) => v === k));
    cs.order = idx;
  }
  if (card.t === 'sort') cs.sort = card.items.map(() => null);
  return cs;
}
function lxStart(id) {
  const def = lxFind(id);
  if (!def) return;
  lx = { id, i: 0, cs: def.cards.map(lxCardState), xp: 0, finished: false };
  go('lesson');
}
const lxDef = () => lxFind(lx.id);
const lxCard = () => lxDef().cards[lx.i];
const lxCs = () => lx.cs[lx.i];

/* ---------- Übersichtsseiten ---------- */
function lxTile(def, next) {
  const rec = lxStore().done[def.id];
  return `<button class="lx-tile ${rec ? 'done' : ''} ${next ? 'next' : ''}" data-lx="start:${def.id}">
    <span class="lx-ic" aria-hidden="true">${def.icon || '📘'}${next ? '<span class="lx-badge">NEXT</span>' : ''}</span>
    <span><b>${def.title}</b><small>${def.cards.length} Schritte · ca. ${def.min || 8} Min</small>${rec ? lxStarsHtml(rec.stars) : `<small>${def.sub || ''}</small>`}</span>
  </button>`;
}
function lxHero(title, text, buttonLabel, buttonTarget) {
  const s = lxStore();
  const today = lxTodayXp();
  const goalPct = Math.min(100, today / LX_DAILY_GOAL * 100);
  return `<section class="lx-hero"><div><p class="overline">Interaktiv lernen</p><h1>${title}</h1><p>${text}</p>${buttonTarget ? `<button class="primary" data-lx="start:${buttonTarget}">${buttonLabel}</button>` : ''}</div>
  <div class="lx-stats"><div class="lx-stat"><b>🔥 ${lxStreak()}</b><span>Tage Serie</span></div><div class="lx-stat"><b>⚡ ${s.xp}</b><span>XP gesamt</span></div><div class="lx-stat"><b>${Object.keys(s.done).length}</b><span>von ${LESSONS.length + PRAXIS.length} fertig</span></div>
  <div class="lx-goal"><small>Tagesziel: ${today} / ${LX_DAILY_GOAL} XP</small><div class="progress" role="progressbar" aria-label="Tagesziel" aria-valuenow="${Math.round(goalPct)}"><span style="width:${goalPct}%"></span></div></div></div></section>`;
}
function lessonsPage() {
  const done = lxStore().done;
  const next = LESSONS.find(l => !done[l.id]);
  const byChapter = chapters.map((c, k) => [c, k, LESSONS.filter(l => l.c === k)]).filter(([, , ls]) => ls.length);
  return lxHero('Theorie, die hängen bleibt', 'Kurze Lektionen mit Erklärungen in Alltagssprache, Schiebereglern zum Ausprobieren und Fragen nach jedem Gedanken. Basis sind die VO-Folien von Dr. Grechenig, die Formelsammlung und die Kursbeispiele.', next ? (Object.keys(done).length ? 'Weiterlernen' : 'Erste Lektion starten') : '', next?.id)
    + `<div class="lx-units">${byChapter.map(([c, k, ls]) => `<section class="lx-unit"><h2><span class="chip ${c[1] === 'F' ? 'f' : ''}">${c[1] === 'I' ? 'Investition' : 'Finanzierung'}</span>${c[0]}</h2><p class="muted small">${c[3]} · VO-Folien ${c[2]}</p><div class="lx-row">${ls.map(l => lxTile(l, l === next)).join('')}</div></section>`).join('')}</div>`;
}
function praxisPage() {
  const done = lxStore().done;
  return lxHero('Praxis-Sessions', 'Echte Klausur- und Kursaufgaben, Schritt für Schritt gelöst. Du rechnest jeden Teilschritt selbst, bekommst bei Bedarf Tipps und siehst am Ende den kompletten Lösungsweg.', '', null)
    + `<div class="section lx-row">${PRAXIS.map(p => {
      const rec = done[p.id];
      return `<article class="lx-pcard"><span class="src">${p.src}</span><h3>${p.icon || '🧮'} ${p.title}</h3><p class="small muted" style="margin:0">${p.sub}</p><div class="small">${p.cards.filter(c => LX_INTERACTIVE.includes(c.t)).length} Teilaufgaben · ca. ${p.min || 12} Min ${rec ? ' · ' + lxStarsHtml(rec.stars) : ''}</div><div><button class="${rec ? 'secondary' : 'primary'}" data-lx="start:${p.id}">${rec ? 'Nochmal rechnen' : 'Session starten'}</button></div></article>`;
    }).join('')}</div>`;
}

/* ---------- Kartendarstellung ---------- */
function lxBoxes(card) {
  return (card.f ? `<div class="lx-f">${card.f}</div>` : '')
    + (card.bild ? `<div class="lx-bild"><b>Stell dir vor</b>${card.bild}</div>` : '')
    + (card.merke ? `<div class="lx-merke"><b>Merke</b>${card.merke}</div>` : '')
    + (card.tipp ? `<div class="lx-tipp"><b>Klausurtipp</b>${card.tipp}</div>` : '')
    + (card.falle ? `<div class="lx-falle"><b>Typische Falle</b>${card.falle}</div>` : '');
}
function lxCardBody(card, cs) {
  const head = `${card.k ? `<p class="kicker">${card.k}</p>` : ''}${card.h ? `<h2>${card.h}</h2>` : ''}`;
  const locked = cs.solved || cs.shown;
  switch (card.t) {
    case 'text':
      return head + (card.body || '') + lxBoxes(card);
    case 'summary':
      return head + `<ul>${card.points.map(p => `<li>${p}</li>`).join('')}</ul>` + lxBoxes(card);
    case 'steps':
      return head + (card.body || '') + `<div class="lx-steps">${card.steps.slice(0, cs.revealed).map(([t, b]) => `<div class="lx-step"><b>${t}</b><div>${b}</div></div>`).join('')}</div>` + (cs.revealed >= card.steps.length ? lxBoxes(card) : '');
    case 'mc': {
      const multi = Array.isArray(card.a);
      const right = multi ? card.a : [card.a];
      return head + `<p><strong>${card.q}</strong></p>${multi ? '<p class="small muted">Mehrere Antworten können richtig sein.</p>' : ''}<div class="lx-opts" role="group">${card.o.map((o, k) => {
        const pressed = cs.sel.includes(k);
        const cls = locked ? (right.includes(k) ? 'ok' : pressed ? 'bad' : '') : (cs.result === 'bad' && pressed ? 'bad' : '');
        return `<button type="button" class="lx-opt ${cls}" data-lx="opt:${k}" aria-pressed="${pressed}" ${locked ? 'disabled' : ''}><span class="k">${multi ? (pressed ? '✓' : '') : String.fromCharCode(65 + k)}</span><span>${o}</span></button>`;
      }).join('')}</div>`;
    }
    case 'num':
      return head + `<p>${card.q}</p><div class="lx-num"><input id="lxNum" inputmode="decimal" autocomplete="off" aria-label="Deine Antwort" placeholder="z. B. 1.234,56" value="${lxEsc(cs.input)}" ${locked ? 'disabled' : ''}><span class="unit">${card.u || ''}</span></div>`
        + (cs.hint && card.hint ? `<div class="lx-hint">💡 ${card.hint}</div>` : '');
    case 'widget':
      return head + (card.body || '') + lxWidgetHtml(card, cs) + lxBoxes(card);
    case 'order':
      return head + `<p><strong>${card.q}</strong></p><ol class="lx-order">${cs.order.map((item, pos) => `<li class="${locked ? (item === pos ? 'ok' : 'bad') : ''}"><span>${pos + 1}.</span><span>${card.items[item]}</span>${locked ? '' : `<span class="mv"><button type="button" data-lx="up:${pos}" aria-label="nach oben" ${pos === 0 ? 'disabled' : ''}>▲</button><button type="button" data-lx="down:${pos}" aria-label="nach unten" ${pos === cs.order.length - 1 ? 'disabled' : ''}>▼</button></span>`}</li>`).join('')}</ol>`;
    case 'sort':
      return head + `<p><strong>${card.q}</strong></p><div class="lx-sort">${card.items.map(([txt, right], k) => `<div class="it ${locked ? (cs.sort[k] === right ? 'ok' : 'bad') : ''}"><span>${txt}</span><span class="lx-seg" role="group">${card.cats.map((cat, ci) => `<button type="button" data-lx="cat:${k}:${ci}" aria-pressed="${cs.sort[k] === ci}" ${locked ? 'disabled' : ''}>${cat}</button>`).join('')}</span></div>`).join('')}</div>`;
  }
  return head;
}
function lxFeedback(card, cs) {
  if (!LX_INTERACTIVE.includes(card.t) || !cs.result) return '';
  const solution = card.t === 'num' ? `<p>Richtig ist <strong>${lxShow(card.a, card.u)}</strong>.</p>` : '';
  if (cs.result === 'ok') return `<div class="lx-fb ok" role="status"><strong>${['Stark!', 'Genau!', 'Sitzt!', 'Richtig!'][lx.i % 4]} ${cs.tries === 1 ? '+10 XP' : '+5 XP'}</strong>${card.e ? `<p>${card.e}</p>` : ''}${card.t === 'num' && card.sol ? `<p>${card.sol}</p>` : ''}</div>`;
  if (cs.result === 'shown') return `<div class="lx-fb bad" role="status"><strong>So geht's</strong>${solution}${card.e ? `<p>${card.e}</p>` : ''}${card.sol ? `<p>${card.sol}</p>` : ''}</div>`;
  return `<div class="lx-fb bad" role="status"><strong>Noch nicht ganz.</strong><p>${cs.wrongMsg || (card.t === 'num' ? 'Prüfe deinen Rechenweg und versuche es noch einmal.' : 'Schau dir deine Auswahl noch einmal an.')}</p></div>`;
}
function lxReady(card, cs) {
  if (card.t === 'mc') return cs.sel.length > 0;
  if (card.t === 'num') return Number.isFinite(lxParse(cs.input));
  if (card.t === 'sort') return cs.sort.every(v => v !== null);
  return true;
}
function lxFootHtml() {
  const card = lxCard();
  const cs = lxCs();
  const last = lx.i === lxDef().cards.length - 1;
  const nextLabel = last ? 'Abschließen' : 'Weiter';
  let btns = '';
  if (LX_INTERACTIVE.includes(card.t) && !cs.solved && !cs.shown) {
    if (card.t === 'num' && card.hint && !cs.hint) btns += `<button type="button" class="secondary" data-lx="hint">Tipp</button>`;
    if (cs.tries >= 2) btns += `<button type="button" class="secondary" data-lx="show">Lösung zeigen</button>`;
    btns += `<button type="submit" class="primary" ${lxReady(card, cs) ? '' : 'disabled'}>Prüfen</button>`;
  } else if (card.t === 'steps' && cs.revealed < card.steps.length) {
    btns += `<button type="submit" class="primary">Nächster Schritt</button>`;
  } else if (card.t === 'widget' && card.goal && !cs.solved) {
    btns += `<button type="button" class="secondary" data-lx="skip">Überspringen</button><button type="submit" class="primary" disabled>${nextLabel}</button>`;
  } else {
    btns += `<button type="submit" class="primary">${nextLabel}</button>`;
  }
  return lxFeedback(card, cs) + `<div class="lx-btns">${lx.i > 0 ? `<button type="button" class="secondary" data-lx="back" style="margin-right:auto">Zurück</button>` : ''}${btns}</div>`;
}
function lessonPlayer() {
  const def = lxDef();
  if (!def) return lessonsPage();
  if (lx.finished) return lxDoneHtml(def);
  const pct = lx.i / def.cards.length * 100;
  return `<div class="lx-player"><div class="lx-top"><button type="button" class="x" data-lx="exit" aria-label="Lektion verlassen">✕</button><div class="lx-bar" role="progressbar" aria-label="Fortschritt" aria-valuenow="${Math.round(pct)}"><span style="width:${Math.max(3, pct)}%"></span></div><span class="lx-xp">⚡ ${lx.xp}</span></div>
  ${def.angabe ? `<details class="lx-case" ${lx.i === 0 || def.cards[lx.i].t !== 'text' ? 'open' : ''}><summary>📄 Angabe: ${def.title}</summary>${def.angabe}</details>` : ''}
  <form id="lxForm" novalidate><article class="lx-card" aria-live="polite">${lxCardBody(lxCard(), lxCs())}</article><div class="lx-foot" id="lxFoot">${lxFootHtml()}</div></form></div>`;
}
function lxStars() {
  const def = lxDef();
  const scored = def.cards.map((c, k) => [c, lx.cs[k]]).filter(([c]) => LX_INTERACTIVE.includes(c.t) || (c.t === 'widget' && c.goal));
  if (!scored.length) return 3;
  const points = scored.reduce((sum, [, cs]) => sum + (cs.solved ? (cs.tries <= 1 ? 1 : .6) : 0), 0) / scored.length;
  return points >= .85 ? 3 : points >= .55 ? 2 : 1;
}
function lxDoneHtml(def) {
  const rec = lxStore().done[def.id];
  const nextList = def.kind === 'praxis' ? PRAXIS : LESSONS;
  const next = nextList[nextList.indexOf(def) + 1];
  return `<div class="lx-player"><div class="lx-card lx-done"><div class="big">${rec.stars === 3 ? '🏆' : rec.stars === 2 ? '🎉' : '💪'}</div><h2>${def.kind === 'praxis' ? 'Session' : 'Lektion'} geschafft!</h2>${lxStarsHtml(rec.stars)}<p class="lead" style="margin:auto">${def.title} · +${lx.xp} XP · Serie 🔥 ${lxStreak()}</p>
  ${def.outro ? `<p class="section">${def.outro}</p>` : ''}
  <div class="actions section" style="justify-content:center">${next ? `<button class="primary" data-lx="start:${next.id}">Weiter: ${next.title}</button>` : ''}<button class="secondary" data-lx="start:${def.id}">Wiederholen</button><button class="secondary" data-lx="map">Zur Übersicht</button>${def.c !== undefined ? `<button class="secondary" data-quiz-chapter="${def.c}">Kapitelquiz</button>` : ''}</div></div></div>`;
}

/* ---------- Ablaufsteuerung ---------- */
function lxRender(focusSel) {
  $('#app').innerHTML = lessonPlayer();
  const target = focusSel ? $(focusSel) : null;
  (target || $('#lxNum:not([disabled])') || $('#lxForm .primary:not([disabled])'))?.focus({ preventScroll: true });
}
function lxRenderFoot() {
  const foot = $('#lxFoot');
  if (foot) foot.innerHTML = lxFootHtml();
}
function lxMarkSolved(cs) {
  cs.solved = true;
  cs.result = 'ok';
  lxAddXp(cs.tries <= 1 ? 10 : 5);
}
function lxCheck() {
  const card = lxCard();
  const cs = lxCs();
  if (!lxReady(card, cs)) return;
  cs.tries++;
  let ok = false;
  cs.wrongMsg = null;
  if (card.t === 'mc') {
    const right = Array.isArray(card.a) ? card.a : [card.a];
    ok = cs.sel.length === right.length && right.every(x => cs.sel.includes(x));
    if (!ok && card.w) cs.wrongMsg = cs.sel.map(k => card.w[k]).filter(Boolean).join(' ');
    if (!ok && Array.isArray(card.a) && !cs.wrongMsg) cs.wrongMsg = `Es sind ${right.length} Aussagen richtig.`;
  } else if (card.t === 'num') {
    const v = lxParse(cs.input);
    ok = Math.abs(v - card.a) <= lxTol(card);
    if (!ok && card.w) cs.wrongMsg = card.w(v) || null;
    if (!ok && !cs.wrongMsg && Math.abs(Math.abs(v) - Math.abs(card.a)) <= lxTol(card)) cs.wrongMsg = 'Der Betrag stimmt, aber das Vorzeichen nicht.';
    if (!ok && !cs.wrongMsg && card.a !== 0 && Math.abs(v / card.a - 100) < .5) cs.wrongMsg = 'Fast: Gib Prozentwerte als Zahl ein, z. B. 7,84 für 7,84 %.';
    if (!ok && !cs.wrongMsg && card.a !== 0 && Math.abs(v * 100 / card.a - 1) < .01) cs.wrongMsg = 'Fast: Gib den Prozentwert ein, also z. B. 7,84 statt 0,0784.';
  } else if (card.t === 'order') {
    ok = cs.order.every((item, pos) => item === pos);
  } else if (card.t === 'sort') {
    ok = cs.sort.every((v, k) => v === card.items[k][1]);
    if (!ok) cs.wrongMsg = `${cs.sort.filter((v, k) => v !== card.items[k][1]).length} Zuordnung(en) passen noch nicht.`;
  }
  if (ok) lxMarkSolved(cs);
  else cs.result = 'bad';
  lxRender();
}
function lxNext() {
  const card = lxCard();
  const cs = lxCs();
  if (card.t === 'steps' && cs.revealed < card.steps.length) { cs.revealed++; lxRender(); return; }
  if (LX_INTERACTIVE.includes(card.t) && !cs.solved && !cs.shown) { lxCheck(); return; }
  if (card.t === 'widget' && card.goal && !cs.solved) return;
  if (lx.i < lxDef().cards.length - 1) { lx.i++; lxRender(); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
  lxFinish();
}
function lxFinish() {
  const def = lxDef();
  const stars = lxStars();
  lxAddXp(def.kind === 'praxis' ? 30 : 20);
  const store = lxStore();
  const prev = store.done[def.id];
  store.done[def.id] = { stars: Math.max(stars, prev?.stars || 0), at: lxTodayKey() };
  if (def.kind === 'lesson' && def.c !== undefined && LESSONS.filter(l => l.c === def.c).every(l => store.done[l.id]) && !data.read.includes(def.c)) data.read.push(def.c);
  save();
  lx.finished = true;
  lxRender();
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function lxAction(action) {
  const [cmd, a, b] = action.split(':');
  const card = lx.id ? lxCard() : null;
  const cs = lx.id ? lxCs() : null;
  switch (cmd) {
    case 'start': lxStart(a); return;
    case 'map': go(lxDef()?.kind === 'praxis' ? 'praxis' : 'lessons'); return;
    case 'exit':
      if (lx.i === 0 || lx.finished || window.confirm('Lektion verlassen? Dein Fortschritt in dieser Lektion geht verloren.')) go(lxDef()?.kind === 'praxis' ? 'praxis' : 'lessons');
      return;
    case 'back': if (lx.i > 0) { lx.i--; lxRender(); } return;
    case 'opt': {
      if (cs.solved || cs.shown) return;
      const k = Number(a);
      if (Array.isArray(card.a)) cs.sel = cs.sel.includes(k) ? cs.sel.filter(x => x !== k) : [...cs.sel, k];
      else cs.sel = [k];
      cs.result = null;
      lxRender(`[data-lx="opt:${k}"]`);
      return;
    }
    case 'hint': cs.hint = true; lxRender(); return;
    case 'show': cs.shown = true; cs.result = 'shown'; if (card.t === 'num') cs.input = fmt(card.a, 2); if (card.t === 'order') cs.order = card.items.map((_, k) => k); if (card.t === 'sort') cs.sort = card.items.map(x => x[1]); if (card.t === 'mc') cs.sel = Array.isArray(card.a) ? [...card.a] : [card.a]; lxRender(); return;
    case 'skip': cs.solved = false; cs.shown = true; lx.i < lxDef().cards.length - 1 ? (lx.i++, lxRender()) : lxFinish(); return;
    case 'up': case 'down': {
      const p = Number(a);
      const q = cmd === 'up' ? p - 1 : p + 1;
      [cs.order[p], cs.order[q]] = [cs.order[q], cs.order[p]];
      cs.result = null;
      lxRender(`[data-lx="${cmd}:${q}"]`);
      return;
    }
    case 'cat': cs.sort[Number(a)] = Number(b); cs.result = null; lxRender(`[data-lx="cat:${a}:${b}"]`); return;
    case 'seg': cs.w[a] = isNaN(Number(b)) ? b : Number(b); lxWidgetUpdate(card, cs); document.querySelectorAll(`[data-lx^="seg:${a}:"]`).forEach(el => el.setAttribute('aria-pressed', el.dataset.lx === action)); return;
  }
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-lx]');
  if (!el || !$('#app').contains(el)) return;
  e.preventDefault();
  lxAction(el.dataset.lx);
});
document.addEventListener('submit', e => {
  if (e.target.id !== 'lxForm') return;
  e.preventDefault();
  lxNext();
});
document.addEventListener('input', e => {
  if (e.target.id === 'lxNum') {
    const cs = lxCs();
    cs.input = e.target.value;
    if (cs.result === 'bad') cs.result = null;
    lxRenderFoot();
    return;
  }
  const key = e.target.dataset?.lxw;
  if (key) {
    const cs = lxCs();
    cs.w[key] = Number(e.target.value);
    lxWidgetUpdate(lxCard(), cs);
  }
});

/* ---------- Widgets ---------- */
const WIDGETS = {};
const widget = (name, def) => { WIDGETS[name] = def; };
function lxWidgetInit(card) {
  const w = WIDGETS[card.w];
  const state = {};
  w.ctrls(card.p || {}).forEach(c => { state[c.k] = c.v; });
  return { ...state, ...(card.init || {}) };
}
function lxCtrlValue(c, v) { return c.fmt ? c.fmt(v) : fmt(v, c.d ?? 0) + (c.u ? ' ' + c.u : ''); }
function lxGoalHtml(card, cs) {
  if (!card.goal) return '';
  const met = card.goal.test(cs.w);
  return `<div class="lx-goalbox ${met ? 'met' : ''}" id="lxGoal">${met ? '✅' : '🎯'} ${card.goal.text}</div>`;
}
function lxWidgetHtml(card, cs) {
  const w = WIDGETS[card.w];
  const p = card.p || {};
  const ctrls = w.ctrls(p).map(c => c.opts
    ? `<div class="lx-ctrl"><label>${c.l}</label><span class="lx-seg" role="group" aria-label="${c.l}">${c.opts.map(([v, l]) => `<button type="button" data-lx="seg:${c.k}:${v}" aria-pressed="${cs.w[c.k] === v}">${l}</button>`).join('')}</span></div>`
    : `<div class="lx-ctrl"><label for="w_${c.k}">${c.l}<output id="o_${c.k}">${lxCtrlValue(c, cs.w[c.k])}</output></label><input type="range" id="w_${c.k}" data-lxw="${c.k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${cs.w[c.k]}"></div>`).join('');
  return `<div class="lx-w"><div id="lxWOut">${w.draw(cs.w, p)}</div><div class="lx-ctrls">${ctrls}</div>${lxGoalHtml(card, cs)}</div>`;
}
function lxWidgetUpdate(card, cs) {
  const w = WIDGETS[card.w];
  const p = card.p || {};
  $('#lxWOut').innerHTML = w.draw(cs.w, p);
  w.ctrls(p).forEach(c => { const o = $('#o_' + c.k); if (o) o.textContent = lxCtrlValue(c, cs.w[c.k]); });
  if (card.goal) {
    const met = card.goal.test(cs.w);
    const box = $('#lxGoal');
    if (box) { box.className = 'lx-goalbox' + (met ? ' met' : ''); box.innerHTML = `${met ? '✅' : '🎯'} ${card.goal.text}`; }
    if (met && !cs.solved) { cs.tries = 1; lxMarkSolved(cs); cs.result = null; lxRenderFoot(); const xp = $('.lx-xp'); if (xp) xp.textContent = '⚡ ' + lx.xp; }
  }
}
const C = { green: '#00694f', lime: '#8fcf3c', amber: '#f0a030', orange: '#d0621b', blue: '#2f6fb0', grid: '#dbe6e0', text: '#4c625b', ink: '#172e2a' };
const read = items => `<div class="lx-read">${items.map(([l, v, hi]) => `<div class="${hi ? 'hi' : ''}"><small>${l}</small><b>${v}</b></div>`).join('')}</div>`;
const svgOpen = (w, h, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" font-family="Inter,Helvetica Neue,Arial,sans-serif" font-size="12">`;
const kEuro = v => Math.abs(v) >= 1000 ? fmt(v / 1000, Math.abs(v) >= 100000 ? 0 : 1) + ' T€' : fmt(v, 0) + ' €';

// 1) Zeitwert des Geldes: Auf- und Abzinsen
widget('zeitwert', {
  ctrls: () => [
    { k: 'mode', l: 'Richtung', opts: [['ab', 'Abzinsen → Barwert'], ['auf', 'Aufzinsen → Endwert']], v: 'ab' },
    { k: 'K', l: 'Betrag', min: 1000, max: 20000, step: 500, v: 10000, u: '€' },
    { k: 'i', l: 'Zinssatz i', min: 0, max: 15, step: .5, v: 5, d: 1, u: '%' },
    { k: 'n', l: 'Jahre n', min: 1, max: 15, step: 1, v: 3 }
  ],
  draw(s) {
    const q = 1 + s.i / 100, n = s.n, W = 620, H = 250, x0 = 40, x1 = W - 20, base = 200;
    const vals = Array.from({ length: n + 1 }, (_, t) => s.mode === 'ab' ? s.K / q ** (n - t) : s.K * q ** t);
    const max = Math.max(...vals), bw = Math.min(40, (x1 - x0) / (n + 1) * .6);
    const X = t => x0 + t / n * (x1 - x0 - bw);
    let g = svgOpen(W, H, 'Zeitstrahl mit Werten einer Zahlung zu jedem Zeitpunkt') + `<line x1="${x0 - 10}" y1="${base}" x2="${x1}" y2="${base}" stroke="${C.ink}"/>`;
    vals.forEach((v, t) => {
      const h = v / max * 165, key = s.mode === 'ab' ? t === 0 || t === n : t === 0 || t === n;
      const fill = (s.mode === 'ab' ? t === 0 : t === n) ? C.green : key ? C.lime : '#cfe3d8';
      g += `<rect x="${X(t)}" y="${base - h}" width="${bw}" height="${h}" rx="5" fill="${fill}"/><text x="${X(t) + bw / 2}" y="${base + 17}" text-anchor="middle" fill="${C.text}">t=${t}</text>`;
      if (key) g += `<text x="${X(t) + bw / 2}" y="${base - h - 6}" text-anchor="middle" font-weight="700" fill="${C.ink}">${kEuro(v)}</text>`;
    });
    g += `<text x="${W / 2}" y="${H - 4}" text-anchor="middle" fill="${C.text}">${s.mode === 'ab' ? '← jedes Jahr zurück: ÷ (1 + i)' : 'jedes Jahr weiter: × (1 + i) →'}</text></svg>`;
    const f = q ** n;
    return g + (s.mode === 'ab'
      ? read([['Abzinsungsfaktor (1+i)⁻ⁿ', fmt(1 / f, 4)], ['Barwert heute', euro(s.K / f), true], ['Wertverlust durch Warten', euro(s.K - s.K / f)]])
      : read([['Aufzinsungsfaktor (1+i)ⁿ', fmt(f, 4)], ['Endwert in t=' + n, euro(s.K * f), true], ['davon Zinseszins', euro(s.K * f - s.K * (1 + n * s.i / 100))]]));
  }
});

// 2) Unterjährige Verzinsung
const LX_M = [1, 2, 4, 12, 52, 365];
const LX_MN = ['jährlich', 'halbjährlich', 'quartalsweise', 'monatlich', 'wöchentlich', 'täglich'];
widget('unterjaehrig', {
  ctrls: () => [
    { k: 'j', l: 'Nominalzins p. a.', min: 1, max: 20, step: .5, v: 6, d: 1, u: '%' },
    { k: 'm', l: 'Zinsgutschriften pro Jahr', min: 0, max: 5, step: 1, v: 3, fmt: v => LX_M[v] + '× (' + LX_MN[v] + ')' }
  ],
  draw(s) {
    const m = LX_M[s.m], j = s.j / 100, eff = (1 + j / m) ** m - 1, W = 620, H = 230, x0 = 50, x1 = W - 20, y0 = 190, y1 = 30;
    const top = 100 * (1 + Math.max(eff, j) * 1.08);
    const Y = v => y0 - (v - 100) / (top - 100) * (y0 - y1);
    const X = t => x0 + t * (x1 - x0);
    let path = `M${X(0)} ${Y(100)}`, v = 100;
    const steps = Math.min(m, 365);
    for (let k = 1; k <= steps; k++) { path += `H${X(k / steps)}`; v *= 1 + j / m; path += `V${Y(v)}`; }
    let g = svgOpen(W, H, 'Kapitalentwicklung von 100 Euro im Jahresverlauf') + `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${C.ink}"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1 - 10}" stroke="${C.ink}"/>`;
    g += `<line x1="${X(0)}" y1="${Y(100)}" x2="${X(1)}" y2="${Y(100 * (1 + j))}" stroke="${C.amber}" stroke-width="2" stroke-dasharray="6 5"/><path d="${path}" fill="none" stroke="${C.green}" stroke-width="3"/>`;
    g += `<text x="${X(1) - 4}" y="${Y(100 * (1 + j)) + 16}" text-anchor="end" fill="${C.orange}">nominal: ${fmt(100 * (1 + j))} €</text><text x="${X(1) - 4}" y="${Y(v) - 8}" text-anchor="end" font-weight="700" fill="${C.green}">tatsächlich: ${fmt(v)} €</text>`;
    g += `<text x="${x0}" y="${y0 + 18}" fill="${C.text}">Jahresbeginn</text><text x="${x1}" y="${y0 + 18}" text-anchor="end" fill="${C.text}">Jahresende</text><text x="${x0 - 6}" y="${Y(100) + 4}" text-anchor="end" fill="${C.text}">100</text></svg>`;
    return g + read([['Periodenzins j/m', percent(j / m * 100)], ['Effektiver Jahreszins', percent(eff * 100), true], ['Mehr als nominal', fmt((eff - j) * 100, 3) + ' %-Pkt.']]);
  }
});

// 3) Renten: nachschüssig vs. vorschüssig
widget('rente', {
  ctrls: () => [
    { k: 'typ', l: 'Zahlungszeitpunkt', opts: [['nach', 'nachschüssig (Ende)'], ['vor', 'vorschüssig (Anfang)']], v: 'nach' },
    { k: 'R', l: 'Rate R', min: 100, max: 5000, step: 100, v: 1000, u: '€' },
    { k: 'i', l: 'Zinssatz i', min: 0, max: 15, step: .5, v: 6, d: 1, u: '%' },
    { k: 'n', l: 'Anzahl Raten n', min: 1, max: 12, step: 1, v: 5 }
  ],
  draw(s) {
    const q = 1 + s.i / 100, n = s.n, W = 620, H = 240, x0 = 40, x1 = W - 20, base = 190, off = s.typ === 'vor' ? 0 : 1;
    const span = n, bw = Math.min(34, (x1 - x0) / (span + 1) * .55), X = t => x0 + t / span * (x1 - x0 - bw);
    let g = svgOpen(W, H, 'Zeitstrahl einer Rente mit Barwertanteilen') + `<line x1="${x0 - 10}" y1="${base}" x2="${x1}" y2="${base}" stroke="${C.ink}"/>`;
    let bw0 = 0;
    for (let t = 0; t <= span; t++) g += `<text x="${X(t) + bw / 2}" y="${base + 17}" text-anchor="middle" fill="${C.text}">${t}</text>`;
    for (let k = 0; k < n; k++) {
      const t = k + off, pv = s.R / q ** t; bw0 += pv;
      const h = 140, hp = pv / s.R * h;
      g += `<rect x="${X(t)}" y="${base - h}" width="${bw}" height="${h}" rx="5" fill="none" stroke="${C.lime}" stroke-width="2"/><rect x="${X(t)}" y="${base - hp}" width="${bw}" height="${hp}" rx="5" fill="${C.green}" opacity=".85"/>`;
    }
    g += `<text x="${x0}" y="22" fill="${C.text}">Umrandet: Rate R · gefüllt: ihr Barwert in t=0</text></svg>`;
    const rbf = s.i === 0 ? n : (1 - q ** -n) / (s.i / 100);
    const ew = bw0 * q ** n;
    return g + read([['Rentenbarwertfaktor' + (s.typ === 'vor' ? ' × q' : ''), fmt(s.typ === 'vor' ? rbf * q : rbf, 4)], ['Barwert in t=0', euro(bw0), true], ['Endwert in t=' + n, euro(ew)]]);
  }
});

// 4) Kostenvergleich und kritische Menge
widget('kosten', {
  ctrls: p => [{ k: 'x', l: 'Menge x (Stück/Jahr)', min: 0, max: p.xmax, step: p.xmax / 100, v: p.xstart ?? p.xmax / 4 }],
  draw(s, p) {
    const KA = x => p.fA + p.vA * x, KB = x => p.fB + p.vB * x, W = 620, H = 250, x0 = 60, x1 = W - 20, y0 = 205, y1 = 20;
    const ymax = Math.max(KA(p.xmax), KB(p.xmax)) * 1.05, X = x => x0 + x / p.xmax * (x1 - x0), Y = v => y0 - v / ymax * (y0 - y1);
    const xk = p.vA !== p.vB ? (p.fB - p.fA) / (p.vA - p.vB) : null;
    let g = svgOpen(W, H, 'Kostengeraden zweier Anlagen') + `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${C.ink}"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="${C.ink}"/>`;
    for (let k = 1; k <= 4; k++) { const v = ymax / 4 * k; g += `<line x1="${x0}" x2="${x1}" y1="${Y(v)}" y2="${Y(v)}" stroke="${C.grid}"/><text x="${x0 - 6}" y="${Y(v) + 4}" text-anchor="end" fill="${C.text}">${kEuro(v)}</text>`; }
    g += `<line x1="${X(0)}" y1="${Y(KA(0))}" x2="${X(p.xmax)}" y2="${Y(KA(p.xmax))}" stroke="${C.blue}" stroke-width="3"/><line x1="${X(0)}" y1="${Y(KB(0))}" x2="${X(p.xmax)}" y2="${Y(KB(p.xmax))}" stroke="${C.orange}" stroke-width="3"/>`;
    g += `<text x="${X(p.xmax) - 4}" y="${Y(KA(p.xmax)) - 8}" text-anchor="end" fill="${C.blue}" font-weight="700">${p.nA || 'A'}</text><text x="${X(p.xmax) - 4}" y="${Y(KB(p.xmax)) + 18}" text-anchor="end" fill="${C.orange}" font-weight="700">${p.nB || 'B'}</text>`;
    if (xk !== null && xk > 0 && xk < p.xmax) g += `<circle cx="${X(xk)}" cy="${Y(KA(xk))}" r="6" fill="#fff" stroke="${C.ink}" stroke-width="2"/><text x="${X(xk)}" y="${Y(KA(xk)) - 12}" text-anchor="middle" font-weight="700" fill="${C.ink}">x* = ${fmt(xk, 0)}</text>`;
    g += `<line x1="${X(s.x)}" x2="${X(s.x)}" y1="${y0}" y2="${y1}" stroke="${C.green}" stroke-dasharray="4 4"/><circle cx="${X(s.x)}" cy="${Y(KA(s.x))}" r="5" fill="${C.blue}"/><circle cx="${X(s.x)}" cy="${Y(KB(s.x))}" r="5" fill="${C.orange}"/></svg>`;
    const a = KA(s.x), b = KB(s.x);
    return g + read([[`Kosten ${p.nA || 'A'}`, euro(a), a < b], [`Kosten ${p.nB || 'B'}`, euro(b), b < a], ['Günstiger', Math.abs(a - b) < .01 ? 'gleich teuer' : a < b ? (p.nA || 'A') : (p.nB || 'B')], ['Kritische Menge', xk === null ? '–' : fmt(xk, 0) + ' Stk.']]);
  }
});

// 5) Kumulierte Amortisation
widget('amort', {
  ctrls: p => [{ k: 'AW', l: 'Anschaffungsauszahlung', min: p.awMin, max: p.awMax, step: 5000, v: p.aw, u: '€' }],
  draw(s, p) {
    const W = 620, H = 250, x0 = 60, x1 = W - 20, y0 = 205, y1 = 20, n = p.R.length;
    const cum = p.R.reduce((a, r) => [...a, (a.at(-1) || 0) + r], []);
    const ymax = Math.max(cum.at(-1), s.AW) * 1.08, Y = v => y0 - v / ymax * (y0 - y1), bw = (x1 - x0) / n * .6, X = t => x0 + (t + .2) * (x1 - x0) / n;
    let g = svgOpen(W, H, 'Kumulierte Rückflüsse und Anschaffungsauszahlung') + `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${C.ink}"/>`;
    let amort = null;
    cum.forEach((v, t) => {
      const prev = cum[t - 1] || 0;
      if (amort === null && v >= s.AW) amort = t + (s.AW - prev) / p.R[t];
      g += `<rect x="${X(t)}" y="${Y(v)}" width="${bw}" height="${y0 - Y(v)}" rx="5" fill="${v >= s.AW ? C.green : '#a9cdb9'}"/><text x="${X(t) + bw / 2}" y="${y0 + 17}" text-anchor="middle" fill="${C.text}">Jahr ${t + 1}</text><text x="${X(t) + bw / 2}" y="${Y(v) - 6}" text-anchor="middle" fill="${C.ink}">${kEuro(v)}</text>`;
    });
    g += `<line x1="${x0}" x2="${x1}" y1="${Y(s.AW)}" y2="${Y(s.AW)}" stroke="${C.orange}" stroke-width="2.5" stroke-dasharray="7 5"/><text x="${x0 + 4}" y="${Y(s.AW) - 6}" fill="${C.orange}" font-weight="700">Anschaffung ${kEuro(s.AW)}</text></svg>`;
    return g + read([['Rückflüsse je Jahr', p.R.map(kEuro).join(' · ')], ['Amortisationsdauer', amort === null ? 'nicht innerhalb von ' + n + ' Jahren' : fmt(amort, 2) + ' Jahre', true]]);
  }
});

// 6) Kapitalwertfunktion und interner Zinsfuß
const lxNpv = (cf, i) => cf.reduce((a, x, t) => a + x / (1 + i) ** t, 0);
function lxIrr(cf) {
  let lo = -0.9, hi = 1;
  if (lxNpv(cf, lo) * lxNpv(cf, hi) > 0) return null;
  for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; lxNpv(cf, lo) * lxNpv(cf, m) <= 0 ? hi = m : lo = m; }
  return (lo + hi) / 2;
}
widget('kw', {
  ctrls: p => [{ k: 'i', l: 'Kalkulationszinssatz i', min: 0, max: p.imax || 25, step: .25, v: p.i ?? 8, d: 2, u: '%' }],
  draw(s, p) {
    const cf = p.cf, W = 620, H = 260, x0 = 64, x1 = W - 20, y0 = 230, y1 = 18, imax = (p.imax || 25) / 100;
    const pts = Array.from({ length: 101 }, (_, k) => [k / 100 * imax, lxNpv(cf, k / 100 * imax)]);
    const vmax = Math.max(...pts.map(v => v[1]), 1), vmin = Math.min(...pts.map(v => v[1]), -1);
    const X = i => x0 + i / imax * (x1 - x0), Y = v => y1 + (vmax - v) / (vmax - vmin) * (y0 - y1);
    let g = svgOpen(W, H, 'Kapitalwertfunktion in Abhängigkeit vom Zinssatz') + `<line x1="${x0}" x2="${x1}" y1="${Y(0)}" y2="${Y(0)}" stroke="${C.ink}"/><line x1="${x0}" x2="${x0}" y1="${y1}" y2="${y0}" stroke="${C.ink}"/>`;
    for (let k = 0; k <= 5; k++) { const i = imax / 5 * k; g += `<text x="${X(i)}" y="${Math.min(y0, Y(0) + 16)}" text-anchor="middle" fill="${C.text}">${fmt(i * 100, 0)} %</text>`; }
    g += `<text x="${x0 - 6}" y="${Y(vmax) + 4}" text-anchor="end" fill="${C.text}">${kEuro(vmax)}</text><text x="${x0 - 6}" y="${Y(vmin) + 4}" text-anchor="end" fill="${C.text}">${kEuro(vmin)}</text>`;
    g += `<path d="${pts.map(([i, v], k) => (k ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join('')}" fill="none" stroke="${C.green}" stroke-width="3"/>`;
    const irr = lxIrr(cf);
    if (irr !== null && irr >= 0 && irr <= imax) g += `<circle cx="${X(irr)}" cy="${Y(0)}" r="6" fill="${C.amber}"/><text x="${X(irr)}" y="${Y(0) - 12}" text-anchor="middle" font-weight="700" fill="${C.orange}">IZF ${fmt(irr * 100)} %</text>`;
    const kw = lxNpv(cf, s.i / 100);
    g += `<circle cx="${X(s.i / 100)}" cy="${Y(kw)}" r="7" fill="${kw >= 0 ? C.green : C.orange}" stroke="#fff" stroke-width="2"/></svg>`;
    const n = cf.length - 1, ann = s.i === 0 ? kw / n : kw * (s.i / 100) / (1 - (1 + s.i / 100) ** -n);
    return g + `<table class="lx-tbl"><tr><th>t</th>${cf.map((_, t) => `<th>${t}</th>`).join('')}</tr><tr><td>Zahlung</td>${cf.map(x => `<td>${kEuro(x)}</td>`).join('')}</tr><tr><td>Barwert</td>${cf.map((x, t) => `<td>${kEuro(x / (1 + s.i / 100) ** t)}</td>`).join('')}</tr></table>`
      + read([['Kapitalwert', euro(kw), true], ['Annuität', euro(ann)], ['Interner Zinsfuß', irr === null ? '–' : percent(irr * 100)], ['Urteil', kw > 0.005 ? 'vorteilhaft' : kw < -0.005 ? 'nicht vorteilhaft' : 'genau Mindestverzinsung']]);
  }
});

// 7) Leverage-Effekt
widget('leverage', {
  ctrls: () => [
    { k: 'r', l: 'Gesamtkapitalrentabilität r_GK', min: 0, max: 20, step: .5, v: 12, d: 1, u: '%' },
    { k: 'f', l: 'Fremdkapitalzins i_FK', min: 1, max: 15, step: .5, v: 8, d: 1, u: '%' },
    { k: 'v', l: 'Verschuldungsgrad FK/EK', min: 0, max: 4, step: .1, v: 1.5, d: 1 }
  ],
  draw(s) {
    const W = 620, H = 250, x0 = 60, x1 = W - 20, y0 = 215, y1 = 20, re = v => s.r + (s.r - s.f) * v;
    const lo = Math.min(0, re(4), s.r) - 2, hi = Math.max(re(4), s.r, 10) + 2;
    const X = v => x0 + v / 4 * (x1 - x0), Y = v => y1 + (hi - v) / (hi - lo) * (y0 - y1);
    const pos = s.r > s.f, col = pos ? C.green : s.r < s.f ? C.orange : C.text;
    let g = svgOpen(W, H, 'Eigenkapitalrendite in Abhängigkeit vom Verschuldungsgrad') + `<line x1="${x0}" x2="${x1}" y1="${Y(0)}" y2="${Y(0)}" stroke="${C.ink}"/><line x1="${x0}" x2="${x0}" y1="${y1}" y2="${y0}" stroke="${C.ink}"/>`;
    for (let v = 0; v <= 4; v++) g += `<text x="${X(v)}" y="${y0 + 16}" text-anchor="middle" fill="${C.text}">${v}</text>`;
    g += `<text x="${x1}" y="${y0 + 32}" text-anchor="end" fill="${C.text}">FK/EK →</text>`;
    g += `<line x1="${X(0)}" x2="${X(4)}" y1="${Y(s.r)}" y2="${Y(s.r)}" stroke="${C.blue}" stroke-dasharray="6 5" stroke-width="2"/><text x="${X(4) - 4}" y="${Y(s.r) - 6}" text-anchor="end" fill="${C.blue}">r_GK</text>`;
    g += `<line x1="${X(0)}" x2="${X(4)}" y1="${Y(re(0))}" y2="${Y(re(4))}" stroke="${col}" stroke-width="3.5"/><text x="${X(4) - 4}" y="${Y(re(4)) + (pos ? -8 : 18)}" text-anchor="end" font-weight="700" fill="${col}">r_EK</text>`;
    g += `<circle cx="${X(s.v)}" cy="${Y(re(s.v))}" r="7" fill="${col}" stroke="#fff" stroke-width="2"/><text x="${X(s.v)}" y="${Y(re(s.v)) - 13}" text-anchor="middle" font-weight="700" fill="${C.ink}">${percent(re(s.v))}</text></svg>`;
    return g + read([['Zinsspanne r_GK − i_FK', fmt(s.r - s.f, 1) + ' %-Pkt.'], ['Hebel (r_GK − i_FK)·FK/EK', fmt((s.r - s.f) * s.v, 2) + ' %-Pkt.'], ['Eigenkapitalrendite', percent(re(s.v)), true], ['Leverage', pos ? 'positiv' : s.r < s.f ? 'negativ (Leverage-Risiko)' : 'neutral']]);
  }
});

// 8) Tilgungspläne
function lxPlan(K, i, n, typ, free = 0) {
  const rows = []; let S = K;
  const tn = n - free, A = i === 0 ? K / tn : K * i / (1 - (1 + i) ** -tn);
  for (let t = 1; t <= n; t++) {
    const z = S * i; let tl = 0;
    if (t > free) tl = typ === 'ann' ? A - z : typ === 'rat' ? K / tn : t === n ? K : 0;
    rows.push({ t, S, z, tl, r: z + tl, E: S - tl }); S -= tl;
  }
  return rows;
}
widget('tilgung', {
  ctrls: () => [
    { k: 'typ', l: 'Darlehensform', opts: [['ann', 'Annuität'], ['rat', 'Raten'], ['fest', 'Fest']], v: 'ann' },
    { k: 'i', l: 'Zinssatz', min: 1, max: 12, step: .5, v: 6, d: 1, u: '%' },
    { k: 'n', l: 'Laufzeit (Jahre)', min: 2, max: 10, step: 1, v: 5 },
    { k: 'free', l: 'tilgungsfreie Jahre', min: 0, max: 3, step: 1, v: 0 }
  ],
  draw(s, p) {
    const K = p.K || 100000, free = Math.min(s.free, s.n - 1), rows = lxPlan(K, s.i / 100, s.n, s.typ, free);
    const W = 620, H = 240, x0 = 60, x1 = W - 20, y0 = 200, y1 = 18, max = Math.max(...rows.map(r => r.r)) * 1.1, bw = (x1 - x0) / s.n * .6;
    const X = t => x0 + (t - 1 + .2) * (x1 - x0) / s.n, Y = v => y0 - v / max * (y0 - y1);
    let g = svgOpen(W, H, 'Zins- und Tilgungsanteile je Jahr') + `<line x1="${x0}" x2="${x1}" y1="${y0}" y2="${y0}" stroke="${C.ink}"/>`;
    rows.forEach(r => {
      g += `<rect x="${X(r.t)}" y="${Y(r.tl)}" width="${bw}" height="${y0 - Y(r.tl)}" fill="${C.green}" rx="3"/><rect x="${X(r.t)}" y="${Y(r.tl + r.z)}" width="${bw}" height="${y0 - Y(r.z)}" fill="${C.amber}" rx="3"/><text x="${X(r.t) + bw / 2}" y="${y0 + 16}" text-anchor="middle" fill="${C.text}">${r.t}</text><text x="${X(r.t) + bw / 2}" y="${Y(r.r) - 5}" text-anchor="middle" fill="${C.ink}" font-size="11">${kEuro(r.r)}</text>`;
    });
    g += `<rect x="${x0}" y="4" width="12" height="12" fill="${C.amber}"/><text x="${x0 + 17}" y="14" fill="${C.text}">Zinsen</text><rect x="${x0 + 80}" y="4" width="12" height="12" fill="${C.green}"/><text x="${x0 + 97}" y="14" fill="${C.text}">Tilgung</text></svg>`;
    const zs = rows.reduce((a, r) => a + r.z, 0);
    return g + `<table class="lx-tbl"><tr><th>Jahr</th><th>Schuld Anfang</th><th>Zinsen</th><th>Tilgung</th><th>Rate</th><th>Restschuld</th></tr>${rows.map(r => `<tr><td>${r.t}</td><td>${euro(r.S)}</td><td>${euro(r.z)}</td><td>${euro(r.tl)}</td><td>${euro(r.r)}</td><td>${euro(Math.abs(r.E) < .005 ? 0 : r.E)}</td></tr>`).join('')}</table>` + read([['Summe Zinsen', euro(zs), true], ['Summe Zahlungen', euro(zs + K)]]);
  }
});

// 9) Bezugsrecht und Mittelkurs
widget('bezug', {
  ctrls: () => [
    { k: 'a', l: 'Bezugsverhältnis a : 1', min: 1, max: 10, step: 1, v: 5, fmt: v => v + ' : 1' },
    { k: 'alt', l: 'Kurs Altaktie', min: 50, max: 200, step: 1, v: 120, u: '€' },
    { k: 'neu', l: 'Ausgabekurs junge Aktie', min: 20, max: 200, step: 1, v: 90, u: '€' }
  ],
  draw(s) {
    const neu = Math.min(s.neu, s.alt), M = (s.a * s.alt + neu) / (s.a + 1), B = s.alt - M;
    const W = 620, H = 200, x0 = 40, x1 = W - 40, lo = Math.max(0, neu - 20), hi = s.alt + 20, X = v => x0 + (v - lo) / (hi - lo) * (x1 - x0);
    let g = svgOpen(W, H, 'Mittelkurs als gewichteter Durchschnitt') + `<line x1="${x0}" x2="${x1}" y1="140" y2="140" stroke="${C.ink}" stroke-width="2"/>`;
    for (let k = 0; k < s.a; k++) g += `<circle cx="${X(s.alt)}" cy="${120 - k * 11}" r="9" fill="${C.blue}" opacity=".85"/>`;
    g += `<circle cx="${X(neu)}" cy="120" r="9" fill="${C.amber}"/>`;
    g += `<polygon points="${X(M) - 10},158 ${X(M) + 10},158 ${X(M)},142" fill="${C.green}"/><text x="${X(M)}" y="178" text-anchor="middle" font-weight="700" fill="${C.green}">M = ${euro(M)}</text>`;
    g += `<text x="${X(s.alt)}" y="${120 - s.a * 11 - 4}" text-anchor="middle" fill="${C.blue}">${s.a} alte à ${euro(s.alt)}</text><text x="${X(neu)}" y="104" text-anchor="middle" fill="${C.orange}">1 junge à ${euro(neu)}</text></svg>`;
    return g + read([['Mittelkurs M', euro(M), true], ['Wert eines Bezugsrechts B', euro(B), true], [`Vermögen vorher (${s.a} Altaktien)`, euro(s.a * s.alt)], ['Nachher: Aktien − Zuzahlung', euro((s.a + 1) * M - neu)]]);
  }
});

// 10) Skonto als Kredit
widget('skonto', {
  ctrls: () => [
    { k: 'sk', l: 'Skontosatz', min: .5, max: 5, step: .5, v: 2, d: 1, u: '%' },
    { k: 'f', l: 'Skontofrist (Tage)', min: 5, max: 20, step: 1, v: 10 },
    { k: 'z', l: 'Zahlungsziel (Tage)', min: 20, max: 90, step: 1, v: 30 },
    { k: 'b', l: 'Kontokorrentzins p. a.', min: 2, max: 20, step: .5, v: 9, d: 1, u: '%' }
  ],
  draw(s) {
    const z = Math.max(s.z, s.f + 1), d = z - s.f, approx = s.sk * 360 / d, exact = s.sk / (100 - s.sk) * 360 / d * 100;
    const W = 620, H = 120, x0 = 30, x1 = W - 30, X = t => x0 + t / z * (x1 - x0);
    let g = svgOpen(W, H, 'Zeitstrahl Skontofrist und Zahlungsziel') + `<rect x="${X(0)}" y="40" width="${X(s.f) - X(0)}" height="30" fill="${C.lime}" rx="6"/><rect x="${X(s.f)}" y="40" width="${X(z) - X(s.f)}" height="30" fill="${C.amber}" rx="6"/>`;
    g += `<text x="${(X(0) + X(s.f)) / 2}" y="60" text-anchor="middle" font-weight="700" fill="${C.ink}">Skonto</text><text x="${(X(s.f) + X(z)) / 2}" y="60" text-anchor="middle" font-weight="700" fill="${C.ink}">Lieferantenkredit: ${d} Tage</text>`;
    g += `<text x="${X(0)}" y="90" fill="${C.text}">Rechnung</text><text x="${X(s.f)}" y="90" text-anchor="middle" fill="${C.text}">Tag ${s.f}</text><text x="${X(z)}" y="90" text-anchor="end" fill="${C.text}">Tag ${z}</text></svg>`;
    return g + read([['Foliennäherung sk·360/(z−f)', percent(approx), true], ['Genau: sk/(100−sk)·360/(z−f)', percent(exact)], ['Empfehlung', approx > s.b ? 'Skonto ziehen (Bank ist billiger)' : 'Zahlungsziel nutzen']]);
  }
});

// 11) Optimale Nutzungsdauer
widget('nd', {
  ctrls: p => [{ k: 'i', l: 'Kalkulationszinssatz', min: 0, max: 20, step: .5, v: p.i ?? 8, d: 1, u: '%' }],
  draw(s, p) {
    const q = 1 + s.i / 100, N = p.e.length;
    const kws = Array.from({ length: N }, (_, k) => { const n = k + 1; let v = -p.I; for (let t = 1; t <= n; t++) v += p.e[t - 1] / q ** t; return v + p.rw[k] / q ** n; });
    const best = kws.indexOf(Math.max(...kws));
    const W = 620, H = 230, x0 = 60, x1 = W - 20, y0 = 190, y1 = 20, hi = Math.max(...kws, 0) * 1.15 + 1, lo = Math.min(...kws, 0) * 1.15 - 1;
    const Y = v => y1 + (hi - v) / (hi - lo) * (y0 - y1), bw = (x1 - x0) / N * .6, X = k => x0 + (k + .2) * (x1 - x0) / N;
    let g = svgOpen(W, H, 'Kapitalwert je Nutzungsdauer') + `<line x1="${x0}" x2="${x1}" y1="${Y(0)}" y2="${Y(0)}" stroke="${C.ink}"/>`;
    kws.forEach((v, k) => { g += `<rect x="${X(k)}" y="${Math.min(Y(v), Y(0))}" width="${bw}" height="${Math.abs(Y(v) - Y(0))}" rx="4" fill="${k === best ? C.green : v >= 0 ? '#a9cdb9' : '#f3c3a1'}"/><text x="${X(k) + bw / 2}" y="${y0 + 18}" text-anchor="middle" fill="${C.text}">n=${k + 1}</text><text x="${X(k) + bw / 2}" y="${v >= 0 ? Y(v) - 6 : Y(v) + 14}" text-anchor="middle" font-size="11" fill="${C.ink}">${kEuro(v)}</text>`; });
    return g + '</svg>' + `<table class="lx-tbl"><tr><th>Jahr t</th>${p.e.map((_, k) => `<th>${k + 1}</th>`).join('')}</tr><tr><td>EZÜ</td>${p.e.map(x => `<td>${kEuro(x)}</td>`).join('')}</tr><tr><td>Liquidationserlös</td>${p.rw.map(x => `<td>${kEuro(x)}</td>`).join('')}</tr></table>`
      + read([['Optimale Nutzungsdauer', (best + 1) + ' Jahre', true], ['Maximaler Kapitalwert', euro(kws[best])]]);
  }
});

// 12) Steuern im Kapitalwertmodell
widget('steuer', {
  ctrls: () => [
    { k: 'E', l: 'EZÜ vor Steuern', min: 5000, max: 60000, step: 1000, v: 25000, u: '€' },
    { k: 'A', l: 'Steuerliche AfA', min: 0, max: 60000, step: 1000, v: 15000, u: '€' },
    { k: 's', l: 'Steuersatz s', min: 0, max: 50, step: 1, v: 23, u: '%' },
    { k: 'iv', l: 'Kalkulationszins vor Steuern', min: 2, max: 15, step: .5, v: 12, d: 1, u: '%' }
  ],
  draw(s) {
    const basis = s.E - s.A, tax = basis * s.s / 100, after = s.E - tax;
    const W = 620, H = 220, x0 = 30, y0 = 180, max = Math.max(s.E, after) * 1.15, Y = v => y0 - v / max * 150, bw = 120;
    const bars = [['EZÜ vor St.', 0, s.E, C.blue], [tax >= 0 ? '− Steuer' : '+ Steuerersparnis', Math.min(s.E, after), Math.abs(tax), tax >= 0 ? C.orange : C.lime], ['EZÜ nach St.', 0, after, C.green]];
    let g = svgOpen(W, H, 'Wasserfall vom Zahlungsüberschuss vor zu nach Steuern') + `<line x1="${x0}" x2="${W - 20}" y1="${y0}" y2="${y0}" stroke="${C.ink}"/>`;
    bars.forEach(([l, from, h, col], k) => { const x = x0 + 30 + k * 190; g += `<rect x="${x}" y="${Y(from + h)}" width="${bw}" height="${Y(from) - Y(from + h)}" rx="6" fill="${col}"/><text x="${x + bw / 2}" y="${y0 + 18}" text-anchor="middle" fill="${C.text}">${l}</text><text x="${x + bw / 2}" y="${Y(from + h) - 6}" text-anchor="middle" font-weight="700" fill="${C.ink}">${euro(h)}</text>`; });
    return g + '</svg>' + read([['Steuerbasis EZÜ − AfA', euro(basis)], ['Steuerzahlung', euro(tax)], ['EZÜ nach Steuern', euro(after), true], ['Zins nach Steuern i·(1−s)', percent(s.iv * (1 - s.s / 100))]]);
  }
});
