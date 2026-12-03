"use strict";
/* Native daily "Idea of the Day" reminders via @capacitor/local-notifications.
 * Implements window.__opNativeSchedule(state) which app.js calls on enable /
 * turn-off / language-change / time-change. Pure no-op on the web (PWA) — only
 * acts inside the Capacitor Android app. Reads idea bodies from window.__opIdea.
 */
(function () {
  var ID_BASE = 7100;      // our reserved notification id range
  var DAYS = 45;           // schedule ~6 weeks ahead; rescheduled each app open

  function LN() {
    return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications) || null;
  }
  function parseTime(t) {
    var m = /^(\d{1,2}):(\d{2})/.exec(t || "08:00");
    return m ? [Math.min(23, parseInt(m[1], 10)), Math.min(59, parseInt(m[2], 10))] : [8, 0];
  }
  function ourIds() {
    var a = [];
    for (var i = 0; i < DAYS; i++) a.push({ id: ID_BASE + i });
    return a;
  }

  async function schedule(st) {
    var ln = LN();
    if (!ln) return;                       // web / non-native → nothing to do
    try {
      try { await ln.cancel({ notifications: ourIds() }); } catch (e) {}   // clear our range first
      if (!st || !st.on) return;           // turned off → just cleared

      var perm;
      try { perm = await ln.requestPermissions(); } catch (e) { perm = null; }
      if (perm && perm.display && perm.display !== "granted") return;

      var hm = parseTime(st.time), hh = hm[0], mm = hm[1];
      var lang = st.lang || "en";
      var now = new Date();
      var notifs = [];
      for (var i = 0; i < DAYS; i++) {
        var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, hh, mm, 0, 0);
        if (d.getTime() <= Date.now() + 60000) continue;     // skip times already past (e.g. today)
        var c = (window.__opIdea && window.__opIdea.forDate(d, lang)) || null;
        if (!c || !c.body) continue;
        var body = c.body.length > 170 ? c.body.slice(0, 167) + "…" : c.body;
        var ntitle = c.title || "Idea of the day";
        if (c.book) ntitle = ntitle + " · " + c.book;   // e.g. "આજનો વિચાર · Atomic Habits"
        notifs.push({
          id: ID_BASE + i,
          title: ntitle,
          body: body,
          smallIcon: "ic_stat_onepager",
          largeIcon: "ic_notify_large",
          schedule: { at: d, allowWhileIdle: true }
        });
      }
      if (notifs.length) await ln.schedule({ notifications: notifs });
    } catch (e) { /* best-effort; never throw into the UI */ }
  }

  window.__opNativeSchedule = schedule;

  // Keep the rolling window fresh: reschedule on each app open if reminders are on.
  function kick() {
    try {
      if (LN() && window.__opIdea && localStorage.getItem("op_idea_notify") === "1") {
        schedule(window.__opIdea.state());
      }
    } catch (e) {}
  }
  if (document.readyState === "complete" || document.readyState === "interactive") {
    setTimeout(kick, 1500);
  } else {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(kick, 1500); });
  }
})();
