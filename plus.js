/* PINETAGE 3.0 — interface, hologram, camera-in-frame, offline sync (loaded after app.js) */
(function () {
  var X = {
    ar: {
      news: "✨ جديد: أزرار كريستال راقية، وأي غلط في التسجيل يصل إلى تيليغرام مع صورة صاحبه — بياناتك محفوظة", al_wrong: "خطأ في التسجيل", al_r_noface: "❌ لم يظهر وجهه أمام الكاميرا", al_r_faceunk: "⛔ وجه غير معروف في النظام", al_r_face: "⛔ الوجه ليس وجه صاحب الحساب", al_w_unk: "شخص غير معروف", al_w_acc: "الحساب المستعمل: {n}", al_noin: "⚠️ خروج بدون تسجيل دخول قبله", k_cam_on: "الكاميرا نشطة - التعرف على الوجه", k_in: "دخول", k_out: "خروج", k_pe: "خروج بإذن", k_pr: "العودة",
      k_qr: "مسح QR Code", k_qr_sub: "(خيار احتياطي للبطاقة)", k_more: "⌨️ خيارات أخرى: الرقم أو الهاتف", k_home: "الحضور",
      k_ready: "جاهز — اختر العملية", k_mode: "العملية: {m}", k_pe_hint: "🎫 اكتب رمز الإذن (6 أرقام) ثم اضغط على الوجه أو QR",
      k_done: "تم التسجيل بنجاح — شكراً لك",
      off_now: "📴 بدون إنترنت — التسجيل يُحفظ في الجهاز", off_pending: "📴 {n} تسجيل ينتظر الإرسال", off_saved: "📴 حُفظ بدون إنترنت — سيُرسل تلقائياً عند رجوع الاتصال",
      off_sent: "✅ تم إرسال {n} تسجيل محفوظ", off_bad: "⚠️ {n} تسجيل محفوظ رفضه السيرفر", off_tg: "📴 سُجّل بدون إنترنت وأُرسل لاحقاً",
      al_red: "🔴🔴 إنذار عاجل: {n} تأخر {c} مرات هذا الشهر — ⏰ {t} (تأخر {m})", al_early: "⚠️ خروج قبل الوقت بـ {m} (نهاية الدوام {t})",
      al_short: "🔴 ساعات ناقصة: {m} (اشتغل {w} من {n})", al_ot: "➕ ساعات إضافية: {m}",
      x2_title: "PINETAGE — كشف الأجور", x2_mode: "وضع الحساب", x2_auto: "AUTO", x2_manual: "MANUEL", x2_exp: "أيام العمل المنتظرة", x2_upd: "تاريخ التحديث",
      x2_sal: "الأجرة الشهرية", x2_drate: "أجرة اليوم", x2_hrate: "أجرة الساعة", x2_hday: "ساعات/اليوم", x2_pres: "أيام الحضور", x2_need: "الساعات المحددة",
      x2_abs: "أيام الغياب", x2_done: "الساعات الفعلية", x2_mh: "ساعات يدوية", x2_eff: "الساعات المحتسبة", x2_miss: "الساعات الناقصة", x2_ot: "ساعات إضافية",
      x2_gross: "المستحق", x2_adv: "التسبيقات (Avance)", x2_mapd: "التوقيف (أيام)", x2_mapa: "اقتطاع التوقيف", x2_net: "الصافي للأداء",
      x2_note: "الخانات الصفراء قابلة للتعديل. غيّر الوضع إلى MANUEL لاحتساب «ساعات يدوية»، وغيّر العملة من القائمة. كل المجاميع تُحسب تلقائياً."
    },
    fr: {
      news: "✨ Nouveau : boutons en cristal, et chaque erreur de pointage arrive sur Telegram avec la photo — vos données sont conservées", al_wrong: "Erreur de pointage", al_r_noface: "❌ Visage non visible devant la caméra", al_r_faceunk: "⛔ Visage inconnu du système", al_r_face: "⛔ Le visage n'est pas celui du titulaire du compte", al_w_unk: "Personne inconnue", al_w_acc: "Compte utilisé : {n}", al_noin: "⚠️ Sortie sans entrée enregistrée avant", k_cam_on: "Caméra active - reconnaissance faciale", k_in: "Entrée", k_out: "Sortie", k_pe: "Sortie autorisée", k_pr: "Retour",
      k_qr: "Scanner le QR Code", k_qr_sub: "(option de secours avec la carte)", k_more: "⌨️ Autres options : numéro ou téléphone", k_home: "Pointage",
      k_ready: "Prêt — choisissez l'opération", k_mode: "Opération : {m}", k_pe_hint: "🎫 Saisissez le code d'autorisation (6 chiffres), puis visage ou QR",
      k_done: "Pointage enregistré — merci",
      off_now: "📴 Hors ligne — les pointages sont gardés sur l'appareil", off_pending: "📴 {n} pointage(s) en attente d'envoi", off_saved: "📴 Enregistré hors ligne — envoi automatique au retour de la connexion",
      off_sent: "✅ {n} pointage(s) enregistré(s) hors ligne envoyé(s)", off_bad: "⚠️ {n} pointage(s) hors ligne refusé(s) par le serveur", off_tg: "📴 Pointé hors ligne, envoyé plus tard",
      al_red: "🔴🔴 ALERTE URGENTE : {n} en retard {c} fois ce mois — ⏰ {t} (retard {m})", al_early: "⚠️ Départ anticipé de {m} (fin prévue {t})",
      al_short: "🔴 Heures manquantes : {m} (travaillé {w} sur {n})", al_ot: "➕ Heures supplémentaires : {m}",
      x2_title: "PINETAGE — Fiche de paie", x2_mode: "Mode de calcul", x2_auto: "AUTO", x2_manual: "MANUEL", x2_exp: "Jours attendus", x2_upd: "Mis à jour le",
      x2_sal: "Salaire mensuel", x2_drate: "Salaire/jour", x2_hrate: "Salaire/heure", x2_hday: "Heures/jour", x2_pres: "Jours présents", x2_need: "Heures prévues",
      x2_abs: "Jours d'absence", x2_done: "Heures réelles", x2_mh: "Heures manuelles", x2_eff: "Heures retenues", x2_miss: "Heures manquantes", x2_ot: "Heures sup.",
      x2_gross: "Dû", x2_adv: "Avances", x2_mapd: "Mise à pied (jours)", x2_mapa: "Retenue mise à pied", x2_net: "Net à payer",
      x2_note: "Les cases jaunes sont modifiables. Passez le mode sur MANUEL pour utiliser « Heures manuelles », changez la devise dans la liste. Tous les totaux se recalculent seuls."
    },
    en: {
      news: "✨ New: crystal buttons, and every wrong punch reaches Telegram with the photo — your data is kept", al_wrong: "Wrong punch", al_r_noface: "❌ No face visible in front of the camera", al_r_faceunk: "⛔ Face unknown to the system", al_r_face: "⛔ The face is not the account owner's", al_w_unk: "Unknown person", al_w_acc: "Account used: {n}", al_noin: "⚠️ Check-out without a check-in before it", k_cam_on: "Camera active - face recognition", k_in: "Check in", k_out: "Check out", k_pe: "Permitted exit", k_pr: "Return",
      k_qr: "Scan QR Code", k_qr_sub: "(backup option with the card)", k_more: "⌨️ Other options: number or phone", k_home: "Attendance",
      k_ready: "Ready — choose an action", k_mode: "Action: {m}", k_pe_hint: "🎫 Type the permit code (6 digits), then use face or QR",
      k_done: "Attendance recorded — thank you",
      off_now: "📴 Offline — punches are kept on this device", off_pending: "📴 {n} punch(es) waiting to be sent", off_saved: "📴 Saved offline — it will be sent automatically when the connection returns",
      off_sent: "✅ {n} offline punch(es) sent", off_bad: "⚠️ {n} offline punch(es) rejected by the server", off_tg: "📴 Recorded offline, sent later",
      al_red: "🔴🔴 URGENT ALERT: {n} late {c} times this month — ⏰ {t} (late {m})", al_early: "⚠️ Left {m} early (shift ends {t})",
      al_short: "🔴 Missing hours: {m} (worked {w} of {n})", al_ot: "➕ Overtime: {m}",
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
  var P = {
    ar: {
      m_hint: "اكتب الأجر الشهري لكل عامل، والباقي يُحسب تلقائياً من أوقات الدخول والخروج.", k_snd: "صوت الأزرار",
      p_name: "الاسم", p_month: "الشهر", p_salary: "الأجر المتفق عليه", p_days: "أيام الحضور", p_need: "الساعات المقررة", p_done: "الساعات الفعلية", p_due: "المستحق", p_adv: "التسبيقات", p_rest: "الباقي للأداء", p_total: "المجموع",
      p_day: "{n} يوم", p_rate: "الساعة: {r}", p_ago: "تم التحديث تلقائياً منذ {s} ثانية", p_last: "في انتظار التحديث — آخر بيانات مؤكدة {t}", p_load: "جاري التحديث…",
      p_st_work: "يعمل الآن", p_st_off: "خارج العمل", p_st_none: "لم يسجل الحضور",
      p_since: "يعمل الآن منذ {t}", p_noout: "دخول بدون خروج: {n}", p_short: "نقص {h}", p_extra: "إضافي {h}", p_full: "أكمل ساعاته", p_nohours: "لا توجد ساعات",
      p_over: "تسبيقات زائدة", p_waiting: "في انتظار التحديث", p_sofar: "مستحق حتى الآن", p_topay: "مستحق للأداء", p_zero: "لا شيء للأداء",
      p_s_due: "إجمالي المستحقات", p_s_adv: "مجموع التسبيقات", p_s_n: "عدد العمال", p_s_h: "مجموع الساعات",
      p_w_out: "{n}: دخول {t} بدون تسجيل خروج — هذه المدة غير محسوبة", p_w_auto: "{n}: خروج تلقائي سجله النظام {t} — يرجى التحقق", p_w_bad: "{n}: {k} {t} حُفظ بدون إنترنت ورفضه السيرفر — غير محسوب",
      p_lg: "حالات العرض", p_lg1: "مستحق للأداء", p_lg2: "يعمل الآن أو في انتظار التحديث", p_lg3: "نقص في الساعات أو تسبيقات زائدة",
      p_fx: "معادلة الحساب", p_fx1: "الأجر الشهري ÷ {d} يوم ÷ {h} ساعات = ثمن الساعة", p_fx2: "المستحق = الساعات الفعلية × ثمن الساعة", p_fx3: "الباقي للأداء = المستحق − التسبيقات",
      p_how: "كيف يعمل النظام؟", p_h1: "العامل يدخل بوجهه أو QR", p_h2: "يبدأ احتساب الساعات تلقائياً", p_h3: "تحديث كل 15 ثانية بدون تدخل يدوي", p_h4: "عند الخروج يتوقف الحساب",
      p_wy: "طرق التسجيل", p_wy1: "بالكاميرا", p_wy2: "بطاقة العامل"
    },
    fr: {
      m_hint: "Écrivez le salaire mensuel de chaque employé : le reste se calcule tout seul à partir des entrées et sorties.", k_snd: "Son des boutons",
      p_name: "Nom", p_month: "Mois", p_salary: "Salaire convenu", p_days: "Jours présents", p_need: "Heures prévues", p_done: "Heures réelles", p_due: "Dû", p_adv: "Avances", p_rest: "Reste à payer", p_total: "Total",
      p_day: "{n} j", p_rate: "Heure : {r}", p_ago: "Mis à jour automatiquement il y a {s} s", p_last: "En attente de mise à jour — dernières données confirmées à {t}", p_load: "Mise à jour…",
      p_st_work: "Travaille", p_st_off: "Hors travail", p_st_none: "Non pointé",
      p_since: "Travaille depuis {t}", p_noout: "Entrée sans sortie : {n}", p_short: "Manque {h}", p_extra: "Sup. {h}", p_full: "Heures complètes", p_nohours: "Aucune heure",
      p_over: "Avances en trop", p_waiting: "En attente de mise à jour", p_sofar: "Dû jusqu'à maintenant", p_topay: "À payer", p_zero: "Rien à payer",
      p_s_due: "Total dû", p_s_adv: "Total des avances", p_s_n: "Employés", p_s_h: "Total des heures",
      p_w_out: "{n} : entrée {t} sans sortie — cette durée n'est pas comptée", p_w_auto: "{n} : sortie enregistrée automatiquement {t} — à vérifier", p_w_bad: "{n} : {k} {t} enregistré hors ligne et refusé par le serveur — non compté",
      p_lg: "Couleurs", p_lg1: "Montant à payer", p_lg2: "Travaille ou attend la mise à jour", p_lg3: "Heures manquantes ou avances en trop",
      p_fx: "Calcul", p_fx1: "Salaire mensuel ÷ {d} jours ÷ {h} h = prix de l'heure", p_fx2: "Dû = heures réelles × prix de l'heure", p_fx3: "Reste à payer = dû − avances",
      p_how: "Comment ça marche ?", p_h1: "L'employé entre avec son visage ou son QR", p_h2: "Les heures se comptent automatiquement", p_h3: "Mise à jour toutes les 15 s, sans rien toucher", p_h4: "À la sortie, le calcul s'arrête",
      p_wy: "Pointage", p_wy1: "Par caméra", p_wy2: "Carte de l'employé"
    },
    en: {
      m_hint: "Type each worker's monthly pay: the rest is calculated from the check-in and check-out times.", k_snd: "Button sound",
      p_name: "Name", p_month: "Month", p_salary: "Agreed salary", p_days: "Days present", p_need: "Planned hours", p_done: "Actual hours", p_due: "Due", p_adv: "Advances", p_rest: "Left to pay", p_total: "Total",
      p_day: "{n} d", p_rate: "Hour: {r}", p_ago: "Updated automatically {s} s ago", p_last: "Waiting for an update — last confirmed data {t}", p_load: "Updating…",
      p_st_work: "Working now", p_st_off: "Off work", p_st_none: "Not checked in",
      p_since: "Working since {t}", p_noout: "Check-in without check-out: {n}", p_short: "Short by {h}", p_extra: "Overtime {h}", p_full: "Hours complete", p_nohours: "No hours",
      p_over: "Advances exceed pay", p_waiting: "Waiting for an update", p_sofar: "Due so far", p_topay: "To pay", p_zero: "Nothing to pay",
      p_s_due: "Total due", p_s_adv: "Total advances", p_s_n: "Workers", p_s_h: "Total hours",
      p_w_out: "{n}: check-in {t} without a check-out — this time is not counted", p_w_auto: "{n}: check-out recorded automatically {t} — please verify", p_w_bad: "{n}: {k} {t} saved offline and refused by the server — not counted",
      p_lg: "Colours", p_lg1: "Amount to pay", p_lg2: "Working or waiting for an update", p_lg3: "Missing hours or too many advances",
      p_fx: "Calculation", p_fx1: "Monthly salary ÷ {d} days ÷ {h} h = hourly rate", p_fx2: "Due = actual hours × hourly rate", p_fx3: "Left to pay = due − advances",
      p_how: "How it works", p_h1: "The worker enters with face or QR", p_h2: "Hours start counting automatically", p_h3: "Updated every 15 s, nothing to press", p_h4: "At check-out the count stops",
      p_wy: "Check-in methods", p_wy1: "By camera", p_wy2: "Worker's card"
    }
  };
  Object.keys(P).forEach(function (l) { Object.assign(I18N[l], P[l]); });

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
    if (!drag) posApply(false);
    kPill();
    rotUi();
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
  loadData = async function (x, auto) {
    var r = await _loadData(x, auto);
    if (r) {
      ptPill();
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
  window.addEventListener("online", function () {
    ptQueueUi();
    ptTimeSync();
    boot();
    ptFlush().then(ptRefresh, ptRefresh);
    ptAlertFlush();
  });
  window.addEventListener("offline", function () { ptQueueUi(); ptPill(); });
  document.addEventListener("visibilitychange", ptRefresh);
  ptTimeSync();
  setInterval(ptTimeSync, 600000);
  setInterval(ptFlush, 30000);
  setInterval(ptAlertFlush, 30000);
  setTimeout(ptFlush, 4000);
  setInterval(ptPill, 1000);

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

  /* ---------- the four crystal keys: drag, swap, magnetic settle, auto-rotation ---------- */
  var box = $("kBtns"), btns = Array.prototype.slice.call(box.querySelectorAll(".kb")), ord = null, drag = null, sup = false;
  /* places 0-3: top left, top right, bottom left, bottom right */
  function ordNow() { return ord || (lang === "ar" ? ["out", "in", "pr", "pe"] : ["in", "out", "pe", "pr"]); }
  function posLoad() {
    try {
      var o = JSON.parse(localStorage.getItem("pt_kord") || "null");
      if (Array.isArray(o) && o.slice().sort().join() === "in,out,pe,pr") ord = o;
    } catch (e) {}
  }
  function posSave() {
    try { localStorage.setItem("pt_kord", JSON.stringify(ord)); } catch (e) {}
  }
  /* puts every key in its place; with anim it glides there from where it is now */
  function posApply(anim) {
    var was = btns.map(function (b) { return b.getBoundingClientRect(); });
    btns.forEach(function (b) {
      var i = ordNow().indexOf(b.dataset.m);
      b.classList.remove("settle", "s0", "s1", "s2", "s3");
      b.classList.add("s" + i);
      b.style.transform = "";
    });
    if (!anim) return;
    btns.forEach(function (b, i) {
      var r = b.getBoundingClientRect();
      b.style.transform = "translate(" + (was[i].left - r.left) + "px," + (was[i].top - r.top) + "px)";
    });
    void box.offsetWidth;
    btns.forEach(function (b) {
      b.classList.add("settle");
      b.style.transform = "";
    });
  }
  /* the key whose place is closest to the finger */
  function under(x, y, me) {
    return btns.find(function (o) {
      var r = o.getBoundingClientRect();
      return o !== me && x > r.left && x < r.right && y > r.top && y < r.bottom;
    });
  }
  box.addEventListener("pointerdown", function (e) {
    var b = e.target.closest ? e.target.closest(".kb") : null;
    if (!b || e.button > 0 || drag) return;
    drag = { b: b, id: e.pointerId, sx: e.clientX, sy: e.clientY, moved: false, r: b.getBoundingClientRect(), to: null };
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
    /* the keys never leave their own area, so they cannot cover the camera */
    var k = box.getBoundingClientRect(), r = drag.r;
    dx = Math.min(Math.max(dx, k.left - r.left), k.right - r.right);
    dy = Math.min(Math.max(dy, k.top - r.top), k.bottom - r.bottom);
    drag.b.style.transform = "translate(" + dx + "px," + dy + "px)";
    drag.to = under(r.left + r.width / 2 + dx, r.top + r.height / 2 + dy, drag.b);
    btns.forEach(function (b) { b.classList.toggle("over", b === drag.to); });
  });
  function dragEnd(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag;
    drag = null;
    if (!d.moved) return;
    d.b.classList.remove("drag");
    btns.forEach(function (b) { b.classList.remove("over"); });
    sup = true;
    setTimeout(function () { sup = false; }, 350);
    if (d.to && e.type !== "pointercancel") {
      var o = ordNow().slice(), i = o.indexOf(d.b.dataset.m), j = o.indexOf(d.to.dataset.m);
      o[i] = d.to.dataset.m;
      o[j] = d.b.dataset.m;
      ord = o;
      posSave();
    }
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

  /* press: the key goes down and light runs through the glass, with a short mechanical-electronic click */
  var ac = null;
  function sndOn() {
    try { return localStorage.getItem("pt_snd") !== "0"; } catch (e) { return true; }
  }
  function sndUi() {
    $("kSnd").classList.toggle("off", !sndOn());
    $("kSnd").setAttribute("aria-pressed", String(sndOn()));
  }
  function click3d() {
    if (!sndOn()) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = ac || new AC();
      if (ac.state === "suspended") ac.resume().catch(function () {});
      var t0 = ac.currentTime + 0.005, n = Math.floor(ac.sampleRate * 0.03), buf = ac.createBuffer(1, n, ac.sampleRate), ch = buf.getChannelData(0);
      for (var i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 5);
      [0, 0.07].forEach(function (dt, i) {
        var s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
        s.buffer = buf;
        f.type = "bandpass";
        f.frequency.value = i ? 3400 : 1900;
        g.gain.value = i ? 0.16 : 0.3;
        s.connect(f);
        f.connect(g);
        g.connect(ac.destination);
        s.start(t0 + dt);
      });
      var o = ac.createOscillator(), v = ac.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(620, t0 + 0.05);
      o.frequency.exponentialRampToValueAtTime(1240, t0 + 0.13);
      v.gain.setValueAtTime(0.0001, t0);
      v.gain.setValueAtTime(0.0001, t0 + 0.05);
      v.gain.exponentialRampToValueAtTime(0.07, t0 + 0.08);
      v.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.26);
      o.connect(v);
      v.connect(ac.destination);
      o.start(t0 + 0.05);
      o.stop(t0 + 0.28);
    } catch (e) {}
  }
  box.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".kb") : null;
    if (!b) return;
    click3d();
    b.classList.remove("press");
    void b.offsetWidth;
    b.classList.add("press");
  }, true);
  box.addEventListener("animationend", function (e) {
    if (e.animationName === "gPress") e.target.closest(".kb").classList.remove("press");
  });
  window.kSndToggle = function () {
    try { localStorage.setItem("pt_snd", sndOn() ? "0" : "1"); } catch (e) {}
    sndUi();
    click3d();
  };
  sndUi();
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
    /* every key moves one place clockwise */
    var o = ordNow();
    ord = [o[2], o[0], o[3], o[1]];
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
      var s = dayState(e), ms = ptWorkedMs(e), p = ptPayLive(e.salary, baseDays, PT_H_DAY, ms / 60000), adv = advOf(e.id);
      sum += p.total;
      return "<tr><td>" + esc(e.name) + (e.job ? "<div class=\"small\">" + esc(e.job) + "</div>" : "") + "</td><td>" + esc(s.first || "--") + "</td><td>" + (s.st === "left" || s.st === "perm" ? esc(s.last) : "--") +
        "</td><td><b>" + esc(fmtDur(ms)) + "</b></td><td>" + (p.otMin ? esc(fmtMin(p.otMin)) : "--") + "</td><td><b>" + money(p.total) + " " + sym + "</b></td><td>" + money(adv) + " " + sym + "</td><td>" + (ptIsCur() ? money(payroll([e])[0].rest) + " " + sym : "--") +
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
