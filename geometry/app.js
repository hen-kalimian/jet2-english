// תרגול גיאומטריה. המנוע של תרגול יהושע (פתיח, נעילה, הסבר, חזרה על טעות), ועוד תרגולי לחיצה על חלקי גופים
const $ = (s) => document.querySelector(s), app = $('#app');
const TEST = new URLSearchParams(location.search).has('test');
const el = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
const SAVE = 'geo6.v1';
const getS = () => { try { return JSON.parse(localStorage.getItem(SAVE)) || {}; } catch (e) { return {}; } };
const setBest = (k, v) => { try { const s = getS(); s[k] = Math.max(s[k] || 0, v); localStorage.setItem(SAVE, JSON.stringify(s)); } catch (e) {} };
let muted = false; try { muted = localStorage.getItem('geo6.mute') === '1'; } catch (e) {}
const SPK = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="wave" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/><path class="x" d="M16 9l5 6M21 9l-5 6"/></svg>';
const BACK = '<button class="iconbtn" id="back" aria-label="חזרה"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>';
const muteBtn = () => '<button class="iconbtn' + (muted ? ' off' : '') + '" id="mute" aria-label="קול">' + SPK + '</button>';
const A = new Audio(); A.preload = 'auto';
let timer = null, runId = 0;
const stopAudio = () => { clearTimeout(timer); try { A.pause(); } catch (e) {} A.onended = A.onerror = null; };
function say(file, text, done) {
  stopAudio(); const my = runId; let fin = false;
  const end = () => { if (fin || my !== runId) return; fin = true; clearTimeout(timer); done && done(); };
  const est = Math.min(25000, Math.max(2500, text.split(/\s+/).length * 330));
  if (muted || TEST && !window.REALAUDIO) { timer = setTimeout(end, muted ? est : 150); return; }
  A.src = 'audio/' + file + '.mp3'; A.onended = end; A.onerror = () => { timer = setTimeout(end, est); };
  const p = A.play(); if (p && p.catch) p.catch(() => { timer = setTimeout(end, est); });
}
function bindMute() { const b = $('#mute'); if (!b) return; b.onclick = () => { muted = !muted; try { localStorage.setItem('geo6.mute', muted ? '1' : '0'); } catch (e) {} b.classList.toggle('off', muted); if (muted) stopAudio(); }; }
const rightBox = (t) => '<div class="right"><span>התשובה הנכונה</span><b>' + t + '</b></div>';
function holdNext(b) {
  const label = b.textContent; let n = TEST ? 1 : 3; b.disabled = true; b.textContent = label + ' (' + n + ')';
  const iv = setInterval(() => { if (--n > 0) { b.textContent = label + ' (' + n + ')'; return; } clearInterval(iv); b.disabled = false; b.textContent = label; }, TEST ? 30 : 1000);
}
const fig = (f, cls) => f ? '<div class="' + (cls || 'fig') + '">' + G.svg(f) + '</div>' : '';
// אפשרות שמתחילה ב-@ היא שרטוט
const optHtml = (t) => t[0] === '@' ? '<span class="ofig">' + G.svg(t.slice(1)) + '</span>' : '<span>' + t + '</span>';
const answerText = (t) => t[0] === '@' ? '<span class="ofig big">' + G.svg(t.slice(1)) + '</span>' : t;
const keyed = (c) => c.qs.map((q, i) => ({ ...q, key: 'c' + c.id + 'q' + (i + 1) }));

