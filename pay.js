/* PINETAGE 3.2 — payroll engine and table (loaded after pre.js, before app.js)
   Every figure is recomputed from the stored check-in / check-out times and the server clock:
   nothing is counted in the browser, so a refresh, a restart or a second device gives the same amounts. */
var PT_H_DAY = 8;            /* monthly salary / working days / 8 h = hourly rate */
var PT_DUP = 5 * 60000;      /* the same operation repeated within 5 minutes is one operation */
var PT_SESSION_MAX = 16;     /* h: beyond this a session is a forgotten check-out, never guessed */
var ptAsOf = 0;              /* server time of the last confirmed data */
var ptSync = { ok: false, at: 0 };
var ptNext = { k: "", r: [] };
var ptClkOff = 0;
try { ptClkOff = Number(localStorage.getItem("pt_clk")) || 0; } catch (e) {}

/* ---------- clock: the server's time, not the phone's ---------- */
function ptClock() { return Date.now() + ptClkOff; }
function ptNow() { return ptAsOf || ptClock(); }
function ptClkSet(off) {
  ptClkOff = Math.abs(off) > 1500 ? Math.round(off) : 0;
  try { localStorage.setItem("pt_clk", String(ptClkOff)); } catch (e) {}
}
async function ptTimeSync() {
  try {
    var a = Date.now();
    var r = await fetch("version.json?t=" + a, { method: "HEAD", cache: "no-store" });
    var d = Date.parse(r.headers.get("date") || "");
    if (r.ok && d) ptClkSet(d + 500 - (a + Date.now()) / 2);
  } catch (e) {}
}

/* ---------- sessions ---------- */
function ptTs(r) {
  if (Number(r.ts) > 0) return Number(r.ts);
  var d = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(r.date || ""), h = /^(\d{1,2}):(\d{2})/.exec(r.time || "");
  return d && h ? new Date(+d[3], d[2] - 1, +d[1], +h[1], +h[2]).getTime() : 0;
}
/* in / return opens a session, out / permitted exit closes it; time outside is never counted */
function ptSess(recs, now, hoursDay) {
  var max = Math.max(PT_SESSION_MAX, 2 * (Number(hoursDay) || 0)) * 3600000;
  var list = recs.map(function (r) { return { type: r.type, cls: r.cls, ts: ptTs(r) }; }).filter(function (r) {
    return r.ts > 0 && /^(in|out|pin|pout)$/.test(r.type);
  }).sort(function (a, b) { return a.ts - b.ts; });
  var s = { ms: 0, open: 0, missing: [], auto: [] }, open = 0;
  list.forEach(function (r) {
    if (r.type === "in" || r.type === "pin") {
      if (!open) open = r.ts;
      else if (r.type === "in" && r.ts - open >= PT_DUP) {
        s.missing.push(open);
        open = r.ts;
      }
    } else if (open) {
      if (r.ts - open > max) s.missing.push(open);
      else {
        s.ms += r.ts - open;
        if (r.cls === "auto") s.auto.push(r.ts);
      }
      open = 0;
    }
  });
  if (open) {
    if (now - open > max) s.missing.push(open);
    else {
      s.open = open;
      s.ms += Math.max(0, now - open);
    }
  }
  return s;
}

