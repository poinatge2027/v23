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

/* ---------- today's worked time, from the stored punches and the last confirmed server time ---------- */
function ptWorkedMs(emp) {
  return ptSess(todayRecs.filter(function (r) { return r.pid === emp.id; }), ptNow(), emp.hours).ms;
}
function ptLiveTx(emp) {
  var ms = ptWorkedMs(emp);
  return ms >= 60000 ? " · ⏱ " + esc(fmtDur(ms)) : "";
}

/* ---------- live pay: hours worked so far x hourly rate, overtime on top ---------- */
function ptPayLive(salary, baseDays, hoursDay, workedMin) {
  var sal = Number(salary) || 0, bd = Number(baseDays) || 26, hd = Number(hoursDay) || 8;
  var h = Math.max(0, Number(workedMin) || 0) / 60;
  var rate = sal / (bd * hd), extra = Math.max(0, h - hd);
  return { rate: rate, base: rate * Math.min(h, hd), ot: rate * extra, total: rate * h, otMin: Math.round(extra * 60) };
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
    /* the same person pressing the same button again while offline is one operation */
    var k = ptIdentKey(p), same = (await ptQueueAll()).filter(function (x) { return !x.bad && k && ptIdentKey(x.p) === k; }).pop();
    if (same && same.p.type === p.type && p.ts - same.p.ts < 5 * 60000) return true;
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
    return (all || []).filter(function (x) { return x.h === (HOTEL || "") && !x.al; });
  } catch (e) {
    return [];
  }
}
async function ptQueueUi() {
  var all = await ptQueueAll(), bad = all.filter(function (x) { return x.bad; }), n = all.length - bad.length;
  if ($("payBad")) $("payBad").innerHTML = bad.map(function (x) {
    var who = ptOffWho(x.p).name || "?";
    return "<div class=\"pWarn bad\"><span>" + esc(t("p_w_bad", { n: who, t: x.p.date + " " + x.p.time, k: t("k_" + ({ pout: "pe", pin: "pr" }[x.p.type] || x.p.type)) })) + "</span></div>";
  }).join("");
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
  try {
    /* one tab at a time, so a stored punch is never sent twice */
    if (navigator.locks) await navigator.locks.request("pt_flush", { ifAvailable: true }, function (l) { return l ? ptFlushRun() : null; });
    else await ptFlushRun();
  } catch (e) {}
  ptFlushing = false;
}
async function ptFlushRun() {
  var sent = 0, bad = 0, items = (await ptQueueAll()).filter(function (x) { return !x.bad; });
  for (var i = 0; i < items.length; i++) {
    var it = items[i], p = Object.assign({}, it.p);
    if (p.caption) p.caption += "\n" + t("off_tg");
    var r = await api("punch", p);
    if (!r.ok && (r.err === "net" || r.err === "paused")) break;
    if (r.ok || r.err === "already") {
      await ptTx("readwrite", function (s) { return s.delete(it.id); });
      sent++;
    } else {
      /* refused by the server: kept and shown to the management instead of being lost */
      await ptTx("readwrite", function (s) { return s.put(Object.assign({}, it, { bad: r.err || "?" })); });
      bad++;
    }
  }
  if (sent) {
    toast(t("off_sent", { n: sent }));
    ptRefresh();
  } else if (bad) toast(t("off_bad", { n: bad }));
  ptQueueUi();
}
function ptOffNote() {
  var m = $("msg");
  if (m) m.innerHTML += "<br><b class=\"offNote\">" + esc(t("off_saved")) + "</b>";
}

