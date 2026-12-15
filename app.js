/* Wortschatz – personal German trainer (A2 → C1)
   Plain JS, no build step. Data in /data/*.json, progress in IndexedDB on the device. */
'use strict';

/* ---------------- i18n ---------------- */
const T = {
  es: {
    navHome:'Inicio', navStudy:'Estudiar', navBrowse:'Palabras', navGrammar:'Gramática', navSettings:'Ajustes',
    due:'Para repasar', newToday:'Nuevas hoy', learned:'Aprendidas', streak:'días seguidos',
    start:'Empezar sesión', nothing:'¡Todo al día! Vuelve más tarde o sube el límite de nuevas en Ajustes.',
    show:'Mostrar respuesta', check:'Comprobar', again:'Otra vez', hard:'Difícil', good:'Bien', easy:'Fácil',
    whatMeans:'¿Qué significa?', typeGerman:'Escríbelo en alemán (con artículo)', typeHeard:'Escribe lo que oyes',
    sayAloud:'Dilo en voz alta y luego muestra la respuesta', fillGap:'Completa el hueco',
    formsQ:'Formas de 3.ª persona (er/sie/es)', presens:'Presente', praet:'Präteritum', perfekt:'Perfekt',
    correct:'¡Correcto!', almost:'Casi', wrong:'No del todo', expected:'Respuesta', missingArt:'Falta el artículo',
    plural:'Plural', genitive:'Genitivo', pron:'Pronunciación', example:'Ejemplo', usage:'Uso', note:'Nota',
    syn:'Sinónimos', ant:'Antónimos', register:'Registro', conj:'Conjugación (presente)', irregularRed:'Formas irregulares en rojo',
    search:'Buscar en alemán, español o inglés…', all:'Todas', sessionDone:'¡Sesión terminada!', reviewed:'tarjetas repasadas',
    backHome:'Volver al inicio', practiceTopic:'Practicar este tema', level:'Nivel', drills:'ejercicios',
    uiLang:'Idioma de la interfaz', newPerDay:'Palabras nuevas por día', grammarPerDay:'Ejercicios de gramática nuevos por día',
    decks:'Mazos activos', voice:'Voz alemana', rate:'Velocidad de la voz', autoplay:'Reproducir audio automáticamente',
    testVoice:'Probar voz', exportB:'Exportar copia de seguridad', importB:'Importar copia de seguridad', reset:'Borrar todo el progreso',
    resetConfirm:'¿Seguro? Se borrará todo tu progreso en este dispositivo.', imported:'Copia importada ✔', guide:'Guía de pronunciación y uso',
    noVoice:'No hay voz alemana instalada. En el iPhone: Ajustes → Accesibilidad → Contenido leído → Voces → Alemán, y descarga una voz «Mejorada».',
    kind_r:'Reconocer', kind_p:'Producir', kind_l:'Escuchar', kind_f:'Formas', kind_g:'Gramática',
    progress:'Progreso por mazo', saved:'Guardado', intervalNow:'<1 min', d:'d', mo:'m', y:'a',
    phrase:'Expresión', verb:'verbo', noun:'sustantivo', adj:'adjetivo', adv:'adverbio', conjw:'conjunción', prep:'preposición',
    persistWarn:'Consejo: exporta una copia de seguridad de vez en cuando.',
    continueBtn:'Continuar lección', continueToday:'Sesión en curso', unfinishedTitle:'Lección sin terminar', pickUp:'Retoma donde lo dejaste', cardsLeft:'tarjetas pendientes', doneLbl:'hechas',
    discardBtn:'Descartar lección sin terminar', discardConfirm:'¿Descartar el resto de la lección? Las palabras que no viste volverán en sesiones normales.', unfinishedChip:'sin terminar',
    practiceMode:'Práctica', practiceAgain:'mostrar otra vez', gotIt:'Lo sé', practiceDone:'¡Práctica terminada!',
    practiseThese:'Practicar estas', allTopics:'Todos los temas', pastLessons:'Lecciones anteriores', noLessons:'Aquí aparecerán tus días de estudio.',
    pastLessonsHint:'Haz el quiz de cualquier día o vuelve a estudiarlo en modo práctica (no cambia tu calendario de repasos).',
    quizLbl:'Quiz', studyAgain:'Estudiar otra vez', todayLbl:'hoy',
    recapTitle:'Repaso de la última clase', recapItems:'elementos', recapStart:'Empezar repaso', recapSkip:'Omitir', recapRedo:'Repetir',
    recapScore:'Resultado', recapQMeaning:'¿Qué significa?', recapQReverse:'¿Cómo se dice en alemán?',
    recapQGender:'¿Qué artículo lleva?', recapQAux:'Perfekt: ¿hat o ist?', recapNext:'Siguiente', recapFinish:'Ver resultado',
    recapGreat:'¡Excelente! Tu última lección se quedó.', recapGood:'Bien: algunos elementos necesitan otra pasada.', recapWeak:'Esta lección necesita más trabajo: lo que fallaste vuelve a los repasos de hoy.',
    recapMissed:'Para repasar', recapRequeued:'Se han programado de nuevo para hoy.',
    noSound:'Sin sonido: revisa que el iPhone no esté en modo silencio (interruptor lateral) y que el volumen esté alto.',
    noSpeech:'Este navegador no puede leer en voz alta. Abre la app en Safari.'
  },
  en: {
    navHome:'Home', navStudy:'Study', navBrowse:'Words', navGrammar:'Grammar', navSettings:'Settings',
    due:'Due', newToday:'New today', learned:'Learned', streak:'day streak',
    start:'Start session', nothing:'All caught up! Come back later or raise the new-card limit in Settings.',
    show:'Show answer', check:'Check', again:'Again', hard:'Hard', good:'Good', easy:'Easy',
    whatMeans:'What does it mean?', typeGerman:'Type it in German (with article)', typeHeard:'Type what you hear',
    sayAloud:'Say it out loud, then reveal', fillGap:'Fill the gap',
    formsQ:'3rd-person forms (er/sie/es)', presens:'Present', praet:'Präteritum', perfekt:'Perfekt',
    correct:'Correct!', almost:'Almost', wrong:'Not quite', expected:'Answer', missingArt:'Article missing',
    plural:'Plural', genitive:'Genitive', pron:'Pronunciation', example:'Example', usage:'Usage', note:'Note',
    syn:'Synonyms', ant:'Antonyms', register:'Register', conj:'Conjugation (present)', irregularRed:'Irregular forms in red',
    search:'Search German, Spanish or English…', all:'All', sessionDone:'Session complete!', reviewed:'cards reviewed',
    backHome:'Back home', practiceTopic:'Practise this topic', level:'Level', drills:'drills',
    uiLang:'Interface language', newPerDay:'New words per day', grammarPerDay:'New grammar drills per day',
    decks:'Active decks', voice:'German voice', rate:'Speech rate', autoplay:'Autoplay audio',
    testVoice:'Test voice', exportB:'Export backup', importB:'Import backup', reset:'Erase all progress',
    resetConfirm:'Are you sure? All progress on this device will be erased.', imported:'Backup imported ✔', guide:'Pronunciation & usage guide',
    noVoice:'No German voice installed. On iPhone: Settings → Accessibility → Spoken Content → Voices → German, and download an “Enhanced” voice.',
    kind_r:'Recognise', kind_p:'Produce', kind_l:'Listen', kind_f:'Forms', kind_g:'Grammar',
    progress:'Progress by deck', saved:'Saved', intervalNow:'<1 min', d:'d', mo:'mo', y:'y',
    phrase:'Phrase', verb:'verb', noun:'noun', adj:'adjective', adv:'adverb', conjw:'conjunction', prep:'preposition',
    persistWarn:'Tip: export a backup now and then.',
    continueBtn:'Continue lesson', continueToday:'Session in progress', unfinishedTitle:'Unfinished lesson', pickUp:'Pick up where you left off', cardsLeft:'cards left', doneLbl:'done',
    discardBtn:'Discard unfinished lesson', discardConfirm:'Discard the rest of the unfinished lesson? Words you haven\'t seen yet will come back in normal sessions.', unfinishedChip:'unfinished',
    practiceMode:'Practice', practiceAgain:'show again', gotIt:'Got it', practiceDone:'Practice complete!',
    practiseThese:'Practise these', allTopics:'All topics', pastLessons:'Past lessons', noLessons:'Your study days will appear here.',
    pastLessonsHint:'Quiz yourself on any day, or study it again in practice mode (your review schedule isn\'t changed).',
    quizLbl:'Quiz', studyAgain:'Study again', todayLbl:'today',
    recapTitle:'Last class recap', recapItems:'items', recapStart:'Start recap', recapSkip:'Skip', recapRedo:'Redo',
    recapScore:'Score', recapQMeaning:'What does it mean?', recapQReverse:'How do you say it in German?',
    recapQGender:'Which article?', recapQAux:'Perfekt: hat or ist?', recapNext:'Next', recapFinish:'See results',
    recapGreat:'Excellent – your last lesson stuck.', recapGood:'Good – a few items need another pass.', recapWeak:'This lesson needs more work – the missed items are back in today\'s reviews.',
    recapMissed:'To review', recapRequeued:'These are scheduled again for today.',
    noSound:'No sound: check the iPhone isn\'t in silent mode (side switch / Action button) and the volume is up.',
    noSpeech:'This browser can\'t speak. Open the app in Safari.'
  }
};
let S; // app state
const t = k => (T[S?.settings?.ui || 'es'][k] ?? k);
const $ = (sel, el = document) => el.querySelector(sel);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------------- storage (IndexedDB, localStorage fallback) ---------------- */
const DB = {
  db: null,
  open() {
    return new Promise(res => {
      try {
        const r = indexedDB.open('wortschatz', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('kv');
        r.onsuccess = () => { this.db = r.result; res(); };
        r.onerror = () => res();
      } catch { res(); }
    });
  },
  get(k) {
    if (!this.db) { try { return Promise.resolve(JSON.parse(localStorage.getItem(k))); } catch { return Promise.resolve(null); } }
    return new Promise(res => {
      const q = this.db.transaction('kv').objectStore('kv').get(k);
      q.onsuccess = () => res(q.result ?? null); q.onerror = () => res(null);
    });
  },
  set(k, v) {
    if (!this.db) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} return Promise.resolve(); }
    return new Promise(res => {
      const tx = this.db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k);
      tx.oncomplete = res; tx.onerror = res;
    });
  }
};
let saveTimer;
const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => DB.set('state', S), 150); };