function home() {
  runId++; stopAudio(); const ov = $('#intro'); if (ov) ov.remove(); const s = getS();
  const best = (k) => s[k] != null ? 'הציון הטוב ביותר: ' + s[k] : '';
  const tb = (id, art, t, d) => '<button class="tcard" id="' + id + '">' + (art[0] === '@' ? '<span class="tart">' + G.svg(art.slice(1)) + '</span>' : '<img alt="" src="img/ui-' + art + '.png">') + '<b>' + t + '</b><span>' + (best(id) || d) + '</span></button>';
  app.innerHTML = '<div class="hk"><div class="top"><span style="width:44px"></span><span class="title"></span>' + muteBtn() + '</div>' +
    '<h1>גיאומטריה: תרגול למבחן</h1><p class="sub">פאונים, מנסרה, פירמידה, פריסות, גליל וחרוט</p>' +
    '<div class="jump"><a href="#gt">תרגולי לחיצה</a><a href="#gc">נושאים</a><a href="#gx">מבחנים</a></div>' +
    '<section class="grp" id="gt"><h2 class="gh">תרגולי לחיצה</h2><div class="tests">' +
      tb('tparts', '@parts', 'לחיצה על חלקי הגוף', 'קודקוד, מקצוע, פאה, בסיס, צלע') +
      tb('tpick', '@net:c:10,01,11,21,31,12', 'לחיצה על הגוף המתאים', 'גופים, פריסות ומצולעים') +
      tb('tcount', '@pyr:5:b', 'סופרים בלחיצה', 'כל הקודקודים, כל המקצועות') +
      tb('calc', '@both:4', 'תרגול חישובים', 'מהבסיס למספרים ובחזרה') + '</div></section>' +
    '<section class="grp" id="gc"><h2 class="gh">הנושאים למבחן</h2><div class="chs"></div></section>' +
    '<section class="grp" id="gx"><h2 class="gh">מבחנים על הכול</h2><div class="tests">' +
      tb('quick', 'test', 'מבחן מהיר', '20 שאלות הבנה') +
      tb('final', 'checklist', 'מבחן מסכם קצר', '20 שאלות אחרות') +
      tb('all', 'courses', 'מבחן מסכם עם לימוד', '20 שאלות עם הסברים') + '</div></section></div>';
  document.querySelectorAll('.jump a').forEach(a => a.onclick = (e) => { e.preventDefault(); $(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' }); });
  DATA.forEach(c => {
    const d = el('<div class="chap" data-id="' + c.id + '"><span class="n">' + G.svg(c.art) + '</span><b>' + c.letter + '׳. ' + c.title + '</b><span class="best">' + (s['c' + c.id] != null ? 'הציון הטוב ביותר: ' + s['c' + c.id] : c.qs.length + ' שאלות עם הסברים') + '</span><div class="acts"><button class="btn" data-a="go">לתרגול</button><button class="btn deep" data-a="short">תרגול קצר</button><button class="btn alt" data-a="sum">סיכום</button></div></div>');
    d.querySelector('[data-a=go]').onclick = () => run(c.title, keyed(c), 'c' + c.id, c);
    d.querySelector('[data-a=sum]').onclick = () => summary(c);
    d.querySelector('[data-a=short]').onclick = () => quick({ name: 'תרגול קצר: ' + c.title, key: 's' + c.id, items: () => c.short.map(q => ({ ...q, ch: c })) });
    $('#gc .chs').appendChild(d);
  });
  $('#all').onclick = () => run('מבחן מסכם עם לימוד', pool(), 'all', null);
  $('#quick').onclick = () => quick({ name: 'מבחן מהיר', key: 'quick', items: () => DATA.flatMap(c => c.quick.map(q => ({ ...q, ch: c }))) });
  $('#final').onclick = () => quick({ name: 'מבחן מסכם קצר', key: 'final', items: () => FINAL.map(q => ({ ...q, ch: DATA.find(c => c.id === q.c) })) });
  $('#calc').onclick = () => quick({ name: 'תרגול חישובים', key: 'calc', items: () => calcItems(20) });
  $('#tparts').onclick = () => tapRun('parts'); $('#tpick').onclick = () => quick({ name: 'לחיצה על הגוף המתאים', key: 'tpick', grid: 1, items: () => pickItems(12) }); $('#tcount').onclick = () => tapRun('count');
  window.scrollTo(0, 0); bindMute();
}
const pool = () => shuffle(DATA.flatMap(c => keyed(c))).slice(0, 20);

function summary(c) {
  runId++; stopAudio();
  app.innerHTML = '<div class="top">' + BACK + '<span class="title">' + c.letter + '׳. ' + c.title + '</span><span style="width:44px"></span></div>' + fig(c.art, 'fig sumfig') +
    '<div class="box"><b class="h">מה חשוב לזכור</b><ul>' + c.sum.map(t => '<li>' + t + '</li>').join('') + '</ul></div><div class="stack"><button class="btn" id="go">לתרגול הנושא</button><button class="btn alt" id="hm">חזרה</button></div>';
  $('#back').onclick = $('#hm').onclick = home;
  $('#go').onclick = () => run(c.title, keyed(c), 'c' + c.id, c);
}

// תרגול עם לימוד: פתיח במסך מלא, שאלה נעולה עד סוף ההקראה ו-5 שניות, הסבר, וטעות חוזרת פעם אחת בסוף
function run(name, list, saveKey, ch) {
  const my = ++runId; stopAudio();
  const queue = list.slice(), total = list.length; let idx = 0, right = 0; const missed = [];
  app.innerHTML = '<div class="top">' + BACK + '<span class="title">' + name + '</span>' + muteBtn() + '</div><div class="bar"><i id="pb"></i></div><div id="st"></div>';
  $('#back').onclick = home; bindMute();
  function show() {
    const q = queue[idx]; const retry = !!q.retry; $('#pb').style.width = Math.min(100, Math.round(100 * idx / queue.length)) + '%';
    const old = $('#intro'); if (old) old.remove();
    const ov = el('<div id="intro"><div class="in"><div class="top"><button class="skip" id="sk">דילוג לשאלה</button><span class="title">שאלה ' + (idx + 1) + ' מתוך ' + queue.length + '</span>' + muteBtn() + '</div><div class="imgw">' + (q.f === 'rules' ? G.svg('rules') : G.svg(q.f || 'cube')) + '</div><div class="txt"><span class="lbl">לומדים</span>' + q.c + '</div></div></div>');
    document.body.appendChild(ov); bindMute(); let moved = false;
    const toQ = () => { if (moved || my !== runId) return; moved = true; ov.remove(); question(q, retry); };
    $('#sk').onclick = () => { stopAudio(); toQ(); };
    say(q.key + 'i', q.c, toQ);
  }
  function question(q, retry) {
    const order = shuffle([0, 1, 2]); let open = false; const figOpts = q.o[0][0] === '@';
    $('#st').innerHTML = '<div class="meta"><span>שאלה ' + (idx + 1) + ' מתוך ' + queue.length + '</span>' + (retry ? '<span class="tag">שאלה לחזרה</span>' : '') + '</div>' +
      (figOpts ? '' : fig(q.f, 'fig thumb')) +
      '<div class="qline"><button class="iconbtn" id="rp" aria-label="להשמיע שוב">' + SPK + '</button><div class="q">' + q.q + '</div></div>' +
      '<div class="status" id="status">מקשיבים לשאלה, אפשר לבחור בסוף ההקראה</div><div class="opts' + (figOpts ? ' grid' : '') + '" id="o"></div><div id="fb"></div>' +
      '<details class="ctx"><summary>לקרוא שוב את ההסבר שלפני השאלה</summary><p>' + q.c + '</p></details>';
    const o = $('#o');
    const btns = order.map((k, n) => { const b = el('<button class="opt" disabled' + (k === 0 ? ' data-ok="1"' : '') + '><span class="no">' + (n + 1) + '</span>' + optHtml(q.o[k]) + '</button>'); o.appendChild(b); b.onclick = () => pick(k, b); return b; });
    const MIN_MS = (TEST && !window.REALAUDIO) ? 0 : 5000, t0 = Date.now(); let audioDone = false, mt = null;
    const unlock = () => { if (my !== runId || open) return; open = true; $('#status').textContent = 'עכשיו אפשר לבחור תשובה'; o.classList.add('go'); btns.forEach(b => b.disabled = false); };
    const tryOpen = () => { if (my !== runId || open) return; const left = MIN_MS - (Date.now() - t0); if (!audioDone) return; if (left > 0) { $('#status').textContent = 'קוראים שוב את השאלה ואז בוחרים'; clearTimeout(mt); mt = setTimeout(tryOpen, left); } else unlock(); };
    if (MIN_MS) mt = setTimeout(tryOpen, MIN_MS);
    $('#rp').onclick = () => { if (!open) return; say(q.key + 'q', q.q, null); };
    say(q.key + 'q', q.q, () => { audioDone = true; tryOpen(); });
    let done = false;
    function pick(k, b) {
      if (!open || done) return; done = true; const ok = k === 0;
      btns.forEach(x => { x.disabled = true; if (x.dataset.ok) x.classList.add('good'); }); if (!ok) b.classList.add('bad');
      if (ok) { if (!retry) right++; } else if (!retry) { missed.push(q); queue.push({ ...q, retry: true }); }
      $('#status').textContent = '';
      $('#fb').innerHTML = (ok ? '<div class="res good">נכון!</div>' : rightBox(answerText(q.o[0]))) + '<div class="why"><span class="lbl">למדנו</span>' + q.w + '</div><button class="btn next" id="nx">' + (idx + 1 < queue.length ? 'המשך' : 'לסיום') + '</button>';
      $('#nx').onclick = () => { $('#st').classList.remove('wrong'); idx++; if (idx < queue.length) show(); else finish(); };
      if (ok) $('#nx').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      else { $('#st').classList.add('wrong'); holdNext($('#nx')); window.scrollTo(0, 0); }
      say(q.key + 'w', q.w, null);
    }
  }
  function finish() {
    stopAudio(); $('#pb').style.width = '100%';
    const score = Math.round(100 * right / total); setBest(saveKey, score);
    const v = score >= 90 ? 'מצוין! אתה מוכן למבחן' : score >= 70 ? 'יפה מאוד, עוד קצת חזרה ותהיה מושלם' : 'התחלה טובה, כדאי לתרגל שוב ולקרוא את הסיכום';
    $('#st').innerHTML = '<div class="end"><div class="score">' + score + '</div><h2>' + v + '</h2><p>ענית נכון בניסיון ראשון על ' + right + ' שאלות מתוך ' + total + '.</p></div>' +
      (missed.length ? '<div class="box"><b class="h">כדאי לחזור על:</b><ul>' + missed.map(q => '<li>' + q.q + '<br><small>' + q.w + '</small></li>').join('') + '</ul></div>' : '') +
      (ch ? '<div class="box"><b class="h">סיכום הנושא</b><ul>' + ch.sum.map(t => '<li>' + t + '</li>').join('') + '</ul></div>' : '') +
      '<div class="stack"><button class="btn" id="again">לתרגל שוב</button><button class="btn alt" id="hm">חזרה לעמוד הראשי</button></div>';
    $('#again').onclick = () => run(name, ch ? list : pool(), saveKey, ch);
    $('#hm').onclick = home;
  }
  show();
}

// שאלות קצרות: בלי פתיח ובלי הסבר. נכון עובר לבד, אחרי טעות רואים את התשובה הנכונה 3 שניות
function quick(opt) {
  const my = ++runId; stopAudio();
  const list = shuffle(opt.items());
  let idx = 0, right = 0; const missed = [], t0 = Date.now();
  app.innerHTML = '<div class="top">' + BACK + '<span class="title">' + opt.name + '</span><span style="width:44px"></span></div><div class="bar"><i id="pb"></i></div><div id="st"></div>';
  $('#back').onclick = home;
  function show() {
    if (my !== runId) return; const q = list[idx]; $('#pb').style.width = Math.round(100 * idx / list.length) + '%';
    const order = shuffle(q.o.map((_, i) => i)), figOpts = q.o[0][0] === '@';
    $('#st').innerHTML = '<div class="meta"><span>שאלה ' + (idx + 1) + ' מתוך ' + list.length + '</span>' + (opt.key === 'quick' || opt.key === 'final' ? '<span class="tag">' + q.ch.title + '</span>' : '') + '</div>' +
      (q.f ? fig(q.f, 'fig thumb') : '') + '<div class="qline"><div class="q">' + q.q + '</div></div><div class="opts go' + (figOpts ? ' grid' : '') + '" id="o"></div><div id="fb"></div>';
    let done = false;
    order.forEach((k, n) => { const b = el('<button class="opt"' + (k === 0 ? ' data-ok="1"' : '') + '><span class="no">' + (n + 1) + '</span>' + optHtml(q.o[k]) + '</button>'); $('#o').appendChild(b);
      b.onclick = () => { if (done) return; done = true; const ok = k === 0; document.querySelectorAll('#o .opt').forEach(x => { x.disabled = true; if (x.dataset.ok) x.classList.add('good'); }); if (!ok) b.classList.add('bad');
        const go = () => { $('#st').classList.remove('wrong'); idx++; if (idx < list.length) show(); else finish(); };
        if (ok) { right++; setTimeout(go, TEST ? 30 : 1100); return; }
        missed.push(q);
        $('#fb').innerHTML = rightBox(answerText(q.o[0])) + (q.w ? '<div class="why"><span class="lbl">למה</span>' + q.w + '</div>' : '') + '<button class="btn next" id="nx">' + (idx + 1 < list.length ? 'לשאלה הבאה' : 'לסיום') + '</button>';
        $('#nx').onclick = go; holdNext($('#nx'));
        $('#st').classList.add('wrong'); window.scrollTo(0, 0); }; });
    window.scrollTo(0, 0);
  }
  function finish() {
    if (my !== runId) return; $('#pb').style.width = '100%'; const total = list.length, score = Math.round(100 * right / total); setBest(opt.key, score);
    const secs = Math.round((Date.now() - t0) / 1000), tm = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
    const per = DATA.filter(c => list.some(x => x.ch === c)).map(c => { const l = list.filter(x => x.ch === c), m = missed.filter(x => x.ch === c).length; return '<li>' + c.title + ': ' + (l.length - m) + ' מתוך ' + l.length + '</li>'; }).join('');
    const v = score >= 90 ? 'מצוין! אתה מוכן למבחן' : score >= 70 ? 'יפה מאוד, עוד קצת חזרה ותהיה מושלם' : 'התחלה טובה, כדאי לתרגל את הנושאים ולקרוא את הסיכומים';
    $('#st').innerHTML = '<div class="end"><div class="score">' + score + '</div><h2>' + v + '</h2><p>' + right + ' תשובות נכונות מתוך ' + total + ', בזמן של ' + tm + ' דקות.</p></div>' +
      (opt.key === 'quick' ? '<div class="box"><b class="h">לפי נושאים</b><ul>' + per + '</ul></div>' : '') +
      (missed.length ? '<div class="box"><b class="h">כדאי לחזור על:</b><ul>' + missed.map(q => '<li>' + q.q + '<br><small>התשובה: ' + (q.o[0][0] === '@' ? 'בשרטוט' : q.o[0]) + '</small></li>').join('') + '</ul></div>' : '') +
      '<div class="stack"><button class="btn" id="again">עוד פעם</button><button class="btn alt" id="hm">חזרה לעמוד הראשי</button></div>';
    $('#again').onclick = () => quick(opt); $('#hm').onclick = home;
  }
  show();
}

// ---------- תרגול חישובים: מהבסיס למספרים ובחזרה, שאלות חדשות בכל פעם ----------
const SOL = {
  prism: { name: 'מנסרה', F: n => n + 2, V: n => 2 * n, E: n => 3 * n, wF: n => n + ' פאות צדדיות ועוד 2 בסיסים', wV: n => n + ' קודקודים בכל בסיס, כפול 2', wE: n => n + ' למעלה, ' + n + ' למטה ו-' + n + ' צדדיים' },
  pyr: { name: 'פירמידה', F: n => n + 1, V: n => n + 1, E: n => 2 * n, wF: n => n + ' משולשים ועוד הבסיס', wV: n => n + ' קודקודים בבסיס ועוד הראש', wE: n => n + ' בבסיס ו-' + n + ' שעולים לראש' }
};
const WORD = { F: 'פאות', V: 'קודקודים', E: 'מקצועות' };
function calcItems(count) {
  const out = [], seen = new Set();
  while (out.length < count) {
    const t = pickOne(['prism', 'pyr']), n = 3 + Math.floor(Math.random() * 6), p = pickOne(['F', 'V', 'E']), S = SOL[t], val = S[p](n), rev = Math.random() < .5;
    const id = t + n + p + rev; if (seen.has(id)) continue; seen.add(id);
    const ch = DATA[3];
    if (!rev) {
      const cand = [...new Set([n, n + 1, n + 2, 2 * n, 3 * n, 2 * n + 2, SOL[t === 'prism' ? 'pyr' : 'prism'][p](n)])].filter(x => x !== val && x > 0);
      const wrong = shuffle(cand).slice(0, 2);
      out.push({ ch, q: 'כמה ' + WORD[p] + ' יש ל' + S.name + ' ' + G.ADJ[n] + '?', o: [String(val), ...wrong.map(String)], w: S['w' + p](n) + ', ביחד ' + val + '.' });
    } else {
      const wrongN = shuffle([n - 1, n + 1, n + 2, n - 2, val].filter(x => x !== n && G.SHAPE[x])).slice(0, 2);
      if (wrongN.length < 2) { seen.delete(id); continue; }
      out.push({ ch, q: 'ל' + S.name + ' יש ' + val + ' ' + WORD[p] + '. מה צורת הבסיס שלה?', o: [G.SHAPE[n], ...wrongN.map(x => G.SHAPE[x])], w: 'לבסיס יש ' + n + ' צלעות: ' + S['w' + p](n) + ', ביחד ' + val + '.' });
    }
  }
  return out;
}

// ---------- לחיצה על הגוף המתאים: גופים, פריסות ומצולעים כאפשרויות ----------
const CUBE_OK = ['10,01,11,21,31,12', '00,01,11,21,31,32', '00,01,11,21,31,12', '20,01,11,21,31,22', '00,10,20,21,31,41', '00,10,11,21,22,32'];
const CUBE_BAD = ['00,10,20,30,40,50', '00,10,20,01,11,21', '00,10,01,11,21,31', '10,01,11,21,31,41'];
const NAMED = (n) => [{ s: 'prism:' + n + ':b', t: 'prism', n }, { s: 'pyr:' + n + ':b', t: 'pyr', n }];
function pickItems(count) {
  const R = () => 3 + Math.floor(Math.random() * 4), out = [];
  const gens = [
    () => ({ q: 'לחץ על הפאון', o: ['@' + pickOne(['cube', 'prism:5:b', 'pyr:4:b', 'tent']), '@' + pickOne(['cyl', 'sphere']), '@' + pickOne(['cone', 'conei'])] }),
    () => ({ q: 'לחץ על הגוף שאינו פאון', o: ['@' + pickOne(['cyl', 'cone', 'sphere']), '@prism:' + R() + ':b', '@pyr:' + R() + ':b'] }),
    () => { const n = R(); return { q: 'לחץ על המנסרה', o: ['@prism:' + n + ':b', '@pyr:' + n + ':b', '@cyl'] }; },
    () => { const n = R(); return { q: 'לחץ על הפירמידה', o: ['@pyr:' + n + ':b', '@prism:' + n + ':b', '@cone'] }; },
    () => { const n = R(), m = n === 3 ? 4 : n - 1; return { q: 'לחץ על המנסרה ה' + G.ADJ[n], o: ['@prism:' + n + ':b', '@prism:' + m + ':b', '@pyr:' + n + ':b'] }; },
    () => { const n = R(), m = n === 6 ? 5 : n + 1; return { q: 'לחץ על הפירמידה ה' + G.ADJ[n], o: ['@pyr:' + n + ':b', '@pyr:' + m + ':b', '@prism:' + n + ':b'] }; },
    () => ({ q: 'לחץ על הגליל', o: ['@cyl', '@cone', '@prism:6:b'] }),
    () => ({ q: 'לחץ על החרוט', o: ['@' + pickOne(['cone', 'conei']), '@cyl', '@pyr:5:b'] }),
    () => ({ q: 'לחץ על הגוף שאין לו אף קודקוד', o: ['@' + pickOne(['cyl', 'sphere']), '@cone', '@cube'] }),
    () => ({ q: 'לחץ על הגוף שיש לו רק בסיס אחד', o: ['@' + pickOne(['cone', 'pyr:4:b', 'pyr:5:b']), '@cyl', '@prism:' + R() + ':b'] }),
    () => ({ q: 'לחץ על המנסרה ששוכבת על הצד', o: ['@tent', '@pyr:3:b', '@prism:4:b'] }),
    () => ({ q: 'לחץ על הפריסה של קובייה', o: ['@net:c:' + pickOne(CUBE_OK), ...shuffle(CUBE_BAD).slice(0, 2).map(c => '@net:c:' + c)], w: 'בפריסה של קובייה אסור שיהיו 5 או 6 ריבועים בשורה, ואסור שיהיה ריבוע של 2 על 2.' }),
    () => ({ q: 'לחץ על הצורה שאינה פריסה של קובייה', o: ['@net:c:' + pickOne(CUBE_BAD), ...shuffle(CUBE_OK).slice(0, 2).map(c => '@net:c:' + c)], w: 'בפריסה של קובייה אסור שיהיו 5 או 6 ריבועים בשורה, ואסור שיהיה ריבוע של 2 על 2.' }),
    () => ({ q: 'לחץ על הפריסה של גליל', o: ['@net:cyl', '@net:cone', '@net:prism3'] }),
    () => ({ q: 'לחץ על הפריסה של חרוט', o: ['@net:cone', '@net:cyl', '@net:pyr:5'] }),
    () => ({ q: 'לחץ על הפריסה של פירמידה מרובעת', o: ['@net:pyr:4', '@net:box', '@net:prism3'] }),
    () => ({ q: 'לחץ על הפריסה של מנסרה משולשת', o: ['@net:prism3', '@net:pyr:3', '@net:box'] }),
    () => ({ q: 'לחץ על הפריסה של תיבה', o: ['@net:box', '@net:pyr:4', '@net:prism3'] }),
    () => { const n = R() + (Math.random() < .5 ? 2 : 0), all = [3, 4, 5, 6, 7, 8].filter(x => x !== n); return { q: 'לחץ על ה' + G.SHAPE[n], o: ['@poly:' + n, ...shuffle(all).slice(0, 2).map(x => '@poly:' + x)] }; },
    () => {
      // גוף לפי מספר: רק אפשרות אחת מתאימה
      for (;;) {
        const p = pickOne(['F', 'V', 'E']), sols = shuffle([3, 4, 5, 6].flatMap(NAMED)).slice(0, 3), vals = sols.map(x => SOL[x.t][p](x.n));
        if (new Set(vals).size < 3) continue;
        return { q: 'לחץ על הגוף שיש לו ' + vals[0] + ' ' + WORD[p], o: sols.map(x => '@' + x.s), w: 'ל' + SOL[sols[0].t].name + ' ' + G.ADJ[sols[0].n] + ': ' + SOL[sols[0].t]['w' + p](sols[0].n) + ', ביחד ' + vals[0] + '.' };
      }
    }
  ];
  const order = shuffle(gens.map((_, i) => i)), ch = DATA[0];
  for (let i = 0; out.length < count; i++) out.push({ ch, ...gens[order[i % order.length]]() });
  return out;
}

// ---------- לחיצה על חלקי הגוף, וספירה בלחיצה ----------
const KN = { v: 'קודקוד', apex: 'קודקוד (הראש)', pv: 'קודקוד', bedge: 'מקצוע של הבסיס', vedge: 'מקצוע צדדי', ledge: 'מקצוע שעולה לראש', base: 'בסיס', side: 'פאה צדדית', mantle: 'מעטפת', tsela: 'צלע', flat: 'השטח שבתוך הצורה', sphere: 'הכדור' };
const T = {
  v: { t: 'לחץ על קודקוד', ks: ['v', 'apex'], d: 'קודקוד הוא נקודה, פינה של הגוף, שבה נפגשים מקצועות.' },
  e: { t: 'לחץ על מקצוע', ks: ['bedge', 'vedge', 'ledge'], d: 'מקצוע הוא קו ישר, המקום שבו שתי פאות נפגשות.' },
  f: { t: 'לחץ על פאה', ks: ['base', 'side'], d: 'פאה היא משטח שטוח של הגוף.' },
  b: { t: 'לחץ על בסיס', ks: ['base'], d: 'הבסיס הוא הפאה שלפיה קוראים לגוף. במנסרה יש שני בסיסים זהים שנמצאים זה מול זה.' },
  s: { t: 'לחץ על פאה צדדית', ks: ['side'], d: 'פאה צדדית מחברת בין הבסיסים. במנסרה היא מלבן, ובפירמידה משולש.' },
  ve: { t: 'לחץ על מקצוע צדדי', ks: ['vedge'], d: 'המקצועות הצדדיים במנסרה מחברים קודקוד של בסיס אחד לקודקוד של הבסיס השני.' },
  be: { t: 'לחץ על מקצוע של הבסיס', ks: ['bedge'], d: 'מקצוע של הבסיס הוא אחת הצלעות של הבסיס.' },
  h: { t: 'לחץ על מקצוע מוסתר, שנמצא מאחור', ks: ['bedge', 'vedge', 'ledge'], h: 1, d: 'מקצוע מוסתר משורטט בקו מקווקו. הוא נמצא מאחורי הגוף.' },
  ap: { own: 1, t: 'לחץ על ראש הפירמידה', ks: ['apex'], d: 'ראש הפירמידה הוא הקודקוד שבו כל הפאות הצדדיות נפגשות.' },
  le: { own: 1, t: 'לחץ על מקצוע שעולה לראש הפירמידה', ks: ['ledge'], d: 'מכל קודקוד של הבסיס עולה מקצוע אחד אל ראש הפירמידה.' },
  ca: { own: 1, t: 'לחץ על הקודקוד של החרוט', ks: ['apex'], d: 'לחרוט יש קודקוד אחד, הנקודה המחודדת.' },
  cb: { t: 'לחץ על הבסיס', ks: ['base'], d: 'הבסיס של גליל ושל חרוט הוא עיגול.' },
  m: { t: 'לחץ על המעטפת', ks: ['mantle'], d: 'המעטפת היא הדופן המעוגלת של הגליל ושל החרוט.' },
  ts: { t: 'לחץ על צלע', ks: ['tsela'], d: 'צלע היא קו ישר בצורה שטוחה.' },
  pv: { t: 'לחץ על קודקוד', ks: ['pv'], d: 'קודקוד של מצולע הוא נקודה שבה שתי צלעות נפגשות.' }
};
const NAME = (s) => { const [t, n] = s.split(':'); return t === 'cube' ? ['קובייה', 'הקובייה'] : t === 'box' ? ['תיבה', 'התיבה'] : t === 'tent' ? ['מנסרה משולשת', 'המנסרה המשולשת ששוכבת על הצד'] : t === 'prism' ? ['מנסרה ' + G.ADJ[n], 'המנסרה ה' + G.ADJ[n]] : t === 'pyr' ? ['פירמידה ' + G.ADJ[n], 'הפירמידה ה' + G.ADJ[n]] : t === 'cyl' ? ['גליל', 'הגליל'] : t === 'cone' || t === 'conei' ? ['חרוט', 'החרוט'] : t === 'poly' ? [G.SHAPE[n], 'ה' + G.SHAPE[n]] : ['', '']; };
const PARTS = [
  ['cube', 'v'], ['cube', 'e'], ['cube', 'f'], ['cube', 'h'], ['box', 'e'], ['box', 'v'],
  ['prism:3:b', 'b'], ['prism:3:b', 's'], ['prism:3:b', 've'], ['prism:3:b', 'v'],
  ['prism:5:b', 'b'], ['prism:5:b', 's'], ['prism:5:b', 've'], ['prism:5:b', 'h'], ['prism:5:b', 'be'], ['prism:6:b', 'f'], ['prism:6:b', 'v'],
  ['tent', 'b'], ['tent', 's'], ['tent', 've'], ['tent', 'h'],
  ['pyr:4', 'ap'], ['pyr:4', 's'], ['pyr:4', 'le'], ['pyr:4', 'be'], ['pyr:4', 'v'], ['pyr:3', 'ap'], ['pyr:3', 'e'], ['pyr:5', 'le'], ['pyr:5', 'h'], ['pyr:6', 'f'],
  ['cyl', 'cb'], ['cyl', 'm'], ['cone', 'ca'], ['cone', 'm'], ['conei', 'cb'], ['conei', 'm'], ['conei', 'ca'],
  ['poly:3', 'ts'], ['poly:5', 'pv'], ['poly:6', 'ts'], ['poly:4', 'pv']
];
const COUNT = [['cube', 'v'], ['prism:3:b', 'v'], ['prism:5:b', 'v'], ['pyr:4', 'v'], ['pyr:5', 'v'], ['tent', 'v'], ['cube', 'e'], ['prism:3:b', 'e'], ['pyr:4', 'e'], ['pyr:5', 'e'], ['tent', 'e'], ['prism:5:b', 'e']];
function countWhy(spec, what) {
  const [t, nn] = spec.split(':'), n = t === 'cube' || t === 'box' ? 4 : t === 'tent' ? 3 : +nn, pr = t !== 'pyr', S = SOL[pr ? 'prism' : 'pyr'], p = what === 'v' ? 'V' : 'E';
  return S['w' + p](n) + ', ביחד ' + S[p](n) + ' ' + WORD[p] + '.';
}
function tapRun(mode) {
  const my = ++runId; stopAudio();
  const rounds = [];
  if (mode === 'parts') { let last = ''; for (const r of shuffle(PARTS)) { if (r[0] === last) continue; rounds.push(r); last = r[0]; if (rounds.length === 12) break; } }
  else { const v = shuffle(COUNT.filter(r => r[1] === 'v')).slice(0, 3), e = shuffle(COUNT.filter(r => r[1] === 'e' && !v.some(x => x[0] === r[0]))).slice(0, 3); rounds.push(...shuffle([...v, ...e])); }
  const name = mode === 'parts' ? 'לחיצה על חלקי הגוף' : 'סופרים בלחיצה', key = mode === 'parts' ? 'tparts' : 'tcount';
  let idx = 0, right = 0; const missed = [];
  app.innerHTML = '<div class="top">' + BACK + '<span class="title">' + name + '</span><span style="width:44px"></span></div><div class="bar"><i id="pb"></i></div><div id="st"></div>';
  $('#back').onclick = home;
  const hitsAt = (e) => document.elementsFromPoint(e.clientX, e.clientY).filter(x => x.dataset && x.dataset.k);
  function show() {
    if (my !== runId) return; const [spec, tk] = rounds[idx]; $('#pb').style.width = Math.round(100 * idx / rounds.length) + '%';
    const [nm, nd] = NAME(spec), cnt = mode === 'count';
    const qt = cnt ? 'לחץ על כל ה' + (tk === 'v' ? 'קודקודים' : 'מקצועות') + ' של ' + nd : T[tk].t + (T[tk].own ? '' : ' של ' + nd);
    $('#st').innerHTML = '<div class="meta"><span>' + (idx + 1) + ' מתוך ' + rounds.length + '</span><span class="tag">' + nm + '</span></div><div class="qline"><div class="q">' + qt + '</div></div>' +
      (cnt ? '<div class="status" id="status">גם מה שמאחור נספר. סימנת: <b id="cn">0</b></div>' : '<div class="status" id="status"></div>') +
      '<div class="fig tapfig" id="tf">' + G.svg(spec, { inter: 1 }) + '</div><div id="fb"></div>' + (cnt ? '<button class="btn alt next" id="dn">סיימתי לספור</button>' : '');
    const sv = $('#tf svg'); let done = false;
    const mark = (i, cls) => sv.querySelectorAll('[data-i="' + i + '"]').forEach(x => x.classList.add(cls));
    const next = () => { idx++; if (idx < rounds.length) show(); else finish(); };
    if (!cnt) {
      const tg = T[tk], good = (x) => tg.ks.includes(x.dataset.k) && (!tg.h || x.dataset.h);
      sv.addEventListener('click', (e) => {
        if (done) return; const hs = hitsAt(e); if (!hs.length) return; done = true;
        const ok = hs.find(good);
        if (ok) { right++; mark(ok.dataset.i, 'ok'); $('#status').innerHTML = '<span class="okt">נכון!</span>'; setTimeout(next, TEST ? 400 : 1200); return; }
        missed.push(qt); mark(hs[0].dataset.i, 'no');
        sv.querySelectorAll('.hit [data-k], .fc[data-k]').forEach(x => { if (good(x)) mark(x.dataset.i, 'ok'); });
        $('#st').classList.add('tapwrong');
        $('#fb').innerHTML = '<div class="right"><span>לחצת על ' + (KN[hs[0].dataset.k] || 'משהו אחר') + '. בירוק מסומן הנכון</span><b>' + tg.d + '</b></div><button class="btn next" id="nx">' + (idx + 1 < rounds.length ? 'לשאלה הבאה' : 'לסיום') + '</button>';
        $('#nx').onclick = () => { $('#st').classList.remove('tapwrong'); next(); }; holdNext($('#nx'));
      });
    } else {
      const ks = tk === 'v' ? ['v', 'apex'] : ['bedge', 'vedge', 'ledge'], all = [...sv.querySelectorAll('.hit [data-k]')].filter(x => ks.includes(x.dataset.k)), got = new Set();
      const end = (ok) => {
        done = true; $('#dn').remove();
        all.forEach(x => { if (!got.has(x.dataset.i)) mark(x.dataset.i, 'miss'); });
        const msg = countWhy(spec, tk);
        if (ok) { right++; $('#fb').innerHTML = '<div class="why"><span class="lbl">מצאת את כולם!</span>' + msg + '</div><button class="btn next" id="nx">' + (idx + 1 < rounds.length ? 'לגוף הבא' : 'לסיום') + '</button>'; $('#nx').onclick = next; }
        else { missed.push(qt); $('#fb').innerHTML = '<div class="right"><span>פספסת ' + (all.length - got.size) + ', הם מסומנים בירוק</span><b>' + msg + '</b></div><button class="btn next" id="nx">' + (idx + 1 < rounds.length ? 'לגוף הבא' : 'לסיום') + '</button>'; $('#nx').onclick = next; holdNext($('#nx')); }
      };
      sv.addEventListener('click', (e) => {
        if (done) return; const hs = hitsAt(e), h = hs.find(x => ks.includes(x.dataset.k) && !got.has(x.dataset.i)) || hs.find(x => ks.includes(x.dataset.k));
        if (!h) { $('#status').innerHTML = 'זה ' + (KN[(hs[0] || {}).dataset ? hs[0].dataset.k : ''] || 'לא ' + (tk === 'v' ? 'קודקוד' : 'מקצוע')) + '. סימנת: <b id="cn">' + got.size + '</b>'; return; }
        if (got.has(h.dataset.i)) return; got.add(h.dataset.i); mark(h.dataset.i, 'cnt');
        $('#status').innerHTML = 'גם מה שמאחור נספר. סימנת: <b id="cn">' + got.size + '</b>';
        if (got.size === all.length) end(true);
      });
      $('#dn').onclick = () => { if (!done) end(false); };
    }
  }
  function finish() {
    if (my !== runId) return; $('#pb').style.width = '100%'; const score = Math.round(100 * right / rounds.length); setBest(key, score);
    const v = score >= 90 ? 'מצוין! אתה מכיר את כל החלקים' : score >= 70 ? 'יפה מאוד, עוד סיבוב אחד ותהיה מושלם' : 'התחלה טובה, כדאי לנסות שוב';
    $('#st').innerHTML = '<div class="end"><div class="score">' + score + '</div><h2>' + v + '</h2><p>' + right + ' נכונים מתוך ' + rounds.length + '.</p></div>' +
      (missed.length ? '<div class="box"><b class="h">כדאי לחזור על:</b><ul>' + missed.map(t => '<li>' + t + '</li>').join('') + '</ul></div>' : '') +
      '<div class="stack"><button class="btn" id="again">עוד סיבוב</button><button class="btn alt" id="hm">חזרה לעמוד הראשי</button></div>';
    $('#again').onclick = () => tapRun(mode); $('#hm').onclick = home;
  }
  show();
}
home();
