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

  /* decorative hologram head (wireframe) */
  var P = [[0, 16], [22, 19], [42, 30], [56, 49], [62, 74], [62, 100], [57, 126], [50, 152], [38, 177], [21, 196], [0, 204],
    [0, 48], [27, 50], [10, 77], [30, 71], [48, 78], [14, 90], [28, 85], [43, 90], [28, 97], [0, 84], [7, 120], [13, 133], [0, 128], [0, 139],
    [41, 118], [34, 147], [0, 154], [14, 151], [25, 157], [12, 163], [0, 165], [0, 185], [18, 181]];
  var E = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [0, 11], [1, 11], [1, 12], [2, 12], [11, 12], [3, 12], [12, 14], [11, 13], [12, 13], [13, 14], [14, 15], [3, 15], [4, 15],
    [11, 20], [13, 20], [13, 16], [16, 17], [17, 18], [18, 19], [19, 16], [14, 17], [15, 18], [4, 18], [5, 18], [20, 21], [16, 21], [19, 21], [21, 22], [21, 23], [22, 24], [23, 24], [20, 23],
    [19, 25], [18, 25], [5, 25], [6, 25], [22, 25], [25, 26], [22, 26], [6, 26], [7, 26], [24, 27], [22, 28], [27, 28], [28, 29], [26, 29], [29, 30], [30, 31], [27, 31], [28, 30],
    [7, 29], [8, 29], [8, 33], [29, 33], [30, 33], [31, 32], [32, 33], [9, 33], [10, 32], [9, 32]];
  var ln = "", dots = "";
  [1, -1].forEach(function (s) {
    E.forEach(function (e) {
      var a = P[e[0]], b = P[e[1]];
      if (s < 0 && a[0] === 0 && b[0] === 0) return;
      ln += "<line x1=\"" + (100 + s * a[0]) + "\" y1=\"" + a[1] + "\" x2=\"" + (100 + s * b[0]) + "\" y2=\"" + b[1] + "\"/>";
    });
    P.forEach(function (p) {
      if (s < 0 && p[0] === 0) return;
      dots += "<circle cx=\"" + (100 + s * p[0]) + "\" cy=\"" + p[1] + "\" r=\"1.6\"/>";
    });
  });
  $("holo").innerHTML = "<svg class=\"hRing\" viewBox=\"0 0 240 240\" aria-hidden=\"true\"><circle cx=\"120\" cy=\"120\" r=\"112\" class=\"r1\"/><circle cx=\"120\" cy=\"120\" r=\"112\" class=\"r2\"/></svg>" +
    "<svg class=\"hFace\" viewBox=\"30 8 140 204\" aria-hidden=\"true\"><g class=\"hMesh\">" + ln + "</g><g class=\"hDots\">" + dots + "</g></svg><i class=\"hScan\"></i>";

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
    var st = $("kStatus");
    if (st) st.textContent = t("k_mode", { m: t("k_" + mode) });
    ptAutoUi();
    ptQueueUi();
  };
  var _showTab = showTab;
  showTab = function (x) {
    _showTab(x);
    var kiosk = !$("cardP").hidden;
    $("kHome").hidden = kiosk;
    document.body.classList.toggle("kiosk", kiosk);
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

  applyLang();
  var k0 = !$("cardP").hidden;
  $("kHome").hidden = k0;
  document.body.classList.toggle("kiosk", k0);
})();