/* ---------- wrong punch: photo of the person in the camera frame + who + why, to the company's Telegram ---------- */
var PT_ALERT = ["https://project--f55e8c52-bc80-43a8-a2e7-1768461b559e.lovable.app/api/public/pinetage-alert", "https://project--f55e8c52-bc80-43a8-a2e7-1768461b559e-dev.lovable.app/api/public/pinetage-alert"];
async function ptAlertApi(body) {
  var urls = [location.origin + "/api/public/pinetage-alert"].concat(PT_ALERT);
  for (var i = 0; i < urls.length; i++) {
    try {
      var r = await fetch(urls[i], { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(25000) : undefined });
      if ((r.headers.get("content-type") || "").indexOf("json") < 0) continue;
      var j = await r.json();
      if (j && typeof j.ok === "boolean") return j;
    } catch (e) {}
  }
  return { ok: false, err: "net" };
}
function ptKeyName() { return "pt_alert_" + (HOTEL || ""); }
/* an administrator who signs in on this device links it to the bot saved in the settings; the bot token itself is never stored here */
var ptLinked = "";
async function ptLink() {
  if (!session || !tg || !tg.token || !tg.chat) return;
  var id = tg.token + "|" + tg.chat;
  if (ptLinked === id) return;
  ptLinked = id;
  var r = await ptAlertApi({ a: "link", token: String(tg.token).trim(), chat: String(tg.chat).trim() });
  if (r.ok && r.key) {
    try { localStorage.setItem(ptKeyName(), r.key); } catch (e) {}
    ptAlertFlush();
  } else if (r.err === "net") ptLinked = "";
}
/* the picture is taken at the very moment of the mistake */
function ptShot() {
  var v = [$("video"), $("mirror")].find(function (x) { return x && x.srcObject && x.videoWidth > 0; });
  if (!v) return null;
  try {
    var k = Math.min(1, 640 / v.videoWidth), c = document.createElement("canvas"), g = c.getContext("2d");
    c.width = Math.round(v.videoWidth * k);
    c.height = Math.round(v.videoHeight * k);
    g.translate(c.width, 0);
    g.scale(-1, 1);
    g.drawImage(v, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.78);
  } catch (e) {
    return null;
  }
}
function ptWrongText(kind, err, id, who, d) {
  var name = who && who.name || "", num = who && who.num != null ? who.num : id && id.num;
  if (!name && num != null && num !== "") {
    try {
      var e = JSON.parse(localStorage.getItem("pt_emps_" + (HOTEL || "")) || "[]").find(function (x) { return String(x.num) === String(num); });
      name = e ? e.name : "";
    } catch (er) {}
  }
  name = name || id && id.pname || "";
  var has = num != null && num !== "";
  var line = name || has ? (name || t("al_w_unk")) + (has ? " — N° " + num : "") : t("al_w_unk");
  /* somebody else's face on this account: the name is the account, not the person in the photo */
  if (err === "face" && name) line = t("al_w_acc", { n: line });
  return "🚨 " + t("al_wrong") + (hotelName ? " — " + hotelName : "") + "\n👤 " + line + "\n🎯 " + t("k_" + kind) + "\n" + (err === "qr" ? t("qr_fail") : ["noface", "faceunk", "face"].indexOf(err) >= 0 ? t("al_r_" + err) : errText({ err: err })) +
    "\n📅 " + p2(d.getDate()) + "/" + p2(d.getMonth() + 1) + "/" + d.getFullYear() + "  ⏰ " + p2(d.getHours()) + ":" + p2(d.getMinutes());
}
function ptWrong(kind, err, id, who) {
  if (["net", "paused", "nohotel", "auth", "forbidden", "nogeo"].indexOf(err) >= 0 || !err) return;
  var pic = ptShot(), text = ptWrongText(kind, err, id, who, new Date(ptClock()));
  if (!pic) text += "\n" + t("tg_nophoto");
  ptAlertAdd({ text: text, photo: pic || undefined });
}
async function ptAlertAll() {
  try {
    return ((await ptTx("readonly", function (s) { return s.getAll(); })) || []).filter(function (x) { return x.al && x.h === (HOTEL || ""); });
  } catch (e) {
    return [];
  }
}
/* kept on the device first, then sent: nothing is lost when the connection is down */
async function ptAlertAdd(p) {
  try {
    var old = await ptAlertAll();
    await ptTx("readwrite", function (s) {
      old.slice(0, Math.max(0, old.length - 49)).forEach(function (x) { s.delete(x.id); });
      return s.add({ h: HOTEL || "", al: 1, p: p, at: Date.now() });
    });
  } catch (e) {}
  ptAlertFlush();
}
var ptAlerting = false;
async function ptAlertFlush() {
  if (ptAlerting) return;
  ptAlerting = true;
  try {
    if (navigator.locks) await navigator.locks.request("pt_alerts", { ifAvailable: true }, function (l) { return l ? ptAlertRun() : null; });
    else await ptAlertRun();
  } catch (e) {}
  ptAlerting = false;
}
async function ptAlertRun() {
  var key = null;
  try { key = localStorage.getItem(ptKeyName()); } catch (e) {}
  if (!key) return;
  var next;
  while ((next = (await ptAlertAll())[0])) {
    var r = await ptAlertApi(Object.assign({ a: "alert", key: key }, next.p));
    if (r.err === "key") {
      try { localStorage.removeItem(ptKeyName()); } catch (e) {}
      ptLinked = "";
    }
    if (!r.ok && r.err !== "bad") break;
    var id = next.id;
    await ptTx("readwrite", function (s) { return s.delete(id); });
  }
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
    if (!who.off && !who.lastIn) out.push(t("al_noin"));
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
  var ym = viewY + "-" + p2(viewM + 1), exp = ptExpectedDays(), n = new Date();
  var auto = t("x2_auto"), man = t("x2_manual");
  var rows = [];
  rows.push([[t("x2_title"), 7]]);
  rows.push([[t("x_month"), 9], [ym, 2], [t("cur_pick"), 9], [curCode, 8], [t("m_base"), 9], [baseDays, 4], [t("x2_mode"), 9], [auto, 8], [t("x2_exp"), 9], [exp, 4], [t("x2_upd"), 9], [p2(n.getDate()) + "/" + p2(n.getMonth() + 1) + "/" + n.getFullYear() + " " + p2(n.getHours()) + ":" + p2(n.getMinutes()), 2]]);
  var cur = function (k) { return { f: "\"" + t(k) + " (\"&$D$2&\")\"", v: t(k) + " (" + curCode + ")" }; };
  rows.push([["#", 1], [t("th_name"), 1], [cur("x2_sal"), 1], [cur("x2_drate"), 1], [cur("x2_hrate"), 1], [t("x2_hday"), 1], [t("x2_pres"), 1], [t("x2_need"), 1], [t("x2_abs"), 1], [t("x2_done"), 1], [t("x2_mh"), 1], [t("x2_eff"), 1], [t("x2_miss"), 1], [t("x2_ot"), 1], [cur("x2_gross"), 1], [cur("x2_adv"), 1], [t("x2_mapd"), 1], [cur("x2_mapa"), 1], [cur("x2_net"), 1]]);
  var first = 4, sum = function (k) { return list.reduce(function (a, x) { return a + (Number(k(x)) || 0); }, 0); };
  list.forEach(function (x, i) {
    var r = i + first, done = x.min / 60, need = x.need / 60;
    rows.push([[x.num, 2], [x.name, 2], [x.salary, 4],
      [{ f: "IF($F$2>0,C" + r + "/$F$2,0)", v: baseDays > 0 ? x.salary / baseDays : 0 }, 3],
      [{ f: "IF(F" + r + ">0,D" + r + "/F" + r + ",0)", v: x.rate }, 3],
      [x.hours, 4], [x.days, 4],
      [{ f: "F" + r + "*G" + r, v: need }, 3],
      [{ f: "MAX(0,$J$2-G" + r + ")", v: Math.max(0, exp - x.days) }, 3],
      [done, 4], ["", 4],
      [{ f: "IF(AND($H$2=\"" + man + "\",K" + r + "<>\"\"),K" + r + ",J" + r + ")", v: done }, 3],
      [{ f: "MAX(0,H" + r + "-L" + r + ")", v: Math.max(0, need - done) }, 3],
      [{ f: "MAX(0,L" + r + "-H" + r + ")", v: Math.max(0, done - need) }, 3],
      [{ f: "L" + r + "*E" + r, v: x.hdue }, 3],
      [x.adv, 4], [0, 4], [0, 4],
      [{ f: "O" + r + "-P" + r + "-R" + r, v: x.rest }, 6]]);
  });
  if (list.length) {
    var last = first + list.length - 1, S = function (c, v) { return [{ f: "SUM(" + c + first + ":" + c + last + ")", v: v }, 5]; };
    rows.push([[t("total"), 5], ["", 5], S("C", sum(function (x) { return x.salary; })), ["", 5], ["", 5], ["", 5], S("G", sum(function (x) { return x.days; })), S("H", sum(function (x) { return x.need / 60; })), S("I", sum(function (x) { return Math.max(0, exp - x.days); })), S("J", sum(function (x) { return x.min / 60; })), ["", 5], S("L", sum(function (x) { return x.min / 60; })), S("M", sum(function (x) { return x.miss / 60; })), S("N", sum(function (x) { return x.ot / 60; })), S("O", sum(function (x) { return x.hdue; })), S("P", sum(function (x) { return x.adv; })), S("Q", 0), S("R", 0), [{ f: "SUM(S" + first + ":S" + last + ")", v: sum(function (x) { return x.rest; }) }, 6]]);
  }
  rows.push([]);
  rows.push([[t("x2_note"), 0]]);
  var widths = [8, 26, 16, 14, 14, 11, 11, 13, 11, 13, 13, 13, 13, 12, 16, 14, 12, 16, 18];
  return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?><worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><sheetViews><sheetView workbookViewId=\"0\"" + (lang === "ar" ? " rightToLeft=\"1\"" : "") + "><pane ySplit=\"3\" topLeftCell=\"A4\" activePane=\"bottomLeft\" state=\"frozen\"/></sheetView></sheetViews><cols>" +
    widths.map(function (w, i) { return "<col min=\"" + (i + 1) + "\" max=\"" + (i + 1) + "\" width=\"" + w + "\" customWidth=\"1\"/>"; }).join("") + "</cols><sheetData>" +
    rows.map(function (row, ri) { return "<row r=\"" + (ri + 1) + "\"" + (ri === 2 ? " ht=\"44\" customHeight=\"1\"" : "") + ">" + row.map(function (c, ci) { return ptC(ci, ri + 1, c[0], c[1]); }).join("") + "</row>"; }).join("") +
    "</sheetData><dataValidations count=\"2\"><dataValidation type=\"list\" allowBlank=\"1\" showDropDown=\"0\" sqref=\"D2\"><formula1>\"" + ptCurList() + "\"</formula1></dataValidation><dataValidation type=\"list\" allowBlank=\"0\" showDropDown=\"0\" sqref=\"H2\"><formula1>\"" + auto + "," + man + "\"</formula1></dataValidation></dataValidations></worksheet>";
}