const defaultState = () => ({
  v: 2, cards: {},
  settings: { ui: 'en', newPerDay: 15, grammarPerDay: 5, decks: { core: true, beruf: true, design: true, redemittel: true },
              voice: '', rate: 0.9, autoplay: true },
  daily: { date: '', newDone: 0, grammarDone: 0, reviews: 0 },
  streak: { last: '', count: 0 },
  history: {}, recaps: {}
});

/* ---------------- FSRS-4.5 scheduler ---------------- */
const W = [0.4872,1.4003,3.7145,13.8206,5.1618,1.2298,0.8975,0.031,1.6474,0.1367,1.0461,2.1072,0.0793,0.3246,1.587,0.2272,2.8755];
const DECAY = -0.5, FACTOR = 19 / 81, RETENTION = 0.9, DAY = 864e5;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const retr = (elapsedDays, s) => Math.pow(1 + FACTOR * elapsedDays / s, DECAY);
const ivl = s => clamp(Math.round(s / FACTOR * (Math.pow(RETENTION, 1 / DECAY) - 1)), 1, 36500);
const initD = g => clamp(W[4] - (g - 3) * W[5], 1, 10);
const nextD = (d, g) => clamp(W[7] * W[4] + (1 - W[7]) * (d - W[6] * (g - 3)), 1, 10);
const recallS = (d, s, r, g) => s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1)
  * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
const forgetS = (d, s, r) => W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]);

// Returns the new card record for rating g (1 again, 2 hard, 3 good, 4 easy) without mutating.
function schedule(c, g, now) {
  c = c || { st: 'new', reps: 0, lapses: 0 };
  const n = { ...c, reps: (c.reps || 0) + 1, last: now };
  if (c.st === 'new' || !c.s) {
    n.s = W[g - 1]; n.d = initD(g);
  } else {
    const el = Math.max(0, (now - (c.last || now)) / DAY);
    const r = retr(el, c.s);
    n.d = nextD(c.d, g);
    n.s = g === 1 ? Math.min(forgetS(c.d, c.s, r), c.s) : recallS(c.d, c.s, r, g);
  }
  if (g === 1) { n.st = 'learn'; n.mins = 1; n.due = now + 60e3; if (c.st === 'review') n.lapses = (c.lapses || 0) + 1; }
  else if (c.st === 'new' && g < 4) { n.st = 'learn'; n.mins = g === 2 ? 5 : 10; n.due = now + n.mins * 60e3; } // learning step for brand-new cards
  else { n.st = 'review'; n.days = ivl(n.s); n.due = now + n.days * DAY; }
  return n;
}
// Interval previews, forced to be monotonic (hard ≤ good ≤ easy)
function previews(c, now) {
  const p = [1, 2, 3, 4].map(g => schedule(c, g, now));
  if (p[1].st === 'review' && p[2].days <= p[1].days) p[2].days = p[1].days + 1;
  if (p[2].st === 'review' && p[3].days <= p[2].days) p[3].days = p[2].days + 1;
  p.forEach(x => { if (x.st === 'review') x.due = now + x.days * DAY; });
  return p;
}
const fmtIvl = x => {
  if (x.st !== 'review') return x.mins > 1 ? x.mins + ' min' : t('intervalNow');
  const d = x.days; if (d < 31) return d + t('d'); if (d < 365) return Math.round(d / 30) + t('mo'); return (d / 365).toFixed(1) + t('y');
};

/* ---------------- data ---------------- */
let DATA = { decks: {}, words: {}, order: [], grammar: [] };
async function loadData() {
  const idx = await fetch('data/decks.json').then(r => r.json());
  for (const name of idx.decks) {
    const d = await fetch(`data/${name}.json`).then(r => r.json());
    DATA.decks[name] = d;
    d.words.forEach(w => { w.deck = name; DATA.words[w.id] = w; });
  }
  DATA.grammar = (await fetch(`data/${idx.grammar}.json`).then(r => r.json())).topics;
  if (typeof loadCourse === 'function') await loadCourse();
}
const deckName = n => DATA.decks[n]?.[S.settings.ui === 'en' ? 'nameEn' : 'nameEs'] || n;
const meaning = w => S.settings.ui === 'en' ? w.en : w.es;
const otherMeaning = w => S.settings.ui === 'en' ? w.es : w.en;
const withArt = w => (w.art ? w.art + ' ' : '') + w.de;

/* ---------------- verbs: conjugation ---------------- */
const PRON = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
const REFL = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
function regularPresent(base) {
  let stem, wirEnd = 'en', eln = false;
  if (/[^aeiouäöü]e[lr]n$/.test(base) || /(el|er)n$/.test(base) && !/ie[lr]n$/.test(base)) { stem = base.slice(0, -1); wirEnd = 'n'; eln = base.endsWith('eln'); }
  else stem = base.replace(/e?n$/, '');
  const needsE = /[td]$/.test(stem) || /[^lrhmn][mn]$/.test(stem);
  const sibilant = /(s|ß|z|x)$/.test(stem);
  const ich = eln ? stem.slice(0, -2) + 'le' : stem + 'e';
  const du = stem + (needsE ? 'est' : sibilant ? 't' : 'st');
  const er = stem + (needsE ? 'et' : 't');
  const ihr = stem + (needsE ? 'et' : 't');
  return [ich, du, er, stem + wirEnd, ihr, stem + wirEnd];
}
function conjugate(w) {
  let base = w.de.replace(/^sich /, '');
  if (w.sep) base = base.slice(w.sep.length);
  const reg = regularPresent(base);
  let f = w.full ? [...w.full] : [...reg];
  if (w.prs) { f[1] = w.prs[0]; f[2] = w.prs[1]; }
  const irr = f.map((x, i) => x !== reg[i]);
  const forms = f.map((x, i) => [x, w.refl ? REFL[i] : '', w.sep || ''].filter(Boolean).join(' '));
  return { forms, irr };
}
const er3 = w => conjugate(w).forms[2];
const perfekt3 = w => `${w.aux === 'sein' ? 'ist' : 'hat'} ${w.refl ? 'sich ' : ''}${w.pp}`;
const strongVerb = w => !!(w.full || w.prs || (w.prt && !/te( |$)/.test(w.prt)) || (w.pp && /en$/.test(w.pp)));

/* ---------------- pronunciation notes (auto from spelling) ---------------- */
const PN = [
  [/ü/, 'ü: di „i“ con los labios redondeados como para „u“.', 'ü: say „ee“ with lips rounded as for „oo“.'],
  [/ö/, 'ö: di „e“ con los labios redondeados como para „o“.', 'ö: say „ay“ with lips rounded as for „oh“.'],
  [/(a|o|u|au)ch/, 'ch tras a/o/u/au: sonido de jota (como „ajo“).', 'ch after a/o/u/au: throaty, like Scottish „loch“.'],
  [/(^|[^s])ch/, 'ch tras e/i/ä/ö/ü/consonante (ç): siseo suave, como una „y“ susurrada.', 'ch after e/i/ä/ö/ü/consonant (ç): soft hiss, like a whispered „hue“.'],
  [/ig$/, '-ig final se pronuncia „-iç“ (como „ich“).', 'Final -ig is pronounced „-iç“ (like „ich“).'],
  [/^(sp|st)/, 'sp/st al inicio de sílaba: „shp“/„sht“.', 'sp/st at the start of a syllable: „shp“/„sht“.'],
  [/z/, 'z = „ts“.', 'z = „ts“.'],
  [/w/, 'w = „v“.', 'w = English „v“.'],
  [/v/, 'v normalmente = „f“ (vier, Vater).', 'v is usually „f“ (vier, Vater).'],
  [/ei/, 'ei = „ai“.', 'ei = „eye“.'],
  [/ie/, 'ie = „i“ larga.', 'ie = long „ee“.'],
  [/(eu|äu)/, 'eu/äu = „oi“.', 'eu/äu = „oy“.'],
  [/(^|[^aeiouäöü])s[aeiouäöü]/, 's ante vocal suena sonora, como una abeja (z inglesa).', 's before a vowel is voiced, like English „z“.'],
  [/[bdg]$/, 'b/d/g al final suenan p/t/k.', 'Final b/d/g sound like p/t/k.'],
  [/[aeiouäöü]h/, 'h tras vocal es muda y alarga la vocal.', 'h after a vowel is silent and lengthens it.'],
  [/er$/, '-er final suena como una „a“ suave.', 'Final -er sounds like a soft „uh“.'],
  [/(^|[^aeiouäöü])h[aeiouäöü]/, 'h inicial = aspirada (como „j“ suave caribeña).', 'Initial h is a breathy „h“.'],
];
function pronNotes(w) {
  if (w.pos === 'phrase') return [];
  const word = w.de.replace(/^sich /, '').toLowerCase();
  const out = []; const i = S.settings.ui === 'en' ? 2 : 1;
  for (const r of PN) { if (r[0].test(word)) out.push(r[i]); if (out.length >= 3) break; }
  return out;
}

