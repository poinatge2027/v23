/* PINETAGE 3.0 — helpers loaded before app.js (offline queue, alerts, Excel, currencies) */
var PT_CUR = {
  EUR: "€", USD: "$", CAD: "CA$", GBP: "£", CHF: "CHF", SEK: "kr", NOK: "kr", DKK: "kr", PLN: "zł", CZK: "Kč", HUF: "Ft", RON: "lei", BGN: "лв", TRY: "₺",
  DZD: "DA", TND: "DT", EGP: "E£", LYD: "LD", MRU: "UM", XOF: "CFA", XAF: "FCFA", NGN: "₦", GHS: "GH₵", KES: "KSh", ZAR: "R", ETB: "Br", TZS: "TSh", UGX: "USh", RWF: "FRw", AOA: "Kz", MZN: "MT", GNF: "FG", CDF: "FC", MGA: "Ar",
  SAR: "SAR", AED: "AED", QAR: "QAR", KWD: "KWD", BHD: "BHD", OMR: "OMR", JOD: "JOD",
  AUD: "A$", NZD: "NZ$", JPY: "¥", CNY: "CN¥", BRL: "R$", MXN: "MX$"
};
function ptCurList() {
  return ["MAD"].concat(Object.keys(PT_CUR)).join(",");
}
function ptCurPick(srv) {
  var l = "";
  try { l = localStorage.getItem("pt_cur_" + (HOTEL || "")) || ""; } catch (e) {}
  return l && (l === "MAD" || PT_CUR[l]) ? l : srv || "MAD";
}
function ptSwAllowed() {
  var h = location.hostname.toLowerCase();
  if (window.self !== window.top) return false;
  if (h === "localhost" || h === "127.0.0.1") return false;
  if (/\.(lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(h) && /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(h.split(".")[0])) return false;
  if (new URLSearchParams(location.search).get("sw") === "off") return false;
  return true;
}

/* ---------- auto / manual refresh switch ---------- */
function ptAuto() {
  try { return localStorage.getItem("pt_auto") !== "0"; } catch (e) { return true; }
}
function ptAutoUi() {
  var on = ptAuto();
  document.querySelectorAll(".autoBtn").forEach(function (b) {
    b.textContent = t(on ? "auto_on" : "auto_off");
    b.classList.toggle("off", !on);
  });
}
function ptAutoToggle() {
  try { localStorage.setItem("pt_auto", ptAuto() ? "0" : "1"); } catch (e) {}
  ptAutoUi();
  if (ptAuto()) loadData(true);
}
function ptStamp() {
  var d = new Date();
  var s = t("auto_at", { t: p2(d.getHours()) + ":" + p2(d.getMinutes()) + ":" + p2(d.getSeconds()) });
  document.querySelectorAll(".autoAt").forEach(function (e) { e.textContent = s; });
}

/* ---------- live worked time: now - check-in timestamp ---------- */
function ptWorkedMs(emp) {
  var recs = todayRecs.filter(function (r) { return r.pid === emp.id; }).sort(function (a, b) { return a.ts - b.ts; });
  var open = null, total = 0;
  recs.forEach(function (r) {
    if (r.type === "in" || r.type === "pin") {
      if (open == null) open = r.ts;
    } else if (open != null) {
      total += Math.max(0, r.ts - open);
      open = null;
    }
  });
  if (open != null) total += Math.max(0, Date.now() + skew - open);
  return total;
}
function ptLiveTx(emp) {
  var ms = ptWorkedMs(emp);
  return ms >= 60000 ? " · ⏱ " + esc(fmtDur(ms)) : "";
}

/* ---------- live pay: hours worked so far x hourly rate, overtime on top ---------- */
function ptPayLive(salary, baseDays, hoursDay, workedMin) {
  var r2 = function (v) { return Math.round((Number(v) || 0) * 100) / 100; };
  var sal = Number(salary) || 0, bd = Number(baseDays) || 26, hd = Number(hoursDay) || 0;
  var h = Math.max(0, Number(workedMin) || 0) / 60;
  if (hd <= 0) return { rate: 0, base: h > 0 ? r2(sal / bd) : 0, ot: 0, total: h > 0 ? r2(sal / bd) : 0, otMin: 0 };
  var rate = sal / (bd * hd), extra = Math.max(0, h - hd);
  return { rate: r2(rate), base: r2(rate * Math.min(h, hd)), ot: r2(rate * extra), total: r2(rate * h), otMin: Math.round(extra * 60) };
}
function ptOpenMs(emp) {
  var recs = todayRecs.filter(function (r) { return r.pid === emp.id; }).sort(function (a, b) { return a.ts - b.ts; });
  var open = null;
  recs.forEach(function (r) { open = r.type === "in" || r.type === "pin" ? (open == null ? r.ts : open) : null; });
  return open == null ? 0 : Math.max(0, Date.now() + skew - open);
}

/* ---------- offline: remember who is who, queue punches ---------- */
function ptIdentKey(id) {
  if (!id) return "";
  if (id.num != null) return "n" + id.num;
  if (id.qr) return "q" + id.qr;
  if (id.phone) return "p" + id.phone;
  return "";
}
function ptWhoKeep(id, who) {
  var k = ptIdentKey(id);
  if (!k) return;
  try {
    var key = "pt_who_" + (HOTEL || "");
    var m = JSON.parse(localStorage.getItem(key) || "{}");
    m[k] = { name: who.name, start: who.start, end: who.end, hours: who.hours, num: who.num, job: who.job };
    var ks = Object.keys(m);
    if (ks.length > 600) delete m[ks[0]];
    localStorage.setItem(key, JSON.stringify(m));
  } catch (e) {}
}
function ptOffWho(id) {
  var c = null;
  try { c = JSON.parse(localStorage.getItem("pt_who_" + (HOTEL || "")) || "{}")[ptIdentKey(id)] || null; } catch (e) {}
  c = c || {};
  return { ok: true, off: true, name: c.name || (id && id.num != null ? "N° " + id.num : ""), start: c.start || "", end: c.end || "", hours: c.hours || 0, num: c.num, job: c.job || "", geo: true, face: false };
}
var ptDbP = null;
function ptDb() {
  if (!ptDbP) {
    ptDbP = new Promise(function (res, rej) {
      var r = indexedDB.open("pinetage_offline", 1);
      r.onupgradeneeded = function () { r.result.createObjectStore("q", { keyPath: "id", autoIncrement: true }); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { ptDbP = null; rej(r.error); };
    });
  }
  return ptDbP;
}
function ptTx(mode, fn) {
  return ptDb().then(function (db) {
    return new Promise(function (res, rej) {
      var tx = db.transaction("q", mode);
      var out = fn(tx.objectStore("q"));
      tx.oncomplete = function () { res(out && "result" in out ? out.result : undefined); };
      tx.onerror = tx.onabort = function () { rej(tx.error); };
    });
  });
}
async function ptQueueAdd(p) {
  try {
    await ptTx("readwrite", function (s) { return s.add({ h: HOTEL || "", p: p, at: Date.now() }); });
    ptQueueUi();
    return true;
  } catch (e) {
    return false;
  }
}
async function ptQueueAll() {
  try {
    var all = await ptTx("readonly", function (s) { return s.getAll(); });
    return (all || []).filter(function (x) { return x.h === (HOTEL || ""); });
  } catch (e) {
    return [];
  }
}
async function ptQueueUi() {
  var n = (await ptQueueAll()).length;
  var c = $("offChip");
  if (!c) return;
  c.hidden = !n && navigator.onLine !== false;
  c.className = n ? "wait" : "";
  c.textContent = n ? t("off_pending", { n: n }) : t("off_now");
}
var ptFlushing = false;
async function ptFlush() {
  if (ptFlushing) return;
  ptFlushing = true;
  var sent = 0, bad = 0;
  try {
    var items = await ptQueueAll();
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var p = Object.assign({}, it.p);
      if (p.caption) p.caption += "\n" + t("off_tg");
      var r = await api("punch", p);
      if (!r.ok && r.err === "net") break;
      await ptTx("readwrite", function (s) { return s.delete(it.id); });
      if (r.ok) sent++; else bad++;
    }
  } catch (e) {}
  ptFlushing = false;
  if (sent) toast(t("off_sent", { n: sent }));
  else if (bad) toast(t("off_bad", { n: bad }));
  ptQueueUi();
}
function ptOffNote() {
  var m = $("msg");
  if (m) m.innerHTML += "<br><b class=\"offNote\">" + esc(t("off_saved")) + "</b>";
}

/* ---------- Telegram alerts added to the punch caption ---------- */
function ptEmpsKeep() {
  try {
    localStorage.setItem("pt_emps_" + (HOTEL || ""), JSON.stringify(employees.concat(admins).map(function (e) {
      return { num: e.num, name: e.name, start: e.start, end: e.end, hours: e.hours };
    })));
  } catch (e) {}
}
function ptSched(who) {
  var e = null;
  try {
    var list = JSON.parse(localStorage.getItem("pt_emps_" + (HOTEL || "")) || "[]");
    e = list.find(function (x) { return who.num != null && String(x.num) === String(who.num); }) || list.find(function (x) { return x.name === who.name; }) || null;
  } catch (er) {}
  e = e || {};
  return { start: who.start || e.start || "", end: who.end || e.end || "", hours: Number(who.hours || e.hours) || 0 };
}
function ptLateCount(who, d) {
  var key = "pt_late_" + (HOTEL || "") + "_" + d.getFullYear() + "-" + p2(d.getMonth() + 1);
  var id = String(who.num != null ? who.num : who.name || "?");
  var n = 1;
  try {
    var m = JSON.parse(localStorage.getItem(key) || "{}");
    var day = p2(d.getDate());
    m[id] = m[id] || [];
    if (m[id].indexOf(day) < 0) m[id].push(day);
    n = m[id].length;
    localStorage.setItem(key, JSON.stringify(m));
  } catch (e) {}
  return n;
}
function ptAlerts(kind, punch, who) {
  var out = [];
  var d = new Date(punch.ts);
  var nowM = d.getHours() * 60 + d.getMinutes();
  var sc = ptSched(who);
  var name = who.name || "";
  if (kind === "in" && punch.cls === "late") {
    var c = ptLateCount(who, d);
    if (c >= 3) out.push(t("al_red", { n: name, c: c, t: punch.time, m: fmtMin(punch.diff) }));
  }
  if (kind === "out") {
    var endM = mins(sc.end), startM = mins(sc.start);
    if (endM != null) {
      var dl = ((endM - nowM) % 1440 + 1440) % 1440;
      if (dl > 720) dl -= 1440;
      if (dl >= 1) out.push(t("al_early", { m: fmtMin(dl), t: sc.end }));
      else if (dl <= -1) out.push(t("al_ot", { m: fmtMin(-dl) }));
    }
    var need = sc.hours > 0 ? sc.hours * 60 : endM != null && startM != null ? ((endM - startM) % 1440 + 1440) % 1440 : 0;
    if (who.lastIn && need > 0) {
      var worked = (punch.ts - who.lastIn) / 60000;
      if (worked < need - 1) out.push(t("al_short", { m: fmtMin(need - worked), w: fmtMin(worked), n: fmtMin(need) }));
      else if (endM == null && worked > need + 1) out.push(t("al_ot", { m: fmtMin(worked - need) }));
    }
  }
  return out;
}
function ptCaption(kind, punch, who, base) {
  try {
    var a = ptAlerts(kind, punch, who);
    return a.length ? base + "\n" + a.join("\n") : base;
  } catch (e) {
    return base;
  }
}

/* ---------- Excel: professional pay sheet with live formulas ---------- */
function ptCol(i) {
  var s = "";
  i++;
  while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = (i - m - 1) / 26; }
  return s;
}
function ptC(c, r, val, st) {
  var ref = ptCol(c) + r, s = st ? " s=\"" + st + "\"" : "";
  if (val == null || val === "") return "<c r=\"" + ref + "\"" + s + "/>";
  if (typeof val === "object") {
    if (typeof val.v === "string") return "<c r=\"" + ref + "\"" + s + " t=\"str\"><f>" + esc(val.f) + "</f><v>" + esc(val.v) + "</v></c>";
    return "<c r=\"" + ref + "\"" + s + "><f>" + esc(val.f) + "</f><v>" + val.v + "</v></c>";
  }
  if (typeof val === "number") return "<c r=\"" + ref + "\"" + s + "><v>" + val + "</v></c>";
  return "<c r=\"" + ref + "\"" + s + " t=\"inlineStr\"><is><t xml:space=\"preserve\">" + esc(val) + "</t></is></c>";
}
function ptStylesXml() {
  var b = "<border><left style=\"thin\"><color rgb=\"FF9FB3D1\"/></left><right style=\"thin\"><color rgb=\"FF9FB3D1\"/></right><top style=\"thin\"><color rgb=\"FF9FB3D1\"/></top><bottom style=\"thin\"><color rgb=\"FF9FB3D1\"/></bottom><diagonal/></border>";
  var fill = function (rgb) { return "<fill><patternFill patternType=\"solid\"><fgColor rgb=\"" + rgb + "\"/><bgColor indexed=\"64\"/></patternFill></fill>"; };
  var xf = function (num, font, fl, extra) { return "<xf numFmtId=\"" + num + "\" fontId=\"" + font + "\" fillId=\"" + fl + "\" borderId=\"1\" xfId=\"0\" applyNumberFormat=\"1\" applyFont=\"1\" applyFill=\"1\" applyBorder=\"1\" applyAlignment=\"1\">" + (extra || "<alignment vertical=\"center\"/>") + "</xf>"; };
  var ctr = "<alignment horizontal=\"center\" vertical=\"center\" wrapText=\"1\"/>";
  return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?><styleSheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\">" +
    "<fonts count=\"4\"><font><sz val=\"11\"/><name val=\"Calibri\"/></font><font><b/><sz val=\"11\"/><color rgb=\"FFFFFFFF\"/><name val=\"Calibri\"/></font><font><b/><sz val=\"11\"/><name val=\"Calibri\"/></font><font><b/><sz val=\"16\"/><color rgb=\"FF0F2A52\"/><name val=\"Calibri\"/></font></fonts>" +
    "<fills count=\"6\"><fill><patternFill patternType=\"none\"/></fill><fill><patternFill patternType=\"gray125\"/></fill>" + fill("FF0F2A52") + fill("FFFFF4CC") + fill("FFE8F0FE") + fill("FFDFF5E6") + "</fills>" +
    "<borders count=\"2\"><border><left/><right/><top/><bottom/><diagonal/></border>" + b + "</borders>" +
    "<cellStyleXfs count=\"1\"><xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\"/></cellStyleXfs>" +
    "<cellXfs count=\"10\"><xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\" xfId=\"0\"/>" +
    xf(0, 1, 2, ctr) + xf(0, 0, 0) + xf(4, 0, 0) + xf(4, 0, 3) + xf(4, 2, 4) + xf(4, 2, 5) +
    "<xf numFmtId=\"0\" fontId=\"3\" fillId=\"0\" borderId=\"0\" xfId=\"0\" applyFont=\"1\"/>" + xf(0, 2, 3, ctr) + xf(0, 2, 4) +
    "</cellXfs><cellStyles count=\"1\"><cellStyle name=\"Normal\" xfId=\"0\" builtinId=\"0\"/></cellStyles></styleSheet>";
}
function ptExpectedDays() {
  var n = new Date(), dim = new Date(viewY, viewM + 1, 0).getDate();
  var cur = viewY === n.getFullYear() && viewM === n.getMonth();
  var future = viewY > n.getFullYear() || viewY === n.getFullYear() && viewM > n.getMonth();
  if (future) return 0;
  return cur ? Math.min(baseDays, Math.round(baseDays * n.getDate() / dim)) : baseDays;
}
function ptSheet4(list) {
  var h2 = function (m) { return Math.round(m / 60 * 100) / 100; };
  var ym = viewY + "-" + p2(viewM + 1), exp = ptExpectedDays(), n = new Date();
  var auto = t("x2_auto"), man = t("x2_manual");
  var rows = [];
  rows.push([[t("x2_title"), 7]]);
  rows.push([[t("x_month"), 9], [ym, 2], [t("cur_pick"), 9], [curCode, 8], [t("m_base"), 9], [baseDays, 4], [t("x2_mode"), 9], [auto, 8], [t("x2_exp"), 9], [exp, 4], [t("x2_upd"), 9], [p2(n.getDate()) + "/" + p2(n.getMonth() + 1) + "/" + n.getFullYear() + " " + p2(n.getHours()) + ":" + p2(n.getMinutes()), 2]]);
  var cur = function (k) { return { f: "\"" + t(k) + " (\"&$D$2&\")\"", v: t(k) + " (" + curCode + ")" }; };
  rows.push([["#", 1], [t("th_name"), 1], [cur("x2_sal"), 1], [cur("x2_drate"), 1], [cur("x2_hrate"), 1], [t("x2_hday"), 1], [t("x2_pres"), 1], [t("x2_need"), 1], [t("x2_abs"), 1], [t("x2_done"), 1], [t("x2_mh"), 1], [t("x2_eff"), 1], [t("x2_miss"), 1], [t("x2_ot"), 1], [cur("x2_gross"), 1], [cur("x2_adv"), 1], [t("x2_mapd"), 1], [cur("x2_mapa"), 1], [cur("x2_net"), 1]]);
  var first = 4, sum = function (k) { return list.reduce(function (a, x) { return a + (Number(k(x)) || 0); }, 0); };
  list.forEach(function (x, i) {
    var r = i + first, done = h2(x.min), need = h2(x.need);
    rows.push([[x.num, 2], [x.name, 2], [x.salary, 4],
      [{ f: "IF($F$2>0,ROUND(C" + r + "/$F$2,2),0)", v: baseDays > 0 ? cents(x.salary / baseDays) : 0 }, 3],
      [{ f: "IF(H" + r + ">0,ROUND(C" + r + "/H" + r + ",2),0)", v: need > 0 ? cents(x.salary / need) : 0 }, 3],
      [x.hours, 4], [x.days, 4],
      [{ f: "F" + r + "*$F$2", v: need }, 3],
      [{ f: "MAX(0,$J$2-G" + r + ")", v: Math.max(0, exp - x.days) }, 3],
      [done, 4], ["", 4],
      [{ f: "IF(AND($H$2=\"" + man + "\",K" + r + "<>\"\"),K" + r + ",J" + r + ")", v: done }, 3],
      [{ f: "MAX(0,ROUND(H" + r + "-L" + r + ",2))", v: Math.max(0, cents(need - done)) }, 3],
      [h2(x.ot), 4],
      [{ f: "IF(H" + r + ">0,ROUND(C" + r + "*MIN(L" + r + ",H" + r + ")/H" + r + ",2),0)", v: x.hdue }, 3],
      [x.adv, 4], [0, 4], [0, 4],
      [{ f: "ROUND(O" + r + "-P" + r + "-R" + r + ",2)", v: x.rest }, 6]]);
  });
  if (list.length) {
    var last = first + list.length - 1, S = function (c, v) { return [{ f: "ROUND(SUM(" + c + first + ":" + c + last + "),2)", v: cents(v) }, 5]; };
    rows.push([[t("total"), 5], ["", 5], S("C", sum(function (x) { return x.salary; })), ["", 5], ["", 5], ["", 5], S("G", sum(function (x) { return x.days; })), S("H", sum(function (x) { return h2(x.need); })), S("I", sum(function (x) { return Math.max(0, exp - x.days); })), S("J", sum(function (x) { return h2(x.min); })), ["", 5], S("L", sum(function (x) { return h2(x.min); })), S("M", sum(function (x) { return Math.max(0, cents(h2(x.need) - h2(x.min))); })), S("N", sum(function (x) { return h2(x.ot); })), S("O", sum(function (x) { return x.hdue; })), S("P", sum(function (x) { return x.adv; })), S("Q", 0), S("R", 0), [{ f: "ROUND(SUM(S" + first + ":S" + last + "),2)", v: cents(sum(function (x) { return x.rest; })) }, 6]]);
  }
  rows.push([]);
  rows.push([[t("x2_note"), 0]]);
  var widths = [8, 26, 16, 14, 14, 11, 11, 13, 11, 13, 13, 13, 13, 12, 16, 14, 12, 16, 18];
  return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?><worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><sheetViews><sheetView workbookViewId=\"0\"" + (lang === "ar" ? " rightToLeft=\"1\"" : "") + "><pane ySplit=\"3\" topLeftCell=\"A4\" activePane=\"bottomLeft\" state=\"frozen\"/></sheetView></sheetViews><cols>" +
    widths.map(function (w, i) { return "<col min=\"" + (i + 1) + "\" max=\"" + (i + 1) + "\" width=\"" + w + "\" customWidth=\"1\"/>"; }).join("") + "</cols><sheetData>" +
    rows.map(function (row, ri) { return "<row r=\"" + (ri + 1) + "\"" + (ri === 2 ? " ht=\"44\" customHeight=\"1\"" : "") + ">" + row.map(function (c, ci) { return ptC(ci, ri + 1, c[0], c[1]); }).join("") + "</row>"; }).join("") +
    "</sheetData><dataValidations count=\"2\"><dataValidation type=\"list\" allowBlank=\"1\" showDropDown=\"0\" sqref=\"D2\"><formula1>\"" + ptCurList() + "\"</formula1></dataValidation><dataValidation type=\"list\" allowBlank=\"0\" showDropDown=\"0\" sqref=\"H2\"><formula1>\"" + auto + "," + man + "\"</formula1></dataValidation></dataValidations></worksheet>";
}
