/* PINETAGE 3.0 — interface, hologram, camera-in-frame, offline sync (loaded after app.js) */
(function () {
  var X = {
    ar: {
      news: "✨ جديد: واجهة مبسطة بكاميرا الوجه، العمل بدون إنترنت، إنذارات تيليغرام وإكسيل احترافي — بياناتك محفوظة", k_cam_on: "الكاميرا نشطة - التعرف على الوجه", k_in: "دخول", k_out: "خروج", k_pe: "خروج بإذن", k_pr: "العودة",
      k_qr: "مسح QR Code", k_qr_sub: "(خيار احتياطي للبطاقة)", k_more: "⌨️ خيارات أخرى: الرقم أو الهاتف", k_home: "الحضور",
      k_ready: "جاهز — اختر العملية", k_mode: "العملية: {m}", k_pe_hint: "🎫 اكتب رمز الإذن (6 أرقام) ثم اضغط على الوجه أو QR",
      k_done: "تم التسجيل بنجاح — شكراً لك",
      off_now: "📴 بدون إنترنت — التسجيل يُحفظ في الجهاز", off_pending: "📴 {n} تسجيل ينتظر الإرسال", off_saved: "📴 حُفظ بدون إنترنت — سيُرسل تلقائياً عند رجوع الاتصال",
      off_sent: "✅ تم إرسال {n} تسجيل محفوظ", off_bad: "⚠️ {n} تسجيل محفوظ رفضه السيرفر", off_tg: "📴 سُجّل بدون إنترنت وأُرسل لاحقاً",
      al_red: "🔴🔴 إنذار عاجل: {n} تأخر {c} مرات هذا الشهر — ⏰ {t} (تأخر {m})", al_early: "⚠️ خروج قبل الوقت بـ {m} (نهاية الدوام {t})",
      al_short: "🔴 ساعات ناقصة: {m} (اشتغل {w} من {n})", al_ot: "➕ ساعات إضافية: {m}",
      auto_on: "🔄 الحساب التلقائي كل 15 ثانية: مفعّل", auto_off: "✋ الوضع اليدوي — اضغط للتفعيل", auto_now: "تحديث الآن", auto_at: "آخر تحديث {t}",
      x2_title: "PINETAGE — كشف الأجور", x2_mode: "وضع الحساب", x2_auto: "AUTO", x2_manual: "MANUEL", x2_exp: "أيام العمل المنتظرة", x2_upd: "تاريخ التحديث",
      x2_sal: "الأجرة الشهرية", x2_drate: "أجرة اليوم", x2_hrate: "أجرة الساعة", x2_hday: "ساعات/اليوم", x2_pres: "أيام الحضور", x2_need: "الساعات المحددة",
      x2_abs: "أيام الغياب", x2_done: "الساعات الفعلية", x2_mh: "ساعات يدوية", x2_eff: "الساعات المحتسبة", x2_miss: "الساعات الناقصة", x2_ot: "ساعات إضافية",
      x2_gross: "المستحق", x2_adv: "التسبيقات (Avance)", x2_mapd: "التوقيف (أيام)", x2_mapa: "اقتطاع التوقيف", x2_net: "الصافي للأداء",
      x2_note: "الخانات الصفراء قابلة للتعديل. غيّر الوضع إلى MANUEL لاحتساب «ساعات يدوية»، وغيّر العملة من القائمة. كل المجاميع تُحسب تلقائياً."
    },
    fr: {
      news: "✨ Nouveau : écran simplifié avec caméra, mode hors ligne, alertes Telegram et Excel professionnel — vos données sont conservées", k_cam_on: "Caméra active - reconnaissance faciale", k_in: "Entrée", k_out: "Sortie", k_pe: "Sortie autorisée", k_pr: "Retour",
      k_qr: "Scanner le QR Code", k_qr_sub: "(option de secours avec la carte)", k_more: "⌨️ Autres options : numéro ou téléphone", k_home: "Pointage",
      k_ready: "Prêt — choisissez l'opération", k_mode: "Opération : {m}", k_pe_hint: "🎫 Saisissez le code d'autorisation (6 chiffres), puis visage ou QR",
      k_done: "Pointage enregistré — merci",
      off_now: "📴 Hors ligne — les pointages sont gardés sur l'appareil", off_pending: "📴 {n} pointage(s) en attente d'envoi", off_saved: "📴 Enregistré hors ligne — envoi automatique au retour de la connexion",
      off_sent: "✅ {n} pointage(s) enregistré(s) hors ligne envoyé(s)", off_bad: "⚠️ {n} pointage(s) hors ligne refusé(s) par le serveur", off_tg: "📴 Pointé hors ligne, envoyé plus tard",
      al_red: "🔴🔴 ALERTE URGENTE : {n} en retard {c} fois ce mois — ⏰ {t} (retard {m})", al_early: "⚠️ Départ anticipé de {m} (fin prévue {t})",
      al_short: "🔴 Heures manquantes : {m} (travaillé {w} sur {n})", al_ot: "➕ Heures supplémentaires : {m}",
      auto_on: "🔄 Calcul automatique toutes les 15 s : activé", auto_off: "✋ Mode manuel — appuyez pour activer", auto_now: "Actualiser", auto_at: "Mis à jour {t}",
      x2_title: "PINETAGE — Fiche de paie", x2_mode: "Mode de calcul", x2_auto: "AUTO", x2_manual: "MANUEL", x2_exp: "Jours attendus", x2_upd: "Mis à jour le",
      x2_sal: "Salaire mensuel", x2_drate: "Salaire/jour", x2_hrate: "Salaire/heure", x2_hday: "Heures/jour", x2_pres: "Jours présents", x2_need: "Heures prévues",
      x2_abs: "Jours d'absence", x2_done: "Heures réelles", x2_mh: "Heures manuelles", x2_eff: "Heures retenues", x2_miss: "Heures manquantes", x2_ot: "Heures sup.",
      x2_gross: "Dû", x2_adv: "Avances", x2_mapd: "Mise à pied (jours)", x2_mapa: "Retenue mise à pied", x2_net: "Net à payer",
      x2_note: "Les cases jaunes sont modifiables. Passez le mode sur MANUEL pour utiliser « Heures manuelles », changez la devise dans la liste. Tous les totaux se recalculent seuls."
    },
    en: {
      news: "✨ New: simpler screen with face camera, offline mode, Telegram alerts and a professional Excel — your data is kept", k_cam_on: "Camera active - face recognition", k_in: "Check in", k_out: "Check out", k_pe: "Permitted exit", k_pr: "Return",
      k_qr: "Scan QR Code", k_qr_sub: "(backup option with the card)", k_more: "⌨️ Other options: number or phone", k_home: "Attendance",
      k_ready: "Ready — choose an action", k_mode: "Action: {m}", k_pe_hint: "🎫 Type the permit code (6 digits), then use face or QR",
      k_done: "Attendance recorded — thank you",
      off_now: "📴 Offline — punches are kept on this device", off_pending: "📴 {n} punch(es) waiting to be sent", off_saved: "📴 Saved offline — it will be sent automatically when the connection returns",
      off_sent: "✅ {n} offline punch(es) sent", off_bad: "⚠️ {n} offline punch(es) rejected by the server", off_tg: "📴 Recorded offline, sent later",
      al_red: "🔴🔴 URGENT ALERT: {n} late {c} times this month — ⏰ {t} (late {m})", al_early: "⚠️ Left {m} early (shift ends {t})",
      al_short: "🔴 Missing hours: {m} (worked {w} of {n})", al_ot: "➕ Overtime: {m}",
      auto_on: "🔄 Automatic calculation every 15 s: on", auto_off: "✋ Manual mode — tap to turn on", auto_now: "Refresh now", auto_at: "Updated {t}",
      x2_title: "PINETAGE — Payroll sheet", x2_mode: "Calculation mode", x2_auto: "AUTO", x2_manual: "MANUAL", x2_exp: "Expected days", x2_upd: "Updated on",
      x2_sal: "Monthly salary", x2_drate: "Daily rate", x2_hrate: "Hourly rate", x2_hday: "Hours/day", x2_pres: "Days present", x2_need: "Scheduled hours",
      x2_abs: "Days absent", x2_done: "Actual hours", x2_mh: "Manual hours", x2_eff: "Counted hours", x2_miss: "Missing hours", x2_ot: "Overtime hours",
      x2_gross: "Due", x2_adv: "Advances", x2_mapd: "Suspension (days)", x2_mapa: "Suspension deduction", x2_net: "Net to pay",
      x2_note: "Yellow cells can be edited. Switch the mode to MANUAL to use “Manual hours”, change the currency from the list. All totals recalculate on their own."
    }
  };
  Object.keys(X).forEach(function (l) { Object.assign(I18N[l], X[l]); });

  /* currency list in every selector */
  document.querySelectorAll(".curSel").forEach(function (sel) {
    sel.innerHTML = "<option value=\"MAD\">MAD — DH</option>" + Object.keys(PT_CUR).map(function (c) {
      return "<option value=\"" + c + "\">" + c + " — " + esc(PT_CUR[c]) + "</option>";
    }).join("");
  });

  var Y = {
    ar: {
      k_rot_on: "🔄 دوران البوطونات التلقائي: مفعّل", k_rot_off: "🔄 دوران البوطونات التلقائي: متوقف", k_sec: "🚨 تنبيه للأمن: وجه غير معروف",
      lp_title: "الأجور في الوقت الحقيقي", lp_in: "دخول", lp_out: "خروج", lp_h: "الساعات", lp_ot: "إضافية", lp_day: "أجرة اليوم", lp_adv: "تسبيقات", lp_net: "صافي الشهر", lp_st: "الحالة", lp_run: "مازال داخل", lp_tot: "أجور اليوم: {v}"
    },
    fr: {
      k_rot_on: "🔄 Rotation auto des boutons : activée", k_rot_off: "🔄 Rotation auto des boutons : arrêtée", k_sec: "🚨 Alerte sécurité : visage non reconnu",
      lp_title: "Paie en temps réel", lp_in: "Entrée", lp_out: "Sortie", lp_h: "Heures", lp_ot: "Heures sup.", lp_day: "Gagné aujourd'hui", lp_adv: "Avances", lp_net: "Net du mois", lp_st: "Statut", lp_run: "En cours", lp_tot: "Salaire du jour : {v}"
    },
    en: {
      k_rot_on: "🔄 Auto-rotate buttons: on", k_rot_off: "🔄 Auto-rotate buttons: off", k_sec: "🚨 Security alert: face not recognised",
      lp_title: "Live payroll", lp_in: "In", lp_out: "Out", lp_h: "Hours", lp_ot: "Overtime", lp_day: "Earned today", lp_adv: "Advances", lp_net: "Month net", lp_st: "Status", lp_run: "In progress", lp_tot: "Today's pay: {v}"
    }
  };
  Object.keys(Y).forEach(function (l) { Object.assign(I18N[l], Y[l]); });

  /* face mesh, always turning above the camera */
  $("holo").innerHTML = "<svg class=\"hRing\" viewBox=\"0 0 240 240\" aria-hidden=\"true\"><circle cx=\"120\" cy=\"120\" r=\"112\" class=\"r1\"/><circle cx=\"120\" cy=\"120\" r=\"112\" class=\"r2\"/></svg>" +
    "<img class=\"hFace\" src=\"mesh.jpg\" alt=\"\" draggable=\"false\"><i class=\"hScan\"></i>";

  /* camera preview takes the place of the hologram while an employee is being checked */
  var cm = $("camModal"), slot = $("holoSlot");
  function place() {
    if (cm.hidden) {
      slot.classList.remove("camon");
      return;
    }
    var kiosk = !$("cardP").hidden;
    var target = kiosk ? slot : document.body;
    if (cm.parentElement !== target) target.appendChild(cm);
    slot.classList.toggle("camon", kiosk);
  }
  new MutationObserver(place).observe(cm, { attributes: true, attributeFilter: ["hidden"] });

  /* wrap app functions */
  var _setMode = setMode;
  setMode = function () {
    _setMode();
    document.querySelectorAll(".kb").forEach(function (b) { b.classList.toggle("sel", b.dataset.m === mode); });
    kPill();
    rotUi();
    ptAutoUi();
    ptQueueUi();
  };
  var _showTab = showTab;
  showTab = function (x) {
    _showTab(x);
    var kiosk = !$("cardP").hidden;
    $("kHome").hidden = kiosk;
    document.body.classList.toggle("kiosk", kiosk);
    mirrorSync();
    posApply(false);
  };
  var _loadData = loadData;
  loadData = async function (x) {
    var r = await _loadData(x);
    if (r) {
      ptStamp();
      ptEmpsKeep();
    }
    return r;
  };

  window.kGo = function (m) {
    if (busy) return;
    if (tab !== m) showTab(m);
    if (m === "pe" && !/^\d{6}$/.test($("pcode").value.trim())) {
      kMore(true);
      $("pcode").focus();
      showMsg(esc(t("k_pe_hint")), "late");
      return;
    }
    faceIn();
  };
  window.kQr = function () {
    if (mode === "pe" && !/^\d{6}$/.test($("pcode").value.trim())) {
      kMore(true);
      $("pcode").focus();
      showMsg(esc(t("k_pe_hint")), "late");
      return;
    }
    scanQR();
  };
  window.kMore = function (open) {
    var b = $("kMore");
    b.hidden = open === true ? false : !b.hidden;
  };

  /* hotel name in the header, offline chip, background sync */
  setInterval(function () {
    var h = $("kHotel");
    if (h && h.textContent !== hotelName) h.textContent = hotelName || "";
  }, 2000);
  window.addEventListener("online", function () { ptQueueUi(); ptFlush(); boot(); });
  window.addEventListener("offline", ptQueueUi);
  setInterval(ptFlush, 30000);
  setTimeout(ptFlush, 4000);
  /* live dashboard time, recomputed from timestamps every 15 s */
  setInterval(function () {
    if (session && tab === "d" && !document.hidden && ptAuto() && !editing()) renderDash();
  }, 15000);

  /* ---------- mirror: the kiosk camera stays on ---------- */
  var mir = $("mirror"), mStream = null, mBusy = false, mDenied = false;
  function live(st) { return !!st && st.getVideoTracks().some(function (x) { return x.readyState === "live"; }); }
  function kioskOn() { return !$("cardP").hidden && !document.hidden; }
  function mirrorShow() {
    mir.srcObject = mStream;
    var p = mir.play();
    if (p && p.catch) p.catch(function () {});
    slot.classList.add("live");
  }
  function mirrorStop() {
    if (mStream) {
      if (camStream === mStream) camStream = null;
      mStream.getTracks().forEach(function (x) { x.stop(); });
    }
    mStream = null;
    try { mir.srcObject = null; } catch (e) {}
    slot.classList.remove("live");
  }
  async function mirrorStart() {
    if (!kioskOn() || live(mStream) || mBusy || mDenied || busy || !camSecure() || !camCan()) return;
    mBusy = true;
    try {
      var st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      if (!kioskOn() || live(mStream)) st.getTracks().forEach(function (x) { x.stop(); });
      else { mStream = st; mirrorShow(); }
    } catch (e) {
      mDenied = true;
    }
    mBusy = false;
  }
  function mirrorSync() {
    if (kioskOn()) mirrorStart();
    else if (!busy) mirrorStop();
  }
  var _stopCam = stopCam;
  stopCam = function () {
    if (camStream && camStream === mStream && kioskOn()) {
      camStream = null;
      var v = $("video");
      try { v.pause(); v.srcObject = null; } catch (e) {}
      return;
    }
    _stopCam();
    if (mStream && !live(mStream)) mirrorStop();
  };
  var _getCam = getCam;
  getCam = async function () {
    if (kioskOn() && live(mStream)) {
      var v = $("video");
      camStream = mStream;
      v.muted = true;
      v.srcObject = mStream;
      try { await v.play(); } catch (e) {}
      for (var i = 0; i < 50 && (!(v.videoWidth > 0) || v.paused); i++) await sleep(100);
      if (v.videoWidth > 0 && !v.paused) return;
      mirrorStop();
    }
    await _getCam();
    if (kioskOn() && camStream) {
      mDenied = false;
      mStream = camStream;
      mirrorShow();
    }
  };
  document.addEventListener("visibilitychange", mirrorSync);

  /* ---------- states: scanning (blue) / validated (green, 2 s) / alert (red + beeps) ---------- */
  var stT = null;
  function kPill() {
    var st = $("kStatus");
    if (st) st.textContent = slot.classList.contains("bad") ? t("k_sec") : slot.classList.contains("ok") ? t("k_done") : t("k_mode", { m: t("k_" + mode) });
  }
  function kState(s, ms) {
    clearTimeout(stT);
    slot.classList.remove("ok", "bad");
    if (s) {
      slot.classList.add(s);
      stT = setTimeout(function () { kState(""); }, ms);
    }
    kPill();
  }
  var wasOk = false;
  new MutationObserver(function () {
    var ok = $("camBox").classList.contains("verified");
    if (ok && !wasOk) kState("ok", 2000);
    wasOk = ok;
  }).observe($("camBox"), { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(kPill).observe(slot, { attributes: true, attributeFilter: ["class"] });
  function alarmBeep() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var c = new AC();
      for (var i = 0; i < 3; i++) {
        var o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + i * 0.32;
        o.connect(g);
        g.connect(c.destination);
        o.type = "square";
        o.frequency.setValueAtTime(880, t0);
        g.gain.setValueAtTime(0.0001, c.currentTime);
        g.gain.setValueAtTime(0.16, t0);
        g.gain.setValueAtTime(0.0001, t0 + 0.2);
        o.start(t0);
        o.stop(t0 + 0.22);
      }
      setTimeout(function () { try { c.close(); } catch (e) {} }, 1600);
    } catch (e) {}
  }
  var _showMsg = showMsg;
  showMsg = function (h, c) {
    var bad = c === "err" && ["err_noface", "err_faceunk", "err_face"].some(function (k) { return String(h).indexOf(esc(t(k))) >= 0; });
    _showMsg(bad ? h + "<br><b class=\"secNote\">" + esc(t("k_sec")) + "</b>" : h, c);
    if (bad) {
      kState("bad", 4000);
      alarmBeep();
    }
  };

  /* ---------- the four buttons: drag, swap, magnetic settle, auto-rotation ---------- */
  var box = $("kBtns"), btns = Array.prototype.slice.call(box.querySelectorAll(".kb")), pos = {}, drag = null, sup = false;
  function lay() { return window.innerWidth >= 820 && window.innerWidth > window.innerHeight ? "d" : "m"; }
  function posLoad() {
    try { pos = JSON.parse(localStorage.getItem("pt_kpos") || "{}")[lay()] || {}; } catch (e) { pos = {}; }
  }
  function posSave() {
    try {
      var all = JSON.parse(localStorage.getItem("pt_kpos") || "{}");
      all[lay()] = pos;
      localStorage.setItem("pt_kpos", JSON.stringify(all));
    } catch (e) {}
  }
  function off(b) {
    var p = pos[b.dataset.m], W = box.offsetWidth || 1;
    return p ? { x: p.x * W, y: p.y * W } : { x: 0, y: 0 };
  }
  function setOff(b, x, y) {
    var W = box.offsetWidth || 1;
    pos[b.dataset.m] = { x: x / W, y: y / W };
  }
  function posApply(anim) {
    btns.forEach(function (b) {
      var o = off(b);
      b.classList.toggle("settle", !!anim);
      b.style.transform = o.x || o.y ? "translate(" + o.x + "px," + o.y + "px)" : "";
    });
  }
  /* home = where the grid puts the button, before any move (page coordinates) */
  function home(b) {
    return { x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight };
  }
  function at(b) {
    var h = home(b), o = off(b);
    return { x: h.x + o.x, y: h.y + o.y, w: h.w, h: h.h };
  }
  box.addEventListener("pointerdown", function (e) {
    var b = e.target.closest ? e.target.closest(".kb") : null;
    if (!b || e.button > 0 || drag) return;
    var o = off(b);
    drag = { b: b, id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: o.x, oy: o.y, moved: false, r: b.getBoundingClientRect() };
  });
  window.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved) {
      if (Math.abs(dx) + Math.abs(dy) < 9) return;
      drag.moved = true;
      try { drag.b.setPointerCapture(drag.id); } catch (er) {}
      btns.forEach(function (b) { b.classList.remove("settle"); });
      drag.b.classList.add("drag");
    }
    var k = $("cardP").getBoundingClientRect(), r = drag.r;
    dx = Math.min(Math.max(dx, 4 - r.left), window.innerWidth - 4 - r.right);
    dy = Math.min(Math.max(dy, k.top - r.top), k.bottom - r.bottom);
    drag.x = drag.ox + dx;
    drag.y = drag.oy + dy;
    drag.b.style.transform = "translate(" + drag.x + "px," + drag.y + "px)";
  });
  function dragEnd(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag, b = d.b;
    drag = null;
    if (!d.moved) return;
    b.classList.remove("drag");
    sup = true;
    setTimeout(function () { sup = false; }, 350);
    if (e.type === "pointercancel" || d.x == null) {
      posApply(true);
      return;
    }
    var h = home(b), cx = h.x + d.x + h.w / 2, cy = h.y + d.y + h.h / 2;
    var other = btns.find(function (o) {
      if (o === b) return false;
      var a = at(o);
      return cx > a.x && cx < a.x + a.w && cy > a.y && cy < a.y + a.h;
    });
    if (other) {
      /* swap places */
      var a = at(other), ho = home(other);
      setOff(other, h.x + d.ox - ho.x, h.y + d.oy - ho.y);
      setOff(b, a.x - h.x, a.y - h.y);
    } else {
      /* magnet: empty home slots pull the button in, otherwise a soft 8 px grid */
      var nx = Math.round(d.x / 8) * 8, ny = Math.round(d.y / 8) * 8;
      btns.forEach(function (o) {
        var s = home(o);
        var busySlot = btns.some(function (q) { var p = at(q); return q !== b && Math.abs(p.x - s.x) < 12 && Math.abs(p.y - s.y) < 12; });
        if (!busySlot && Math.abs(h.x + d.x - s.x) < 38 && Math.abs(h.y + d.y - s.y) < 38) {
          nx = s.x - h.x;
          ny = s.y - h.y;
        }
      });
      setOff(b, nx, ny);
    }
    posSave();
    posApply(true);
  }
  window.addEventListener("pointerup", dragEnd);
  window.addEventListener("pointercancel", dragEnd);
  /* a drag must never count as a press */
  box.addEventListener("click", function (e) {
    if (!sup) return;
    sup = false;
    e.preventDefault();
    e.stopPropagation();
  }, true);
  window.addEventListener("resize", function () { posLoad(); posApply(false); });
  function rotOn() {
    try { return localStorage.getItem("pt_krot") === "1"; } catch (e) { return false; }
  }
  function rotUi() {
    $("kRot").textContent = t(rotOn() ? "k_rot_on" : "k_rot_off");
    $("kRot").classList.toggle("on", rotOn());
  }
  window.kRotToggle = function () {
    try { localStorage.setItem("pt_krot", rotOn() ? "0" : "1"); } catch (e) {}
    rotUi();
  };
  setInterval(function () {
    if (!rotOn() || drag || busy || !kioskOn()) return;
    var spots = btns.map(at);
    btns.forEach(function (b, i) {
      var s = spots[(i + 1) % btns.length], h = home(b);
      setOff(b, s.x - h.x, s.y - h.y);
    });
    posSave();
    posApply(true);
  }, 5000);
  posLoad();
  posApply(false);

  /* ---------- live pay table on the dashboard ---------- */
  function ptPayTable() {
    var body = $("lpRows");
    if (!body || !session) return;
    var sym = esc(curCode === "MAD" ? "DH" : PT_CUR[curCode] || curCode), sum = 0;
    var cls = { present: "ok", perm: "flex", left: "late", absent: "off" };
    body.innerHTML = seen().map(function (e) {
      var s = dayState(e), ms = ptWorkedMs(e), p = ptPayLive(e.salary, baseDays, e.hours, ms / 60000);
      var need = Math.round(baseDays * (Number(e.hours) || 0) * 60), adv = advOf(e.id);
      var net = cents(hoursDue(e.salary, (Number(e.min) || 0) + ptOpenMs(e) / 60000, need) - adv);
      sum += p.total;
      return "<tr><td>" + esc(e.name) + (e.job ? "<div class=\"small\">" + esc(e.job) + "</div>" : "") + "</td><td>" + esc(s.first || "--") + "</td><td>" + (s.st === "left" || s.st === "perm" ? esc(s.last) : "--") +
        "</td><td><b>" + esc(fmtDur(ms)) + "</b></td><td>" + (p.otMin ? esc(fmtMin(p.otMin)) : "--") + "</td><td><b>" + money(p.total) + " " + sym + "</b></td><td>" + money(adv) + " " + sym + "</td><td>" + money(net) + " " + sym +
        "</td><td><span class=\"badge " + cls[s.st] + "\">" + esc(s.st === "present" ? t("lp_run") : t("d_" + s.st)) + "</span></td></tr>";
    }).join("");
    $("lpTot").textContent = t("lp_tot", { v: money(sum) + " " + (curCode === "MAD" ? "DH" : PT_CUR[curCode] || curCode) });
  }
  var _renderDash = renderDash;
  renderDash = function () {
    _renderDash();
    ptPayTable();
  };

  applyLang();
  mirrorSync();
  var k0 = !$("cardP").hidden;
  $("kHome").hidden = k0;
  document.body.classList.toggle("kiosk", k0);
})();
