/* Wortschatz – course engine: lessons (Lektionen) with text, grammar, vocabulary and varied exercises.
   Loaded after app.js and shares its globals (S, DATA, t, esc, speak, judge, schedule, …). */
'use strict';

Object.assign(T.en, {
  navCourse: 'Course', navReview: 'Review', courseTitle: 'Course', grammarRef: 'Grammar reference',
  lesson: 'Lesson', goals: 'In this lesson you will', start: 'Start session', startLesson: 'Start lesson', resumeLesson: 'Resume lesson',
  redoLesson: 'Redo lesson', nextLesson: 'Next lesson', todaysLesson: 'Today\'s lesson', continueLbl: 'Continue',
  stepText: 'Text', stepVocab: 'Words', stepGrammar: 'Grammar', stepPractice: 'Practice', stepDone: 'Done',
  showTr: 'Show translation', hideTr: 'Hide translation', playAll: 'Play all', comprehension: 'Did you understand?',
  vocabIntro: 'Tap a word for details. These words go into your reviews when you continue.',
  addedWords: 'words added to your reviews', tableLbl: 'Table', examplesLbl: 'Examples', tipLbl: 'Remember',
  mistakesLbl: 'Typical mistakes', wrongLbl: 'wrong', rightLbl: 'right',
  exGap: 'Fill in the gaps', exMc: 'Choose the right answer', exOrder: 'Build the sentence', exTransform: 'Rewrite the sentence',
  exFix: 'Find and correct the mistake', exMatch: 'Match the pairs', exSpeak: 'Say it out loud, then compare',
  tapWords: 'Tap the words in the right order', clear: 'Clear', countCorrect: 'I was right', modelAnswer: 'Model answer',
  also: 'Also correct', lessonDone: 'Lesson complete!', yourScore: 'Your score', reviewMistakes: 'Practise my mistakes',
  backCourse: 'Back to course', notStarted: 'Not started', inProgress: 'In progress', doneLbl2: 'Done',
  levelA2: 'A2 · Consolidation', levelB1: 'B1 · Independent', levelB2: 'B2 · Upper intermediate', levelC1: 'C1 · Advanced',
  comingSoon: 'More lessons are on the way.', kind_x: 'Exercise', exercisesLbl: 'exercises', wordsLbl: 'words', nextBtn: 'Next',
  reveal: 'Reveal', saidIt: 'I said it right', notQuite: 'Not quite'
});
Object.assign(T.es, {
  navCourse: 'Curso', navReview: 'Repaso', courseTitle: 'Curso', grammarRef: 'Referencia gramatical',
  lesson: 'Lección', goals: 'En esta lección vas a', startLesson: 'Empezar lección', resumeLesson: 'Continuar lección',
  redoLesson: 'Repetir lección', nextLesson: 'Siguiente lección', todaysLesson: 'Lección de hoy', continueLbl: 'Continuar',
  stepText: 'Texto', stepVocab: 'Palabras', stepGrammar: 'Gramática', stepPractice: 'Práctica', stepDone: 'Fin',
  showTr: 'Mostrar traducción', hideTr: 'Ocultar traducción', playAll: 'Escuchar todo', comprehension: '¿Lo entendiste?',
  vocabIntro: 'Toca una palabra para ver detalles. Al continuar, estas palabras pasan a tus repasos.',
  addedWords: 'palabras añadidas a tus repasos', tableLbl: 'Tabla', examplesLbl: 'Ejemplos', tipLbl: 'Recuerda',
  mistakesLbl: 'Errores típicos', wrongLbl: 'mal', rightLbl: 'bien',
  exGap: 'Completa los huecos', exMc: 'Elige la respuesta correcta', exOrder: 'Construye la frase', exTransform: 'Reescribe la frase',
  exFix: 'Encuentra y corrige el error', exMatch: 'Une las parejas', exSpeak: 'Dilo en voz alta y compara',
  tapWords: 'Toca las palabras en el orden correcto', clear: 'Borrar', countCorrect: 'Lo tenía bien', modelAnswer: 'Respuesta modelo',
  also: 'También correcto', lessonDone: '¡Lección terminada!', yourScore: 'Tu resultado', reviewMistakes: 'Practicar mis errores',
  backCourse: 'Volver al curso', notStarted: 'Sin empezar', inProgress: 'En curso', doneLbl2: 'Hecha',
  levelA2: 'A2 · Consolidación', levelB1: 'B1 · Independiente', levelB2: 'B2 · Intermedio alto', levelC1: 'C1 · Avanzado',
  comingSoon: 'Pronto llegarán más lecciones.', kind_x: 'Ejercicio', exercisesLbl: 'ejercicios', wordsLbl: 'palabras', nextBtn: 'Siguiente',
  reveal: 'Mostrar', saidIt: 'Lo dije bien', notQuite: 'No del todo'
});