/* ---------- pay = exact hours x (salary / days / 8); rounding only when shown ---------- */
function ptMoney(salary, days, minutes, adv) {
  var rate = (Number(salary) || 0) / ((Number(days) || 26) * PT_H_DAY);
  var due = rate * (Number(minutes) || 0) / 60;
  return { rate: rate, due: due, rest: due - (Number(adv) || 0) };
}
function ptIsCur() {
  var n = new Date(ptNow());
  return viewY === n.getFullYear() && viewM === n.getMonth();
}
function ptYmOf(y, m) {
  var d = new Date(y, m, 1);
  return d.getFullYear() + "-" + p2(d.getMonth() + 1);
}
/* a night shift belongs to the month it started in */
function ptLead(list) {
  var s = list.slice().sort(function (a, b) { return ptTs(a) - ptTs(b); });
  var i = s.findIndex(function (r) { return r.type === "in"; });
  return i < 0 ? s.length : i;
}
function ptRecsOf(emp) {
  var mine = function (r) { return r.pid === emp.id; };
  var list = records.filter(mine), seenK = {};
  if (ptIsCur()) list = list.concat(todayRecs.filter(mine));
  list = list.filter(function (r) {
    var k = r.type + "|" + ptTs(r);
    if (seenK[k]) return false;
    seenK[k] = 1;
    return true;
  }).sort(function (a, b) { return ptTs(a) - ptTs(b); });
  list = list.slice(ptLead(list));
  if (list.length && ptNext.k === ptYmOf(viewY, viewM + 1)) {
    var nx = ptNext.r.filter(mine).sort(function (a, b) { return ptTs(a) - ptTs(b); });
    list = list.concat(nx.slice(0, ptLead(nx)));
  }
  return list;
}
function ptPayroll(list) {
  /* the server may cap a very long month: then its own total is the safer minimum */
  var cut = records.length > 0 && records.length % 500 === 0;
  return (list || employees).map(function (e) {
    var recs = ptRecsOf(e), s = ptSess(recs, ptNow(), e.hours), min = s.ms / 60000;
    if (cut || !recs.length) min = Math.max(min, Number(e.min) || 0);
    var days = daysPresent(e, recs), need = days * PT_H_DAY * 60, adv = advOf(e.id), m = ptMoney(e.salary, baseDays, min, adv);
    var sum = function (f) { return recs.reduce(function (a, r) { return a + (f(r) ? Number(r.diff) || 0 : 0); }, 0); };
    return {
      id: e.id, num: e.num, name: e.name, emp: e, salary: Number(e.salary) || 0, days: days,
      lateMin: sum(function (r) { return r.type === "in" && r.cls === "late"; }), brk: sum(function (r) { return r.type === "pin"; }),
      due: m.due, hours: PT_H_DAY, need: need, min: min, ot: Math.max(0, min - need), miss: Math.max(0, need - min),
      rate: m.rate, hdue: m.due, adv: adv, rest: m.rest, open: s.open, missing: s.missing, auto: s.auto
    };
  });
}
/* hours and money are two separate states */
function ptHoursState(x) {
  if (x.open) return { c: "wait", k: "p_since", v: { t: ptWhen(x.open) } };
  if (x.missing.length) return { c: "bad", k: "p_noout", v: { n: x.missing.length } };
  if (x.miss >= 1) return { c: "bad", k: "p_short", v: { h: fmtMin(x.miss) } };
  if (x.need > 0) return x.ot >= 1 ? { c: "good", k: "p_extra", v: { h: fmtMin(x.ot) } } : { c: "good", k: "p_full" };
  return { c: "none", k: "p_nohours" };
}
function ptRestState(x) {
  var r = cents(x.rest);
  if (r < 0) return { c: "bad", k: "p_over" };
  if (!ptFresh()) return { c: "wait", k: "p_waiting" };
  if (x.open) return { c: "wait", k: "p_sofar" };
  return r > 0 ? { c: "good", k: "p_topay" } : { c: "none", k: "p_zero" };
}
function ptWhen(ts) {
  var d = new Date(ts), n = new Date(ptNow());
  return (d.toDateString() === n.toDateString() ? "" : p2(d.getDate()) + "/" + p2(d.getMonth() + 1) + " ") + p2(d.getHours()) + ":" + p2(d.getMinutes());
}

/* ---------- live refresh: real data every 15 s ---------- */
var ptBusy = false;
async function ptRefresh() {
  if (ptBusy || !session || ADMIN.indexOf(tab) < 0 || !allowed(tab) || document.hidden) return;
  ptBusy = true;
  try { await loadData(false, true); } catch (e) {}
  ptBusy = false;
}
function ptGot(now) {
  ptAsOf = Number(now) || ptClock();
  if (now) ptClkSet(now - Date.now());
  ptSync = { ok: true, at: Date.now() };
}
function ptLost() {
  ptSync.ok = false;
  ptPill();
}
function ptFresh() {
  return ptSync.ok && navigator.onLine !== false && Date.now() - ptSync.at < 45000;
}
var ptWas = null;
function ptPill() {
  var ok = ptFresh(), d = new Date(ptSync.at);
  var tx = ok ? t("p_ago", { s: Math.max(0, Math.floor((Date.now() - ptSync.at) / 1000)) }) : ptSync.at ? t("p_last", { t: p2(d.getHours()) + ":" + p2(d.getMinutes()) + ":" + p2(d.getSeconds()) }) : t("p_load");
  document.querySelectorAll(".livePill").forEach(function (e) {
    e.classList.toggle("wait", !ok);
    e.lastElementChild.textContent = tx;
  });
  if (ptWas !== ok) {
    ptWas = ok;
    if (session) ptPaint();
  }
}
function ptPaint() {
  payTable(payroll(employees), "payBody", "payFoot");
  payTable(payroll(admins), "bAdmBody", "bAdmFoot");
  renderDash();
}
/* a past month can end with someone still inside: read how that shift finished */
async function ptTail() {
  var key = ptYmOf(viewY, viewM + 1);
  if (ptIsCur() || viewY * 12 + viewM > new Date().getFullYear() * 12 + new Date().getMonth()) return;
  var end = new Date(viewY, viewM + 1, 1).getTime();
  if (!seen().some(function (e) {
    var s = ptSess(ptRecsOf(e), end, e.hours);
    return s.open > 0;
  })) return;
  var n = new Date(ptClock());
  var r = await api("data", { code: session.code, ym: key, today: today(), nowHm: p2(n.getHours()) + ":" + p2(n.getMinutes()), sync: false });
  if (r.ok) ptNext = { k: key, r: r.recs || [] };
}

