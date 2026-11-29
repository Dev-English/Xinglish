/* Xinglish features batch B: strict shared scorer (window.XSCORE), Say it in English, Read-aloud coach, Find my level. */
(function () {
  /* ---------- Shared strict scorer: window.XSCORE(target, results) ---------- */
  var NUMW = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  var TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  function numWord(d) {
    var n = +d;
    if (n < 20) return NUMW[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + NUMW[n % 10] : "");
    if (n === 100) return "hundred"; if (n === 1000) return "thousand";
    return d;
  }
  var CONTR = [[/\bwon't\b/g, "will not"], [/\bcan't\b/g, "can not"], [/\bcannot\b/g, "can not"], [/n't\b/g, " not"], [/'m\b/g, " am"], [/'re\b/g, " are"], [/'ve\b/g, " have"], [/'ll\b/g, " will"], [/'d\b/g, " would"], [/\b(it|that|what|where|he|she|there|here|who|how)'s\b/g, "$1 is"]];
  var ALIAS = { bangalore: "bengaluru", mysuru: "mysore", ok: "okay", colour: "color", deepavali: "diwali", mum: "mom", grandma: "grandmother", dad: "father" };
  var STOP = {};
  "a an the is am are was were be been to of in on at for and or but i you he she it we they my your his her our their me him us them this that these those do does did have has had will would can could shall should may might so very please just also with from by as there here".split(" ").forEach(function (w) { STOP[w] = 1; });
  function normWords(s) {
    s = String(s || "").toLowerCase().replace(/[’‘`´]/g, "'");
    CONTR.forEach(function (c) { s = s.replace(c[0], c[1]); });
    s = s.replace(/\d+/g, function (d) { return " " + numWord(d) + " "; }).replace(/[^a-z' ]+/g, " ").replace(/'/g, "");
    return s.split(/\s+/).filter(Boolean).map(function (w) { return ALIAS[w] || w; });
  }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    var p = [], i, j;
    for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) {
      var prev = p[0]; p[0] = i;
      for (j = 1; j <= b.length; j++) { var t = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; }
    }
    return p[b.length];
  }
  function eq(a, b) { return a === b || (a.length >= 5 && b.length >= 5 && lev(a, b) <= 1); }
  function lcsMarks(t, h) {
    var n = t.length, m = h.length, L = [], i, j;
    for (i = 0; i <= n; i++) { L[i] = []; for (j = 0; j <= m; j++) L[i][j] = 0; }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) L[i][j] = eq(t[i], h[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    var mk = t.map(function () { return false; }); i = 0; j = 0;
    while (i < n && j < m) { if (eq(t[i], h[j])) { mk[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
    return mk;
  }
  function alts(r) {
    var out = [], i, j;
    if (r == null) return out;
    if (typeof r === "string") return [{ t: r, c: 0 }];
    if (r.length && r[0] && r[0][0] && typeof r[0][0].transcript === "string") {
      var top = "", cs = [];
      for (i = 0; i < r.length; i++) { top += r[i][0].transcript + " "; if (r[i][0].confidence > 0) cs.push(r[i][0].confidence); }
      out.push({ t: top.trim(), c: cs.length ? cs.reduce(function (x, y) { return x + y; }, 0) / cs.length : 0 });
      for (j = 1; j < r[0].length; j++) out.push({ t: r[0][j].transcript, c: r[0][j].confidence || 0 });
      return out;
    }
    if (r.length && r[0] && typeof r[0].transcript === "string") { for (j = 0; j < r.length; j++) out.push({ t: r[j].transcript, c: r[j].confidence || 0 }); return out; }
    if (Array.isArray(r)) return r.map(function (x) { return typeof x === "string" ? { t: x, c: 0 } : { t: x.t || x.transcript || "", c: x.c || x.confidence || 0 }; });
    return out;
  }
  function also(a) {
    var top = a[0] ? a[0].t.trim().toLowerCase() : "", seen = {};
    return a.slice(1).map(function (x) { return String(x.t || "").trim(); }).filter(function (t) { var k = t.toLowerCase(); if (!t || k === top || seen[k]) return false; seen[k] = 1; return true; }).slice(0, 3);
  }
  var BANDS = ["retry", "almost", "great"];
  var LABEL = { great: "Great ✓", almost: "Almost — check the red words", retry: "Try again" };
  function XSCORE(target, results) {
    var a = alts(results), top = a[0] || { t: "", c: 0 }, heard = String(top.t || "").trim();
    var tokens = String(target || "").split(/\s+/).filter(Boolean), flat = [], owner = [];
    tokens.forEach(function (tk, k) { normWords(tk).forEach(function (w) { flat.push(w); owner.push(k); }); });
    var hit = lcsMarks(flat, normWords(heard)), matched = hit.filter(Boolean).length;
    var score = flat.length ? Math.round(100 * matched / flat.length) : 0;
    var marks = tokens.map(function () { return true; }), missed = [], keyMissing = false;
    flat.forEach(function (w, i) { if (!hit[i]) { marks[owner[i]] = false; if (!STOP[w] && w.length > 1) keyMissing = true; } });
    tokens.forEach(function (tk, k) { if (!marks[k]) missed.push(tk.replace(/^[^\w']+|[^\w']+$/g, "")); });
    var b = score >= 90 && !keyMissing ? 2 : score >= 70 ? 1 : 0, low = top.c > 0 && top.c < 0.6;
    if (!heard) b = 0; else if (low && b > 0) b--;
    var band = BANDS[b];
    return { score: score, band: band, ok: band === "great", label: LABEL[band], heard: heard, also: also(a), tokens: tokens, marks: marks, missed: missed, confidence: top.c, lowConf: low };
  }
  XSCORE.norm = normWords;
  XSCORE.label = LABEL;
  XSCORE.bandFor = function (score) { return score >= 90 ? "great" : score >= 70 ? "almost" : "retry"; };
  XSCORE.word = function (target, pair, results) {
    var a = alts(results), top = a[0] || { t: "", c: 0 }, heard = String(top.t || "").trim(), hw = normWords(heard);
    var tw = normWords(target).join(" "), pw = pair ? normWords(pair).join(" ") : "";
    var ok = hw.indexOf(tw) >= 0 && !(pw && hw.indexOf(pw) >= 0), low = top.c > 0 && top.c < 0.6;
    var band = !ok ? "retry" : low ? "almost" : "great";
    return { ok: band === "great", band: band, heard: heard, also: also(a), lowConf: low, pairHeard: !!(pw && hw.indexOf(pw) >= 0) };
  };
  function e(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  XSCORE.html = function (r, opt) {
    opt = opt || {};
    var words = r.tokens && r.band !== "great" && r.missed && r.missed.length ? '<p class="x-xs-words">' + r.tokens.map(function (t, i) { return '<span class="x-xs-w ' + (r.marks[i] ? "ok" : "miss") + '">' + e(t) + "</span>"; }).join(" ") + "</p>" : "";
    return '<div class="x-xs x-xs--' + r.band + '"><p class="x-xs-v">' + e(r.label || LABEL[r.band]) + (r.score != null ? ' <span class="x-xs-pct">' + r.score + "%</span>" : "") + "</p>" +
      '<p class="x-xs-heard">We heard: “' + e(r.heard || "nothing") + "”</p>" + words +
      (r.lowConf && r.heard ? '<p class="x-xs-note">The mic was not sure, so say it a little more clearly.</p>' : "") +
      (r.also && r.also.length ? '<p class="x-xs-note">We also heard: ' + r.also.map(function (t) { return "“" + e(t) + "”"; }).join(" · ") + "</p>" : "") +
      (opt.extra || "") + "</div>";
  };
  window.XSCORE = XSCORE;

  var xsCss = document.createElement("style");
  xsCss.textContent =
    ".x-xs{margin-top:14px;padding:14px;border-radius:var(--r-m);background:rgba(255,255,255,.06);border:1px solid var(--x-line);text-align:left}" +
    ".x-xs--great{border-color:#7CE3A6}.x-xs--almost{border-color:var(--x-a)}.x-xs--retry{border-color:#FF9DB8}" +
    ".x-xs p{margin:0 0 6px;overflow-wrap:anywhere}.x-xs p:last-child{margin-bottom:0}" +
    ".x-xs .x-xs-v{font:var(--type-label);font-size:17px;font-weight:600}" +
    ".x-xs--great .x-xs-v{color:#7CE3A6}.x-xs--almost .x-xs-v{color:var(--x-a)}.x-xs--retry .x-xs-v{color:#FF9DB8}" +
    ".x-xs-pct{font-weight:400;color:var(--x-ink2);font-variant-numeric:tabular-nums}" +
    ".x-xs .x-xs-heard{color:var(--x-ink);font:var(--type-body)}" +
    ".x-xs .x-xs-note{color:var(--x-ink2);font:var(--type-small)}" +
    ".x-xs-w{display:inline-block;margin:0 0 4px;padding:1px 6px;border-radius:8px;color:var(--x-ink)}" +
    ".x-xs-w.miss{background:rgba(255,77,126,.22);color:#FF9DB8;font-weight:600;text-decoration:underline wavy;text-underline-offset:3px}";
  document.head.appendChild(xsCss);

  /* ---------- App features ---------- */
  var Z = window.Z;
  if (!Z || !Z.tabs || !Z.showTab) return;
  var S = Z.state, esc = Z.esc;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  if (!window.XMORE) window.XMORE = { cards: [], register: function (c) { this.cards.push(c); }, open: function () {} };

  var css = document.createElement("style");
  css.textContent =
    ".x-fb-seg{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}" +
    ".x-fb-seg button{flex:1 1 0;min-width:96px;min-height:48px;padding:0 14px;border-radius:var(--r-pill);border:1px solid var(--x-line);background:#2A1A63;color:#fff;font:var(--type-label);cursor:pointer}" +
    ".x-fb-seg button[aria-pressed=\"true\"]{background:var(--x-grad);border-color:transparent;font-weight:600}" +
    ".x-fb-ind{font-family:\"Noto Sans Kannada\",\"Noto Sans Devanagari\",var(--sans)}" +
    ".x-card .x-fb-src{font-family:\"Noto Sans Kannada\",\"Noto Sans Devanagari\",var(--sans);font-size:clamp(22px,6vw,30px);line-height:1.45;color:var(--x-ink);margin:4px 0 16px;overflow-wrap:anywhere}" +
    ".x-fb-acts{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px}" +
    ".x-fb-acts .x-btn{width:100%;min-height:52px}" +
    ".x-fb-acts .x-btn:disabled,.x-fb-opt:disabled{opacity:.5;cursor:not-allowed}" +
    ".x-card .x-fb-ans{color:var(--x-ink);font:var(--type-body);margin:10px 0 0}" +
    ".x-card .x-fb-pass{font-size:clamp(18px,5vw,22px);line-height:1.75;color:var(--x-ink);overflow-wrap:anywhere}" +
    ".x-fb-pass span.ok{color:#7CE3A6}.x-fb-pass span.no{color:#FF9DB8;text-decoration:underline wavy;text-underline-offset:4px}" +
    ".x-fb-prog{height:8px;border-radius:var(--r-pill);background:rgba(255,255,255,.12);overflow:hidden;margin:0 0 14px}" +
    ".x-fb-prog i{display:block;height:100%;border-radius:inherit;background:var(--x-grad);transition:width var(--dur-quick)}" +
    ".x-fb-opts{display:grid;gap:10px;margin:12px 0}" +
    ".x-fb-opt{min-height:56px;padding:12px 16px;border-radius:var(--r-m);border:1px solid var(--x-line);background:rgba(255,255,255,.06);color:var(--x-ink);font:var(--type-body);text-align:left;cursor:pointer;overflow-wrap:anywhere}" +
    ".x-fb-opt.ok{border-color:#7CE3A6;box-shadow:0 0 0 2px #7CE3A6}.x-fb-opt.no{border-color:#FF9DB8;box-shadow:0 0 0 2px #FF9DB8}" +
    ".x-card .x-fb-q{font-size:clamp(20px,5.5vw,26px);line-height:1.4;color:var(--x-ink);margin:4px 0 8px}" +
    ".x-fb-days{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}" +
    ".x-fb-day{flex:1 1 36px;text-align:center;padding:8px 4px;border-radius:var(--r-s);background:rgba(255,255,255,.06);font:var(--type-caption);color:var(--x-ink2)}" +
    ".x-fb-day b{display:block;font:var(--type-label);color:var(--x-ink);font-variant-numeric:tabular-nums}" +
    ".x-fb-day.today{box-shadow:inset 0 0 0 1px var(--x-a)}" +
    ".x-card .x-fb-syl{font-size:18px;color:var(--x-a);margin:0 0 8px;letter-spacing:.02em}" +
    ".x-fb-h3{font:var(--type-label);color:var(--x-a);margin:6px 0 2px;text-transform:uppercase;letter-spacing:.08em}" +
    ".x-fb-lvl{font-size:clamp(30px,9vw,44px);font-weight:600;line-height:1.1;margin:4px 0 10px;background:var(--x-grad);-webkit-background-clip:text;background-clip:text;color:#FFD9E4;-webkit-text-fill-color:transparent}" +
    ".x-fb-offer{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.x-fb-offer>div:first-child{flex:1 1 200px;min-width:0}" +
    ".x-fb-offer h3{margin:0 0 4px}.x-fb-offer p{margin:0!important}" +
    ".x-fb-x{min-width:48px}";
  document.head.appendChild(css);

  /* state */
  try {
    var sv = JSON.parse(localStorage.getItem(Z.STORE) || "null");
    if (sv) ["revtr", "revLang", "readaloud", "placement", "placementOff"].forEach(function (k) { if (k in sv) S[k] = sv[k]; });
  } catch (err) {}
  if (!S.revtr || typeof S.revtr !== "object") S.revtr = { pool: "starter", days: {} };
  if (!S.revtr.days) S.revtr.days = {};
  if (!S.readaloud || typeof S.readaloud !== "object") S.readaloud = {};
  function save() { try { Z.persist(); } catch (err) {} }
  function helper() { return S.starter && (S.starter.lang === "kn" || S.starter.lang === "hi") ? S.starter.lang : null; }
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var NOSR = "Your browser can't check speech here (try Chrome or Edge). Say it aloud, then tap I said it.";
  function say(text, rate) { return Z.speak(text, rate ? rate / (S.rate || 1) : undefined); }

  /* recognition */
  var act = null;
  function stopB() { if (act) { var a = act; act = null; try { if (a._cancel) a._cancel(); a.onend = null; a.onresult = null; a.onerror = null; a.abort(); } catch (err) {} } }
  function once(onDone) {
    stopB();
    var r, fired = false;
    function fin(res, er) { if (fired) return; fired = true; if (act === r) act = null; onDone(res, er); }
    try { r = new SR(); r.lang = "en-IN"; r.maxAlternatives = 3; r.interimResults = false; r.continuous = false; }
    catch (err) { onDone(null, "start"); return; }
    act = r; r._cancel = function () { fin(null, "aborted"); };
    r.onresult = function (ev) { fin(ev.results, null); };
    r.onerror = function (ev) { fin(null, ev.error || "error"); };
    r.onend = function () { fin(null, "no-speech"); };
    try { r.start(); } catch (err) { fin(null, "start"); }
  }
  function micErr(er) { return er === "not-allowed" || er === "service-not-allowed" ? "Mic is blocked. Allow the mic in your browser and try again." : "Didn't catch that. Tap 🎤 and try again."; }
  function long(o) {
    stopB();
    var run = { on: true, base: "", fin: "", inter: "" };
    function text() { return (run.base + " " + run.fin + " " + run.inter).replace(/\s+/g, " ").trim(); }
    function mk() {
      var r;
      try { r = new SR(); r.lang = "en-IN"; r.continuous = true; r.interimResults = true; }
      catch (err) { run.on = false; if (o.onError) o.onError("start"); return null; }
      act = r; r._cancel = function () { run.on = false; };
      r.onresult = function (ev) {
        var f = "", it = "";
        for (var i = 0; i < ev.results.length; i++) { if (ev.results[i].isFinal) f += ev.results[i][0].transcript + " "; else it += ev.results[i][0].transcript + " "; }
        run.fin = f; run.inter = it; if (o.onText) o.onText(text());
      };
      r.onerror = function (ev) { if (ev.error === "not-allowed" || ev.error === "service-not-allowed") { run.on = false; if (act === r) act = null; if (o.onError) o.onError("blocked"); } };
      r.onend = function () { if (!run.on || act !== r) return; run.base = text(); run.fin = ""; run.inter = ""; var n = mk(); if (n) try { n.start(); } catch (err) {} };
      return r;
    }
    var r0 = mk(); if (r0) try { r0.start(); } catch (err) { run.on = false; if (o.onError) o.onError("start"); }
    return { stop: function () { if (!run.on) return text(); var t = text(); run.on = false; stopB(); return t; }, text: text, on: function () { return run.on; } };
  }
  var showPrev = Z.showTab;
  Z.showTab = function () { stopB(); return showPrev.apply(this, arguments); };

  function seg(id, opts, cur) {
    return '<div class="x-fb-seg" role="group" id="' + id + '">' + opts.map(function (o) { return '<button type="button" data-v="' + esc(o[0]) + '" aria-pressed="' + (o[0] === cur) + '"' + (o[2] ? ' class="x-fb-ind" lang="' + o[2] + '"' : "") + ">" + esc(o[1]) + "</button>"; }).join("") + "</div>";
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- 1. Say it in English (reverse translation) ---------- */
  var INTER = [
    ["Office", "ನಾವು ಮೀಟಿಂಗ್ ಅನ್ನು ನಾಳೆಗೆ ಮುಂದೂಡಬಹುದೇ?", "क्या हम मीटिंग कल के लिए रख सकते हैं?", ["Can we reschedule the meeting to tomorrow?", "Can we move the meeting to tomorrow?", "Can we shift the meeting to tomorrow?"]],
    ["Office", "ನಾನು ಸಂಜೆಯೊಳಗೆ ನಿಮಗೆ ವರದಿ ಕಳುಹಿಸುತ್ತೇನೆ.", "मैं शाम तक आपको रिपोर्ट भेज दूँगा।", ["I will send you the report by evening.", "I'll send you the report by this evening.", "I will send the report to you by evening."]],
    ["Office", "ನಾನು ಇವತ್ತು ಮನೆಯಿಂದ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದೇನೆ.", "मैं आज घर से काम कर रहा हूँ।", ["I am working from home today.", "Today I am working from home."]],
    ["Office", "ದಯವಿಟ್ಟು ಫೈಲ್ ನೋಡಿ ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ತಿಳಿಸಿ.", "कृपया फ़ाइल देखकर अपनी राय बताइए।", ["Please check the file and give me your feedback.", "Please look at the file and tell me your feedback.", "Please check the file and share your feedback."]],
    ["Office", "ಈ ಕೆಲಸ ಮುಗಿಸಲು ನನಗೆ ಇನ್ನೂ ಎರಡು ದಿನ ಬೇಕು.", "यह काम पूरा करने के लिए मुझे दो दिन और चाहिए।", ["I need two more days to finish this work.", "I need two more days to complete this work.", "I need two more days to finish this."]],
    ["Office", "ಕ್ಷಮಿಸಿ, ನಾನು ಟ್ರಾಫಿಕ್‌ನಲ್ಲಿ ಸಿಕ್ಕಿಹಾಕಿಕೊಂಡಿದ್ದೆ.", "माफ़ कीजिए, मैं ट्रैफ़िक में फँस गया था।", ["Sorry, I was stuck in traffic.", "Sorry, I got stuck in traffic.", "Sorry, I was caught in traffic."]],
    ["Office", "ಈ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ಯಾರು ನೋಡಿಕೊಳ್ಳುತ್ತಿದ್ದಾರೆ?", "यह प्रोजेक्ट कौन संभाल रहा है?", ["Who is handling this project?", "Who is managing this project?", "Who is in charge of this project?"]],
    ["Interview", "ನನಗೆ ಮಾರಾಟದಲ್ಲಿ ಮೂರು ವರ್ಷದ ಅನುಭವ ಇದೆ.", "मुझे सेल्स में तीन साल का अनुभव है।", ["I have three years of experience in sales.", "I have three years of sales experience."]],
    ["Interview", "ನೀವು ನಮ್ಮ ಕಂಪನಿಗೆ ಯಾಕೆ ಸೇರಲು ಬಯಸುತ್ತೀರಿ?", "आप हमारी कंपनी में क्यों शामिल होना चाहते हैं?", ["Why do you want to join our company?", "Why do you want to work in our company?", "Why do you want to work with our company?"]],
    ["Interview", "ನಾನು ಬೇಗ ಕಲಿಯುತ್ತೇನೆ, ಅದೇ ನನ್ನ ಶಕ್ತಿ.", "मेरी ताकत यह है कि मैं जल्दी सीखता हूँ।", ["My strength is that I learn quickly.", "My strength is that I learn fast.", "I learn quickly, that is my strength."]],
    ["Interview", "ನಾನು ಉತ್ತಮ ಅವಕಾಶವನ್ನು ಹುಡುಕುತ್ತಿದ್ದೇನೆ.", "मैं एक बेहतर मौके की तलाश में हूँ।", ["I am looking for a better opportunity.", "I am searching for a better opportunity."]],
    ["Interview", "ಸಂಬಳ ಮತ್ತು ಕೆಲಸದ ಸಮಯದ ಬಗ್ಗೆ ಹೇಳುತ್ತೀರಾ?", "क्या आप सैलरी और टाइमिंग के बारे में बता सकते हैं?", ["Can you tell me about the salary and timings?", "Could you tell me about the salary and working hours?"]],
    ["Interview", "ನಾನು ಕಳೆದ ವರ್ಷ ನನ್ನ ಪದವಿ ಮುಗಿಸಿದೆ.", "मैंने पिछले साल अपनी ग्रेजुएशन पूरी की।", ["I finished my graduation last year.", "I completed my graduation last year.", "I finished my degree last year."]],
    ["Interview", "ಈ ಅವಕಾಶಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು.", "इस मौके के लिए धन्यवाद।", ["Thank you for this opportunity.", "Thank you for giving me this opportunity.", "Thanks for this opportunity."]],
    ["Family", "ನನ್ನ ಅಪ್ಪ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ.", "मेरे पिताजी बैंक में काम करते हैं।", ["My father works in a bank.", "My father works at a bank."]],
    ["Family", "ಮುಂದಿನ ತಿಂಗಳು ನಾವು ನನ್ನ ಅಕ್ಕನ ಮದುವೆಗೆ ಹೋಗುತ್ತಿದ್ದೇವೆ.", "अगले महीने हम मेरी बहन की शादी में जा रहे हैं।", ["We are going to my sister's wedding next month.", "Next month we are going to my sister's wedding."]],
    ["Family", "ನನ್ನ ಅಜ್ಜಿ ಪ್ರತಿ ರಾತ್ರಿ ನಮಗೆ ಕಥೆ ಹೇಳುತ್ತಾರೆ.", "मेरी दादी हर रात हमें कहानियाँ सुनाती हैं।", ["My grandmother tells us stories every night.", "Every night my grandmother tells us stories."]],
    ["Family", "ಮನೆ ತಲುಪಿದಾಗ ದಯವಿಟ್ಟು ನನಗೆ ಕರೆ ಮಾಡಿ.", "घर पहुँचकर मुझे फ़ोन करना।", ["Please call me when you reach home.", "Call me when you reach home.", "Please call me when you get home."]],
    ["Family", "ನನ್ನ ತಮ್ಮ ಎಂಜಿನಿಯರಿಂಗ್ ಓದುತ್ತಿದ್ದಾನೆ.", "मेरा भाई इंजीनियरिंग पढ़ रहा है।", ["My brother is studying engineering.", "My brother studies engineering.", "My brother is doing engineering."]],
    ["Family", "ಭಾನುವಾರ ನಾವೆಲ್ಲ ಒಟ್ಟಿಗೆ ಊಟ ಮಾಡುತ್ತೇವೆ.", "रविवार को हम सब साथ में खाना खाते हैं।", ["We all eat together on Sundays.", "On Sundays we all eat together.", "We have dinner together on Sundays."]],
    ["Family", "ನನ್ನ ತಂದೆ ತಾಯಿ ಹಳ್ಳಿಯಲ್ಲಿ ವಾಸಿಸುತ್ತಾರೆ.", "मेरे माता-पिता गाँव में रहते हैं।", ["My parents live in a village.", "My parents stay in a village."]],
    ["Travel", "ರೈಲು ಎಷ್ಟು ಗಂಟೆಗೆ ಹೊರಡುತ್ತದೆ?", "ट्रेन कितने बजे निकलती है?", ["What time does the train leave?", "When does the train leave?", "What time does the train start?"]],
    ["Travel", "ನನಗೆ ಮೈಸೂರಿಗೆ ಎರಡು ಟಿಕೆಟ್ ಬುಕ್ ಮಾಡಬೇಕು.", "मुझे मैसूर के लिए दो टिकट बुक करने हैं।", ["I want to book two tickets to Mysore.", "I need to book two tickets to Mysore.", "I want to book two tickets for Mysore."]],
    ["Travel", "ಇಲ್ಲಿಂದ ಬಸ್ ನಿಲ್ದಾಣ ಎಷ್ಟು ದೂರ?", "यहाँ से बस अड्डा कितनी दूर है?", ["How far is the bus stand from here?", "How far is the bus station from here?"]],
    ["Travel", "ನಮ್ಮ ವಿಮಾನ ಒಂದು ಗಂಟೆ ತಡವಾಗಿದೆ.", "हमारी फ़्लाइट एक घंटा लेट है।", ["Our flight is delayed by one hour.", "Our flight is one hour late.", "Our flight is late by an hour."]],
    ["Travel", "ದಯವಿಟ್ಟು ಆಟೋವನ್ನು ಇಲ್ಲಿ ನಿಲ್ಲಿಸಿ.", "कृपया ऑटो यहीं रोकिए।", ["Please stop the auto here.", "Please stop here.", "Stop the auto here, please."]],
    ["Travel", "ನಿಲ್ದಾಣದ ಹತ್ತಿರ ಒಳ್ಳೆಯ ಹೋಟೆಲ್ ಇದೆಯಾ?", "स्टेशन के पास कोई अच्छा होटल है?", ["Is there a good hotel near the station?", "Is there any good hotel near the station?"]],
    ["Travel", "ಇವತ್ತು ಬೆಳಿಗ್ಗೆ ನನ್ನ ಬಸ್ ತಪ್ಪಿಹೋಯಿತು.", "आज सुबह मेरी बस छूट गई।", ["I missed my bus this morning.", "This morning I missed my bus.", "I missed the bus this morning."]],
    ["Health", "ಬೆಳಿಗ್ಗೆಯಿಂದ ನನಗೆ ತಲೆನೋವು ಇದೆ.", "सुबह से मेरे सिर में दर्द है।", ["I have had a headache since morning.", "I've had a headache since this morning.", "My head has been hurting since morning."]],
    ["Health", "ನಾನು ಡಾಕ್ಟರ್ ಅನ್ನು ನೋಡಬೇಕು.", "मुझे डॉक्टर को दिखाना है।", ["I need to see a doctor.", "I have to see a doctor.", "I need to visit a doctor."]],
    ["Health", "ಈ ಔಷಧಿಯನ್ನು ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ಊಟದ ನಂತರ ತೆಗೆದುಕೊಳ್ಳಿ.", "यह दवा दिन में दो बार खाने के बाद लीजिए।", ["Take this medicine twice a day after food.", "Take this medicine twice a day after meals.", "Take this medicine two times a day after eating."]],
    ["Health", "ಎರಡು ದಿನದಿಂದ ನನಗೆ ಜ್ವರ ಇದೆ.", "दो दिन से मुझे बुखार है।", ["I have had a fever for two days.", "I've had a fever for two days."]],
    ["Health", "ನಾನು ಪ್ರತಿದಿನ ಮೂವತ್ತು ನಿಮಿಷ ನಡೆಯುತ್ತೇನೆ.", "मैं रोज़ तीस मिनट चलता हूँ।", ["I walk for thirty minutes every day.", "I walk thirty minutes every day.", "Every day I walk for thirty minutes."]],
    ["Health", "ಕ್ಲಿನಿಕ್ ಭಾನುವಾರ ತೆರೆದಿರುತ್ತದೆಯೇ?", "क्या क्लिनिक रविवार को खुला रहता है?", ["Is the clinic open on Sunday?", "Is the clinic open on Sundays?", "Does the clinic open on Sunday?"]],
    ["Health", "ಹೆಚ್ಚು ನೀರು ಕುಡಿಯಿರಿ ಮತ್ತು ವಿಶ್ರಾಂತಿ ತೆಗೆದುಕೊಳ್ಳಿ.", "ज़्यादा पानी पिएँ और आराम करें।", ["Drink more water and take rest.", "Drink more water and get some rest.", "Drink plenty of water and rest."]],
    ["Shopping", "ಈ ಶರ್ಟ್ ಬೆಲೆ ಎಷ್ಟು?", "इस शर्ट की कीमत कितनी है?", ["How much does this shirt cost?", "How much is this shirt?", "What is the price of this shirt?"]],
    ["Shopping", "ಇದು ದೊಡ್ಡ ಸೈಜ್‌ನಲ್ಲಿ ಇದೆಯಾ?", "क्या यह बड़े साइज़ में है?", ["Do you have this in a bigger size?", "Do you have a bigger size?", "Is this available in a bigger size?"]],
    ["Shopping", "ಸ್ವಲ್ಪ ರಿಯಾಯಿತಿ ಕೊಡುತ್ತೀರಾ?", "क्या आप थोड़ी छूट दे सकते हैं?", ["Can you give me a small discount?", "Can you give a little discount?", "Could you give me some discount?"]],
    ["Shopping", "ನಾನು UPI ಮೂಲಕ ಹಣ ಕೊಡಬಹುದೇ?", "क्या मैं UPI से पेमेंट कर सकता हूँ?", ["Can I pay by UPI?", "Can I pay using UPI?", "Can I pay through UPI?"]],
    ["Shopping", "ಇದು ಹಾಳಾಗಿದೆ, ನಾನು ಇದನ್ನು ವಾಪಸ್ ಕೊಡಬೇಕು.", "यह खराब है, मुझे इसे वापस करना है।", ["I want to return this, it is damaged.", "This is damaged, I want to return it.", "I would like to return this because it is damaged."]]
  ].map(function (r) { return { tag: r[0], kn: r[1], hi: r[2], ans: r[3] }; });
  var STARTER_POOL = [];
  (function () {
    var SD = window.XINGLISH_STARTER;
    if (SD && SD.lessons) SD.lessons.forEach(function (l) { (l.phrases || []).forEach(function (p) { if (p.en && p.kn && p.hi) STARTER_POOL.push({ tag: l.en, kn: p.kn, hi: p.hi, ans: [p.en] }); }); });
  })();
  function revLang() { return helper() || (S.revLang === "hi" ? "hi" : "kn"); }
  function revPool() { var p = S.revtr.pool; return p === "inter" ? INTER : p === "mix" ? STARTER_POOL.concat(INTER) : STARTER_POOL.length ? STARTER_POOL : INTER; }
  function dayRec() { var k = Z.today(); return S.revtr.days[k] || (S.revtr.days[k] = { ok: 0, tries: 0 }); }
  function revScoreHtml() {
    var out = [], d = new Date();
    for (var i = 6; i >= 0; i--) {
      var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - i), k = x.getFullYear() + "-" + (x.getMonth() + 1) + "-" + x.getDate(), r = S.revtr.days[k];
      out.push('<div class="x-fb-day' + (i === 0 ? " today" : "") + '"><b>' + (r ? r.ok + "/" + r.tries : "–") + "</b>" + (i === 0 ? "Today" : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][x.getDay()]) + "</div>");
    }
    var t = S.revtr.days[Z.today()];
    return '<p class="x-eyebrow">Your score</p><p>' + (t && t.tries ? "Today: <b>" + t.ok + "</b> right out of " + t.tries + "." : "No tries yet today.") + ' Only “Great ✓” counts as right.</p><div class="x-fb-days">' + out.join("") + "</div>";
  }
  function rev(el) {
    stopB();
    var cur = null, tried = false, solved = false;
    function pick() {
      var pool = revPool(), n;
      do { n = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && n === cur);
      cur = n; tried = false; solved = false;
    }
    function record(ok) {
      var d = dayRec();
      if (!tried) { d.tries++; tried = true; }
      if (ok && !solved) { d.ok++; solved = true; }
      Z.markDay(); save();
      var sc = $("#rv-score", el); if (sc) sc.innerHTML = revScoreHtml();
      var h = $("#rv-hear", el); if (h) h.disabled = false;
    }
    function draw() {
      var L = revLang();
      el.innerHTML = '<div class="x-fa-stack"><section class="x-card">' +
        (helper() ? "" : '<p class="x-eyebrow">Your language</p>' + seg("rv-lang", [["kn", "ಕನ್ನಡ", "kn"], ["hi", "हिन्दी", "hi"]], L)) +
        '<p class="x-eyebrow">Sentences</p>' + seg("rv-pool", [["starter", "Starter (" + STARTER_POOL.length + ")"], ["inter", "Intermediate (" + INTER.length + ")"], ["mix", "Mix"]], S.revtr.pool || "starter") +
        "<p>Read the sentence, then say it in English. You can hear the answer after you try.</p>" + (SR ? "" : '<p class="x-fa-note">' + NOSR + "</p>") + "</section>" +
        '<section class="x-card"><p class="x-eyebrow">Say it in English · ' + esc(cur.tag) + '</p><p class="x-fb-src" lang="' + L + '">' + esc(cur[L]) + "</p>" +
        '<div class="x-fb-acts">' + (SR ? '<button class="x-btn" id="rv-mic">🎤 Say it in English</button>' : '<button class="x-btn" id="rv-self">I said it</button>') +
        '<button class="x-btn x-btn--ghost" id="rv-hear"' + (tried ? "" : " disabled") + '>🔊 Hear the answer</button><button class="x-btn x-btn--ghost" id="rv-show">Show answer</button><button class="x-btn x-btn--ghost" id="rv-next">Next →</button></div>' +
        '<div id="rv-res" aria-live="polite"></div></section>' +
        '<section class="x-card" id="rv-score">' + revScoreHtml() + "</section></div>";
      el.querySelectorAll("#rv-lang button").forEach(function (b) { b.onclick = function () { S.revLang = b.dataset.v; save(); draw(); }; });
      el.querySelectorAll("#rv-pool button").forEach(function (b) { b.onclick = function () { S.revtr.pool = b.dataset.v; save(); pick(); draw(); }; });
      var res = $("#rv-res", el);
      $("#rv-hear", el).onclick = function () { say(cur.ans[0]); };
      $("#rv-next", el).onclick = function () { stopB(); pick(); draw(); };
      $("#rv-show", el).onclick = function () {
        stopB(); record(false);
        res.innerHTML = '<p class="x-fb-ans"><b>Answer:</b> ' + cur.ans.map(function (a) { return "“" + esc(a) + "”"; }).join(" or ") + "</p>";
      };
      var self = $("#rv-self", el);
      if (self) self.onclick = function () {
        res.innerHTML = '<p class="x-fb-ans"><b>Answer:</b> ' + cur.ans.map(function (a) { return "“" + esc(a) + "”"; }).join(" or ") + '</p><p>Did you say it like this?</p><div class="x-fb-acts"><button class="x-btn" id="rv-yes">✓ I got it right</button><button class="x-btn x-btn--ghost" id="rv-no">✗ Not quite</button></div>';
        $("#rv-hear", el).disabled = false;
        $("#rv-yes", el).onclick = function () { record(true); res.innerHTML = '<div class="x-xs x-xs--great"><p class="x-xs-v">Great ✓</p></div>'; };
        $("#rv-no", el).onclick = function () { record(false); say(cur.ans[0]); res.innerHTML = '<p class="x-fb-ans">Listen and say it again: “' + esc(cur.ans[0]) + "”</p>"; };
      };
      var mic = $("#rv-mic", el);
      if (mic) mic.onclick = function () {
        try { speechSynthesis.cancel(); } catch (err) {}
        mic.disabled = true; mic.textContent = "🎤 Listening…"; res.innerHTML = "";
        once(function (results, er) {
          if (!mic.isConnected) return;
          mic.disabled = false; mic.textContent = "🎤 Try again";
          if (er === "aborted") { mic.textContent = "🎤 Say it in English"; return; }
          if (!results) { res.innerHTML = '<p class="x-fa-note">' + micErr(er) + "</p>"; return; }
          var best = cur.ans.map(function (a) { var r = XSCORE(a, results); r.ans = a; return r; }).sort(function (x, y) { return (y.ok - x.ok) || (y.score - x.score); })[0];
          record(best.ok);
          var extra = best.ok
            ? (best.ans !== cur.ans[0] ? '<p class="x-xs-note">Also right: “' + esc(cur.ans[0]) + "”</p>" : "")
            : '<p class="x-xs-heard"><b>Best answer:</b> “' + esc(cur.ans[0]) + '”</p><p class="x-xs-note">Tap 🔊 to hear it, then 🎤 to try again.</p>';
          if (best.ok) mic.textContent = "🎤 Say it again";
          res.innerHTML = XSCORE.html(best, { extra: extra });
        });
      };
    }
    pick(); draw();
  }

  /* ---------- 2. Read-aloud coach ---------- */
  var PASS = [
    ["e1", "Easy", "Morning tea", "Every morning my mother makes tea. She adds ginger and a little sugar. We drink it together on the balcony. It is the best part of my day."],
    ["e2", "Easy", "At the market", "I go to the market on Sunday. I buy tomatoes, onions and green chillies. The shopkeeper knows my name. He always gives me some free coriander."],
    ["e3", "Easy", "The school bus", "The school bus comes at eight. My little brother runs to catch it. He waves at me from the window. I wave back and smile."],
    ["e4", "Easy", "A rainy day", "It is raining heavily today. The roads are full of water. We stay at home and eat hot pakodas. Rain makes everyone happy."],
    ["m1", "Medium", "Street cricket", "Last Saturday our street played a cricket match. We used a tennis ball and a wooden bat. My friend Arjun scored the most runs. In the end, we celebrated with ice cream from the corner shop."],
    ["m2", "Medium", "A night train", "We took the night train from Bengaluru to Chennai. The coach was clean and the berths were comfortable. A tea seller walked past every hour. I woke up early and watched the green fields outside."],
    ["m3", "Medium", "Festival lights", "During Diwali, our whole street glows with lamps. Children light sparklers and share sweets with neighbours. My grandmother prepares special dishes for the family. It is the most cheerful week of the year."],
    ["m4", "Medium", "Paying bills", "These days I pay most bills on my phone. Electricity, water and mobile recharge take only a minute. I scan the code and enter my pin. It saves me from standing in long queues."],
    ["h1", "Hard", "The interview", "Yesterday I attended an interview at a software company. The manager asked about my previous experience and my strengths. I explained how I solved a difficult problem for a customer. She seemed impressed and promised to inform me by Friday."],
    ["h2", "Hard", "City traffic", "Traffic in our city has become extremely unpredictable. A journey that should take twenty minutes often takes an hour. Many people now prefer the metro because it is punctual and affordable. Experts believe better public transport is the only lasting solution."],
    ["h3", "Hard", "Healthy habits", "My doctor advised me to reduce sugar and walk regularly. At first it was difficult to change my routine. Gradually, I started enjoying my evening walks in the park. Now I feel more energetic and sleep much better."],
    ["h4", "Hard", "Saving money", "Managing a monthly budget requires discipline and planning. I write down every expense, however small it seems. At the end of the month, I compare my spending with my income. This simple habit has helped me save for my sister's education."]
  ].map(function (p) { return { id: p[0], lvl: p[1], title: p[2], text: p[3] }; });
  function syll(word) {
    var s = String(word).toLowerCase().replace(/[^a-z]/g, "");
    if (s.length <= 3) return [s];
    var V = /[aeiouy]/, g = [], i = 0, j;
    while (i < s.length) {
      if (V.test(s[i]) && !(s[i] === "y" && i === 0)) { j = i; while (j < s.length && V.test(s[j])) j++; g.push([i, j]); i = j; } else i++;
    }
    var cle = /[^aeiouy]le$/.test(s);
    if (g.length > 1) {
      var last = g[g.length - 1];
      if (last[0] === s.length - 1 && s[s.length - 1] === "e" && !cle) g.pop();
      else if (last[0] === s.length - 2 && /[^td]ed$/.test(s)) g.pop();
    }
    if (g.length < 2) return [s];
    var cuts = [];
    for (var k = 0; k < g.length - 1; k++) {
      var a = g[k][1], b = g[k + 1][0], n = b - a, cut = a;
      if (n >= 2) {
        cut = a + 1;
        if (/^(ck|ng)$/.test(s.slice(a, a + 2))) cut = Math.min(b, a + 2);
        if (/^(ch|sh|th|ph|wh|gh)$/.test(s.slice(b - 2, b))) cut = b - 2;
        else if (n >= 3 && /^(bl|br|cl|cr|dr|fl|fr|gl|gr|pl|pr|sc|sk|sl|sp|st|tr)$/.test(s.slice(b - 2, b))) cut = b - 2;
        if (cle && k === g.length - 2) cut = b - 1;
      }
      cuts.push(cut);
    }
    var out = [], p0 = 0;
    cuts.forEach(function (c) { if (c > p0) { out.push(s.slice(p0, c)); p0 = c; } });
    out.push(s.slice(p0));
    return out.filter(Boolean);
  }
  function readList(el) {
    stopB();
    el.innerHTML = '<div class="x-fa-stack"><section class="x-card"><p>Read a short passage aloud. We colour each word green (heard) or red (missed), then help you with the tricky words.</p>' + (SR ? "" : '<p class="x-fa-note">' + NOSR + "</p>") + "</section>" +
      ["Easy", "Medium", "Hard"].map(function (lv) {
        return '<p class="x-fb-h3">' + lv + "</p>" + PASS.filter(function (p) { return p.lvl === lv; }).map(function (p) {
          var r = S.readaloud[p.id];
          return '<button class="x-card x-fa-pair" data-p="' + p.id + '"><span><b>' + esc(p.title) + "</b><small>" + esc(p.text.split(" ").slice(0, 7).join(" ")) + '…</small></span><span class="x-fa-pct">' + (r ? "Best " + r.best + "%" : "New") + "</span></button>";
        }).join("");
      }).join("") + "</div>";
    el.querySelectorAll("[data-p]").forEach(function (b) { b.onclick = function () { readOne(el, PASS.filter(function (p) { return p.id === b.dataset.p; })[0]); }; });
  }
  function readOne(el, p) {
    stopB();
    var ctl = null, timer = null, missed = [];
    var r0 = S.readaloud[p.id];
    el.innerHTML = '<div class="x-fa-stack"><section class="x-card"><div class="x-fa-top"><button class="x-btn x-btn--ghost" id="ra-back">← Passages</button><h2>' + esc(p.title) + "</h2></div>" +
      '<p class="x-eyebrow">' + p.lvl + (r0 ? " · Last " + r0.last + "% · Best " + r0.best + "%" : "") + "</p>" +
      '<p class="x-fb-pass" id="ra-pass" lang="en">' + p.text.split(/\s+/).map(function (w) { return "<span>" + esc(w) + "</span>"; }).join(" ") + "</p>" +
      '<div class="x-fb-acts">' + (SR ? '<button class="x-btn" id="ra-go">🎤 Start reading</button>' : '<button class="x-btn" id="ra-self">I read it</button>') +
      '<button class="x-btn x-btn--ghost" id="ra-hear">🔊 Hear it</button></div>' +
      (SR ? '<p class="x-eyebrow" style="margin-top:14px">What we heard</p><div class="x-fa-live" id="ra-live" aria-live="polite"></div>' : '<p class="x-fa-note" style="margin-top:12px">' + NOSR + "</p>") +
      '<div id="ra-res"></div></section></div>';
    $("#ra-back", el).onclick = function () { stopB(); clearTimeout(timer); readList(el); };
    $("#ra-hear", el).onclick = function () { stopB(); say(p.text); };
    var res = $("#ra-res", el), spans = el.querySelectorAll("#ra-pass span");
    var self = $("#ra-self", el);
    if (self) self.onclick = function () {
      Z.markDay(); save();
      var seen = {}, longW = p.text.split(/\s+/).map(function (w) { return w.replace(/[^A-Za-z']/g, ""); }).filter(function (w) { var k = w.toLowerCase(); if (w.length < 6 || seen[k]) return false; seen[k] = 1; return true; }).sort(function (a, b) { return b.length - a.length; }).slice(0, 6);
      res.innerHTML = '<p style="margin-top:12px">Nice work. Practise the longest words next.</p><div class="x-row"><button class="x-btn" id="ra-tricky">Tricky words (' + longW.length + ")</button></div>";
      $("#ra-tricky", el).onclick = function () { tricky(el, p, longW); };
    };
    var go = $("#ra-go", el);
    if (go) go.onclick = function () { if (ctl && ctl.on()) finish(); else start(); };
    function start() {
      try { speechSynthesis.cancel(); } catch (err) {}
      res.innerHTML = ""; spans.forEach(function (s) { s.className = ""; });
      var live = $("#ra-live", el); live.textContent = "Listening… start reading.";
      go.textContent = "⏹ I'm done";
      ctl = long({ onText: function (t) { live.textContent = t; live.scrollTop = live.scrollHeight; }, onError: function (er) { clearTimeout(timer); go.textContent = "🎤 Start reading"; live.textContent = er === "blocked" ? "Mic is blocked. Allow the mic and try again." : "Could not start the mic. Try again."; } });
      clearTimeout(timer); timer = setTimeout(function () { if (ctl && ctl.on()) finish(); }, 120000);
    }
    function finish() {
      clearTimeout(timer);
      var t = ctl.stop(); go.textContent = "🔁 Read again";
      if (!t) { res.innerHTML = '<p class="x-fa-note" style="margin-top:12px">We did not hear any words. Check the mic and try again.</p>'; return; }
      var r = XSCORE(p.text, t);
      r.tokens.forEach(function (w, i) { if (spans[i]) spans[i].className = r.marks[i] ? "ok" : "no"; });
      var prev = S.readaloud[p.id];
      S.readaloud[p.id] = { last: r.score, best: Math.max(r.score, prev ? prev.best : 0), t: Date.now(), n: (prev ? prev.n : 0) + 1 };
      Z.markDay(); save();
      var seen = {};
      missed = r.missed.filter(function (w) { var k = w.toLowerCase(); if (!w || seen[k]) return false; seen[k] = 1; return true; });
      res.innerHTML = '<div class="x-fa-tiles"><div class="x-fa-tile ' + (r.ok ? "good" : "warn") + '"><b>' + r.score + '%</b><small>words read clearly</small></div><div class="x-fa-tile"><b>' + missed.length + "</b><small>tricky words</small></div></div>" +
        XSCORE.html({ band: r.band, label: r.label, score: null, heard: r.heard, lowConf: false, also: [] }) +
        (missed.length ? '<div class="x-row" style="margin-top:12px"><button class="x-btn" id="ra-tricky">Practise tricky words (' + Math.min(10, missed.length) + ")</button></div>" : "");
      var tb = $("#ra-tricky", el); if (tb) tb.onclick = function () { tricky(el, p, missed.slice(0, 10)); };
    }
  }
  function tricky(el, p, list) {
    stopB();
    el.innerHTML = '<div class="x-fa-stack"><section class="x-card"><div class="x-fa-top"><button class="x-btn x-btn--ghost" id="tw-back">← ' + esc(p.title) + "</button><h2>Tricky words</h2></div>" +
      "<p>Hear each word normally and slowly, broken into parts. Then say it.</p>" + (SR ? "" : '<p class="x-fa-note">' + NOSR + "</p>") + "</section>" +
      '<section class="x-card"><div class="x-fa-words">' + list.map(function (w) {
        return '<div class="x-fa-w" data-w="' + esc(w) + '"><span class="x-fa-word">' + esc(w) + '</span><p class="x-fb-syl">' + esc(syll(w).join(" · ")) + "</p>" +
          '<div class="x-row"><button class="x-btn x-btn--ghost" data-act="say" aria-label="Hear ' + esc(w) + '">🔊</button><button class="x-btn x-btn--ghost" data-act="slow" aria-label="Hear ' + esc(w) + ' slowly">🐢</button>' +
          (SR ? '<button class="x-btn" data-act="mic" aria-label="Say ' + esc(w) + '">🎤</button>' : '<button class="x-btn" data-act="self">I said it</button>') + '</div><div class="x-fa-res" aria-live="polite"></div></div>';
      }).join("") + "</div></section></div>";
    $("#tw-back", el).onclick = function () { readOne(el, p); };
    el.querySelectorAll(".x-fa-w").forEach(function (t) {
      var w = t.dataset.w, out = $(".x-fa-res", t);
      $('[data-act="say"]', t).onclick = function () { stopB(); say(w); };
      $('[data-act="slow"]', t).onclick = function () { stopB(); say(w, 0.5); };
      var sf = $('[data-act="self"]', t);
      if (sf) sf.onclick = function () { t.className = "x-fa-w ok"; out.className = "x-fa-res ok"; out.textContent = "✓ Well done. Say it once more, slowly."; Z.markDay(); save(); };
      var mic = $('[data-act="mic"]', t);
      if (mic) mic.onclick = function () {
        try { speechSynthesis.cancel(); } catch (err) {}
        mic.textContent = "…"; out.className = "x-fa-res"; out.textContent = "Listening… say “" + w + "”";
        once(function (results, er) {
          if (!mic.isConnected) return; mic.textContent = "🎤";
          if (er === "aborted") { out.textContent = ""; return; }
          if (!results) { out.className = "x-fa-res no"; out.textContent = micErr(er); return; }
          var r = XSCORE.word(w, null, results);
          t.className = "x-fa-w " + (r.ok ? "ok" : "no");
          out.className = "x-fa-res " + (r.ok ? "ok" : "no");
          out.innerHTML = (r.ok ? "✓ Great" : r.band === "almost" ? "Almost — say it more clearly" : "✗ Try again") + "<br>We heard: “" + esc(r.heard || "nothing") + "”" + (r.also.length ? "<br><small>We also heard: " + r.also.map(function (x) { return "“" + esc(x) + "”"; }).join(" · ") + "</small>" : "");
          if (r.ok) Z.markDay(), save();
        });
      };
    });
  }

  /* ---------- 3. Find my level (placement) ---------- */
  var TASKS = [
    { k: "listen", say: "Where is the bus stop?", opts: ["Where is the bus stop?", "When is the bus coming?", "Where is the shop?"] },
    { k: "repeat", say: "Nice to meet you." },
    { k: "gap", q: "She ___ to the office every day.", opts: ["goes", "go", "going"] },
    { k: "listen", say: "I will call you after lunch.", opts: ["I will call you after lunch.", "I called you before lunch.", "I will eat lunch with you."] },
    { k: "repeat", say: "Could you please speak a little slower?" },
    { k: "speak", q: "Tell me about your family." },
    { k: "listen", say: "She has been working here for five years.", opts: ["She has been working here for five years.", "She worked here five years ago.", "She will work here for five years."] },
    { k: "gap", q: "If I ___ more time, I would learn to swim.", opts: ["had", "have", "will have"] },
    { k: "repeat", say: "I would have come earlier if the train had been on time." },
    { k: "speak", q: "What did you do last weekend?" }
  ];
  var LEVELS = ["Beginner", "Elementary", "Intermediate", "Upper-intermediate"];
  var KIND = { listen: "Listen and tap", repeat: "Repeat after me", gap: "Fill the gap", speak: "Answer the question" };
  function levelFor(pct) { return pct < 40 ? 0 : pct < 60 ? 1 : pct < 80 ? 2 : 3; }
  function place(el) {
    stopB();
    var P = null;
    function intro() {
      var prev = S.placement;
      el.innerHTML = '<div class="x-fa-stack"><section class="x-card"><p class="x-eyebrow">10 quick tasks · about 3 minutes</p><h2>Find your English level</h2>' +
        "<p>Listen, tap, repeat and answer two questions out loud. We suggest where to start.</p>" +
        (SR ? "" : '<p class="x-fa-note">' + NOSR + "</p>") +
        (prev ? '<p>Your last result: <b style="color:var(--x-ink)">' + esc(prev.level) + "</b> (" + prev.pct + "%).</p>" : "") +
        '<div class="x-fb-acts"><button class="x-btn" id="pl-go">' + (prev ? "Take it again" : "Start") + "</button></div></section></div>";
      $("#pl-go", el).onclick = function () {
        P = { i: 0, sc: [], tasks: TASKS.map(function (t) { return t.opts ? Object.assign({}, t, { opts: shuffle(t.opts.slice()) }) : t; }) };
        task();
      };
    }
    function next(score) { P.sc[P.i] = score; P.i++; if (P.i >= P.tasks.length) result(); else task(); }
    function nextBtn(score, label) {
      var b = $("#pl-next", el); b.hidden = false; b.textContent = label || (P.i === P.tasks.length - 1 ? "See my level →" : "Next →");
      b.onclick = function () { stopB(); next(score); };
    }
    function task() {
      stopB();
      var t = P.tasks[P.i], body = "";
      if (t.k === "listen") body = '<p class="x-fb-q">Listen, then tap what you heard.</p><div class="x-fb-acts"><button class="x-btn x-btn--ghost" id="pl-hear">🔊 Play again</button></div><div class="x-fb-opts">' + t.opts.map(function (o, i) { return '<button class="x-fb-opt" data-o="' + i + '">' + esc(o) + "</button>"; }).join("") + "</div>";
      else if (t.k === "gap") body = '<p class="x-fb-q">' + esc(t.q).replace("___", "<b>_____</b>") + '</p><div class="x-fb-opts">' + t.opts.map(function (o, i) { return '<button class="x-fb-opt" data-o="' + i + '">' + esc(o) + "</button>"; }).join("") + "</div>";
      else if (t.k === "repeat") body = '<p class="x-fb-q">“' + esc(t.say) + '”</p><p>Listen, then say it exactly.</p><div class="x-fb-acts"><button class="x-btn x-btn--ghost" id="pl-hear">🔊 Hear it</button>' + (SR ? '<button class="x-btn" id="pl-mic">🎤 Say it</button>' : '<button class="x-btn" id="pl-self">I said it</button>') + "</div>";
      else body = '<p class="x-fb-q">' + esc(t.q) + "</p><p>Answer out loud in English. Speak for up to 45 seconds; say as much as you can.</p>" +
        (SR ? '<div class="x-fb-acts"><button class="x-btn x-btn--ghost" id="pl-hear">🔊 Hear the question</button><button class="x-btn" id="pl-mic">🎤 Start answering</button></div><div class="x-fa-live" id="pl-live" aria-live="polite" style="margin-top:12px"></div>'
          : '<div class="x-fb-acts"><button class="x-btn x-btn--ghost" id="pl-hear">🔊 Hear the question</button></div><p style="margin-top:12px">After you answer, tap how much you said:</p><div class="x-fb-opts"><button class="x-fb-opt" data-s="0.2">A few words</button><button class="x-fb-opt" data-s="0.6">One or two sentences</button><button class="x-fb-opt" data-s="1">I spoke easily for a while</button></div>');
      el.innerHTML = '<div class="x-fa-stack"><section class="x-card"><div class="x-fb-prog" role="progressbar" aria-valuemin="0" aria-valuemax="10" aria-valuenow="' + P.i + '"><i style="width:' + (P.i * 10) + '%"></i></div>' +
        '<p class="x-eyebrow">Task ' + (P.i + 1) + " of " + P.tasks.length + " · " + KIND[t.k] + "</p>" + body +
        '<div id="pl-res" aria-live="polite"></div><div class="x-fb-acts" style="margin-top:14px"><button class="x-btn" id="pl-next" hidden>Next →</button><button class="x-btn x-btn--ghost" id="pl-skip">Skip</button></div></section></div>';
      var res = $("#pl-res", el);
      $("#pl-skip", el).onclick = function () { stopB(); next(0); };
      var hear = $("#pl-hear", el);
      if (hear) hear.onclick = function () { stopB(); say(t.say || t.q); };
      if (t.k === "listen" || t.k === "speak" || t.k === "repeat") setTimeout(function () { if (hear && hear.isConnected) say(t.say || t.q); }, 350);
      el.querySelectorAll("[data-o]").forEach(function (b) {
        b.onclick = function () {
          var right = t.k === "gap" ? t.opts[+b.dataset.o] === TASKS[P.i].opts[0] : t.opts[+b.dataset.o] === t.say;
          el.querySelectorAll("[data-o]").forEach(function (x) {
            x.disabled = true;
            var isRight = t.k === "gap" ? t.opts[+x.dataset.o] === TASKS[P.i].opts[0] : t.opts[+x.dataset.o] === t.say;
            if (isRight) x.classList.add("ok"); else if (x === b) x.classList.add("no");
          });
          res.innerHTML = '<div class="x-xs x-xs--' + (right ? "great" : "retry") + '"><p class="x-xs-v">' + (right ? "Correct ✓" : "Not this one") + "</p></div>";
          $("#pl-skip", el).hidden = true; nextBtn(right ? 1 : 0);
        };
      });
      el.querySelectorAll("[data-s]").forEach(function (b) {
        b.onclick = function () { el.querySelectorAll("[data-s]").forEach(function (x) { x.disabled = true; }); b.classList.add("ok"); $("#pl-skip", el).hidden = true; nextBtn(+b.dataset.s); };
      });
      var self = $("#pl-self", el);
      if (self) self.onclick = function () { self.disabled = true; res.innerHTML = '<p style="margin-top:12px">Thanks. Without a mic check this counts as half.</p>'; $("#pl-skip", el).hidden = true; nextBtn(0.5); };
      var mic = $("#pl-mic", el);
      if (mic && t.k === "repeat") mic.onclick = function () {
        try { speechSynthesis.cancel(); } catch (err) {}
        mic.disabled = true; mic.textContent = "🎤 Listening…"; res.innerHTML = "";
        once(function (results, er) {
          if (!mic.isConnected) return;
          mic.disabled = false; mic.textContent = "🎤 Try again";
          if (er === "aborted") { mic.textContent = "🎤 Say it"; return; }
          if (!results) { res.innerHTML = '<p class="x-fa-note" style="margin-top:12px">' + micErr(er) + "</p>"; return; }
          var r = XSCORE(t.say, results);
          res.innerHTML = XSCORE.html(r);
          $("#pl-skip", el).hidden = true; nextBtn(r.score / 100);
        });
      };
      if (mic && t.k === "speak") {
        var ctl = null, tm = null;
        mic.onclick = function () {
          if (ctl && ctl.on()) { done(); return; }
          try { speechSynthesis.cancel(); } catch (err) {}
          var live = $("#pl-live", el); live.textContent = "Listening…"; res.innerHTML = "";
          mic.textContent = "⏹ I'm done";
          ctl = long({ onText: function (x) { live.textContent = x; live.scrollTop = live.scrollHeight; }, onError: function (er) { clearTimeout(tm); mic.textContent = "🎤 Start answering"; live.textContent = er === "blocked" ? "Mic is blocked. Allow the mic and try again." : "Could not start the mic. Try again."; } });
          clearTimeout(tm); tm = setTimeout(function () { if (ctl && ctl.on() && mic.isConnected) done(); }, 45000);
        };
        var done = function () {
          clearTimeout(tm);
          var x = ctl.stop(), n = x ? x.split(/\s+/).filter(Boolean).length : 0;
          mic.textContent = "🎤 Answer again";
          var band = n < 4 ? "retry" : n <= 10 ? "almost" : "great", sc = n < 4 ? (n ? 0.2 : 0) : n <= 10 ? 0.6 : 1;
          res.innerHTML = '<div class="x-xs x-xs--' + band + '"><p class="x-xs-v">' + n + " word" + (n === 1 ? "" : "s") + " · " + (n < 4 ? "Try to say more" : n <= 10 ? "Good start" : "Great ✓") + '</p><p class="x-xs-heard">We heard: “' + esc(x || "nothing") + "”</p></div>";
          $("#pl-skip", el).hidden = true; nextBtn(sc);
        };
      }
    }
    function result() {
      var total = P.sc.reduce(function (a, b) { return a + (b || 0); }, 0), pct = Math.round(total / P.tasks.length * 100), li = levelFor(pct), lv = LEVELS[li];
      var parts = { listen: [0, 0], repeat: [0, 0], gap: [0, 0], speak: [0, 0] };
      P.tasks.forEach(function (t, i) { parts[t.k][0] += P.sc[i] || 0; parts[t.k][1]++; });
      S.placement = { level: lv, pct: pct, t: Date.now() };
      var map = { Beginner: "Beginner", Elementary: "Beginner", Intermediate: "Intermediate", "Upper-intermediate": "Advanced" };
      if ((Z.data.levels || []).indexOf(map[lv]) >= 0) S.level = map[lv];
      Z.markDay(); save();
      var h = helper();
      var rec = li === 0
        ? (h ? '<p>Starter mode is on. Short lessons in your language are the best place to start.</p><div class="x-fb-acts"><button class="x-btn" id="pl-start">🌱 Go to Starter lessons</button></div>'
          : '<p>Start with Starter mode: short lessons with help in your language. Pick your language:</p><div class="x-fb-acts"><button class="x-btn x-fb-ind" lang="kn" data-st="kn">🌱 ಕನ್ನಡ</button><button class="x-btn x-fb-ind" lang="hi" data-st="hi">🌱 हिन्दी</button></div>')
        : '<p>You are ready for the daily 20-minute session on Today, with Talk and Shadow practice.</p><div class="x-fb-acts"><button class="x-btn" data-tab-go="today">☀️ Go to Today</button></div>';
      el.innerHTML = '<div class="x-fa-stack"><section class="x-card"><p class="x-eyebrow">Your level</p><p class="x-fb-lvl">' + esc(lv) + "</p>" +
        '<div class="x-fa-meter" role="img" aria-label="Level ' + (li + 1) + ' of 4">' + [0, 1, 2, 3].map(function (i) { return '<i class="' + (i <= li ? "on" : "") + '"></i>'; }).join("") + '</div><div class="x-fa-mlab" aria-hidden="true">' + ["Beginner", "Elementary", "Intermediate", "Upper-int."].map(function (x, i) { return '<span class="' + (i === li ? "on" : "") + '">' + x + "</span>"; }).join("") + "</div>" +
        '<div class="x-fa-tiles">' + [["listen", "Listening"], ["gap", "Grammar"], ["repeat", "Repeating"], ["speak", "Speaking"]].map(function (k) { var v = parts[k[0]]; return '<div class="x-fa-tile"><b>' + Math.round(100 * v[0] / v[1]) + '%</b><small>' + k[1] + "</small></div>"; }).join("") + "</div>" +
        rec + '<p class="x-msg">Overall ' + pct + "%. Saved on this phone; take the test again any time from More.</p></section></div>";
      var stb = $("#pl-start", el); if (stb) stb.onclick = function () { Z.showTab("start"); };
      el.querySelectorAll("[data-st]").forEach(function (b) { b.onclick = function () { S.starter = { lang: b.dataset.st }; save(); Z.showTab("start"); }; });
    }
    intro();
  }

  /* register in More */
  window.XMORE.register({ id: "reverse", icon: "🔁", title: "Say it in English", sub: "See it in ಕನ್ನಡ / हिन्दी, say it in English", render: rev });
  window.XMORE.register({ id: "readaloud", icon: "📖", title: "Read-aloud coach", sub: "12 passages, green and red words", render: readList });
  window.XMORE.register({ id: "placement", icon: "🎯", title: "Find my level", sub: "10 quick tasks, about 3 minutes", render: place });

  /* Today: one-time offer to take the test */
  if (Z.tabs.today && Z.tabs.today.render) {
    var todayPrev = Z.tabs.today.render;
    Z.tabs.today.render = function (el) {
      todayPrev.apply(this, arguments);
      try {
        if (S.placement || S.placementOff) return;
        var c = document.createElement("section");
        c.className = "x-card x-tilt";
        c.innerHTML = '<div class="x-fb-offer"><div><p class="x-eyebrow">🎯 New</p><h3>Find your level in 3 minutes</h3><p>10 quick listening and speaking tasks.</p></div><div class="x-row"><button class="x-btn" id="fb-pl-go">Start</button><button class="x-btn x-btn--ghost x-fb-x" id="fb-pl-x" aria-label="Dismiss">✕</button></div></div>';
        var hero = el.querySelector(".x-hero");
        if (hero) hero.insertAdjacentElement("afterend", c); else el.prepend(c);
        c.querySelector("#fb-pl-go").onclick = function () { window.XMORE.open("placement"); };
        c.querySelector("#fb-pl-x").onclick = function () { S.placementOff = true; save(); c.remove(); };
      } catch (err) {}
    };
    if (S.current === "today" && $("#x-panel") && $("#x-panel").children.length) Z.showTab("today");
  }
})();