const L = o => (o && typeof o === 'object') ? (o[S.settings.ui] ?? o.en ?? '') : (o ?? '');

/* ---------------- loading ---------------- */
DATA.units = []; DATA.unitById = {};
async function loadCourse() {
  try {
    const idx = await fetch('data/course/index.json').then(r => r.json());
    const units = await Promise.all(idx.units.map(f => fetch(`data/course/${f}.json`).then(r => r.json())));
    const words = [];
    units.forEach((u, n) => {
      u.order = n; DATA.units.push(u); DATA.unitById[u.id] = u;
      u.wordIds = (u.words || []).map(w => {
        if (w.ref) return w.ref;                       // reuse a word from another deck
        w.deck = 'course'; w.unit = u.id; DATA.words[w.id] = w; words.push(w); return w.id;
      });
    });
    DATA.decks.course = { deck: 'course', nameEn: 'Course vocabulary', nameEs: 'Vocabulario del curso', words };
  } catch (e) { console.warn('course not loaded', e); }
}

/* ---------------- exercise engine ---------------- */
// renderExercise(host, ex, done(ok, model)) – one exercise with its own Check button. Used in lessons, reviews and recaps.
const INSTR = { gap: 'exGap', mc: 'exMc', order: 'exOrder', transform: 'exTransform', fix: 'exFix', match: 'exMatch', speak: 'exSpeak' };
const inp = (cls = '', ph = '') => `<input class="${cls}" placeholder="${esc(ph)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`;
function sentenceJudge(val, accepted) {
  const x = norm(val); if (!x) return 'wrong';
  for (const a of accepted) { const y = norm(a); if (x === y) return 'ok'; if (y.length > 12 && lev(x, y) <= 2) return 'almost'; }
  return 'wrong';
}
function renderExercise(host, ex, done) {
  const instr = L(ex.instr) || t(INSTR[ex.t] || 'exGap');
  let body = '', check;
  const why = L(ex.why);
  const finish = (ok, model, extraHtml = '') => {
    const r = host.querySelector('.exres'); r.hidden = false; r.className = 'exres result ' + (ok === true ? 'ok' : ok === 'almost' ? 'almost' : 'wrong');
    r.innerHTML = `<b>${ok === true ? t('correct') : ok === 'almost' ? t('almost') : t('wrong')}</b>${ok !== true && model ? ` · <span class="de">${esc(model)}</span>` : ''}${extraHtml}${why ? `<p class="why">${esc(why)}</p>` : ''}`;
    host.querySelector('.excheck')?.remove();
    if (ex.say !== false && model && /[a-zäöüß]/i.test(model)) speak(model);
    done(ok === true || ok === 'almost', model);
  };
  const selfGrade = (model) => { // free-text answers: let the learner override when their variant is also correct
    const b = document.createElement('button'); b.className = 'linkish'; b.textContent = t('countCorrect');
    b.onclick = () => { b.remove(); const r = host.querySelector('.exres'); r.className = 'exres result ok'; r.querySelector('b').textContent = t('correct'); host.dispatchEvent(new CustomEvent('override')); };
    host.querySelector('.exres').appendChild(b);
  };

  if (ex.t === 'gap') {
    const parts = ex.q.split('___');
    body = `<div class="cloze">${parts.map((p, i) => esc(p) + (i < parts.length - 1 ? inp('gap', ex.hints?.[i] || '') : '')).join('')}</div>`;
    check = () => {
      const ins = [...host.querySelectorAll('input.gap')];
      const res = ins.map((el, i) => { const acc = Array.isArray(ex.a[i]) ? ex.a[i] : [ex.a[i]]; const j = judge(el.value, acc); el.classList.add(j === 'ok' ? 'good' : j === 'wrong' ? 'bad' : 'meh'); el.readOnly = true; return j; });
      const all = res.every(j => j === 'ok') ? true : res.every(j => j !== 'wrong') ? 'almost' : false;
      const model = parts.map((p, i) => p + (i < parts.length - 1 ? (Array.isArray(ex.a[i]) ? ex.a[i][0] : ex.a[i]) : '')).join('');
      finish(all, model);
    };
  } else if (ex.t === 'mc') {
    const order = shuffle(ex.o.map((o, i) => i));
    body = `${ex.q ? `<div class="exq">${esc(ex.q)}</div>` : ''}<div class="mc">${order.map(i => `<button data-i="${i}">${esc(ex.o[i])}</button>`).join('')}</div>`;
  } else if (ex.t === 'order') {
    const tiles = shuffle(ex.words.map((w, i) => ({ w, i })));
    body = `${ex.tr ? `<div class="muted extr">${esc(L(ex.tr))}</div>` : ''}<div class="built" aria-live="polite"></div><div class="tiles">${tiles.map(x => `<button class="tile" data-i="${x.i}">${esc(x.w)}</button>`).join('')}</div><button class="linkish clr">${t('clear')}</button>`;
    check = () => {
      const val = [...host.querySelectorAll('.built .tile')].map(b => b.textContent).join(' ');
      const acc = ex.a || [ex.words.join(' ')];
      const ok = acc.some(a => norm(a) === norm(val));
      host.querySelectorAll('.tile').forEach(b => b.disabled = true);
      finish(ok, acc[0]);
    };
  } else if (ex.t === 'transform' || ex.t === 'fix') {
    body = `<div class="exq de">${esc(ex.q)}</div>${ex.cue ? `<div class="muted">→ ${esc(L(ex.cue))}</div>` : ''}<textarea class="long" rows="2" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false"></textarea>`;
    check = () => {
      const ta = host.querySelector('textarea'); ta.readOnly = true;
      const j = sentenceJudge(ta.value, ex.a);
      ta.classList.add(j === 'ok' ? 'good' : j === 'wrong' ? 'bad' : 'meh');
      const others = ex.a.length > 1 ? `<div class="muted small">${t('also')}: ${ex.a.slice(1).map(esc).join(' · ')}</div>` : '';
      finish(j === 'ok' ? true : j === 'almost' ? 'almost' : false, ex.a[0], others);
      if (j === 'wrong') selfGrade(ex.a[0]);
    };
  } else if (ex.t === 'match') {
    const left = shuffle(ex.pairs.map((p, i) => ({ s: p[0], i }))), right = shuffle(ex.pairs.map((p, i) => ({ s: L(p[1]) || p[1], i })));
    body = `<div class="match"><div>${left.map(x => `<button class="ml" data-i="${x.i}">${esc(x.s)}</button>`).join('')}</div><div>${right.map(x => `<button class="mr" data-i="${x.i}">${esc(x.s)}</button>`).join('')}</div></div>`;
  } else if (ex.t === 'speak') {
    body = `<div class="exq">${esc(L(ex.prompt))}</div><div class="model" hidden><span class="de">${esc(ex.a[0])}</span> ${spk(ex.a[0])}</div>`;
  }

  host.innerHTML = `<div class="exi muted">${esc(instr)}</div>${body}<div class="exres" hidden></div>
    ${check ? `<button class="primary big excheck">${t('check')}</button>` : ex.t === 'speak' ? `<button class="primary big excheck">${t('reveal')}</button>` : ''}`;

  if (ex.t === 'mc') host.querySelectorAll('.mc button').forEach(b => b.onclick = () => {
    const i = +b.dataset.i; host.querySelectorAll('.mc button').forEach(x => { x.disabled = true; if (+x.dataset.i === ex.c) x.classList.add('good'); });
    if (i !== ex.c) b.classList.add('bad');
    finish(i === ex.c, ex.o[ex.c]);
  });
  if (ex.t === 'order') {
    const built = host.querySelector('.built'), pool = host.querySelector('.tiles');
    host.querySelectorAll('.tile').forEach(b => b.onclick = () => { if (b.disabled) return; (b.parentElement === pool ? built : pool).appendChild(b); });
    host.querySelector('.clr').onclick = () => [...built.children].forEach(b => pool.appendChild(b));
  }
  if (ex.t === 'match') {
    let sel = null, wrong = 0, left = ex.pairs.length;
    host.querySelectorAll('.ml').forEach(b => b.onclick = () => { if (b.disabled) return; host.querySelectorAll('.ml').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; if (/[a-zäöüß]/i.test(b.textContent)) speak(b.textContent); });
    host.querySelectorAll('.mr').forEach(b => b.onclick = () => {
      if (!sel || b.disabled) return;
      if (sel.dataset.i === b.dataset.i) { sel.disabled = b.disabled = true; sel.classList.add('good'); b.classList.add('good'); sel.classList.remove('sel'); sel = null; if (--left === 0) finish(wrong <= 1, null); }
      else { wrong++; b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 500); }
    });
  }
  if (ex.t === 'speak') host.querySelector('.excheck').onclick = () => {
    host.querySelector('.model').hidden = false; host.querySelector('.excheck').remove(); speak(ex.a[0]);
    const r = host.querySelector('.exres'); r.hidden = false; r.className = 'exres';
    r.innerHTML = `${why ? `<p class="why">${esc(why)}</p>` : ''}<div class="rate two"><button class="r1" data-ok="0"><b>${t('notQuite')}</b></button><button class="r3" data-ok="1"><b>${t('saidIt')}</b></button></div>`;
    r.querySelectorAll('button').forEach(b => b.onclick = () => { r.querySelector('.rate').remove(); done(b.dataset.ok === '1', ex.a[0]); });
  };
  host.querySelector('.excheck:not([data-bound])')?.addEventListener('click', () => check && check());
  host.querySelectorAll('input.gap').forEach((el, i, all) => el.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (all[i + 1]) all[i + 1].focus(); else host.querySelector('.excheck')?.click(); } }));
}

