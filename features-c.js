/* Xinglish features batch C: Get the app & share (More card + Session done), Talk hints, "Better" chips on Talk messages. */
(function () {
  var Z = window.Z || {};
  function S() { return Z.state || {}; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function toast(t) { try { if (Z.toast) Z.toast(t); } catch (e) {} }

  /* ---------- styles ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".x-fc-btn{min-height:48px;min-width:48px}" +
    ".x-fc-steps{margin:10px 0 0;padding-left:22px;color:var(--x-ink2,inherit)}.x-fc-steps li{margin:4px 0}" +
    ".x-fc-share{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}" +
    ".x-fc-bar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(150px + env(safe-area-inset-bottom,0px));z-index:41;display:flex;align-items:center;gap:8px;max-width:calc(100vw - 24px);padding:8px;border-radius:var(--r-pill);background:var(--x-card,#2A1A63);border:1px solid var(--x-line,rgba(255,255,255,.2));box-shadow:var(--hark-shadow,0 8px 24px rgba(0,0,0,.3))}" +
    ".x-fc-x{min-width:48px;min-height:48px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer}" +
    ".x-fc-hints{margin:10px 0 0;display:flex;flex-direction:column;gap:6px}" +
    ".x-fc-hints p{margin:0;font:var(--type-small);color:var(--x-ink2,inherit)}" +
    ".x-fc-hint{min-height:48px;padding:8px 14px;text-align:left;border-radius:var(--r-m);border:1px solid var(--x-line,rgba(255,255,255,.2));background:transparent;color:var(--x-ink,inherit);font:var(--type-label);cursor:pointer}" +
    ".x-fc-hintbtn{min-height:48px;margin-top:8px}" +
    ".x-fc-better{align-self:flex-end;max-width:85%;padding:6px 12px;border-radius:var(--r-m);border:1px dashed var(--x-line,rgba(255,255,255,.3));color:var(--x-ink2,inherit);font:var(--type-small)}" +
    ".x-fc-better b{color:var(--x-ink,inherit)}" +
    ".x-fc-better button{min-width:48px;min-height:48px;border:0;background:none;cursor:pointer;font-size:16px;vertical-align:middle}";
  document.head.appendChild(css);

  /* ---------- speech ---------- */
  function speak(t) {
    try {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t), vs = speechSynthesis.getVoices() || [];
      var v = vs.filter(function (x) { return /en[-_]IN/i.test(x.lang); })[0] || vs.filter(function (x) { return /^en/i.test(x.lang); })[0];
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-IN";
      u.rate = 0.95; speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ---------- share ---------- */
  var SHARE = { title: "Xinglish", text: "Free app to practise speaking English, with Kannada and Hindi help", url: "https://dev-english.github.io/Xinglish/" };
  var WA = "https://wa.me/?text=" + encodeURIComponent(SHARE.text + " " + SHARE.url);
  function copyLink() {
    var done = function () { toast("Link copied ✓"); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(SHARE.url).then(done, fallbackCopy); return; }
    } catch (e) {}
    fallbackCopy();
    function fallbackCopy() {
      try { var t = document.createElement("textarea"); t.value = SHARE.url; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); done(); }
      catch (e) { toast(SHARE.url); }
    }
  }
  function fallbackRow() {
    var d = document.createElement("div"); d.className = "x-fc-share";
    d.innerHTML = '<a class="x-btn x-fc-btn" href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a><button class="x-btn x-btn--ghost x-fc-btn" type="button">🔗 Copy link</button>';
    d.querySelector("button").onclick = copyLink;
    return d;
  }
  /* Share button; on no navigator.share (or failure) it reveals WhatsApp + Copy link after `after` element */
  function shareButton(cls) {
    var b = document.createElement("button"); b.type = "button"; b.className = cls || "x-btn x-fc-btn"; b.textContent = "📤 Share with friends";
    var fb = null;
    function showFallback() { if (fb && fb.isConnected) return; fb = fallbackRow(); b.insertAdjacentElement("afterend", fb); }
    b.onclick = function () {
      if (navigator.share) {
        navigator.share(SHARE).catch(function (e) { if (!e || e.name !== "AbortError") showFallback(); });
      } else showFallback();
    };
    return b;
  }

  /* ---------- Part 1: More card ---------- */
  var APK = "https://github.com/Dev-English/Xinglish/releases/latest/download/Xinglish.apk";
  function isStandalone() { try { return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (e) { return false; } }
  function isIOS() { return /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
  function appCard(el) {
    var h = "";
    if (!isStandalone()) {
      if (isIOS()) {
        h += '<section class="x-card"><p class="x-eyebrow">On iPhone</p><h3 style="margin:0">Add Xinglish to your Home Screen</h3><p>On iPhone: tap Share, then Add to Home Screen.</p></section>';
      } else {
        h += '<section class="x-card"><p class="x-eyebrow">Android app</p><h3 style="margin:0">Get Xinglish on your phone</h3>' +
          '<div class="x-row" style="margin-top:10px"><a class="x-btn x-fc-btn" href="' + APK + '" rel="noopener">⬇️ Download Xinglish for Android</a></div>' +
          '<ol class="x-fc-steps"><li>Tap download.</li><li>Allow install from this source.</li><li>Open Xinglish.</li></ol></section>';
      }
    }
    h += '<section class="x-card"><p class="x-eyebrow">Share</p><h3 style="margin:0">Practise together</h3><p>Send Xinglish to a friend or family member. It is free.</p><div class="x-row" id="fc-share-slot"></div></section>';
    el.innerHTML = h;
    var slot = el.querySelector("#fc-share-slot"), sb = shareButton();
    slot.appendChild(sb);
  }
  if (!window.XMORE) window.XMORE = { cards: [], register: function (c) { this.cards.push(c); }, open: function () {} };
  window.XMORE.register({ id: "app", icon: "📱", title: "Get the app & share", sub: "Android app, share with friends", render: appCard });

  /* Session done: watch the toast for "Session done", then float a share bar for a while */
  var bar = null, barT = null;
  function showShareBar() {
    if (bar && bar.isConnected) return;
    bar = document.createElement("div"); bar.className = "x-fc-bar"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Share Xinglish");
    var sb = shareButton("x-btn x-fc-btn");
    var x = document.createElement("button"); x.type = "button"; x.className = "x-fc-x"; x.setAttribute("aria-label", "Close"); x.textContent = "✕";
    x.onclick = function () { clearTimeout(barT); if (bar) bar.remove(); bar = null; };
    bar.appendChild(sb); bar.appendChild(x);
    sb.onclick = (function (orig) { return function () { clearTimeout(barT); orig(); }; })(sb.onclick);
    document.body.appendChild(bar);
    clearTimeout(barT); barT = setTimeout(function () { if (bar && !bar.querySelector(".x-fc-share")) { bar.remove(); bar = null; } }, 15000);
  }
  function watchDone() {
    var seen = false;
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i], nodes = m.type === "characterData" ? [m.target] : m.addedNodes;
        for (var j = 0; j < nodes.length; j++) {
          var n = nodes[j], t = n.nodeType === 3 ? n.nodeValue : (n.textContent || "");
          if (n.nodeType === 1 && n.closest && n.closest(".x-fc-bar")) continue;
          if (/Session done/.test(t) && t.length < 400) { if (!seen) { seen = true; showShareBar(); setTimeout(function () { seen = false; }, 5000); } return; }
        }
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  /* ---------- Part 2: Talk hints ---------- */
  var H = {
    smalltalk: ["Hi, nice to meet you.", "Where are you from?", "What do you do?", "How long have you lived here?", "Do you like this city?", "What do you do on weekends?"],
    directions: ["Excuse me, how do I get to the station?", "Is it far from here?", "Should I turn left or right?", "Can I walk there?", "Which bus goes there?", "Thank you for your help."],
    restaurant: ["Can I see the menu, please?", "I would like a masala dosa.", "Is this dish spicy?", "Could I have some water?", "Can we get the bill, please?", "That was delicious, thank you."],
    freechat: ["I want to talk about my day.", "Today I was very busy.", "What do you think about that?", "Can you tell me more?", "I agree with you.", "That is interesting."],
    presentation: ["Good morning, everyone.", "Today I will talk about my project.", "First, let me explain the problem.", "Here is an example.", "To sum up, we learned a lot.", "Do you have any questions?"],
    teacher: ["Excuse me, ma'am, may I ask a doubt?", "I did not understand this part.", "Could you explain it again, please?", "When is the assignment due?", "Can I submit it tomorrow?", "Thank you, ma'am."],
    collegeinterview: ["Thank you for having me.", "I want to study this course because I enjoy it.", "My favourite subject is science.", "In school I led the science club.", "My goal is to become an engineer.", "I am a hard worker and I learn fast."],
    gd: ["I would like to start with one point.", "I agree with what you said.", "I see it a little differently.", "For example, in our city…", "Can I add something here?", "To conclude, both sides have a point."],
    jobinterview: ["Thank you for this opportunity.", "I have two years of experience in sales.", "My strength is solving problems.", "I want to grow with your company.", "In my last job I handled customers daily.", "Could you tell me about the team?"],
    hrcall: ["Yes, this is a good time to talk.", "I am available for an interview this week.", "My notice period is thirty days.", "My expected salary is negotiable.", "Could you share the job details by email?", "Thank you for calling."],
    selfintro: ["My name is Priya and I am from Mysuru.", "I completed my degree in commerce.", "I am interested in marketing.", "My hobbies are reading and cricket.", "I am friendly and hardworking.", "That's a little about me."],
    networking: ["Hi, I'm Arjun. What do you work on?", "That sounds interesting.", "How did you get into this field?", "I work in software testing.", "Can we connect on LinkedIn?", "It was great talking to you."],
    ptm: ["How is my child doing in class?", "Is she completing her homework?", "Which subject needs more practice?", "How can I help at home?", "Does he talk in class?", "Thank you for your time."],
    doctor: ["I have had a fever since yesterday.", "I have a headache and a cough.", "How many times a day should I take this?", "Should I take it after food?", "Do I need any tests?", "When should I come back?"],
    shopping: ["How much is this?", "Can you give a discount?", "Do you have this in a bigger size?", "That is too costly for me.", "Can I pay by UPI?", "I'll take this one."],
    neighbour: ["Good morning! How are you?", "How is your family?", "Is the water coming today?", "Can you keep this parcel for me?", "Please come home for tea sometime.", "Let me know if you need anything."],
    homework: ["Let's read the question together.", "What do you think the answer is?", "Try this one on your own.", "Very good, well done!", "Show me your working.", "Let's finish this and then play."],
    customercare: ["Hello, I have a problem with my order.", "My order number is one two three four.", "The product is damaged.", "I would like a refund.", "When will this be fixed?", "Please send me an SMS update."],
    standup: ["Yesterday I finished the login page.", "Today I will work on testing.", "I am blocked on one issue.", "I need help from the design team.", "It should be done by Friday.", "That's my update."],
    clientcall: ["Thank you for joining the call.", "Let me share a quick update.", "We have completed the first phase.", "Could you confirm the timeline?", "I will send the details by email.", "Is there anything else?"],
    appraisal: ["This year I completed three big projects.", "I helped the team meet our targets.", "I would like to take more responsibility.", "What should I improve?", "I would like to discuss my growth.", "Thank you for the feedback."],
    presentation_p: ["Thank you for your time today.", "Let me start with the key numbers.", "Sales grew by ten percent.", "Our main challenge is cost.", "I recommend we act this quarter.", "Happy to take questions."],
    emailaloud: ["This email is about the project timeline.", "The main point is the new deadline.", "We need your approval by Monday.", "Let me explain the second part.", "Please let me know if anything is unclear.", "I will follow up tomorrow."],
    customer: ["Welcome! How can I help you?", "This one is very popular.", "Would you like to try it?", "It comes with a one-year warranty.", "We have it in two colours.", "Thank you, please visit again."],
    supplier: ["What is your best price for 100 pieces?", "Can you reduce it a little?", "When can you deliver?", "We need it by next week.", "Can we pay in two parts?", "Okay, let's confirm the order."],
    prices: ["This costs five hundred rupees.", "The price includes delivery.", "If you buy two, you get a discount.", "This model is cheaper.", "The quality is better in this one.", "We accept cash and UPI."],
    phoneorder: ["Hello, how can I help you?", "What would you like to order?", "Could you tell me your address?", "Your total is four hundred rupees.", "It will reach you in thirty minutes.", "Thank you for your order."],
    complaint: ["I am sorry for the trouble.", "Could you tell me what happened?", "I understand, that is frustrating.", "We will replace it for you.", "It will be fixed by tomorrow.", "Thank you for your patience."],
    bank: ["I want to open a savings account.", "Which documents do I need?", "I want to update my mobile number.", "How do I get a new passbook?", "Can I deposit this cheque?", "Thank you for your help."],
    grandkids: ["How was school today?", "What did you learn today?", "Tell me about your friends.", "Shall we play a game?", "Did you eat your lunch?", "I am proud of you."],
    travel: ["Which platform does this train leave from?", "Is this train on time?", "Where is the ticket counter?", "Can you help me with my bag?", "Where is the waiting room?", "Thank you very much."],
    videocall: ["Can you hear me clearly?", "How is the weather there?", "We miss you a lot.", "How is your work going?", "Show me your new house.", "Take care and call again soon."]
  };
  H.gd_student = H.gd_youth = H.gd; H.doctor_h = H.doctor_s = H.doctor; H.customercare_h = H.customercare;
  var GEN = ["Could you say that again, please?", "I'm not sure, but I think so.", "Can you speak a little slowly?", "Yes, I agree.", "That's a good question.", "Let me think for a moment.", "In my opinion, it is a good idea.", "Could you give me an example?", "I'd like to know more about it.", "Sorry, I didn't understand."];

  function titleToId(title) {
    var sc = (Z.data && Z.data.scenarios) || (window.FLUENT_DATA && window.FLUENT_DATA.scenarios) || {};
    for (var k in sc) { var a = sc[k] || []; for (var i = 0; i < a.length; i++) if (a[i] && a[i].title === title) return a[i].id; }
    return null;
  }
  function pick3(arr) {
    var a = arr.slice(), out = [];
    while (a.length && out.length < 3) out.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]);
    return out;
  }
  function helperLabel() {
    var l = String(S().lang || "");
    if (/kannada/i.test(l)) return "ಸುಳಿವು · tap one to say it";
    if (/hindi/i.test(l)) return "संकेत · tap one to say it";
    return "";
  }

  function setupTalk(log) {
    if (log.dataset.fcDone) return; log.dataset.fcDone = "1";
    var card = log.closest(".x-card") || log.parentNode, bar = card.querySelector(".x-chat-bar"), inp = card.querySelector("#t-in"), mic = card.querySelector("#t-mic");
    if (!bar || !inp) return;
    var h2 = card.querySelector(".x-chat-top h2"), id = h2 ? titleToId(h2.textContent.trim()) : null;
    var bank = (id && H[id]) ? H[id] : GEN;
    var hb = document.createElement("button"); hb.type = "button"; hb.className = "x-btn x-btn--ghost x-fc-hintbtn"; hb.textContent = "💡 Hint"; hb.setAttribute("aria-expanded", "false");
    var box = document.createElement("div"); box.className = "x-fc-hints"; box.hidden = true; box.setAttribute("aria-live", "polite");
    bar.insertAdjacentElement("afterend", hb); hb.insertAdjacentElement("afterend", box);
    var timer = null, useGen = false;

    function show() {
      clearTimeout(timer);
      var src = useGen ? GEN : bank; useGen = !useGen && bank !== GEN;
      var lab = helperLabel(), h = lab ? "<p>" + esc(lab) + "</p>" : "";
      pick3(src).forEach(function (t) { h += '<button type="button" class="x-fc-hint" data-t="' + esc(t) + '">🔊 ' + esc(t) + "</button>"; });
      box.innerHTML = h; box.hidden = false; hb.setAttribute("aria-expanded", "true");
      box.querySelectorAll(".x-fc-hint").forEach(function (b) {
        b.onclick = function () { var t = b.getAttribute("data-t"); speak(t); inp.value = t; try { inp.focus({ preventScroll: true }); } catch (e) {} };
      });
    }
    function hide() { box.hidden = true; hb.setAttribute("aria-expanded", "false"); }
    hb.onclick = function () { if (!box.hidden) hide(); else show(); };

    function idle() {
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (!log.isConnected) return;
        if (inp.value.trim() || (mic && mic.classList.contains("is-on"))) return;
        if (box.hidden) show();
      }, 6000);
    }
    function activity() { clearTimeout(timer); }
    inp.addEventListener("input", activity);
    inp.addEventListener("keydown", activity);
    if (mic) mic.addEventListener("click", activity);

    new MutationObserver(function (list) {
      list.forEach(function (m) {
        m.addedNodes.forEach(function (n) {
          if (!n.classList) return;
          if (n.classList.contains("x-bub--ai")) { if (!/^⚠️/.test(n.textContent)) idle(); }
          else if (n.classList.contains("x-bub--me")) { activity(); hide(); better(n); }
        });
      });
    }).observe(log, { childList: true });

    /* the opener is already there when we attach */
    if (log.querySelector(".x-bub--ai") && !log.querySelector(".x-bub--me")) idle();
    log.querySelectorAll(".x-bub--me").forEach(better);
  }

  /* ---------- Part 3: "Better" chips ---------- */
  var FIX = [
    [/\bsince (\d+|one|two|three|four|five|six|seven|eight|nine|ten|many|few) (years?|months?|weeks?|days?|hours?)\b/gi, "for $1 $2"],
    [/\bdiscuss(ed|ing|es)? about\b/gi, "discuss$1"],
    [/\brevert(ed|ing)? back\b/gi, function (m, e) { return e === "ed" ? "replied" : e === "ing" ? "replying" : "reply"; }],
    [/\brevert to (me|us|you)\b/gi, "reply to $1"],
    [/\bcousin (brother|sister)\b/gi, "cousin"],
    [/\btoday (morning|evening|afternoon)\b/gi, "this $1"],
    [/\byesterday night\b/gi, "last night"],
    [/\bI am having (a|an|two|three|many|some)\b/gi, "I have $1"],
    [/\bI am knowing\b/gi, "I know"],
    [/\bI am understanding\b/gi, "I understand"],
    [/\b(he|she|it) don't\b/gi, "$1 doesn't"],
    [/\bmore (better|worse|easier|bigger|faster)\b/gi, "$1"],
    [/\bdo the needful\b/gi, "please do what's needed"],
    [/\bone of my (friend|brother|sister|cousin|colleague|teacher)\b/gi, "one of my $1s"],
    [/\breturn(ed|ing)? back\b/gi, "return$1"],
    [/\bpass(ed)? out (of|from) (college|school|university)\b/gi, function (m, e, p, w) { return (e ? "graduated" : "graduate") + " from " + w; }],
    [/\bprepone(d)?\b/gi, function (m, e) { return e ? "brought forward" : "bring forward"; }],
    [/\bkindly do\b/gi, "please"],
    [/\bkindly\b/gi, "please"],
    [/\bcan able to\b/gi, "can"],
    [/\bbut still\b/gi, "but"],
    [/\bwhat is your good name\b/gi, "what is your name"],
    [/\bI am coming from\b/gi, "I am from"]
  ];
  function improve(t) {
    var out = t;
    FIX.forEach(function (f) { out = out.replace(f[0], f[1]); });
    out = out.replace(/\bplease please\b/gi, "please").replace(/\s{2,}/g, " ");
    return out !== t ? out.charAt(0).toUpperCase() + out.slice(1) : null;
  }
  function better(n) {
    if (n.dataset.fcBetter) return; n.dataset.fcBetter = "1";
    var b = improve((n.textContent || "").trim()); if (!b) return;
    var d = document.createElement("div"); d.className = "x-fc-better";
    d.innerHTML = "✨ Better: <b>" + esc(b) + '</b> <button type="button" aria-label="Hear better sentence">🔊</button>';
    d.querySelector("button").onclick = function () { speak(b); };
    n.insertAdjacentElement("afterend", d);
  }

  /* ---------- watch for Talk logs ---------- */
  function scan() { document.querySelectorAll("#t-log").forEach(function (l) { try { setupTalk(l); } catch (e) {} }); }
  function start() {
    scan(); watchDone();
    new MutationObserver(function () { if (document.querySelector("#t-log:not([data-fc-done])")) scan(); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