/* ---------------- speech ---------------- */
let VOICES = [];
function loadVoices() { VOICES = (speechSynthesis?.getVoices() || []).filter(v => /^de/i.test(v.lang)); }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
let lastUtt = null, speechUnlocked = false;
const IS_TOUCH = matchMedia('(pointer: coarse)').matches;
// iOS: speech must first be started inside a tap, and is muted by the silent switch unless the audio session is "playback".
function unlockSpeech(e) {
  if (speechUnlocked || !('speechSynthesis' in window)) return;
  if (e && e.target && e.target.closest && e.target.closest('.spk')) return; // the speaker button unlocks by speaking itself
  speechUnlocked = true;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
  const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'de-DE';
  speechSynthesis.speak(u); loadVoices();
}
function speak(text, slow) {
  if (!('speechSynthesis' in window)) { toast(t('noSpeech')); return; }
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
  speechUnlocked = true;
  const go = () => {
    const u = new SpeechSynthesisUtterance(text.replace(/…/g, ''));
    u.lang = 'de-DE'; u.rate = (S.settings.rate || 0.9) * (slow ? 0.7 : 1);
    if (!VOICES.length) loadVoices();
    const v = VOICES.find(v => v.voiceURI === S.settings.voice) || VOICES.find(v => /de[-_]DE/i.test(v.lang)) || VOICES[0];
    if (v) u.voice = v;
    lastUtt = u; // keep a reference so Safari doesn't garbage-collect it mid-speech
    let started = false; u.onstart = () => { started = true; };
    speechSynthesis.speak(u);
    if (speechSynthesis.paused) speechSynthesis.resume();
    setTimeout(() => { if (!started && !speechSynthesis.speaking) toast(VOICES.length ? t('noSound') : t('noVoice')); }, 1800);
  };
  if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); setTimeout(go, 80); } else go();
}
let toastTimer;
function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 6000);
}
const spk = (text, label = '🔊') => `<button class="spk" data-say="${esc(text)}" aria-label="Play">${label}</button>`;