/* ---------- the table ---------- */
var PT_IC = {
  user: "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c.8-4.500 4-6.500 8-6.500s7.200 2 8 6.500\"/>",
  cal: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"2\"/><path d=\"M4 10h16M8 3v4M16 3v4\"/>",
  coins: "<ellipse cx=\"12\" cy=\"6.500\" rx=\"7\" ry=\"3\"/><path d=\"M5 6.500v5.500c0 1.700 3.100 3 7 3s7-1.300 7-3V6.500M5 12v5.500c0 1.700 3.100 3 7 3s7-1.300 7-3V12\"/>",
  check: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 12.300 2.800 2.700L16 9.500\"/>",
  clock: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3.500 2\"/>",
  wallet: "<path d=\"M4 7.500A2.500 2.500 0 0 1 6.500 5H18v3M4 7.500V17a2 2 0 0 0 2 2h14V8H6\"/><path d=\"M16 13.500h.5\"/>",
  bars: "<path d=\"M5 20v-6M12 20V9M19 20V4\"/>",
  alert: "<path d=\"M12 4 2.800 20h18.400zM12 10v4.500M12 17.300v.2\"/>",
  pause: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3.500 2\"/>",
  minus: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12h8\"/>",
  users: "<circle cx=\"9\" cy=\"8\" r=\"3.500\"/><path d=\"M2.500 20c.6-4 3-6 6.500-6s5.900 2 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2 .8 3.200 2.600 3.500 5.500\"/>"
};
function ptIc(k) { return "<svg class=\"pi\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">" + PT_IC[k] + "</svg>"; }
var PT_COLS = [["p_name", "user"], ["p_month", "cal"], ["p_salary", "coins"], ["p_days", "check"], ["p_need", "clock"], ["p_done", "clock"], ["p_due", "coins"], ["p_adv", "wallet"], ["p_rest", "bars"]];
var PT_STI = { good: "check", bad: "alert", wait: "pause", none: "minus" };
function ptAmt(v) {
  return "<span class=\"pAmt\"><span class=\"ltr\">" + esc(cents(v).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, " ")) + "</span> " + esc(t("cur")) + "</span>";
}
function ptBox(s, main) {
  return "<div class=\"pBox " + s.c + "\">" + ptIc(PT_STI[s.c]) + "<div><b>" + main + "</b><small>" + esc(t(s.k, s.v)) + "</small></div></div>";
}
function ptCells(x) {
  var st = !ptIsCur() ? "" : x.open ? "work" : todayRecs.some(function (r) { return r.pid === x.id; }) ? "off" : "none";
  return [
    "<div class=\"pWho\">" + avatar(x.emp) + "<div><b>" + esc(x.name) + "</b><small>N° " + esc(x.num) + "</small>" + (st ? "<span class=\"pSt " + st + "\">" + esc(t("p_st_" + st)) + "</span>" : "") + "</div></div>",
    esc(new Date(viewY, viewM, 1).toLocaleDateString(LOCALE[lang], { month: "long", year: "numeric" })),
    "<span class=\"pSal\"><input type=\"number\" inputmode=\"decimal\" min=\"0\" value=\"" + esc(x.salary) + "\" aria-label=\"" + esc(t("p_salary") + " " + x.name) + "\" onchange=\"setSalary(" + q(x.id) + ",this.value)\"> " + esc(t("cur")) + "</span>",
    esc(t("p_day", { n: x.days })),
    "<span class=\"pChip ltr\">" + esc(fmtMin(x.need)) + "</span>",
    ptBox(ptHoursState(x), "<span class=\"ltr\">" + esc(fmtMin(x.min)) + "</span>"),
    "<b>" + ptAmt(x.hdue) + "</b><small class=\"pRate\">" + esc(t("p_rate", { r: x.rate.toFixed(4) + " " + t("cur") })) + "</small>",
    "<button type=\"button\" class=\"alt advBtn\" aria-label=\"" + esc(t("p_adv") + " " + x.name) + "\" onclick=\"openAdv(" + q(x.id) + ")\">" + ptAmt(x.adv) + " <i>+</i></button>",
    ptBox(ptRestState(x), ptAmt(x.rest))
  ];
}
function ptRender(rows, bodyId, footId) {
  var body = $(bodyId), head = body.parentElement.tHead, ids = rows.map(function (x) { return String(x.id); }).join("|") + "#" + lang + t("p_name");
  if (head.dataset.l !== lang + t("p_name")) {
    head.dataset.l = lang + t("p_name");
    head.innerHTML = "<tr>" + PT_COLS.map(function (c) { return "<th scope=\"col\">" + ptIc(c[1]) + "<span>" + esc(t(c[0])) + "</span></th>"; }).join("") + "</tr>";
  }
  var cells = rows.map(ptCells);
  if (body.dataset.ids !== ids || !rows.length) {
    body.dataset.ids = ids;
    body.innerHTML = cells.map(function (c) {
      return "<tr>" + c.map(function (h, i) { return "<td data-l=\"" + esc(t(PT_COLS[i][0])) + "\">" + h + "</td>"; }).join("") + "</tr>";
    }).join("") || "<tr class=\"pNone\"><td colspan=\"9\">" + esc(t("w_none")) + "</td></tr>";
    cells.forEach(function (c, i) { c.forEach(function (h, j) { body.rows[i].cells[j].ptH = h; }); });
  } else {
    /* only what changed is redrawn, and never the amount being typed */
    cells.forEach(function (c, i) {
      c.forEach(function (h, j) {
        var td = body.rows[i].cells[j], a = document.activeElement;
        if (td.ptH === h || a && a.tagName === "INPUT" && td.contains(a)) return;
        td.ptH = h;
        td.innerHTML = h;
      });
    });
  }
  var S = function (k) { return rows.reduce(function (a, x) { return a + x[k]; }, 0); };
  var F = [esc(t("p_total")), "", ptAmt(S("salary")), esc(t("p_day", { n: S("days") })), "<span class=\"ltr\">" + esc(fmtMin(S("need"))) + "</span>", "<span class=\"ltr\">" + esc(fmtMin(S("min"))) + "</span>", ptAmt(S("hdue")), ptAmt(S("adv")), ptAmt(S("rest"))];
  $(footId).innerHTML = "<tr>" + F.map(function (h, i) { return "<td data-l=\"" + esc(t(PT_COLS[i][0])) + "\"" + (i === 8 && S("rest") < 0 ? " class=\"neg\"" : "") + ">" + h + "</td>"; }).join("") + "</tr>";
  ptWarn(rows, bodyId === "payBody" ? "payWarn" : "payWarnB");
  if (bodyId !== "payBody") return;
  $("payHotel").textContent = hotelName || "PINETAGE";
  $("payStats").innerHTML = [["coins", ptAmt(S("hdue")), "p_s_due"], ["wallet", ptAmt(S("adv")), "p_s_adv"], ["users", rows.length, "p_s_n"], ["clock", "<span class=\"ltr\">" + esc(fmtMin(S("min"))) + "</span>", "p_s_h"]].map(function (s) {
    return "<div class=\"pStat\">" + ptIc(s[0]) + "<div><b>" + s[1] + "</b><small>" + esc(t(s[2])) + "</small></div></div>";
  }).join("");
  $("payFx").textContent = t("p_fx1", { d: baseDays, h: PT_H_DAY });
}
function ptWarn(rows, id) {
  var out = [];
  rows.forEach(function (x) {
    x.missing.forEach(function (ts) { out.push([ts, "bad", t("p_w_out", { n: x.name, t: ptWhen(ts) })]); });
    x.auto.forEach(function (ts) { out.push([ts, "wait", t("p_w_auto", { n: x.name, t: ptWhen(ts) })]); });
  });
  out.sort(function (a, b) { return b[0] - a[0]; });
  $(id).innerHTML = out.map(function (o) { return "<div class=\"pWarn " + o[1] + "\">" + ptIc("alert") + "<span>" + esc(o[2]) + "</span></div>"; }).join("");
}
