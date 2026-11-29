/* Xinglish Starter mode: Kannada / Hindi helper lessons. Data: starter-data.js (window.XINGLISH_STARTER). */
(function () {
  var Z = window.Z, DATA = window.XINGLISH_STARTER;
  if (!Z || !Z.tabs || !DATA || !DATA.lessons) return;
  var S = Z.state, esc = Z.esc;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var NAME = { kn: "ಕನ್ನಡ", hi: "हिन्दी" };
  var EN_INTRO = "Learn English step by step. Just listen and repeat.";

  /* CSS */
  var css = document.createElement("style");
  css.textContent =
    '.x-st-h{font-family:"Noto Sans Kannada","Noto Sans Devanagari",sans-serif;line-height:1.55;overflow-wrap:break-word;word-break:normal}' +
    ".x-st-picks{display:grid;gap:14px;margin:18px 0}" +
    ".x-st-pick{display:block;width:100%;min-height:84px;padding:18px 20px;text-align:left;color:var(--x-ink);font:inherit;font-size:20px;font-weight:600;cursor:pointer}" +
    ".x-st-pick small{display:block;margin-top:4px;font:var(--type-small);color:var(--x-ink2)}" +
    ".x-st-list{display:grid;gap:12px;margin:16px 0 0;padding:0;list-style:none}" +
    ".x-st-les{display:flex;align-items:center;gap:14px;width:100%;min-height:76px;padding:16px 18px;text-align:left;color:var(--x-ink);font:inherit;cursor:pointer}" +
    ".x-st-les>span{flex:1;min-width:0}" +
    ".x-st-les b{display:block;font-size:18px;font-weight:600}" +
    ".x-st-les small{display:block;font:var(--type-small);color:var(--x-ink2)}" +
    ".x-st-n{flex:none;font:var(--type-label);font-weight:600;color:var(--x-ink)}" +
    ".x-st-bar{display:block;height:6px;margin-top:10px;border-radius:var(--r-pill);background:rgba(255,255,255,.12);overflow:hidden}" +
    ".x-st-bar i{display:block;height:100%;background:var(--x-grad)}" +
    ".x-st-top{display:flex;align-items:center;gap:10px;margin-bottom:14px}" +
    ".x-st-top p{flex:1;min-width:0;margin:0}" +
    ".x-card .x-st-mean{font-size:22px;color:var(--x-ink2);margin:0}" +
    ".x-st-en{font-size:clamp(30px,8vw,44px);font-weight:600;line-height:1.15;letter-spacing:-.02em;color:var(--x-ink);margin:10px 0;overflow-wrap:break-word}" +
    ".x-card .x-st-say{font-size:20px;color:var(--x-a);margin:0}" +
    ".x-st-acts{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:18px 0 10px}" +
    ".x-st-acts .x-btn,.x-st-nav .x-btn{min-height:56px;font-size:16px;padding:0 14px}" +
    ".x-card .x-st-fb{min-height:34px;margin:4px 0 12px;font-size:20px;font-weight:600}" +
    ".x-card .x-st-fb.ok{color:#7CE3A6}.x-card .x-st-fb.no{color:var(--x-a)}" +
    ".x-st-nav{display:flex;gap:10px}.x-st-nav .x-btn{flex:1 1 0;min-width:0}" +
    ".x-st-nav .x-btn:disabled{opacity:.4;cursor:default}" +
    ".x-st-opts{display:grid;gap:12px;margin:16px 0}" +
    ".x-st-opt{display:block;width:100%;min-height:64px;padding:14px 18px;text-align:left;color:var(--x-ink);font:inherit;font-size:20px;cursor:pointer}" +
    ".x-st-opt.ok{border-color:#7CE3A6;box-shadow:0 0 0 2px #7CE3A6}" +
    ".x-st-opt.no{border-color:var(--x-c);box-shadow:0 0 0 2px var(--x-c)}" +
    ".x-st-stack{display:grid;gap:16px}" +
    "@media (max-width:640px){body.x-st-on .x-tabs{gap:1px;padding:3px}body.x-st-on .x-tab{padding:4px 0;font-size:11px;letter-spacing:-.01em}body.x-st-on .x-tab-ic{font-size:16px}}";
  document.head.appendChild(css);

  /* state (the main script restores only its own keys, so read ours back here) */
  try {
    var sv = JSON.parse(localStorage.getItem(Z.STORE) || "null");
    if (sv) ["starter", "starterProg", "starterShadow"].forEach(function (k) { if (k in sv) S[k] = sv[k]; });
  } catch (e) {}
  if (!S.starterProg || typeof S.starterProg !== "object") S.starterProg = {};
  function lang() { return S.starter && (S.starter.lang === "kn" || S.starter.lang === "hi") ? S.starter.lang : null; }
  function ui() { return DATA.ui[lang() || "kn"]; }
  function prog(id) { var p = S.starterProg[id]; if (!p) p = S.starterProg[id] = { done: [], quiz: false }; return p; }
  function lessonsDone() { return DATA.lessons.filter(function (l) { return prog(l.id).quiz; }).length; }
  function save() { if (Z.persist) Z.persist(); }

  /* practice time counts toward the day's streak and minutes */
  var lastAct = 0;
  function act() { lastAct = Date.now(); Z.markDay(); }
  setInterval(function () {
    if (S.current === "start" && document.visibilityState === "visible" && Date.now() - lastAct < 60000) S.stats.seconds++;
  }, 1000);

  /* speech */
  function voiceIN() {
    try {
      var vs = (speechSynthesis.getVoices() || []).filter(function (v) { return /^en[-_]IN$/i.test(v.lang); });
      vs.sort(function (a, b) { return (/natural|online|enhanced|premium/i.test(b.name) ? 1 : 0) - (/natural|online|enhanced|premium/i.test(a.name) ? 1 : 0); });
      return vs[0] || null;
    } catch (e) { return null; }
  }
  function say(text, rate) {
    if (!("speechSynthesis" in window)) { Z.toast("Speech is not available in this browser"); return; }
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text), v = voiceIN();
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-IN";
      u.rate = rate;
      speechSynthesis.speak(u);
      act();
    } catch (e) { Z.toast("Could not play speech"); }
  }
  function words(s) { return String(s).toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean); }
  function matches(target, heard) {
    if (window.XSCORE) return window.XSCORE(target, heard).ok;
    var t = words(target), h = words(heard), set = {};
    h.forEach(function (w) { set[w] = 1; });
    if (!t.length || !h.length) return false;
    var hit = t.filter(function (w) { return set[w]; }).length;
    return hit / t.length >= 0.6;
  }

  /* tab bar: Start goes first */
  function syncTab() {
    var on = !!lang(), bar = $("#x-tabs"); document.body.classList.toggle("x-st-on", on);
    if (!bar) return;
    var b = bar.querySelector('[data-tab="start"]');
    if (on && !b) bar.insertAdjacentHTML("afterbegin", '<button class="x-tab" role="tab" data-tab="start" aria-selected="' + (S.current === "start") + '"><span class="x-tab-ic" aria-hidden="true">🌱</span><span class="x-tab-lb">Start</span></button>');
    else if (!on && b) b.remove();
  }
  new MutationObserver(syncTab).observe($("#x-tabs"), { childList: true });

  /* Starter tab */
  var st = { view: "list", les: 0, idx: 0, quiz: null };
  function H(s) { return '<span class="x-st-h">' + esc(s) + "</span>"; }

  function shadowCard() {
    if (lessonsDone() < 5 || S.starterShadow) return "";
    S.starterShadow = true; save();
    return '<section class="x-card x-tilt"><p class="x-eyebrow">Next step</p><h2 class="x-st-h">' + esc(ui().tryShadow) + '</h2><p>Great work! Now try the Shadow tab.</p><button class="x-btn" data-tab-go="shadow">🎧 Open Shadow</button></section>';
  }

  function list(el) {
    var L = lang(), u = ui();
    el.innerHTML = '<div class="x-st-stack">' + shadowCard() +
      '<section class="x-card x-tilt"><p class="x-eyebrow">🌱 Starter · ' + NAME[L] + '</p><h2 class="x-st-h">' + esc(u.starterIntro) + "</h2><p>" + EN_INTRO + "</p>" +
      '<ul class="x-st-list">' + DATA.lessons.map(function (l, i) {
        var p = prog(l.id), n = Math.min(10, p.done.length), tot = l.phrases.length;
        return '<li><button class="x-card x-st-les" data-les="' + i + '"><span><b class="x-st-h">' + esc(l[L]) + "</b><small>" + esc(u.lesson) + " " + (i + 1) + " · " + esc(l.en) + '</small><span class="x-st-bar"><i style="width:' + Math.round(n / tot * 100) + '%"></i></span></span><span class="x-st-n">' + (p.quiz ? "✓ " : "") + n + "/" + tot + "</span></button></li>";
      }).join("") + "</ul></section></div>";
    el.querySelectorAll("[data-les]").forEach(function (b) {
      b.onclick = function () { st.les = +b.dataset.les; var p = prog(DATA.lessons[st.les].id); st.idx = 0; for (var i = 0; i < 10; i++) if (p.done.indexOf(i) < 0) { st.idx = i; break; } st.view = "card"; draw(); };
    });
  }

  function card(el) {
    var L = lang(), u = ui(), les = DATA.lessons[st.les], ph = les.phrases[st.idx], p = prog(les.id), tot = les.phrases.length;
    var done = p.done.indexOf(st.idx) >= 0, all = p.done.length >= tot, last = st.idx === tot - 1;
    var mic = Z.canListen();
    el.innerHTML = '<section class="x-card x-tilt">' +
      '<div class="x-st-top"><button class="x-btn x-btn--ghost x-btn--icon" id="st-back" aria-label="Back to lessons">←</button><p class="x-eyebrow">' + H(les[L]) + " · " + (st.idx + 1) + "/" + tot + "</p></div>" +
      '<p class="x-st-mean x-st-h">' + esc(ph[L]) + "</p>" +
      '<p class="x-st-en" lang="en">' + esc(ph.en) + "</p>" +
      '<p class="x-st-say x-st-h">🗣 ' + esc(ph[L + "Say"]) + "</p>" +
      '<div class="x-st-acts"><button class="x-btn" id="st-listen">🔊 ' + H(u.listen) + '</button><button class="x-btn x-btn--ghost" id="st-slow">🐢 ' + H(u.slower) + "</button>" +
      (mic ? '<button class="x-btn x-btn--ghost" id="st-mic">🎤 ' + H(u.sayIt) + "</button>" : "") +
      '<button class="x-btn x-btn--ghost" id="st-said"' + (mic ? " hidden" : "") + ">✋ " + H(u.iSaidIt) + "</button></div>" +
      '<p class="x-st-fb' + (done ? " ok" : "") + '" id="st-fb" aria-live="polite">' + (done ? "✓ " + H(u.great) : "") + "</p>" +
      '<div class="x-st-nav"><button class="x-btn x-btn--ghost" id="st-prev"' + (st.idx ? "" : " disabled") + ">← " + H(u.previous) + "</button>" +
      (last && all && !p.quiz ? '<button class="x-btn" id="st-quiz">' + H(u.quiz) + " →</button>" : '<button class="x-btn x-btn--ghost" id="st-next"' + (last ? " disabled" : "") + ">" + H(u.next) + " →</button>") +
      "</div>" +
      (all && !p.quiz && !last ? '<div class="x-row" style="margin-top:12px"><button class="x-btn" id="st-quiz2">' + H(u.quiz) + " →</button></div>" : "") +
      "</section>";
    var fb = $("#st-fb");
    function good() {
      fb.className = "x-st-fb ok"; fb.innerHTML = "✓ " + H(u.great);
      if (p.done.indexOf(st.idx) < 0) { p.done.push(st.idx); save(); if (p.done.length >= tot) setTimeout(draw, 900); }
      act();
    }
    $("#st-back").onclick = function () { st.view = "list"; draw(); };
    $("#st-listen").onclick = function () { say(ph.en, 0.75); };
    $("#st-slow").onclick = function () { say(ph.en, 0.5); };
    $("#st-said").onclick = good;
    var micB = $("#st-mic");
    if (micB) micB.onclick = function () {
      try { speechSynthesis.cancel(); } catch (e) {}
      micB.disabled = true; fb.className = "x-st-fb"; fb.textContent = "🎤 …"; act();
      var SRC = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (window.XSCORE && SRC) {
        var r, fired = false;
        var fin = function (results, err) {
          if (fired) return; fired = true; micB.disabled = false;
          if (!results) { fb.className = "x-st-fb no"; fb.innerHTML = H(u.tryAgain) + (err === "not-allowed" || err === "service-not-allowed" ? ' <small style="font-weight:400;color:var(--x-ink2)">Mic is blocked. Allow the mic and try again.</small>' : ""); return; }
          var x = window.XSCORE(ph.en, results);
          if (x.ok) { good(); fb.insertAdjacentHTML("beforeend", ' <small style="font-weight:400;color:var(--x-ink2)">We heard: “' + esc(x.heard) + "”</small>"); return; }
          fb.className = "x-st-fb";
          fb.innerHTML = window.XSCORE.html(x, { extra: '<p class="x-xs-note">' + H(u.tryAgain) + "</p>" });
        };
        try { r = new SRC(); r.lang = "en-IN"; r.maxAlternatives = 3; r.interimResults = false; r.continuous = false; }
        catch (e) { fin(null, "start"); return; }
        r.onresult = function (e) { fin(e.results, null); };
        r.onerror = function (e) { fin(null, e.error || "error"); };
        r.onend = function () { fin(null, "no-speech"); };
        try { r.start(); } catch (e) { fin(null, "start"); }
        return;
      }
      Z.listen({ onEnd: function (text, err) {
        micB.disabled = false;
        if (text && matches(ph.en, text)) return good();
        if (err && !text) { fb.className = "x-st-fb no"; fb.innerHTML = H(u.tryAgain); return; }
        fb.className = "x-st-fb no"; fb.innerHTML = H(u.tryAgain) + (text ? ' <small style="font-weight:400;color:var(--x-ink2)">“' + esc(text) + "”</small>" : "");
      } });
    };
    $("#st-prev").onclick = function () { if (st.idx) { st.idx--; draw(); } };
    var nx = $("#st-next"); if (nx) nx.onclick = function () { if (st.idx < tot - 1) { st.idx++; draw(); } };
    [$("#st-quiz"), $("#st-quiz2")].forEach(function (b) { if (b) b.onclick = startQuiz; });
  }

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function startQuiz() {
    var n = DATA.lessons[st.les].phrases.length, all = []; for (var i = 0; i < n; i++) all.push(i);
    st.quiz = { q: shuffle(all.slice()).slice(0, 5).map(function (k) {
      return { k: k, opts: shuffle([k].concat(shuffle(all.filter(function (x) { return x !== k; })).slice(0, 2))) };
    }), i: 0, score: 0 };
    st.view = "quiz"; draw();
  }

  function quiz(el) {
    var L = lang(), u = ui(), les = DATA.lessons[st.les], Q = st.quiz, p = prog(les.id);
    if (Q.i >= Q.q.length) {
      if (!p.quiz) { p.quiz = true; save(); }
      el.innerHTML = '<div class="x-st-stack"><section class="x-card x-tilt"><span class="x-emo" style="font-size:44px">🎉</span><h2 class="x-st-h">' + esc(u.lessonDone) + "</h2><p>Lesson complete · " + Q.score + "/" + Q.q.length + ' correct</p><div class="x-row"><button class="x-btn" id="st-list">← ' + H(u.lesson) + "</button></div></section>" + shadowCard() + "</div>";
      $("#st-list").onclick = function () { st.view = "list"; draw(); };
      return;
    }
    var q = Q.q[Q.i], ph = les.phrases[q.k];
    el.innerHTML = '<section class="x-card x-tilt"><div class="x-st-top"><button class="x-btn x-btn--ghost x-btn--icon" id="st-back" aria-label="Back to lessons">←</button><p class="x-eyebrow">' + H(u.quiz) + " · " + (Q.i + 1) + "/" + Q.q.length + "</p></div>" +
      '<h2 class="x-st-h">' + esc(u.pickMeaning) + "</h2><p>Listen and choose the meaning.</p>" +
      '<button class="x-btn" id="st-play" style="min-height:64px;font-size:18px">🔊 ' + H(u.listen) + "</button>" +
      '<div class="x-st-opts">' + q.opts.map(function (k) { return '<button class="x-card x-st-opt x-st-h" data-k="' + k + '">' + esc(les.phrases[k][L]) + "</button>"; }).join("") + "</div></section>";
    $("#st-back").onclick = function () { st.view = "list"; draw(); };
    $("#st-play").onclick = function () { say(ph.en, 0.75); };
    var locked = false;
    el.querySelectorAll("[data-k]").forEach(function (b) {
      b.onclick = function () {
        if (locked) return; locked = true; act();
        var ok = +b.dataset.k === q.k;
        if (ok) Q.score++;
        b.classList.add(ok ? "ok" : "no");
        if (!ok) el.querySelector('[data-k="' + q.k + '"]').classList.add("ok");
        setTimeout(function () { Q.i++; draw(); }, ok ? 900 : 1600);
      };
    });
    setTimeout(function () { say(ph.en, 0.75); }, 250);
  }

  function draw() {
    var el = $("#x-panel"); if (!el || S.current !== "start") return;
    if (!lang()) { Z.showTab("today"); return; }
    if (st.view === "card") card(el); else if (st.view === "quiz" && st.quiz) quiz(el); else list(el);
    window.scrollTo(0, 0);
  }
  Z.tabs.start = { render: function () { if (st.view === "quiz") st.view = "card"; draw(); } };

  function setStarter(l) {
    S.starter = l ? { lang: l } : null; save(); syncTab();
    if (l) Z.showTab("start"); else if (S.current === "start") Z.showTab("today");
  }

  /* onboarding: language step before the first question */
  var onb = $("#x-onb"), onbBody = $("#x-onb-body"), kept = null;
  function pickStep() {
    kept = onbBody.innerHTML;
    var K = DATA.ui.kn, I = DATA.ui.hi;
    onbBody.innerHTML = '<p class="x-eyebrow">Welcome</p><h1 style="font-size:clamp(30px,6vw,48px);margin:0">Choose your language</h1><p class="x-st-h" style="color:var(--x-ink2)">' + esc(K.chooseLanguage) + " · " + esc(I.chooseLanguage) + "</p>" +
      '<div class="x-st-picks">' +
      '<button class="x-card x-tilt x-st-pick" data-st="kn"><span class="x-st-h">ಕನ್ನಡ ಸಹಾಯದೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ</span><small>Start with Kannada help</small></button>' +
      '<button class="x-card x-tilt x-st-pick" data-st="hi"><span class="x-st-h">हिंदी की मदद से शुरू करें</span><small>Start with Hindi help</small></button>' +
      '<button class="x-card x-tilt x-st-pick" data-st="en">I can read basic English<small>Go straight to the questions</small></button></div>';
  }
  onbBody.addEventListener("click", function (e) {
    var b = e.target.closest(".x-st-pick"); if (!b) return;
    var v = b.dataset.st;
    S.starter = v === "en" ? null : { lang: v }; save(); syncTab();
    onbBody.innerHTML = kept || ""; kept = null;
  });
  new MutationObserver(function () {
    if (!onb.hidden) pickStep();
    else if (lang()) Z.showTab("start");
  }).observe(onb, { attributes: true, attributeFilter: ["hidden"] });

  /* open Starter on load, including after the splash */
  var splash = $("#x-splash");
  if (splash) new MutationObserver(function () { if (splash.hidden && onb.hidden && lang()) Z.showTab("start"); }).observe(splash, { attributes: true, attributeFilter: ["hidden"] });

  /* settings: Helper language */
  var drawer = $("#x-drawer");
  new MutationObserver(function () {
    if (drawer.querySelector("#s-helper")) return;
    var anchor = drawer.querySelector("#s-lang"); if (!anchor) return;
    var cur = lang() || "";
    anchor.insertAdjacentHTML("afterend", '<label for="s-helper">Helper language</label><select id="s-helper" class="x-st-h">' +
      [["", "Off"], ["kn", "ಕನ್ನಡ"], ["hi", "हिन्दी"]].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === cur ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>");
    drawer.querySelector("#s-helper").onchange = function () { st.view = "list"; setStarter(this.value); };
  }).observe(drawer, { childList: true });

  syncTab();
  if (lang()) Z.showTab("start");
})();