/* ---------------- answer checking ---------------- */
const norm = s => String(s).toLowerCase().normalize('NFC')
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .replace(/[.,!?;:…„“"'()]/g, ' ').replace(/\s+/g, ' ').trim();
function lev(a, b) {
  const m = a.length, n = b.length, dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[m][n];
}
// returns 'ok' | 'almost' | 'missingArt' | 'wrong'
function judge(input, answers, art) {
  const x = norm(input); if (!x) return 'wrong';
  for (const a of answers) {
    const y = norm(a);
    if (x === y) return 'ok';
    if (art && x === norm(a.replace(/^(der|die|das) /, ''))) return 'missingArt';
    if (y.length > 4 && lev(x, y) <= 1) return 'almost';
  }
  return 'wrong';
}
const suggestFor = j => j === 'ok' ? 3 : j === 'wrong' ? 1 : 2;

/* ---------------- day / streak ---------------- */
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function rollDay() {
  if (S.daily.date !== today()) S.daily = { date: today(), newDone: 0, grammarDone: 0, reviews: 0 };
}
function bumpStreak() {
  const td = today(); if (S.streak.last === td) return;
  const y = new Date(Date.now() - DAY); const yd = `${y.getFullYear()}-${y.getMonth() + 1}-${y.getDate()}`;
  S.streak.count = S.streak.last === yd ? S.streak.count + 1 : 1; S.streak.last = td;
}
function renderStreak() {
  const alive = S.streak.last === today() || (() => { const y = new Date(Date.now() - DAY); return S.streak.last === `${y.getFullYear()}-${y.getMonth() + 1}-${y.getDate()}`; })();
  $('#streak').textContent = alive && S.streak.count ? `🔥 ${S.streak.count}` : '';
}

/* ---------------- card catalogue ---------------- */
// Every word yields several card "kinds". r = recognise, p = produce, l = listen, f = verb forms. Grammar drills = g.
function kindsFor(w) {
  if (w.pos === 'phrase') return ['r', 'p'];
  const k = ['r', 'p', 'l']; if (w.pos === 'v' && w.pp && !w.noForms && !/\//.test(w.prt)) k.push('f'); return k;
}
const cardId = (wid, k) => `${wid}:${k}`;
function parseCard(id) {
  if (id.startsWith('x:')) { const [, uid, i] = id.split(':'); const u = DATA.unitById?.[uid]; const ex = u?.exercises[+i]; return ex ? { kind: 'x', u, ex, i: +i, id } : null; }
  if (id.startsWith('g:')) { const [, tid, i] = id.split(':'); const topic = DATA.grammar.find(x => x.id === tid); return topic ? { kind: 'g', topic, drill: topic.drills[+i], i: +i, id } : null; }
  const [wid, kind] = id.split(':'); const w = DATA.words[wid]; return w ? { kind, w, id } : null;
}
function activeWordIds() {
  // interleave decks so new cards mix topics
  const lists = Object.keys(DATA.decks).filter(d => d !== 'course' && S.settings.decks[d] !== false).map(d => DATA.decks[d].words.map(w => w.id));
  const out = []; const max = Math.max(0, ...lists.map(l => l.length));
  for (let i = 0; i < max; i++) lists.forEach(l => { if (l[i]) out.push(l[i]); });
  return out;
}
function counts() {
  const now = Date.now(); let due = 0, learned = 0;
  for (const [id, c] of Object.entries(S.cards)) {
    if (!parseCard(id)) continue;
    if (c.st !== 'new' && c.due <= now) due++;
    if (c.st === 'review' && c.days >= 7) learned++;
  }
  return { due, learned };
}

/* ---------------- session queue ---------------- */
let Q = null; // { list:[ids], done:n, total:n }
function buildQueue(onlyTopic) {
  rollDay();
  const now = Date.now();
  if (onlyTopic) {
    const tp = DATA.grammar.find(x => x.id === onlyTopic);
    return tp.drills.map((_, i) => `g:${tp.id}:${i}`);
  }
  const active = new Set(activeWordIds());
  const dueIds = Object.entries(S.cards)
    .filter(([id, c]) => c.st !== 'new' && c.due <= now + 60e3 && (id.startsWith('g:') || id.startsWith('x:') || active.has(id.split(':')[0]) || DATA.words[id.split(':')[0]]?.deck === 'course') && parseCard(id))
    .sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
  // new: first unlocked siblings (word already recognised), then fresh words
  let newLeft = Math.max(0, S.settings.newPerDay - S.daily.newDone);
  const news = [];
  const courseWords = (DATA.decks.course?.words || []).map(w => w.id);
  for (const wid of [...active, ...courseWords]) {
    if (newLeft <= 0) break;
    const w = DATA.words[wid]; const rc = S.cards[cardId(wid, 'r')];
    if (rc && rc.st === 'review') for (const k of kindsFor(w).slice(1)) {
      if (!S.cards[cardId(wid, k)] && newLeft > 0) { news.push(cardId(wid, k)); newLeft--; }
    }
  }
  for (const wid of active) {
    if (newLeft <= 0) break;
    if (!S.cards[cardId(wid, 'r')]) { news.push(cardId(wid, 'r')); newLeft--; }
  }
  let gLeft = Math.max(0, S.settings.grammarPerDay - S.daily.grammarDone);
  const lvlOrder = { A1: 0, A2: 1, B1: 2, B2: 3, C1: 4 };
  const topics = [...DATA.grammar].sort((a, b) => lvlOrder[a.lvl] - lvlOrder[b.lvl]);
  for (const tp of topics) for (let i = 0; i < tp.drills.length && gLeft > 0; i++) {
    const id = `g:${tp.id}:${i}`; if (!S.cards[id]) { news.push(id); gLeft--; }
  }
  // interleave: 3 reviews, 1 new
  const q = []; let r = 0, n = 0;
  while (r < dueIds.length || n < news.length) {
    for (let k = 0; k < 3 && r < dueIds.length; k++) q.push(dueIds[r++]);
    if (n < news.length) q.push(news[n++]);
  }
  return q;
}

/* ---------------- rendering: details panel ---------------- */
const artClass = a => a === 'der' ? 'm' : a === 'die' ? 'f' : a === 'das' ? 'n' : '';
const posLabel = w => ({ v: t('verb'), n: t('noun'), adj: t('adj'), adv: t('adv'), conj: t('conjw'), prep: t('prep'), phrase: t('phrase') }[w.pos] || '');
function headword(w, big = true) {
  return `<div class="head ${big ? 'big' : ''}">${w.art ? `<span class="art ${artClass(w.art)}">${w.art}</span> ` : ''}<span class="lemma">${esc(w.de)}</span> ${spk(withArt(w))}</div>`;
}
function details(w) {
  const ui = S.settings.ui; const resp = ui === 'en' ? w.rEn : w.rEs;
  let h = `<div class="meaning">${esc(meaning(w))}<span class="other"> · ${esc(otherMeaning(w))}</span></div>`;
  h += `<div class="chips"><span class="chip">${w.lvl}</span><span class="chip">${posLabel(w)}</span>${w.reg ? `<span class="chip warn">${esc(w.reg)}</span>` : ''}</div>`;
  if (w.pos === 'n') {
    h += `<dl class="kv"><dt>${t('plural')}</dt><dd>${w.pl ? 'die ' + esc(w.pl) : '—'}</dd><dt>${t('genitive')}</dt><dd>${esc(w.gen || '')}</dd></dl>`;
  }
  if (w.ipa || resp) {
    h += `<div class="block"><h4>${t('pron')} ${spk(withArt(w), '🔊')} ${spk(withArt(w), '🐢')}</h4>
      ${w.ipa ? `<div class="ipa">/${esc(w.ipa)}/</div>` : ''}${resp ? `<div class="resp">${esc(resp)}</div>` : ''}
      ${pronNotes(w).map(n => `<div class="pn">• ${esc(n)}</div>`).join('')}</div>`;
  }
  if (w.pos === 'v' && w.pp) {
    const { forms, irr } = conjugate(w);
    h += `<div class="block"><h4>${t('conj')}</h4><table class="conj">${forms.map((f, i) => `<tr><td class="pr">${PRON[i]}</td><td class="${irr[i] ? 'irr' : ''}">${esc(f)}</td></tr>`).join('')}</table>
      <dl class="kv"><dt>${t('praet')}</dt><dd class="${strongVerb(w) ? 'irr' : ''}">er ${esc(w.prt)}</dd><dt>${t('perfekt')}</dt><dd>er <span class="${w.aux === 'sein' ? 'aux-sein' : ''}">${esc(perfekt3(w))}</span></dd></dl>
      ${irr.some(Boolean) ? `<div class="hint">${t('irregularRed')}</div>` : ''}</div>`;
  }
  if (w.val) h += `<div class="block"><h4>${t('usage')}</h4><div class="val">${esc(w.val)}</div></div>`;
  if (w.ex) h += `<div class="block ex"><h4>${t('example')} ${spk(w.ex)}</h4><div class="de">${esc(w.ex)}</div><div class="tr">${esc(ui === 'en' ? w.exEn : w.exEs)}</div></div>`;
  const note = ui === 'en' ? w.noteEn : w.noteEs;
  if (note) h += `<div class="block note"><h4>${t('note')}</h4>${esc(note)}</div>`;
  if (w.syn || w.ant) h += `<dl class="kv">${w.syn ? `<dt>${t('syn')}</dt><dd>${esc(w.syn)}</dd>` : ''}${w.ant ? `<dt>${t('ant')}</dt><dd>${esc(w.ant)}</dd>` : ''}</dl>`;
  return h;
}

/* ---------------- views ---------------- */
const view = () => $('#view');
function setTab(name) {
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === name));
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  document.documentElement.lang = S.settings.ui;
}

function viewHome() {
  rollDay();
  const { due, learned } = counts();
  const unfinished = S.session && S.session.list && S.session.list.length ? S.session : null;
  const queue = buildQueue();
  const newAvail = queue.filter(id => !S.cards[id]).length;
  const deckRows = Object.keys(DATA.decks).filter(d => S.settings.decks[d] !== false).map(d => {
    const ws = DATA.decks[d].words; const seen = ws.filter(w => S.cards[cardId(w.id, 'r')]).length;
    const pct = Math.round(100 * seen / ws.length);
    return `<div class="deckrow"><div class="dn">${esc(deckName(d))}</div><div class="bar"><i style="width:${pct}%"></i></div><div class="dc">${seen}/${ws.length}</div></div>`;
  }).join('');
  const gTotal = DATA.grammar.reduce((a, x) => a + x.drills.length, 0);
  const gSeen = Object.keys(S.cards).filter(k => k.startsWith('g:')).length;
  view().innerHTML = `
    <section class="stats">
      <div><b>${due}</b><span>${t('due')}</span></div>
      <div><b>${newAvail}</b><span>${t('newToday')}</span></div>
      <div><b>${learned}</b><span>${t('learned')}</span></div>
    </section>
    ${typeof lessonBanner === 'function' ? lessonBanner() : ''}
    ${recapBanner()}
    ${unfinished ? `<section class="resume"><div><b>${unfinished.day === today() ? t('continueToday') : t('unfinishedTitle')}</b><span>${t('pickUp')} · ${unfinished.list.length} ${t('cardsLeft')}</span></div></section>` : ''}
    <button class="primary big" id="go" ${(unfinished || queue.length) ? '' : 'disabled'}>${unfinished ? `${t('continueBtn')} · ${unfinished.list.length}` : `${t('start')} · ${queue.length}`}</button>
    ${unfinished ? `<button class="linkish" id="discard">${t('discardBtn')}</button>` : ''}
    ${(unfinished || queue.length) ? '' : `<p class="muted center">${t('nothing')}</p>`}
    <section class="card-lite"><h3>${t('progress')}</h3>${deckRows}
      <div class="deckrow"><div class="dn">${t('navGrammar')}</div><div class="bar"><i style="width:${Math.round(100 * gSeen / gTotal)}%"></i></div><div class="dc">${gSeen}/${gTotal}</div></div>
    </section>
    <a class="link-row" href="#lessons">📅 ${t('pastLessons')}<span>›</span></a>
    <p class="muted center small"><a href="#guide">${t('guide')}</a></p>`;
  $('#go')?.addEventListener('click', () => { if (!resumeSession()) newSession(); location.hash = '#study'; });
  $('#discard')?.addEventListener('click', () => { if (confirm(t('discardConfirm'))) { S.session = null; save(); viewHome(); } });
  $('#recapGo')?.addEventListener('click', () => { R = null; location.hash = '#recap'; });
  $('#recapSkip')?.addEventListener('click', () => { S.recaps[today()] = { skipped: true }; save(); viewHome(); });
}

// Sessions are saved after every card so an unfinished class can be resumed later (even on another day).
function persistQ() { S.session = Q && !Q.cram && Q.list.length ? { list: Q.list, done: Q.done, total: Q.total, day: Q.day } : null; save(); }
function newSession() { Q = { list: buildQueue(), done: 0, day: today() }; Q.total = Q.list.length; persistQ(); }
function resumeSession() { if (!S.session || !S.session.list.length) return false; Q = { ...S.session }; return true; }
function viewStudy() {
  if (!Q || !Q.list.length) {
    if (Q && Q.done) { if (!Q.cram) { S.session = null; save(); } view().innerHTML = `<div class="done"><div class="emoji">${Q.cram ? '💪' : '🎉'}</div><h2>${Q.cram ? t('practiceDone') : t('sessionDone')}</h2>${Q.label ? `<p class="muted">${esc(Q.label)}</p>` : ''}<p>${Q.done} ${t('reviewed')}</p><a class="primary" href="#home">${t('backHome')}</a></div>`; Q = null; return; }
    if (!resumeSession()) newSession();
    if (!Q.list.length) { view().innerHTML = `<p class="muted center pad">${t('nothing')}</p>`; Q = null; return; }
  }
  renderCard(Q.list[0]);
}

function renderCard(id) {
  const c = parseCard(id);
  if (!c) { Q.list.shift(); return viewStudy(); }
  const rec = S.cards[id];
  const pct = Q.total ? Math.round(100 * Q.done / (Q.done + Q.list.length)) : 0;
  let front = '', back = '', input = null, answers = [], art = false, autoSay = null;
  const kindChip = `${Q.cram ? `<span class="chip on">${t('practiceMode')}</span>` : ''}<span class="chip">${t('kind_' + c.kind)}</span>`;

  if (c.kind === 'x') {
    front = `<div class="chips">${kindChip}<span class="chip">${esc(c.u.lvl)}·${c.u.n}</span><span class="chip">${esc(L(c.u.title))}</span></div><div id="exhost"></div>`;
    input = 'ex';
  } else if (c.kind === 'g') {
    const d = c.drill; const ui = S.settings.ui;
    const parts = d.q.split('___');
    front = `<div class="chips">${kindChip}<span class="chip">${c.topic.lvl}</span></div><h3 class="gt">${esc(c.topic[ui] || c.topic.de)}</h3>
      <p class="muted">${t('fillGap')}</p>
      <div class="cloze">${esc(parts[0])}<input id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" size="8">${esc(parts[1] || '')}</div>`;
    answers = d.a; input = true;
    back = `<div class="block"><div class="de">${esc(d.q.replace('___', '<<' + d.a[0] + '>>')).replace(/&lt;&lt;(.*?)&gt;&gt;/, '<b class="ok">$1</b>')}</div>
      <p>${esc(ui === 'en' ? d.whyEn : d.whyEs)}</p></div>
      <details class="block"><summary>${esc(c.topic[ui])}</summary><p>${esc(ui === 'en' ? c.topic.explEn : c.topic.explEs)}</p></details>`;
  } else {
    const w = c.w;
    if (c.kind === 'r') {
      front = `<div class="chips">${kindChip}<span class="chip">${w.lvl}</span></div>${headword(w)}<p class="muted">${t('whatMeans')}</p>`;
      autoSay = withArt(w);
    } else if (c.kind === 'p') {
      const hint = w.pos === 'n' ? 'der / die / das …' : w.pos === 'v' ? `(${t('verb')})` : `(${posLabel(w)})`;
      front = `<div class="chips">${kindChip}<span class="chip">${w.lvl}</span></div>
        <div class="prompt">${esc(meaning(w))}</div><div class="muted">${esc(otherMeaning(w))} · ${hint}</div>`;
      if (w.pos === 'phrase') front += `<p class="muted">${t('sayAloud')}</p>`;
      else { input = true; answers = [withArt(w)]; art = !!w.art; front += `<input id="ans" class="wide" placeholder="${t('typeGerman')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`; }
    } else if (c.kind === 'l') {
      front = `<div class="chips">${kindChip}<span class="chip">${w.lvl}</span></div><div class="listen">${spk(withArt(w), '🔊')}${spk(withArt(w), '🐢')}</div>
        <input id="ans" class="wide" placeholder="${t('typeHeard')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`;
      input = true; answers = [withArt(w)]; art = !!w.art; autoSay = withArt(w);
    } else if (c.kind === 'f') {
      front = `<div class="chips">${kindChip}<span class="chip">${w.lvl}</span></div>${headword(w)}<div class="muted">${esc(meaning(w))}</div>
        <p class="muted">${t('formsQ')}</p>
        <label class="fl">${t('presens')}<span>er</span><input data-f="0" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label>
        <label class="fl">${t('praet')}<span>er</span><input data-f="1" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label>
        <label class="fl">${t('perfekt')}<span>er</span><input data-f="2" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label>`;
      input = 'multi'; answers = [er3(w), w.prt, perfekt3(w)];
    }
    back = headword(w, false) + details(w);
  }

  view().innerHTML = `
    <div class="progress"><i style="width:${pct}%"></i></div>
    <article class="flash" id="flash">
      <div class="front">${front}</div>
      <div class="result" id="result" hidden></div>
      <div class="back" id="back" hidden>${back}</div>
    </article>
    <div class="actions" id="actions">
      ${input === 'ex' ? '' : input ? `<button class="primary big" id="check">${t('check')}</button>` : `<button class="primary big" id="reveal">${t('show')}</button>`}
    </div>`;

  if (S.settings.autoplay && autoSay && speechUnlocked) setTimeout(() => speak(autoSay), 250);
  const first = $('#ans') || $('[data-f="0"]'); if (first && !IS_TOUCH) setTimeout(() => first.focus(), 50);

  const showRating = (suggest) => {
    $('#back').hidden = false;
    const now = Date.now(); const p = previews(rec, now);
    if (Q.cram) {
      $('#actions').innerHTML = `<div class="rate two"><button class="r1 ${suggest === 1 ? 'sug' : ''}" data-ok="0"><b>${t('again')}</b><small>${t('practiceAgain')}</small></button><button class="r3 ${suggest && suggest > 1 ? 'sug' : ''}" data-ok="1"><b>${t('gotIt')}</b><small>${t('practiceMode')}</small></button></div>`;
      $('#actions').querySelectorAll('button').forEach(b => b.addEventListener('click', () => cramAnswer(id, b.dataset.ok === '1')));
      $('#back').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    const labels = [t('again'), t('hard'), t('good'), t('easy')];
    $('#actions').innerHTML = `<div class="rate">${p.map((x, i) => `<button class="r${i + 1} ${suggest === i + 1 ? 'sug' : ''}" data-g="${i + 1}"><b>${labels[i]}</b><small>${fmtIvl(x)}</small></button>`).join('')}</div>`;
    $('#actions').querySelectorAll('button').forEach(b => b.addEventListener('click', () => answer(id, +b.dataset.g, p[+b.dataset.g - 1])));
    $('#back').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  if (c.kind === 'x') {
    const host = $('#exhost');
    host.addEventListener('override', () => showRating(3));
    renderExercise(host, c.ex, ok => showRating(ok ? 3 : 1));
    return;
  }
  $('#reveal')?.addEventListener('click', () => showRating(null));
  $('#check')?.addEventListener('click', () => {
    let verdict;
    if (input === 'multi') {
      const res = [...document.querySelectorAll('[data-f]')].map((el, i) => {
        const j = judge(el.value.trim().replace(/^(er|sie|es) /i, ''), [answers[i]]);
        el.classList.add(j === 'ok' ? 'good' : j === 'wrong' ? 'bad' : 'meh');
        if (j !== 'ok') el.insertAdjacentHTML('afterend', `<em class="exp">${esc(answers[i])}</em>`);
        return j;
      });
      verdict = res.every(r => r === 'ok') ? 'ok' : res.some(r => r === 'wrong') ? 'wrong' : 'almost';
    } else {
      const val = $('#ans').value; verdict = judge(val, answers, art);
      $('#ans').classList.add(verdict === 'ok' ? 'good' : verdict === 'wrong' ? 'bad' : 'meh');
      $('#ans').readOnly = true;
    }
    const msg = { ok: t('correct'), almost: t('almost'), missingArt: t('missingArt'), wrong: t('wrong') }[verdict];
    $('#result').hidden = false;
    $('#result').className = 'result ' + verdict;
    $('#result').innerHTML = `<b>${msg}</b>${verdict !== 'ok' && input !== 'multi' ? ` · ${t('expected')}: <span class="de">${esc(answers[0])}</span>` : ''}`;
    if (c.w) speak(c.kind === 'f' ? answers.join(', ') : withArt(c.w));
    showRating(suggestFor(verdict));
  });
  view().querySelectorAll('input').forEach(el => el.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); const nxt = el.closest('.flash').querySelector(`[data-f="${+el.dataset.f + 1}"]`); if (nxt) nxt.focus(); else $('#check')?.click(); }
  }));
}