/* ---------------- grammar rendering ---------------- */
function grammarHtml(sections) {
  return sections.map(g => `<section class="gsec">
    ${g.h ? `<h3>${esc(L(g.h))}</h3>` : ''}
    ${g.p ? `<p>${esc(L(g.p)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</p>` : ''}
    ${g.table ? `<div class="tblwrap"><table class="gtable">${g.table.head ? `<thead><tr>${g.table.head.map(h => `<th>${esc(L(h))}</th>`).join('')}</tr></thead>` : ''}<tbody>${g.table.rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="rh"' : ''}>${esc(L(c)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
    ${g.ex ? `<ul class="gex">${g.ex.map(e => `<li><span class="de">${esc(e.de).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</span> ${spk(e.de.replace(/\*\*/g, ''))}<br><span class="muted">${esc(L(e))}</span></li>`).join('')}</ul>` : ''}
    ${g.tip ? `<div class="block note"><h4>${t('tipLbl')}</h4>${esc(L(g.tip)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</div>` : ''}
    ${g.mistakes ? `<div class="mistakes"><h4>${t('mistakesLbl')}</h4>${g.mistakes.map(m => `<div class="mk"><div><span class="bad-t">✗ ${esc(m.wrong)}</span></div><div><span class="ok">✓ ${esc(m.right)}</span></div><div class="muted small">${esc(L(m))}</div></div>`).join('')}</div>` : ''}
  </section>`).join('');
}

/* ---------------- lesson state ---------------- */
const STEPS = ['intro', 'text', 'vocab', 'grammar', 'practice', 'done'];
const lessonState = id => (S.lessons = S.lessons || {})[id] || null;
function nextUnit() {
  const inProg = DATA.units.find(u => { const s = lessonState(u.id); return s && !s.completed; });
  return inProg || DATA.units.find(u => !lessonState(u.id)?.completed) || null;
}
function exCardId(u, i) { return `x:${u.id}:${i}`; }
function logLearned(id) { const d = today(); (S.history[d] = S.history[d] || []).push(id); }

/* ---------------- course view ---------------- */
function viewCourse() {
  const ui = S.settings.ui; const nu = nextUnit();
  const lv = ['A2', 'B1', 'B2', 'C1'];
  let h = `<div class="course-top"><h2>${t('courseTitle')}</h2><a href="#grammar" class="chip">§ ${t('grammarRef')}</a></div>`;
  for (const L2 of lv) {
    const us = DATA.units.filter(u => u.lvl === L2);
    h += `<h3 class="lvl">${t('level' + L2)}</h3>`;
    if (!us.length) { h += `<p class="muted small">${t('comingSoon')}</p>`; continue; }
    h += us.map(u => {
      const st = lessonState(u.id);
      const status = st?.completed ? `<span class="chip ok-chip">✓ ${st.score}/${st.total}</span>` : st ? `<span class="chip warn">${t('inProgress')}</span>` : '';
      return `<a class="unit ${nu && nu.id === u.id ? 'next' : ''} ${st?.completed ? 'done-u' : ''}" href="#lesson/${u.id}">
        <div class="un">${esc(u.lvl)}·${u.n}</div>
        <div class="ub"><b>${esc(L(u.title))}</b><span class="de-t">${esc(u.title.de)}</span><span class="muted small">${esc(L(u.grammarTopic))}</span></div>
        <div class="us">${status}</div></a>`;
    }).join('');
  }
  view().innerHTML = h;
}

/* ---------------- lesson player ---------------- */
let LX = null; // current lesson runtime { u, step, i, results:[] }
function viewLesson(id) {
  const u = DATA.unitById[id]; if (!u) { location.hash = '#course'; return; }
  const st = lessonState(id);
  if (!LX || LX.u.id !== id) LX = { u, step: st && !st.completed ? st.step : 'intro', i: st && !st.completed ? st.i || 0 : 0, results: st && !st.completed ? st.results || [] : [] };
  const save2 = () => { S.lessons[id] = { ...(S.lessons[id] || {}), step: LX.step, i: LX.i, results: LX.results, started: S.lessons[id]?.started || today() }; save(); };
  if (!S.lessons[id] || S.lessons[id].completed && LX.step === 'intro') { /* fresh or redo */ }
  const go = step => { LX.step = step; LX.i = 0; save2(); render(); window.scrollTo(0, 0); };
  const stepBar = () => `<div class="steps">${STEPS.slice(1, 5).map(s => `<span class="${STEPS.indexOf(s) < STEPS.indexOf(LX.step) ? 'past' : s === LX.step ? 'cur' : ''}">${t('step' + s[0].toUpperCase() + s.slice(1))}</span>`).join('')}</div>`;
  const head = `<div class="lhead"><a href="#course" class="back-a">‹ ${t('courseTitle')}</a><span>${esc(u.lvl)} · ${t('lesson')} ${u.n}</span></div>`;

  function render() {
    const s = LX.step;
    if (s === 'intro') {
      const st2 = lessonState(id);
      view().innerHTML = `${head}<article class="flash lesson-intro"><div class="chips"><span class="chip">${u.lvl}</span><span class="chip">${esc(L(u.theme))}</span></div>
        <h2>${esc(L(u.title))}</h2><div class="de-t big-de">${esc(u.title.de)}</div>
        <h4>${t('goals')}</h4><ul class="goals">${(L(u.goals) || []).map(g => `<li>${esc(g)}</li>`).join('')}</ul>
        <div class="muted small">${u.wordIds.length} ${t('wordsLbl')} · ${u.exercises.length} ${t('exercisesLbl')}</div></article>
        <div class="actions"><button class="primary big" id="lgo">${st2?.completed ? t('redoLesson') : st2 ? t('resumeLesson') : t('startLesson')}</button></div>`;
      $('#lgo').onclick = () => { if (st2?.completed) { LX.results = []; } go(st2 && !st2.completed && st2.step && st2.step !== 'intro' ? st2.step : 'text'); };
      return;
    }
    if (s === 'text') {
      const tx = u.text; const showTr = !!S.settings.showTr;
      view().innerHTML = `${head}${stepBar()}<article class="flash"><h3>${esc(tx.title)}</h3>${tx.intro ? `<p class="muted">${esc(L(tx.intro))}</p>` : ''}
        <div class="txtbar"><button id="playall">▶ ${t('playAll')}</button><button id="trt">${showTr ? t('hideTr') : t('showTr')}</button></div>
        <div class="dialog ${tx.kind === 'text' ? 'prose' : ''}">${tx.lines.map((l, i) => `<div class="line" data-i="${i}">${l.sp ? `<span class="sp">${esc(l.sp)}</span>` : ''}<div class="lt"><span class="de">${esc(l.de)}</span> ${spk(l.de)}<div class="tr" ${showTr ? '' : 'hidden'}>${esc(L(l))}</div></div></div>`).join('')}</div>
        ${tx.questions?.length ? `<h4 class="compq">${t('comprehension')}</h4><div id="qs"></div>` : ''}</article>
        <div class="actions"><button class="primary big" id="lnext">${t('continueLbl')}</button></div>`;
      $('#trt').onclick = () => { S.settings.showTr = !showTr; save(); render(); };
      $('#playall').onclick = () => { let k = 0; const lines = tx.lines; const next = () => { if (k >= lines.length) return; const u2 = lines[k++].de; speak(u2); const wait = Math.max(1800, u2.length * 85 / (S.settings.rate || 0.9)); setTimeout(next, wait); }; next(); };
      if (tx.questions?.length) { const qs = $('#qs'); tx.questions.forEach(q => { const d = document.createElement('div'); d.className = 'qbox'; qs.appendChild(d); renderExercise(d, { ...q, t: q.t || 'mc', say: false }, () => {}); }); }
      $('#lnext').onclick = () => go('vocab');
      return;
    }
    if (s === 'vocab') {
      const ws = u.wordIds.map(w => DATA.words[w]).filter(Boolean);
      view().innerHTML = `${head}${stepBar()}<p class="muted small">${t('vocabIntro')}</p><ul class="list" id="vl">${ws.map(w => `<li data-id="${w.id}"><span class="w">${w.art ? `<span class="art ${artClass(w.art)}">${w.art}</span> ` : ''}${esc(w.de)}${w.pl ? `<span class="muted small"> · ${esc(w.pl)}</span>` : ''}</span><span class="m">${esc(meaning(w))}</span></li>`).join('')}</ul>
        <div class="actions"><button class="primary big" id="lnext">${t('continueLbl')}</button></div>`;
      $('#vl').onclick = e => { const li = e.target.closest('li'); if (li && !e.target.closest('.spk')) { const w = DATA.words[li.dataset.id]; speak(withArt(w)); openModal(headword(w) + details(w)); } };
      $('#lnext').onclick = () => {
        const now = Date.now(); let n = 0;
        for (const w of ws) { const cid = cardId(w.id, 'r'); if (!S.cards[cid]) { S.cards[cid] = schedule(undefined, 3, now); logLearned(cid); n++; } }
        if (n) toast(`+${n} ${t('addedWords')}`);
        go('grammar');
      };
      return;
    }
    if (s === 'grammar') {
      view().innerHTML = `${head}${stepBar()}<article class="flash grammar">${grammarHtml(u.grammar)}</article>
        <div class="actions"><button class="primary big" id="lnext">${t('stepPractice')} · ${u.exercises.length}</button></div>`;
      $('#lnext').onclick = () => go('practice');
      return;
    }
    if (s === 'practice') {
      const i = LX.i; const ex = u.exercises[i];
      if (!ex) return complete();
      view().innerHTML = `${head}${stepBar()}<div class="progress"><i style="width:${Math.round(100 * i / u.exercises.length)}%"></i></div>
        <div class="recap-head"><span>${esc(L(ex.topic) || '')}</span><span>${i + 1}/${u.exercises.length}</span></div>
        <article class="flash" id="exhost"></article><div class="actions" id="lact"></div>`;
      let ok0 = null;
      const host = $('#exhost');
      const record = ok => {
        LX.results[i] = ok; save2();
        const cid = exCardId(u, i); S.cards[cid] = schedule(S.cards[cid], ok ? 3 : 1, Date.now()); if (!S.history[today()]?.includes(cid)) logLearned(cid); save();
      };
      host.addEventListener('override', () => { ok0 = true; record(true); });
      renderExercise(host, ex, ok => {
        ok0 = ok; record(ok);
        $('#lact').innerHTML = `<button class="primary big" id="lnext">${i + 1 < u.exercises.length ? t('nextBtn') : t('stepDone')}</button>`;
        $('#lnext').onclick = () => { LX.i = i + 1; save2(); render(); window.scrollTo(0, 0); };
        $('#lnext').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
      return;
    }
    if (s === 'done') return complete();
  }
  function complete() {
    const total = u.exercises.length; const score = LX.results.filter(Boolean).length;
    S.lessons[id] = { completed: today(), score, total, results: LX.results };
    rollDay(); bumpStreak(); save(); renderStreak();
    const wrong = u.exercises.map((e, i) => i).filter(i => !LX.results[i]);
    const pct = Math.round(100 * score / total);
    const nx = DATA.units[u.order + 1];
    view().innerHTML = `${head}<div class="done"><div class="emoji">${pct >= 85 ? '🏆' : pct >= 65 ? '👍' : '🔁'}</div><h2>${t('lessonDone')}</h2>
      <p>${t('yourScore')}: <b>${score}/${total}</b> · ${pct}%</p>
      <div class="rbtns col">${wrong.length ? `<button class="primary" id="rm">${t('reviewMistakes')} · ${wrong.length}</button>` : ''}
      ${nx ? `<a class="primary" href="#lesson/${nx.id}">${t('nextLesson')}: ${esc(L(nx.title))}</a>` : ''}
      <a href="#course" class="btnlike">${t('backCourse')}</a></div></div>`;
    $('#rm')?.addEventListener('click', () => startPractice(wrong.map(i => exCardId(u, i)), L(u.title)));
    LX = null;
  }
  render();
}

/* ---------------- home card ---------------- */
function lessonBanner() {
  const u = nextUnit(); if (!u) return '';
  const st = lessonState(u.id);
  const stepTxt = st && st.step && st.step !== 'intro' ? ` · ${t('step' + st.step[0].toUpperCase() + st.step.slice(1))}${st.step === 'practice' ? ` ${st.i || 0}/${u.exercises.length}` : ''}` : '';
  return `<a class="lesson-card" href="#lesson/${u.id}"><div><span class="muted small">${t('todaysLesson')} · ${u.lvl}·${u.n}${stepTxt}</span>
    <b>${esc(L(u.title))}</b><span class="de-t">${esc(u.title.de)}</span></div><span class="go">${st ? t('continueLbl') : t('startLesson')} ›</span></a>`;
}
