/* Xinglish deep links: ?tab=starter|today|talk|shadow|sixty|phrases|why opens that tab once onboarding is done. */
(function () {
  var Z = window.Z;
  if (!Z || !Z.showTab) return;
  var want;
  try { want = new URLSearchParams(location.search).get("tab"); } catch (e) { return; }
  if (!want) return;
  want = String(want).toLowerCase();
  var OK = ["starter", "today", "talk", "shadow", "sixty", "phrases", "why"];
  if (OK.indexOf(want) < 0) return;
  var S = Z.state || {}, done = false;
  var splash = document.getElementById("x-splash"), onb = document.getElementById("x-onb");

  function starterOn() { return !!(S.starter && (S.starter.lang === "kn" || S.starter.lang === "hi")); }
  function target() {
    if (want === "starter") return starterOn() && Z.tabs && Z.tabs.start ? "start" : "today";
    var bar = document.getElementById("x-tabs");
    var exists = (Z.tabs && Z.tabs[want]) || (bar && bar.querySelector('[data-tab="' + want + '"]'));
    return exists ? want : null;
  }
  function ready() { return (!splash || splash.hidden) && (!onb || onb.hidden) && S.profile && S.level; }
  function apply() {
    if (done || !ready()) return;
    var id = target();
    done = true;
    if (id && S.current !== id) Z.showTab(id);
  }

  /* observers registered after starter.js, so ours run last and win */
  var opts = { attributes: true, attributeFilter: ["hidden"] };
  if (splash) new MutationObserver(apply).observe(splash, opts);
  if (onb) new MutationObserver(apply).observe(onb, opts);
  apply();
})();