function cramAnswer(id, ok) {
  Q.list.shift();
  if (!ok) Q.list.splice(Math.min(3, Q.list.length), 0, id); else Q.done++;
  viewStudy();
}
// Start a practice session on any set of cards (doesn't touch the review schedule)
function startPractice(ids, label) {
  if (!ids.length) return;
  Q = { list: shuffle([...new Set(ids)]), done: 0, cram: true, label }; Q.total = Q.list.length;
  if (location.hash === '#study') viewStudy(); else location.hash = '#study';
}
function practiceIdsForWords(wids) {
  const out = [];
  for (const wid of wids) { const w = DATA.words[wid]; if (!w) continue;
    out.push(cardId(wid, 'r')); if (S.cards[cardId(wid, 'r')]) out.push(cardId(wid, 'p')); }
  return out;
}
function answer(id, g, next) {
  const wasNew = !S.cards[id];
  S.cards[id] = next;
  rollDay(); bumpStreak(); S.daily.reviews++;
  const lessonDay = Q.day || today();
  if (wasNew) {
    if (lessonDay === today()) { if (id.startsWith('g:')) S.daily.grammarDone++; else S.daily.newDone++; }
    (S.history[lessonDay] = S.history[lessonDay] || []).push(id); // remembered for the next recap
  }
  Q.list.shift();
  if (next.st === 'learn') Q.list.splice(Math.min(g === 1 ? 3 : 6, Q.list.length), 0, id); // see it again this session
  else Q.done++;
  persistQ(); renderStreak(); viewStudy();
}

