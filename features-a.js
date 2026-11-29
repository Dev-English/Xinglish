/* Xinglish features batch A: More hub (window.XMORE registry), Sound drills, Fluency meter, My level & confidence. */
(function () {
  var Z = window.Z;
  if (!Z || !Z.tabs || !Z.showTab) return;
  var S = Z.state, esc = Z.esc;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* CSS */
  var css = document.createElement("style");
  css.textContent =
    ".x-fa-grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin:0 0 16px}" +
    ".x-fa-card{display:flex;flex-direction:column;align-items:flex-start;gap:6px;width:100%;min-height:128px;padding:18px;text-align:left;color:var(--x-ink);font:inherit;cursor:pointer;transition:transform var(--dur-quick) var(--x-spring)}" +
    ".x-fa-card:active{transform:scale(.96)}" +
    ".x-fa-card .x-fa-ic{font-size:30px;line-height:1}" +
    ".x-fa-card b{font-size:17px;font-weight:600;line-height:1.2}" +
    ".x-fa-card small{font:var(--type-small);color:var(--x-ink2)}" +
    ".x-fa-soon{opacity:.55;cursor:default;border-style:dashed}" +
    ".x-fa-why{flex-direction:row;align-items:center;min-height:84px}" +
    ".x-fa-why>span:last-child{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}" +
    ".x-fa-top{display:flex;align-items:center;gap:10px;margin:0 0 14px}" +
    ".x-fa-top h2{flex:1;min-width:0;margin:0;font:var(--type-heading);color:var(--x-ink)}" +
    ".x-fa-stack{display:grid;gap:16px}" +
    ".x-fa-note{padding:12px 14px;border-radius:var(--r-m);background:rgba(255,178,63,.14);color:var(--x-ink)!important;font:var(--type-label)}" +
    ".x-fa-help{font-family:\"Noto Sans Kannada\",\"Noto Sans Devanagari\",sans-serif;font-size:17px;line-height:1.55;color:var(--x-ink)!important}" +
    ".x-fa-mouths{display:flex;gap:12px;flex-wrap:wrap;margin:6px 0 12px}" +
    ".x-fa-mouth{flex:1 1 130px;margin:0;padding:10px;border-radius:var(--r-m);background:rgba(255,255,255,.06);text-align:center}" +
    ".x-fa-mouth svg{display:block;width:100%;max-width:160px;height:auto;margin:0 auto}" +
    ".x-fa-mouth figcaption{font:var(--type-small);color:var(--x-ink2);margin-top:6px}" +
    ".x-fa-words{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(140px,1fr))}" +
    ".x-fa-col h3{font:var(--type-label);color:var(--x-a);margin:0 0 8px}" +
    ".x-fa-col{display:grid;gap:10px;align-content:start}" +
    ".x-fa-w{padding:12px;border-radius:var(--r-m);background:rgba(255,255,255,.06);border:1px solid var(--x-line)}" +
    ".x-fa-w .x-fa-word{display:block;font-size:24px;font-weight:600;letter-spacing:-.01em;color:var(--x-ink);margin:0 0 8px;overflow-wrap:anywhere}" +
    ".x-fa-w .x-row{gap:8px}.x-fa-w .x-btn{min-height:48px;min-width:48px;padding:0 12px;flex:1 1 0}" +
    ".x-fa-w.ok{border-color:#7CE3A6;box-shadow:0 0 0 2px #7CE3A6}.x-fa-w.no{border-color:var(--x-c);box-shadow:0 0 0 2px var(--x-c)}" +
    ".x-card .x-fa-res{min-height:20px;margin:8px 0 0;font:var(--type-small);overflow-wrap:anywhere}" +
    ".x-card .x-fa-res.ok{color:#7CE3A6}.x-card .x-fa-res.no{color:#FF9DB8}" +
    ".x-fa-pair{display:flex;align-items:center;gap:14px;width:100%;min-height:72px;padding:14px 16px;text-align:left;color:var(--x-ink);font:inherit;cursor:pointer}" +
    ".x-fa-pair>span{flex:1;min-width:0}.x-fa-pair b{display:block;font-size:18px}.x-fa-pair small{display:block;font:var(--type-small);color:var(--x-ink2)}" +
    ".x-fa-pct{flex:none!important;font:var(--type-label);font-weight:600}" +
    ".x-fa-big{font-size:clamp(40px,12vw,64px);font-weight:600;letter-spacing:-.03em;line-height:1;margin:6px 0;color:var(--x-ink);font-variant-numeric:tabular-nums}" +
    ".x-fa-live{min-height:90px;max-height:200px;overflow:auto;padding:12px;border-radius:var(--r-m);background:rgba(0,0,0,.2);color:var(--x-ink);font:var(--type-body);overflow-wrap:anywhere}" +
    ".x-fa-tiles{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));margin:12px 0}" +
    ".x-fa-tile{padding:12px;border-radius:var(--r-m);background:rgba(255,255,255,.06);text-align:center}" +
    ".x-fa-tile b{display:block;font:var(--type-figure);color:var(--x-ink);font-variant-numeric:tabular-nums}" +
    ".x-fa-tile small{display:block;font:var(--type-small);color:var(--x-ink2)}" +
    ".x-fa-tile.good b{color:#7CE3A6}.x-fa-tile.warn b{color:var(--x-a)}" +
    ".x-fa-spark{display:block;width:100%;height:auto;margin:8px 0}" +
    ".x-fa-runs{list-style:none;margin:0;padding:0;display:grid;gap:6px}" +
    ".x-fa-runs li{display:flex;justify-content:space-between;gap:8px;font:var(--type-small);color:var(--x-ink2);font-variant-numeric:tabular-nums;flex-wrap:wrap}" +
    ".x-fa-meter{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:10px 0 4px}" +
    ".x-fa-meter i{height:10px;border-radius:var(--r-pill);background:rgba(255,255,255,.12)}.x-fa-meter i.on{background:var(--x-grad)}" +
    ".x-fa-mlab{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;font:var(--type-caption);color:var(--x-ink2);text-align:center}" +
    ".x-fa-mlab span.on{color:var(--x-ink);font-weight:600}" +
    ".x-fa-lvl{font-size:28px;font-weight:600;color:var(--x-ink);margin:0}" +
    ".x-fa-skills{display:grid;gap:12px;margin:14px 0 0;padding:0;list-style:none}" +
    ".x-fa-skills li{display:grid;grid-template-columns:1fr auto;gap:4px 10px;font:var(--type-label);color:var(--x-ink)}" +
    ".x-fa-skills li span:last-of-type{font-variant-numeric:tabular-nums;color:var(--x-ink2)}" +
    ".x-fa-bar{grid-column:1/-1;height:10px;border-radius:var(--r-pill);background:rgba(255,255,255,.12);overflow:hidden}" +
    ".x-fa-bar i{display:block;height:100%;border-radius:inherit;background:var(--x-grad)}" +
    ".x-fa-mini{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.x-fa-mini>div{flex:1 1 180px;min-width:0}";
  document.head.appendChild(css);

  /* state: the main script restores only its own keys, so read ours back */
  try {
    var sv = JSON.parse(localStorage.getItem(Z.STORE) || "null");
    if (sv) ["drills", "fluency"].forEach(function (k) { if (k in sv) S[k] = sv[k]; });
  } catch (e) {}
  if (!S.drills || typeof S.drills !== "object") S.drills = {};
  if (!Array.isArray(S.fluency)) S.fluency = [];
  function save() { try { Z.persist(); } catch (e) {} }
  function helper() { return S.starter && (S.starter.lang === "kn" || S.starter.lang === "hi") ? S.starter.lang : null; }
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var FALLBACK = "Listen and repeat aloud, then tap I said it";

  /* speech */
  function say(text) {
    if (!("speechSynthesis" in window)) { Z.toast("Speech is not available in this browser"); return; }
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text), v = null;
      try { v = (speechSynthesis.getVoices() || []).filter(function (x) { return /^en[-_]IN$/i.test(x.lang); })[0] || null; } catch (e) {}
      if (v) u.voice = v;
      u.lang = "en-IN"; u.rate = 0.8;
      speechSynthesis.speak(u);
    } catch (e) { Z.toast("Could not play speech"); }
  }
  var active = null;
  function stopRec() { if (active) { var a = active; active = null; try { a.onend = null; a.abort(); } catch (e) {} } }

  /* More hub registry */
  var prevReg = window.XMORE && window.XMORE.cards ? window.XMORE.cards : [];
  var XMORE = window.XMORE = {
    cards: [],
    register: function (c) {
      if (!c || !c.id || typeof c.render !== "function") return;
      XMORE.cards = XMORE.cards.filter(function (x) { return x.id !== c.id; });
      XMORE.cards.push(c);
      if (S.current === "more" && !view) Z.showTab("more");
    },
    open: function (id) { openCard(id); }
  };
  var view = null;
  function panel() { return $("#x-panel"); }
  function hub(el) {
    view = null; stopRec();
    el.innerHTML = '<section class="x-card x-hero"><p class="x-eyebrow">🧩 More</p><h1 class="x-kin">' + Z.kin("More ways to practise") + "</h1><p>Short drills and checks that show how you are improving.</p></section>" +
      '<div class="x-fa-grid">' + XMORE.cards.map(function (c) {
        return '<button class="x-card x-fa-card" data-xmore="' + esc(c.id) + '"><span class="x-fa-ic" aria-hidden="true">' + esc(c.icon || "✨") + "</span><b>" + esc(c.title) + "</b><small>" + esc(c.sub || "") + "</small></button>";
      }).join("") +
      '<div class="x-card x-fa-card x-fa-soon" aria-disabled="true"><span class="x-fa-ic" aria-hidden="true">🛠️</span><b>More coming soon</b><small>New practice tools arrive in the next updates.</small></div></div>' +
      '<button class="x-card x-fa-card x-fa-why" data-tab-go="why"><span class="x-fa-ic" aria-hidden="true">💜</span><span><b>Why Xinglish</b><small>How Xinglish compares with paid apps, and why speaking daily works.</small></span></button>';
    el.querySelectorAll("[data-xmore]").forEach(function (b) { b.onclick = function () { openCard(b.dataset.xmore); }; });
  }
  function openCard(id) {
    var c = XMORE.cards.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    if (S.current !== "more") Z.showTab("more");
    var el = panel(); stopRec(); view = id;
    el.innerHTML = '<div class="x-fa-top"><button class="x-btn x-btn--ghost" id="fa-back">← More</button><h2>' + esc(c.icon || "") + " " + esc(c.title) + '</h2></div><div id="fa-body"></div>';
    $("#fa-back", el).onclick = function () { Z.showTab("more"); };
    try { c.render($("#fa-body", el)); } catch (e) { $("#fa-body", el).innerHTML = '<section class="x-card"><h2>Something went wrong</h2><p>' + esc(e.message) + "</p></section>"; }
    window.scrollTo(0, 0);
  }
  Z.tabs.more = { render: hub };

  var showPrev = Z.showTab;
  Z.showTab = function (id) { stopRec(); view = null; return showPrev.apply(this, arguments); };

  /* Why opens from More, with a way back */
  if (Z.tabs.why && Z.tabs.why.render) {
    var whyPrev = Z.tabs.why.render;
    Z.tabs.why.render = function (el) {
      whyPrev.apply(this, arguments);
      el.insertAdjacentHTML("afterbegin", '<div class="x-fa-top"><button class="x-btn x-btn--ghost" data-tab-go="more">← More</button></div>');
    };
  }

  /* tab bar: the last tab becomes More */
  function syncTabs() {
    var bar = $("#x-tabs"); if (!bar) return;
    var w = bar.querySelector('[data-tab="why"]');
    if (w) {
      w.dataset.tab = "more";
      w.innerHTML = '<span class="x-tab-ic" aria-hidden="true">🧩</span><span class="x-tab-lb">More</span>';
    }
    var m = bar.querySelector('[data-tab="more"]');
    if (m) m.setAttribute("aria-selected", String(S.current === "more" || S.current === "why"));
  }
  if ($("#x-tabs")) { new MutationObserver(syncTabs).observe($("#x-tabs"), { childList: true }); syncTabs(); }

  /* ---------- Sound drills ---------- */
  var M = { lip: "#FF4D7E", in: "#2A1A63", tooth: "#F6F2FF", tongue: "#FF9DB8" };
  function mouth(kind) {
    var o = '<svg viewBox="0 0 120 80" aria-hidden="true">', open = '<ellipse cx="60" cy="40" rx="42" ry="24" fill="' + M.lip + '"/><ellipse cx="60" cy="40" rx="34" ry="17" fill="' + M.in + '"/>';
    var up = '<rect x="36" y="23" width="48" height="9" rx="2" fill="' + M.tooth + '"/>', low = '<rect x="38" y="49" width="44" height="8" rx="2" fill="' + M.tooth + '"/>';
    if (kind === "lip") o += '<ellipse cx="60" cy="40" rx="42" ry="22" fill="' + M.lip + '"/><path d="M26 34 Q60 26 94 34 L94 38 Q60 32 26 38Z" fill="' + M.in + '"/><rect x="36" y="30" width="48" height="13" rx="2" fill="' + M.tooth + '"/><path d="M24 44 Q60 60 96 44 Q60 50 24 44Z" fill="#c23a62"/>';
    else if (kind === "round") o += '<ellipse cx="60" cy="40" rx="22" ry="20" fill="' + M.lip + '"/><ellipse cx="60" cy="40" rx="9" ry="8" fill="' + M.in + '"/>';
    else if (kind === "tongue") o += open + up + low + '<ellipse cx="60" cy="41" rx="20" ry="7" fill="' + M.tongue + '"/>';
    else if (kind === "tip") o += open + up + low + '<ellipse cx="60" cy="46" rx="22" ry="6" fill="' + M.tongue + '"/><path d="M60 40 L60 34" stroke="' + M.tooth + '" stroke-width="2" stroke-linecap="round"/>';
    else if (kind === "roof") o += open + up + low + '<path d="M38 50 Q60 24 82 50Z" fill="' + M.tongue + '"/>';
    else if (kind === "buzz") o += open + up + low + '<ellipse cx="60" cy="46" rx="22" ry="6" fill="' + M.tongue + '"/><text x="104" y="22" fill="' + M.tooth + '" font-size="12" text-anchor="middle">zz</text>';
    else if (kind === "sh") o += '<ellipse cx="60" cy="40" rx="30" ry="22" fill="' + M.lip + '"/><ellipse cx="60" cy="40" rx="20" ry="13" fill="' + M.in + '"/><rect x="46" y="31" width="28" height="7" rx="2" fill="' + M.tooth + '"/><rect x="47" y="43" width="26" height="6" rx="2" fill="' + M.tooth + '"/>';
    else if (kind === "smile") o += '<path d="M14 36 Q60 22 106 36 Q60 64 14 36Z" fill="' + M.lip + '"/><path d="M24 38 Q60 30 96 38 Q60 50 24 38Z" fill="' + M.in + '"/><rect x="34" y="34" width="52" height="5" rx="2" fill="' + M.tooth + '"/><rect x="36" y="40" width="48" height="4" rx="2" fill="' + M.tooth + '"/>';
    else if (kind === "pop") o += '<path d="M18 40 Q60 18 102 40 Q60 34 18 40Z" fill="' + M.lip + '"/><path d="M18 40 Q60 62 102 40 Q60 46 18 40Z" fill="#c23a62"/>';
    else if (kind === "stress") o += '<rect x="14" y="48" width="22" height="14" rx="3" fill="' + M.tongue + '" opacity=".6"/><rect x="44" y="18" width="30" height="44" rx="3" fill="' + M.lip + '"/><rect x="82" y="48" width="22" height="14" rx="3" fill="' + M.tongue + '" opacity=".6"/>';
    return o + "</svg>";
  }
  var DRILLS = [
    { id: "vw", t: "v / w", sub: "vest or west?", tip: "V: top teeth touch your lower lip and buzz. W: round your lips like “oo”, no teeth.",
      kn: "V: ಮೇಲಿನ ಹಲ್ಲು ಕೆಳ ತುಟಿಗೆ ತಾಗಿಸಿ ಹೇಳಿ. W: ತುಟಿಗಳನ್ನು 'ಊ' ಹಾಗೆ ದುಂಡಾಗಿಸಿ, ಹಲ್ಲು ಬೇಡ.", hi: "V: ऊपर के दाँत नीचे के होंठ पर रखें। W: होंठ 'ऊ' की तरह गोल करें, दाँत नहीं।",
      m: [["lip", "v: teeth on lip"], ["round", "w: round lips"]], pairs: [["vest", "west"], ["vine", "wine"], ["veil", "whale"]] },
    { id: "zj", t: "z / j", sub: "zoo or jaw?", tip: "Z: a buzzing “s” (zzz); the tongue does not touch the roof. J: the tongue presses the roof, then lets go, as in “judge”.",
      kn: "Z: 'ಸ' ಹೇಳುತ್ತಾ ಝೇಂಕಾರ ಮಾಡಿ (zzz), ನಾಲಿಗೆ ಮೇಲೆ ತಾಗಬಾರದು. J: ಸಾಮಾನ್ಯ 'ಜ'.", hi: "Z: 'स' बोलते हुए भनभनाहट करें (zzz), यानी 'ज़'। J: सामान्य 'ज'।",
      m: [["buzz", "z: buzz, tongue down"], ["roof", "j: tongue on roof"]], lists: [["Z words", ["zoo", "zero", "lazy"]], ["J words", ["jaw", "jelly", "ledger"]]] },
    { id: "tht", t: "th / t", sub: "thin or tin?", tip: "TH: put the tongue tip lightly between your teeth and blow air. T: the tongue taps behind the top teeth.",
      kn: "TH: ನಾಲಿಗೆಯ ತುದಿ ಹಲ್ಲುಗಳ ನಡುವೆ ಇಟ್ಟು ಗಾಳಿ ಊದಿ. ಇದು 'ತ' ಅಲ್ಲ.", hi: "TH: जीभ की नोक दाँतों के बीच रखें और हवा छोड़ें। यह 'थ' नहीं है।",
      m: [["tongue", "th: tongue between teeth"], ["tip", "t: tongue behind teeth"]], pairs: [["thin", "tin"], ["three", "tree"], ["thank", "tank"]] },
    { id: "thd", t: "th / d", sub: "they or day?", tip: "Same tongue between the teeth as “thin”, but switch your voice on. D: the tongue taps behind the top teeth.",
      kn: "ಅದೇ ನಾಲಿಗೆ ಹಲ್ಲುಗಳ ನಡುವೆ, ಆದರೆ ಧ್ವನಿಯೊಂದಿಗೆ. ಇದು 'ದ' ಅಲ್ಲ.", hi: "वही जीभ दाँतों के बीच, पर आवाज़ के साथ। यह 'द' नहीं है।",
      m: [["tongue", "th: tongue between teeth"], ["tip", "d: tongue behind teeth"]], pairs: [["they", "day"], ["then", "den"], ["though", "dough"]] },
    { id: "shs", t: "sh / s", sub: "ship or sip?", tip: "SH: push your lips forward, like “shh, quiet please”. S: smile and make a thin hiss.",
      kn: "SH: ತುಟಿ ಮುಂದೆ ಚಾಚಿ 'ಶ್'. S: ನಗುತ್ತಾ 'ಸ್'.", hi: "SH: होंठ आगे करके 'श'। S: मुस्कुराते हुए 'स'।",
      m: [["sh", "sh: lips forward"], ["smile", "s: smile"]], pairs: [["ship", "sip"], ["shell", "sell"], ["she", "see"]] },
    { id: "fp", t: "f / p", sub: "fan or pan?", tip: "F: top teeth on the lower lip, blow softly; not a “ph” puff. P: close both lips, then pop them open.",
      kn: "F: ಮೇಲಿನ ಹಲ್ಲು ಕೆಳ ತುಟಿ ಮೇಲೆ, ಮೆಲ್ಲಗೆ ಗಾಳಿ. ಇದು 'ಫ' ಅಲ್ಲ. P: ಎರಡೂ ತುಟಿ ಮುಚ್ಚಿ 'ಪ'.", hi: "F: ऊपर के दाँत नीचे के होंठ पर, धीमी हवा। यह 'फ' नहीं। P: दोनों होंठ बंद करके 'प'।",
      m: [["lip", "f: teeth on lip"], ["pop", "p: lips close, pop"]], pairs: [["fan", "pan"], ["fine", "pine"]] },
    { id: "stress", t: "Word stress", sub: "deVELop, hoTEL", tip: "Say the CAPS part louder, longer and a little higher. Keep the other parts short and soft.",
      kn: "ದೊಡ್ಡ ಅಕ್ಷರದ ಭಾಗವನ್ನು ಜೋರಾಗಿ, ಉದ್ದವಾಗಿ ಹೇಳಿ. ಉಳಿದ ಭಾಗ ಚಿಕ್ಕದಾಗಿ.", hi: "बड़े अक्षरों वाला हिस्सा ज़ोर से और लंबा बोलें। बाकी हिस्सा छोटा रखें।",
      m: [["stress", "one strong beat"]], lists: [["Stress the CAPS", ["deVELop", "comPUter", "phoTOgraphy", "hoTEL", "eVENT", "deVELopment"]]] }
  ];
  function words(d) { var a = []; if (d.pairs) d.pairs.forEach(function (p) { a.push(p[0], p[1]); }); if (d.lists) d.lists.forEach(function (l) { a = a.concat(l[1]); }); return a; }
  function score(id) { var s = S.drills[id]; return s && s.tries ? Math.round(100 * s.ok / s.tries) : null; }
  function rec(id, ok, self) {
    var s = S.drills[id] || (S.drills[id] = { ok: 0, tries: 0, self: 0, last: 0 });
    if (self) s.self = (s.self || 0) + 1; else { s.tries++; if (ok) s.ok++; }
    s.last = Date.now(); Z.markDay(); save();
  }
  function drillList(el) {
    el.innerHTML = '<div class="x-fa-stack"><section class="x-card"><p>Sounds that Indian speakers often mix up. Hear the word, say it, and see if the app heard the right one.</p>' +
      (SR ? "" : '<p class="x-fa-note">' + FALLBACK + ".</p>") + "</section>" +
      DRILLS.map(function (d, i) { var sc = score(d.id); return '<button class="x-card x-fa-pair" data-d="' + i + '"><span><b>' + esc(d.t) + "</b><small>" + esc(d.sub) + '</small></span><span class="x-fa-pct">' + (sc == null ? "New" : sc + "%") + "</span></button>"; }).join("") + "</div>";
    el.querySelectorAll("[data-d]").forEach(function (b) { b.onclick = function () { drill(el, DRILLS[+b.dataset.d]); }; });
  }
  function tile(w) {
    var plain = w.toLowerCase();
    return '<div class="x-fa-w" data-w="' + esc(plain) + '"><span class="x-fa-word">' + esc(w) + '</span><div class="x-row"><button class="x-btn x-btn--ghost" data-act="say" aria-label="Hear ' + esc(plain) + '">🔊</button>' +
      (SR ? '<button class="x-btn" data-act="mic" aria-label="Say ' + esc(plain) + '">🎤</button>' : '<button class="x-btn" data-act="self">I said it</button>') + '</div><p class="x-fa-res" aria-live="polite"></p></div>';
  }
  function drill(el, d) {
    stopRec();
    var h = helper(), sc = score(d.id);
    var body = d.pairs ? '<div class="x-fa-stack">' + d.pairs.map(function (p) { return '<div class="x-fa-words">' + tile(p[0]) + tile(p[1]) + "</div>"; }).join("") + "</div>"
      : '<div class="x-fa-words">' + d.lists.map(function (l) { return '<div class="x-fa-col"><h3>' + esc(l[0]) + "</h3>" + l[1].map(tile).join("") + "</div>"; }).join("") + "</div>";
    el.innerHTML = '<div class="x-fa-stack"><section class="x-card"><div class="x-fa-top"><button class="x-btn x-btn--ghost" id="dr-back">← All sounds</button><h2>' + esc(d.t) + '</h2></div>' +
      '<div class="x-fa-mouths">' + d.m.map(function (m) { return '<figure class="x-fa-mouth">' + mouth(m[0]) + "<figcaption>" + esc(m[1]) + "</figcaption></figure>"; }).join("") + "</div>" +
      "<p>" + esc(d.tip) + "</p>" + (h ? '<p class="x-fa-help" lang="' + h + '">' + esc(d[h]) + "</p>" : "") +
      '<p class="x-eyebrow" id="dr-score">' + (sc == null ? "No score yet" : "Your score " + sc + "%") + "</p>" +
      (SR ? "" : '<p class="x-fa-note">' + FALLBACK + ".</p>") + "</section>" +
      '<section class="x-card">' + body + "</section></div>";
    $("#dr-back", el).onclick = function () { stopRec(); drillList(el); };
    el.querySelectorAll(".x-fa-w").forEach(function (t) {
      var w = t.dataset.w, res = $(".x-fa-res", t);
      $('[data-act="say"]', t).onclick = function () { say(w); };
      var self = $('[data-act="self"]', t);
      if (self) self.onclick = function () { rec(d.id, true, true); t.className = "x-fa-w ok"; res.className = "x-fa-res ok"; res.textContent = "✓ Well done. Say it once more, slowly."; };
      var mic = $('[data-act="mic"]', t);
      if (mic) mic.onclick = function () { listenWord(d, w, t, mic, res); };
    });
  }
  function listenWord(d, w, t, mic, res) {
    stopRec();
    var r;
    try { r = new SR(); r.lang = "en-IN"; r.maxAlternatives = 5; r.interimResults = false; r.continuous = false; }
    catch (e) { res.className = "x-fa-res no"; res.textContent = FALLBACK + "."; return; }
    active = r;
    var got = false;
    mic.textContent = "…"; res.className = "x-fa-res"; res.textContent = "Listening… say “" + w + "”";
    function done() { if (mic.isConnected) mic.textContent = "🎤"; }
    r.onresult = function (e) {
      got = true;
      var pair = null;
      (d.pairs || []).forEach(function (p) { if (p[0].toLowerCase() === w) pair = p[1].toLowerCase(); else if (p[1].toLowerCase() === w) pair = p[0].toLowerCase(); });
      var alts = [], res0 = e.results[0];
      for (var i = 0; i < res0.length; i++) alts.push(String(res0[i].transcript || "").trim());
      var top = (alts[0] || "").toLowerCase().replace(/[^a-z' ]/g, " ").split(/\s+/), r;
      if (window.XSCORE && window.XSCORE.word) r = window.XSCORE.word(w, pair, e.results);
      else { var okw = top.indexOf(w) >= 0 && !(pair && top.indexOf(pair) >= 0); r = { ok: okw, band: okw ? "great" : "retry", heard: alts[0] || "", also: alts.slice(1), pairHeard: !!(pair && top.indexOf(pair) >= 0) }; }
      var ok = r.ok;
      rec(d.id, ok, false);
      t.className = "x-fa-w " + (ok ? "ok" : "no");
      res.className = "x-fa-res " + (ok ? "ok" : "no");
      res.innerHTML = (ok ? "✓ Great, clear “" + esc(w) + "”" : r.band === "almost" ? "Almost — say “" + esc(w) + "” more clearly" : r.pairHeard ? "✗ That sounded like “" + esc(pair) + "”. Try again." : "✗ Try again.") +
        "<br>We heard: “" + esc(r.heard || "nothing") + "”" + (r.also && r.also.length ? "<br><small>We also heard: " + r.also.map(function (x) { return "“" + esc(x) + "”"; }).join(" · ") + "</small>" : "");
      var sc = score(d.id), s = $("#dr-score"); if (s && sc != null) s.textContent = "Your score " + sc + "%";
    };
    r.onerror = function (e) {
      got = true; done();
      res.className = "x-fa-res no";
      res.textContent = e.error === "not-allowed" || e.error === "service-not-allowed" ? "Mic is blocked. Allow the mic, or listen and repeat aloud." : "Didn't catch that. Tap 🎤 and try again.";
    };
    r.onend = function () { done(); if (active === r) active = null; if (!got) { res.className = "x-fa-res no"; res.textContent = "Didn't catch that. Tap 🎤 and try again."; } };
    try { r.start(); } catch (e) { done(); res.textContent = "Could not start the mic. Try again."; }
  }

  /* ---------- Fluency meter ---------- */
  var TOPICS = ["Your favourite food and how to cook it", "A place you love to visit", "Your morning routine", "A person who inspires you", "Your best day this year", "A film or show you like", "What you do on weekends", "Your town or city", "A skill you want to learn", "Your favourite festival", "Your dream job", "A trip you remember", "How you use your phone every day", "Something that made you laugh recently"];
  var FILLERS = [["um", /\bu+m+\b/g], ["uh", /\bu+h+\b/g], ["like", /\blike\b/g], ["actually", /\bactually\b/g], ["basically", /\bbasically\b/g], ["you know", /\byou know\b/g], ["means", /\bmeans\b/g], ["na", /\bna\b/g], ["so so", /\bso so\b/g]];
  function countFillers(text) {
    var t = " " + String(text).toLowerCase().replace(/[^a-z' ]/g, " ") + " ", out = [], n = 0;
    FILLERS.forEach(function (f) { var c = (t.match(f[1]) || []).length; if (c) { out.push(f[0] + " ×" + c); n += c; } });
    return { n: n, list: out };
  }
  function spark(runs) {
    if (!runs.length) return "";
    var W = 300, H = 96, P = 14, v = runs.map(function (r) { return r.wpm; });
    var lo = Math.min(80, Math.min.apply(null, v) - 10), hi = Math.max(170, Math.max.apply(null, v) + 10);
    var y = function (n) { return (H - P - (n - lo) / (hi - lo) * (H - 2 * P)).toFixed(1); };
    var x = function (i) { return (runs.length === 1 ? W / 2 : P + i * (W - 2 * P - 30) / (runs.length - 1)).toFixed(1); };
    var pts = v.map(function (n, i) { return x(i) + "," + y(n); }).join(" ");
    return '<svg class="x-fa-spark" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Words per minute over your last ' + runs.length + ' runs: ' + v.join(", ") + '">' +
      '<rect x="0" y="' + y(150) + '" width="' + W + '" height="' + (y(110) - y(150)).toFixed(1) + '" rx="6" fill="#7CE3A6" opacity=".14"/>' +
      '<text x="' + (W - 4) + '" y="' + (+y(150) + 12) + '" fill="#7CE3A6" font-size="11" text-anchor="end">110–150 good</text>' +
      '<polyline points="' + pts + '" fill="none" stroke="#FF4D7E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      v.map(function (n, i) { return '<circle cx="' + x(i) + '" cy="' + y(n) + '" r="' + (i === v.length - 1 ? 5 : 3.5) + '" fill="' + (i === v.length - 1 ? "#FFB23F" : "#FF4D7E") + '"/>'; }).join("") + "</svg>";
  }
  function trend() {
    var runs = S.fluency.slice(-7);
    if (!runs.length) return '<section class="x-card"><p class="x-eyebrow">Your last runs</p><p>No runs yet. Your trend appears here after your first try.</p></section>';
    return '<section class="x-card"><p class="x-eyebrow">Your last ' + runs.length + " run" + (runs.length === 1 ? "" : "s") + "</p>" + spark(runs) +
      '<ul class="x-fa-runs">' + runs.slice().reverse().map(function (r) { var d = new Date(r.t); return "<li><span>" + d.getDate() + "/" + (d.getMonth() + 1) + "</span><span>" + r.wpm + " wpm</span><span>" + r.pauses + " pauses</span><span>" + r.fillers + " fillers</span></li>"; }).join("") + "</ul></section>";
  }
  function fluency(el) {
    stopRec();
    var topic = TOPICS[Math.floor(Math.random() * TOPICS.length)];
    function draw() {
      el.innerHTML = '<div class="x-fa-stack"><section class="x-card"><p class="x-eyebrow">Speak for 30–60 seconds</p><h2 id="fl-topic">' + esc(topic) + "</h2>" +
        "<p>Talk without stopping. We count your words per minute, long pauses and filler words.</p>" +
        (SR ? '<div class="x-fa-big" id="fl-t" aria-live="off">0:00</div><div class="x-row"><button class="x-btn" id="fl-go">🎙️ Start</button><button class="x-btn x-btn--ghost" id="fl-new">🔀 New topic</button></div>' +
          '<p class="x-eyebrow" style="margin-top:14px">What we heard</p><div class="x-fa-live" id="fl-live" aria-live="polite"></div><div id="fl-res"></div>'
          : '<p class="x-fa-note">The fluency meter needs speech recognition (Chrome or Edge). ' + FALLBACK + '.</p><div class="x-row"><button class="x-btn" id="fl-self">I said it</button><button class="x-btn x-btn--ghost" id="fl-new">🔀 New topic</button></div>') +
        "</section>" + trend() + "</div>";
      $("#fl-new", el).onclick = function () { stopRec(); topic = TOPICS[(TOPICS.indexOf(topic) + 1 + Math.floor(Math.random() * (TOPICS.length - 1))) % TOPICS.length]; draw(); };
      if (!SR) { $("#fl-self", el).onclick = function () { Z.markDay(); save(); Z.toast("Nice practice! 🎉"); }; return; }
      $("#fl-go", el).onclick = start;
    }
    var run = null;
    function start() {
      stopRec();
      var go = $("#fl-go", el), live = $("#fl-live", el), tEl = $("#fl-t", el);
      $("#fl-res", el).innerHTML = ""; live.textContent = "";
      run = { base: "", fin: "", interim: "", t0: Date.now(), last: Date.now(), pauses: 0, spoke: false, on: true };
      go.textContent = "⏹ Stop (from 30 s)"; go.disabled = true;
      go.onclick = function () { finish(); };
      var r = mk(); if (!r) return;
      run.timer = setInterval(function () {
        if (!run || !run.on || !tEl.isConnected) { if (run) clearInterval(run.timer); return; }
        var s = Math.floor((Date.now() - run.t0) / 1000);
        tEl.textContent = "0:" + ("0" + Math.min(60, s)).slice(-2);
        if (s >= 30) { go.disabled = false; go.textContent = "⏹ Stop"; }
        if (s >= 60) finish();
      }, 250);
      function mk() {
        var r;
        try { r = new SR(); r.lang = "en-IN"; r.continuous = true; r.interimResults = true; }
        catch (e) { live.textContent = FALLBACK + "."; run.on = false; return null; }
        active = r;
        r.onresult = function (e) {
          var now = Date.now();
          if (run.spoke && now - run.last > 1500) run.pauses++;
          run.last = now; run.spoke = true;
          var fin = "", interim = "";
          for (var i = 0; i < e.results.length; i++) { if (e.results[i].isFinal) fin += e.results[i][0].transcript + " "; else interim += e.results[i][0].transcript; }
          run.fin = fin; run.interim = interim;
          live.textContent = (run.base + run.fin + run.interim).trim();
          live.scrollTop = live.scrollHeight;
        };
        r.onerror = function (e) {
          if (e.error === "not-allowed" || e.error === "service-not-allowed") { run.on = false; clearInterval(run.timer); live.textContent = "Mic is blocked. Allow the mic and try again."; go.disabled = false; go.textContent = "🎙️ Start"; go.onclick = start; }
        };
        r.onend = function () {
          if (!run || !run.on || active !== r) return;
          run.base += run.fin + (run.interim ? run.interim + " " : ""); run.fin = ""; run.interim = "";
          var n = mk(); if (n) try { n.start(); } catch (e) {}
        };
        return r;
      }
      try { r.start(); } catch (e) { live.textContent = "Could not start the mic. Try again."; }
    }
    function finish() {
      if (!run || !run.on) return;
      run.on = false; clearInterval(run.timer); stopRec();
      var text = (run.base + run.fin + run.interim).trim(), secs = Math.max(1, Math.min(60, (Date.now() - run.t0) / 1000));
      var n = text ? text.split(/\s+/).length : 0, wpm = Math.round(n / (secs / 60)), f = countFillers(text);
      var go = $("#fl-go", el); if (go) { go.disabled = false; go.textContent = "🔁 Try again"; go.onclick = start; }
      if (!n) { $("#fl-res", el).innerHTML = '<p class="x-fa-note">We did not hear any words. Check the mic and try again.</p>'; return; }
      var r = { t: Date.now(), wpm: wpm, pauses: run.pauses, fillers: f.n, secs: Math.round(secs), words: n, topic: topic };
      S.fluency.push(r); S.fluency = S.fluency.slice(-30); Z.markDay(); save();
      var good = wpm >= 110 && wpm <= 150, tip = wpm < 110 ? "A little slow. Aim for 110–150 words per minute: keep talking, even with simple words." : wpm > 150 ? "Quite fast. Slow down a little so every word is clear." : "Great pace! 110–150 words per minute is easy to follow.";
      $("#fl-res", el).innerHTML = '<div class="x-fa-tiles"><div class="x-fa-tile ' + (good ? "good" : "warn") + '"><b>' + wpm + "</b><small>words / min<br>target 110–150</small></div>" +
        '<div class="x-fa-tile ' + (run.pauses <= 3 ? "good" : "warn") + '"><b>' + run.pauses + "</b><small>pauses over 1.5 s<br>target 3 or fewer</small></div>" +
        '<div class="x-fa-tile ' + (f.n <= 3 ? "good" : "warn") + '"><b>' + f.n + "</b><small>filler words<br>target 3 or fewer</small></div></div>" +
        "<p>" + esc(tip) + "</p>" + (f.list.length ? "<p>Fillers: " + esc(f.list.join(", ")) + ". Try a short silent pause instead.</p>" : "<p>No filler words. Well done!</p>");
      var tr = el.querySelectorAll(".x-fa-stack > .x-card")[1]; if (tr) tr.outerHTML = trend();
    }
    draw();
  }

  /* ---------- My level & confidence ---------- */
  function dkey(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function streak() {
    var set = {}; ((S.stats && S.stats.days) || []).forEach(function (k) { set[k] = 1; });
    var d = new Date(), n = 0; if (!set[dkey(d)]) d.setDate(d.getDate() - 1);
    while (set[dkey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function clamp(n) { return Math.max(0, Math.min(100, Math.round(n))); }
  function avg(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : 0; }
  function level() {
    var st = S.stats || {}, sh = (st.shadow || []).slice(-10), days = (st.days || []).length, stk = streak();
    var dr = Object.keys(S.drills).map(function (k) { return S.drills[k]; }), tries = 0, ok = 0, self = 0;
    dr.forEach(function (s) { tries += s.tries || 0; ok += s.ok || 0; self += s.self || 0; });
    var SD = window.XINGLISH_STARTER, sp = S.starterProg || {}, lessons = SD && SD.lessons ? SD.lessons.filter(function (l) { return sp[l.id] && sp[l.id].quiz; }).length : 0;
    var fl = S.fluency.slice(-3), wpm = avg(fl.map(function (r) { return r.wpm; })), fpm = avg(fl.map(function (r) { return (r.fillers + r.pauses) / Math.max(0.5, r.secs / 60); }));
    var reviewed = (S.notebook || []).filter(function (x) { return x && x.due; }).length;
    var pron = [];
    if (sh.length) pron.push(avg(sh));
    if (tries) pron.push(100 * ok / tries);
    var skills = [
      ["Pronunciation", clamp(avg(pron) * Math.min(1, (sh.length + tries) / 8))],
      ["Fluency", fl.length ? clamp(Math.min(100, wpm / 120 * 100) - fpm * 4) : 0],
      ["Vocabulary", clamp((st.saved || []).length * 6 + reviewed * 4 + lessons * 8)],
      ["Listening", clamp((st.shadow || []).length * 4 + (tries + self) * 2 + lessons * 5)],
      ["Consistency", clamp(Math.min(stk, 14) / 14 * 70 + Math.min(days, 30))]
    ];
    var total = clamp(avg(skills.map(function (s) { return s[1]; })));
    var idx = total < 25 ? 0 : total < 50 ? 1 : total < 75 ? 2 : 3;
    return { skills: skills, total: total, idx: idx, label: ["Shy", "Getting there", "Confident", "Super"][idx], stk: stk, lessons: lessons };
  }
  var NEXT = ["Do one short drill and one Shadow line today.", "Speak for 60 seconds in the Fluency meter every day this week.", "Keep your streak and try a new Talk scenario.", "You speak with confidence. Keep practising daily!"];
  function meter(L) {
    return '<div class="x-fa-meter" role="img" aria-label="Confidence: ' + L.label + '">' + [0, 1, 2, 3].map(function (i) { return '<i class="' + (i <= L.idx ? "on" : "") + '"></i>'; }).join("") + "</div>" +
      '<div class="x-fa-mlab" aria-hidden="true">' + ["Shy", "Getting there", "Confident", "Super"].map(function (t, i) { return '<span class="' + (i === L.idx ? "on" : "") + '">' + t + "</span>"; }).join("") + "</div>";
  }
  function levelView(el) {
    var L = level();
    el.innerHTML = '<div class="x-fa-stack"><section class="x-card"><p class="x-eyebrow">Confidence meter</p><p class="x-fa-lvl">' + esc(L.label) + "</p>" + meter(L) +
      '<p style="margin-top:12px">' + esc(NEXT[L.idx]) + "</p></section>" +
      '<section class="x-card"><p class="x-eyebrow">Your skills</p><ul class="x-fa-skills">' + L.skills.map(function (s) {
        return "<li><span>" + s[0] + "</span><span>" + s[1] + '</span><span class="x-fa-bar" role="img" aria-label="' + s[0] + " " + s[1] + ' out of 100"><i style="width:' + s[1] + '%"></i></span></li>';
      }).join("") + '</ul><p class="x-msg">Built from your streak (' + L.stk + " day" + (L.stk === 1 ? "" : "s") + "), Shadow scores, sound drills, fluency runs and Starter lessons (" + L.lessons + " done). Everything stays on this phone.</p></section></div>";
  }

  XMORE.register({ id: "drills", icon: "🗣️", title: "Sound drills", sub: "v/w, th, sh/s, z/j and word stress", render: drillList });
  XMORE.register({ id: "fluency", icon: "📈", title: "Fluency meter", sub: "Words per minute, pauses, fillers", render: fluency });
  XMORE.register({ id: "level", icon: "🏅", title: "My level & confidence", sub: "Confidence meter and five skills", render: levelView });
  prevReg.forEach(XMORE.register);

  /* Today: small confidence card under the streak card */
  if (Z.tabs.today && Z.tabs.today.render) {
    var todayPrev = Z.tabs.today.render;
    Z.tabs.today.render = function (el) {
      todayPrev.apply(this, arguments);
      try {
        var L = level(), c = document.createElement("section");
        c.className = "x-card x-tilt";
        c.innerHTML = '<div class="x-fa-mini"><div><p class="x-eyebrow">My confidence · ' + esc(L.label) + "</p>" + meter(L) + '</div><button class="x-btn x-btn--ghost" id="fa-lvl">See my level</button></div>';
        var sk = el.querySelector(".z2-streak"), anchor = sk ? sk.closest(".x-card") : el.querySelector(".x-hero");
        if (anchor) anchor.insertAdjacentElement("afterend", c); else el.prepend(c);
        c.querySelector("#fa-lvl").onclick = function () { openCard("level"); };
      } catch (e) {}
    };
    if (S.current === "today" && panel() && panel().children.length) Z.showTab("today");
  }

  /* deep link ?tab=more (deeplink.js handles the other tabs, including why) */
  (function () {
    var want; try { want = (new URLSearchParams(location.search).get("tab") || "").toLowerCase(); } catch (e) { return; }
    if (want !== "more") return;
    var splash = document.getElementById("x-splash"), onb = document.getElementById("x-onb"), done = false;
    function apply() {
      if (done || (splash && !splash.hidden) || (onb && !onb.hidden) || !S.profile || !S.level) return;
      done = true; Z.showTab("more");
    }
    var o = { attributes: true, attributeFilter: ["hidden"] };
    if (splash) new MutationObserver(apply).observe(splash, o);
    if (onb) new MutationObserver(apply).observe(onb, o);
    apply();
  })();
})();