function viewBrowse() {
  const decks = Object.keys(DATA.decks);
  view().innerHTML = `<input id="q" class="wide search" type="search" placeholder="${t('search')}">
    <div class="filters"><button class="chip on" data-d="">${t('all')}</button>${decks.map(d => `<button class="chip" data-d="${d}">${esc(deckName(d).split(/[(:]/)[0])}</button>`).join('')}</div>
    <div class="filters" id="topics"></div>
    <button class="primary big" id="practiseList"></button>
    <ul class="list" id="list"></ul>`;
  let deck = '', topic = '', shown = [];
  const drawTopics = () => {
    const tps = [...new Set(Object.values(DATA.words).filter(w => !deck || w.deck === deck).map(w => w.topic).filter(Boolean))].sort();
    if (topic && !tps.includes(topic)) topic = '';
    $('#topics').innerHTML = `<button class="chip small-chip ${topic ? '' : 'on'}" data-tp="">${t('allTopics')}</button>` + tps.map(x => `<button class="chip small-chip ${x === topic ? 'on' : ''}" data-tp="${x}">#${x}</button>`).join('');
    $('#topics').querySelectorAll('button').forEach(b => b.onclick = () => { topic = b.dataset.tp; drawTopics(); draw(); });
  };
  const draw = () => {
    const q = norm($('#q').value);
    const items = Object.values(DATA.words).filter(w => (!deck || w.deck === deck) && (!topic || w.topic === topic) &&
      (!q || norm(w.de).includes(q) || norm(w.es).includes(q) || norm(w.en).includes(q)));
    shown = items;
    $('#practiseList').textContent = `${t('practiseThese')} · ${Math.min(items.length, 40)}`;
    $('#practiseList').disabled = !items.length;
    $('#list').innerHTML = items.slice(0, 300).map(w => {
      const c = S.cards[cardId(w.id, 'r')]; const dot = !c ? '' : c.st === 'review' && c.days >= 7 ? 'g' : 'y';
      return `<li data-id="${w.id}"><span class="dot ${dot}"></span><span class="w">${w.art ? `<span class="art ${artClass(w.art)}">${w.art}</span> ` : ''}${esc(w.de)}</span><span class="m">${esc(meaning(w))}</span></li>`;
    }).join('');
  };
  $('#q').addEventListener('input', draw);
  drawTopics();
  view().querySelectorAll('.filters:not(#topics) button').forEach(b => b.addEventListener('click', () => {
    view().querySelectorAll('.filters:not(#topics) button').forEach(x => x.classList.remove('on')); b.classList.add('on'); deck = b.dataset.d; drawTopics(); draw();
  }));
  $('#practiseList').onclick = () => {
    // studied words first, then new ones, up to 40
    const seen = shown.filter(w => S.cards[cardId(w.id, 'r')]), fresh = shown.filter(w => !S.cards[cardId(w.id, 'r')]);
    const pick = [...shuffle(seen), ...fresh].slice(0, 40).map(w => w.id);
    startPractice(practiceIdsForWords(pick), [deck && deckName(deck), topic && '#' + topic, $('#q').value].filter(Boolean).join(' · ') || t('all'));
  };
  $('#list').addEventListener('click', e => { const li = e.target.closest('li'); if (li && !e.target.closest('.spk')) openModal(headword(DATA.words[li.dataset.id]) + details(DATA.words[li.dataset.id])); });
  draw();
}

function viewGrammar() {
  const ui = S.settings.ui; const lv = ['A2', 'B1', 'B2', 'C1'];
  view().innerHTML = lv.map(L => {
    const tps = DATA.grammar.filter(x => x.lvl === L); if (!tps.length) return '';
    return `<h3 class="lvl">${t('level')} ${L}</h3><ul class="list topics">${tps.map(tp => {
      const seen = tp.drills.filter((_, i) => S.cards[`g:${tp.id}:${i}`]).length;
      return `<li data-t="${tp.id}"><span class="w">${esc(tp[ui])}</span><span class="m">${seen}/${tp.drills.length} ${t('drills')}</span></li>`;
    }).join('')}</ul>`;
  }).join('');
  view().querySelectorAll('[data-t]').forEach(li => li.addEventListener('click', () => {
    const tp = DATA.grammar.find(x => x.id === li.dataset.t);
    openModal(`<h2>${esc(tp[ui])}</h2><p class="muted">${esc(tp.de)} · ${tp.lvl}</p><p>${esc(ui === 'en' ? tp.explEn : tp.explEs)}</p>
      <button class="primary" id="pt">${t('practiceTopic')}</button>`);
    $('#pt').addEventListener('click', () => { closeModal(); startPractice(buildQueue(tp.id), tp[ui]); });
  }));
}

function viewSettings() {
  const s = S.settings;
  view().innerHTML = `<form class="settings" onsubmit="return false">
    <label>${t('uiLang')}<select id="ui"><option value="en">English</option><option value="es">Español</option></select></label>
    <label>${t('newPerDay')} <b id="npdv">${s.newPerDay}</b><input id="npd" type="range" min="0" max="60" step="5" value="${s.newPerDay}"></label>
    <label>${t('grammarPerDay')} <b id="gpdv">${s.grammarPerDay}</b><input id="gpd" type="range" min="0" max="20" value="${s.grammarPerDay}"></label>
    <fieldset><legend>${t('decks')}</legend>${Object.keys(DATA.decks).map(d => `<label class="row"><input type="checkbox" data-deck="${d}" ${s.decks[d] !== false ? 'checked' : ''}> ${esc(deckName(d))} <small>(${DATA.decks[d].words.length})</small></label>`).join('')}</fieldset>
    <label>${t('voice')}<select id="voice"><option value="">Auto</option>${VOICES.map(v => `<option value="${esc(v.voiceURI)}">${esc(v.name)} (${v.lang})</option>`).join('')}</select></label>
    ${VOICES.length ? '' : `<p class="hint">${t('noVoice')}</p>`}
    <label>${t('rate')} <b id="ratev">${s.rate}</b><input id="rate" type="range" min="0.5" max="1.2" step="0.05" value="${s.rate}"></label>
    <label class="row"><input type="checkbox" id="auto" ${s.autoplay ? 'checked' : ''}> ${t('autoplay')}</label>
    <button type="button" id="tv">${t('testVoice')}</button>
    <hr>
    <p class="hint">${t('persistWarn')}</p>
    <button type="button" id="exp">${t('exportB')}</button>
    <label class="filebtn">${t('importB')}<input type="file" id="imp" accept="application/json,.json" hidden></label>
    <button type="button" class="danger" id="rst">${t('reset')}</button>
    <p class="muted small"><a href="#guide">${t('guide')}</a> · ${window.APP_VERSION || ''} · <a href="?reset">reset app cache</a></p>
  </form>`;
  $('#ui').value = s.ui; $('#voice').value = s.voice;
  const upd = () => { save(); };
  $('#ui').onchange = e => { s.ui = e.target.value; upd(); setTab('settings'); viewSettings(); };
  $('#npd').oninput = e => { s.newPerDay = +e.target.value; $('#npdv').textContent = s.newPerDay; upd(); };
  $('#gpd').oninput = e => { s.grammarPerDay = +e.target.value; $('#gpdv').textContent = s.grammarPerDay; upd(); };
  view().querySelectorAll('[data-deck]').forEach(cb => cb.onchange = () => { s.decks[cb.dataset.deck] = cb.checked; upd(); });
  $('#voice').onchange = e => { s.voice = e.target.value; upd(); };
  $('#rate').oninput = e => { s.rate = +e.target.value; $('#ratev').textContent = s.rate; upd(); };
  $('#auto').onchange = e => { s.autoplay = e.target.checked; upd(); };
  $('#tv').onclick = () => speak('Guten Tag! Ich heiße Wortschatz. Brötchen, Mädchen, Eichhörnchen.');
  $('#exp').onclick = exportBackup;
  $('#imp').onchange = e => importBackup(e.target.files[0]);
  $('#rst').onclick = async () => { if (confirm(t('resetConfirm'))) { const ui = s.ui; S = defaultState(); S.settings.ui = ui; await DB.set('state', S); renderStreak(); viewSettings(); } };
}

async function exportBackup() {
  const name = `wortschatz-backup-${today()}.json`;
  const blob = new Blob([JSON.stringify(S)], { type: 'application/json' });
  const file = new File([blob], name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: name }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function importBackup(f) {
  if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (!data.cards || !data.settings) throw new Error('bad file');
    S = { ...defaultState(), ...data, settings: { ...defaultState().settings, ...data.settings } };
    await DB.set('state', S); alert(t('imported')); renderStreak(); viewSettings();
  } catch (e) { alert('Error: ' + e.message); }
}

function viewGuide() {
  const es = S.settings.ui !== 'en';
  view().innerHTML = es ? `<article class="guide">
    <h2>Cómo funciona</h2>
    <p>Cada palabra genera varias tarjetas: <b>Reconocer</b> (alemán → significado), y cuando ya la reconoces se desbloquean <b>Producir</b> (escribirla con artículo), <b>Escuchar</b> (escribir lo que oyes) y, en verbos, <b>Formas</b> (presente, Präteritum y Perfekt).</p>
    <p>El algoritmo <b>FSRS</b> calcula cuándo vas a olvidar cada tarjeta y te la muestra justo antes. Califica con honestidad: <b>Otra vez</b> si fallaste, <b>Difícil</b> si te costó, <b>Bien</b> si la sabías, <b>Fácil</b> si fue inmediato.</p>
    <h2>Colores de género</h2><p><span class="art m">der</span> masculino · <span class="art f">die</span> femenino · <span class="art n">das</span> neutro</p>
    <h2>Pronunciación figurada</h2>
    <p>Mayúsculas = sílaba tónica. Vocal doble = vocal larga (<b>aa, ee, ii, oo, uu</b>).</p>
    <ul><li><b>j</b> = „h“ alemana o „ch“ tras a/o/u (Buch → BUUJ)</li><li><b>ç</b> = „ch“ suave de ich: una „y“ susurrada</li>
    <li><b>sh</b> = sch · <b>ts</b> = z · <b>v</b> = w · <b>f</b> = v</li><li><b>z</b> = s sonora, zumbido de abeja (Sonne → ZO-ne)</li>
    <li><b>gue/gui</b> = g siempre fuerte · <b>ü/ö</b> = i/e con labios de u/o</li><li><b>-a</b> final = -er alemán (Lehrer → LEE-ra)</li></ul>
    <h2>Instalar en el iPhone</h2><p>Abre la web en Safari → botón Compartir → <b>Añadir a pantalla de inicio</b>. Funciona sin conexión.</p>
    <p>Para mejor audio: Ajustes → Accesibilidad → Contenido leído → Voces → Alemán → descarga una voz «Mejorada» (p. ej. Anna). <b>¿Sin sonido?</b> Desactiva el modo silencio (interruptor lateral o botón de Acción) y sube el volumen.</p>
    <h2>Copia de seguridad</h2><p>Tu progreso vive solo en este dispositivo. Usa Ajustes → Exportar de vez en cuando y guárdalo en Archivos/iCloud.</p></article>`
  : `<article class="guide">
    <h2>How it works</h2>
    <p>Each word creates several cards: <b>Recognise</b> (German → meaning). Once you know it, <b>Produce</b> (type it with its article), <b>Listen</b> (type what you hear) and, for verbs, <b>Forms</b> (present, Präteritum, Perfekt) unlock.</p>
    <p>The <b>FSRS</b> algorithm predicts when you'll forget each card and shows it just before. Rate honestly: <b>Again</b> if you missed it, <b>Hard</b> if it was a struggle, <b>Good</b> if you knew it, <b>Easy</b> if instant.</p>
    <h2>Gender colours</h2><p><span class="art m">der</span> masculine · <span class="art f">die</span> feminine · <span class="art n">das</span> neuter</p>
    <h2>Respelling key</h2>
    <p>CAPITALS = stressed syllable. <b>ah, ay, ee, oh, oo</b> = long vowels.</p>
    <ul><li><b>kh</b> = throaty ch after a/o/u (Buch → BOOKH)</li><li><b>ç</b> = soft ch of ich, like the „h“ in „huge“</li>
    <li><b>sh</b> = sch · <b>ts</b> = z · <b>v</b> = w · <b>f</b> = v</li><li><b>z</b> = voiced s (Sonne → ZON-nuh)</li>
    <li><b>ü/ö</b> = „ee“/„ay“ with rounded lips · <b>uh</b> = final -e/-er</li></ul>
    <h2>Install on iPhone</h2><p>Open the site in Safari → Share → <b>Add to Home Screen</b>. Works offline.</p>
    <p>Better audio: Settings → Accessibility → Spoken Content → Voices → German → download an “Enhanced” voice (e.g. Anna). <b>No sound?</b> Turn off Silent Mode (side switch or Action button) and turn the volume up.</p>
    <h2>Backups</h2><p>Progress lives only on this device. Use Settings → Export now and then and save it to Files/iCloud.</p></article>`;
}


/* ---------------- last class recap ---------------- */
// Quizzes the items first learned on the most recent previous study day. Misses go back into today's reviews.
const dayKey = ts => { const d = new Date(ts); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const parseDay = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
function lastLesson() {
  const td = today();
  let days = Object.keys(S.history || {}).filter(d => d !== td && S.history[d].length);
  // fallback for progress made before this feature existed: group by the day a card was last studied
  if (!days.length) {
    const by = {};
    for (const [id, c] of Object.entries(S.cards)) if (c.last && c.reps <= 3) { const d = dayKey(c.last); if (d !== td) (by[d] = by[d] || []).push(id); }
    days = Object.keys(by); if (!days.length) return null;
    days.sort((a, b) => parseDay(b) - parseDay(a)); return { date: days[0], ids: by[days[0]] };
  }
  days.sort((a, b) => parseDay(b) - parseDay(a));
  return { date: days[0], ids: S.history[days[0]] };
}
// one quiz item per word / grammar drill
function recapItems(lesson) {
  const seen = new Set(), items = [];
  for (const id of lesson.ids) {
    const c = parseCard(id); if (!c) continue;
    const key = c.kind === 'g' || c.kind === 'x' ? id : c.w.id; if (seen.has(key)) continue; seen.add(key);
    items.push(c.kind === 'g' ? { type: 'gap', c, id } : c.kind === 'x' ? { type: 'ex', c, id } : { w: c.w, id: cardId(c.w.id, 'r') });
  }
  const pick = shuffle(items).slice(0, 15);
  pick.forEach(it => { // choose a question type per word, mixing directions
    if (it.type) return;
    const opts = ['meaning', 'reverse']; if (it.w.art) opts.push('gender'); if (it.w.pos === 'v' && it.w.pp) opts.push('aux');
    it.type = opts[Math.floor(Math.random() * opts.length)];
  });
  return pick;
}
function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function distractors(w, n, field) {
  const pool = Object.values(DATA.words).filter(x => x.id !== w.id && x.pos === w.pos && field(x) !== field(w));
  const same = shuffle(pool.filter(x => x.deck === w.deck)); const rest = shuffle(pool.filter(x => x.deck !== w.deck));
  const out = []; for (const x of [...same, ...rest]) { if (!out.some(o => field(o) === field(x))) out.push(x); if (out.length >= n) break; }
  return out;
}
const fmtDay = k => parseDay(k).toLocaleDateString(S.settings.ui === 'en' ? 'en-GB' : 'es', { weekday: 'long', day: 'numeric', month: 'short' });
function recapBanner() {
  const L = lastLesson(); if (!L) return '';
  const done = S.recaps[today()];
  if (done && done.skipped) return '';
  if (done) return `<section class="recap-card done-r"><div><b>${t('recapTitle')}</b><span>${t('recapScore')}: ${done.score}/${done.total} · ${fmtDay(done.from)}</span></div><button id="recapGo">${t('recapRedo')}</button></section>`;
  const n = new Set(L.ids.map(id => id.startsWith('g:') ? id : id.split(':')[0])).size;
  return `<section class="recap-card"><div><b>${t('recapTitle')}</b><span>${Math.min(n, 15)} ${t('recapItems')} · ${fmtDay(L.date)}</span></div>
    <div class="rbtns"><button class="primary" id="recapGo">${t('recapStart')}</button><button id="recapSkip">${t('recapSkip')}</button></div></section>`;
}
let R = null, recapDate = null; // R = { from, items, i, score, missed:[] }
function lessonOn(date) { return S.history[date] && S.history[date].length ? { date, ids: S.history[date] } : null; }
function viewRecap() {
  if (!R) {
    const L = (recapDate && lessonOn(recapDate)) || lastLesson(); recapDate = null;
    if (!L) { location.hash = '#home'; return; }
    R = { from: L.date, items: recapItems(L), i: 0, score: 0, missed: [], isLast: L.date === lastLesson()?.date };
  }
  if (R.i >= R.items.length) return recapResults();
  const it = R.items[R.i]; const pct = Math.round(100 * R.i / R.items.length);
  let q = '', opts = null, correct = null, typed = null;
  if (it.type === 'ex') {
    view().innerHTML = `<div class="recap-head"><b>${t('recapTitle')}</b><span>${R.i + 1}/${R.items.length}</span></div>
      <div class="progress"><i style="width:${pct}%"></i></div><article class="flash"><div class="chips"><span class="chip">${esc(it.c.u.lvl)}·${it.c.u.n}</span></div><div id="exhost"></div></article><div class="actions" id="actions"></div>`;
    let counted = false;
    const fin = ok => { if (counted) return; counted = true; if (ok) R.score++; else R.missed.push(it);
      $('#actions').innerHTML = `<button class="primary big" id="next">${R.i + 1 < R.items.length ? t('recapNext') : t('recapFinish')}</button>`;
      $('#next').onclick = () => { R.i++; viewRecap(); }; };
    const host = $('#exhost');
    host.addEventListener('override', () => { const k = R.missed.indexOf(it); if (k >= 0) { R.missed.splice(k, 1); R.score++; } });
    renderExercise(host, it.c.ex, ok => fin(ok));
    return;
  }
  if (it.type === 'gap') {
    const d = it.c.drill, parts = d.q.split('___');
    q = `<p class="muted">${esc(it.c.topic[S.settings.ui])}</p><div class="cloze">${esc(parts[0])}<input id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">${esc(parts[1] || '')}</div>`;
    typed = d.a;
  } else {
    const w = it.w;
    if (it.type === 'meaning') {
      q = `<p class="muted">${t('recapQMeaning')}</p>${headword(w)}`;
      opts = shuffle([w, ...distractors(w, 3, meaning)]).map(x => ({ label: meaning(x), ok: x === w }));
    } else if (it.type === 'reverse') {
      q = `<p class="muted">${t('recapQReverse')}</p><div class="prompt">${esc(meaning(w))}</div>`;
      opts = shuffle([w, ...distractors(w, 3, withArt)]).map(x => ({ label: withArt(x), ok: x === w }));
    } else if (it.type === 'gender') {
      q = `<p class="muted">${t('recapQGender')}</p><div class="head big"><span class="lemma">${esc(w.de)}</span></div><div class="muted">${esc(meaning(w))}</div>`;
      opts = ['der', 'die', 'das'].map(a => ({ label: a, ok: a === w.art }));
    } else if (it.type === 'aux') {
      q = `<p class="muted">${t('recapQAux')}</p><div class="prompt">er ___ ${esc(w.refl ? 'sich ' + w.pp : w.pp)}</div><div class="muted">${esc(w.de)} · ${esc(meaning(w))}</div>`;
      opts = ['hat', 'ist'].map(a => ({ label: a, ok: (a === 'ist') === (w.aux === 'sein') }));
    }
  }
  view().innerHTML = `<div class="recap-head"><b>${t('recapTitle')}</b><span>${R.i + 1}/${R.items.length}</span></div>
    <div class="progress"><i style="width:${pct}%"></i></div>
    <article class="flash">${q}
      ${opts ? `<div class="mc">${opts.map((o, i) => `<button data-i="${i}">${esc(o.label)}</button>`).join('')}</div>` : ''}
      <div class="result" id="result" hidden></div><div id="more"></div></article>
    <div class="actions" id="actions">${typed ? `<button class="primary big" id="check">${t('check')}</button>` : ''}</div>`;
  const finish = (ok, answerText) => {
    if (ok) R.score++; else R.missed.push(it);
    $('#result').hidden = false; $('#result').className = 'result ' + (ok ? 'ok' : 'wrong');
    $('#result').innerHTML = `<b>${ok ? t('correct') : t('wrong')}</b>${ok ? '' : ` · ${t('expected')}: <span class="de">${esc(answerText)}</span>`}`;
    if (it.w) { $('#more').innerHTML = `<div class="back">${headword(it.w, false)}<div class="meaning">${esc(meaning(it.w))}<span class="other"> · ${esc(otherMeaning(it.w))}</span></div>${it.w.ex ? `<div class="ex"><div class="de">${esc(it.w.ex)} ${spk(it.w.ex)}</div></div>` : ''}</div>`; speak(withArt(it.w)); }
    else $('#more').innerHTML = `<p class="muted">${esc(S.settings.ui === 'en' ? it.c.drill.whyEn : it.c.drill.whyEs)}</p>`;
    $('#actions').innerHTML = `<button class="primary big" id="next">${R.i + 1 < R.items.length ? t('recapNext') : t('recapFinish')}</button>`;
    $('#next').onclick = () => { R.i++; viewRecap(); };
  };
  if (opts) view().querySelectorAll('.mc button').forEach(b => b.addEventListener('click', () => {
    const o = opts[+b.dataset.i]; const right = opts.find(x => x.ok);
    view().querySelectorAll('.mc button').forEach((x, i) => { x.disabled = true; if (opts[i].ok) x.classList.add('good'); });
    if (!o.ok) b.classList.add('bad');
    finish(o.ok, right.label);
  }));
  if (typed) {
    $('#check').onclick = () => { const j = judge($('#ans').value, typed); $('#ans').readOnly = true; $('#ans').classList.add(j === 'ok' ? 'good' : 'bad'); finish(j === 'ok', typed[0]); };
    $('#ans').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#check')?.click(); } });
  }
}
function viewLessons() {
  const days = Object.keys(S.history || {}).filter(d => S.history[d].length).sort((a, b) => parseDay(b) - parseDay(a));
  if (!days.length) { view().innerHTML = `<h2>${t('pastLessons')}</h2><p class="muted">${t('noLessons')}</p>`; return; }
  view().innerHTML = `<h2>${t('pastLessons')}</h2><p class="muted small">${t('pastLessonsHint')}</p>` + days.map(d => {
    const ids = S.history[d]; const words = [...new Set(ids.filter(i => !i.startsWith('g:')).map(i => i.split(':')[0]))].map(w => DATA.words[w]).filter(Boolean);
    const gTopics = [...new Set(ids.filter(i => i.startsWith('g:')).map(i => i.split(':')[1]))].map(id => DATA.grammar.find(x => x.id === id)).filter(Boolean);
    const log = (S.recapLog || {})[d];
    return `<section class="lesson"><div class="lh"><b>${esc(fmtDay(d))}</b>${d === today() ? `<span class="chip">${t('todayLbl')}</span>` : ''}${S.session && S.session.day === d && S.session.list.length ? `<span class="chip warn">${t('unfinishedChip')} · ${S.session.list.length}</span>` : ''}${log ? `<span class="chip">${t('recapScore')} ${log.score}/${log.total}</span>` : ''}</div>
      <div class="lw">${words.slice(0, 14).map(w => `${w.art ? `<span class="art ${artClass(w.art)}">${w.art}</span> ` : ''}${esc(w.de)}`).join(' · ')}${words.length > 14 ? ` <span class="muted">+${words.length - 14}</span>` : ''}</div>
      ${gTopics.length ? `<div class="lg">§ ${gTopics.map(x => esc(x[S.settings.ui])).join(' · ')}</div>` : ''}
      <div class="rbtns"><button data-quiz="${d}">${t('quizLbl')}</button><button class="primary" data-study="${d}">${t('studyAgain')}</button></div></section>`;
  }).join('');
  view().querySelectorAll('[data-quiz]').forEach(b => b.onclick = () => { R = null; recapDate = b.dataset.quiz; location.hash = '#recap'; });
  view().querySelectorAll('[data-study]').forEach(b => b.onclick = () => {
    const ids = S.history[b.dataset.study];
    const wids = [...new Set(ids.filter(i => !i.startsWith('g:')).map(i => i.split(':')[0]))];
    startPractice([...practiceIdsForWords(wids), ...ids.filter(i => i.startsWith('g:'))], fmtDay(b.dataset.study));
  });
}
function recapResults() {
  const now = Date.now();
  // anything missed goes straight back into learning so it's reviewed today
  for (const it of R.missed) {
    const id = it.type === 'gap' ? it.id : it.id;
    S.cards[id] = schedule(S.cards[id], 1, now);
  }
  if (R.isLast) S.recaps[today()] = { from: R.from, score: R.score, total: R.items.length, missed: R.missed.length };
  (S.recapLog = S.recapLog || {})[R.from] = { score: R.score, total: R.items.length, on: today() };
  rollDay(); bumpStreak(); save(); renderStreak();
  const pct = R.items.length ? Math.round(100 * R.score / R.items.length) : 0;
  const verdict = pct >= 90 ? t('recapGreat') : pct >= 70 ? t('recapGood') : t('recapWeak');
  view().innerHTML = `<div class="done"><div class="emoji">${pct >= 90 ? '🏆' : pct >= 70 ? '👍' : '🔁'}</div>
    <h2>${R.score}/${R.items.length} · ${pct}%</h2><p>${verdict}</p>
    ${R.missed.length ? `<section class="card-lite" style="text-align:left"><h3>${t('recapMissed')}</h3><ul class="missed">${R.missed.map(it => it.w
      ? `<li><span>${it.w.art ? `<span class="art ${artClass(it.w.art)}">${it.w.art}</span> ` : ''}<b>${esc(it.w.de)}</b></span><span class="muted">${esc(meaning(it.w))}</span></li>`
      : it.type === 'ex' ? `<li><span>${esc(it.c.ex.q || L(it.c.ex.prompt) || L(it.c.u.title))}</span></li>`
      : `<li><span>${esc(it.c.drill.q.replace('___', it.c.drill.a[0]))}</span></li>`).join('')}</ul><p class="hint">${t('recapRequeued')}</p></section>` : ''}
    <a class="primary big" href="#home" style="margin-top:16px">${t('backHome')}</a></div>`;
  R = null;
}

/* ---------------- modal ---------------- */
function openModal(html) { $('#modalBody').innerHTML = html; $('#modal').hidden = false; }
function closeModal() { $('#modal').hidden = true; }

/* ---------------- router ---------------- */
function route() {
  closeModal();
  const full = (location.hash || '#home').slice(1);
  const [name, arg] = full.split('/');
  if (name === 'lesson') { setTab('course'); return viewLesson(arg); }
  const views = { course: viewCourse, lessons: viewLessons, recap: viewRecap, home: viewHome, study: viewStudy, browse: viewBrowse, grammar: viewGrammar, settings: viewSettings, guide: viewGuide };
  setTab(['guide', 'recap', 'lessons'].includes(name) ? 'home' : name === 'grammar' ? 'course' : name);
  (views[name] || viewHome)();
  view().scrollTop = 0; window.scrollTo(0, 0);
}

/* ---------------- boot ---------------- */
(async function boot() {
  await DB.open();
  S = (await DB.get('state')) || defaultState();
  S.history = S.history || {}; S.recaps = S.recaps || {};
  if ((S.v || 1) < 2) { S.settings = { ...(S.settings || {}), ui: 'en' }; S.v = 2; DB.set('state', S); }
  S.settings = { ...defaultState().settings, ...S.settings, decks: { ...defaultState().settings.decks, ...(S.settings?.decks || {}) } };
  try { await loadData(); } catch (e) { view().innerHTML = `<p class="pad">Could not load data: ${esc(e.message)}</p>`; return; }
  navigator.storage?.persist?.();
  document.addEventListener('click', e => { const b = e.target.closest('.spk'); if (b) { e.preventDefault(); e.stopPropagation(); speak(b.dataset.say, b.textContent.includes('🐢')); } }, true);
  document.addEventListener('pointerdown', unlockSpeech, { capture: true, passive: true });
  document.addEventListener('touchend', unlockSpeech, { capture: true, passive: true });
  $('#modalClose').onclick = closeModal; $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  window.addEventListener('hashchange', route);
  renderStreak(); route();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {});

  }
})();
