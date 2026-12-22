const I18N = {
  ar: {
    lang_name: "العربية",
    sub: "تسجيل الحضور الذكي",
    tab_in: "🟢 دخول",
    tab_out: "🔴 خروج",
    tab_w: "👥 العمال",
    tab_m: "📊 المدير",
    in_title: "تسجيل الدخول — اكتب رقمك فقط",
    out_title: "تسجيل الخروج — اكتب رقمك فقط",
    code_ph: "•••• اكتب رقمك",
    btn_in: "سجّل ✅",
    btn_out: "خروج 🚪",
    err_code: "❌ الرقم غير صحيح، تأكد من رقمك",
    verified: "تم التحقق",
    msg_in: "مرحبا {n}",
    msg_in2: "تم تسجيل حضورك",
    msg_out: "إلى اللقاء {n}",
    msg_out2: "تم تسجيل خروجك",
    st_ok: "في الوقت",
    st_late: "متأخر بـ {m}",
    st_early: "مبكر بـ {m}",
    st_present: "دخول",
    st_out: "خروج",
    worked: "مدة العمل: {h}",
    cam_wait: "📷 جاري تشغيل الكاميرا…",
    cam_tap: "📷 اضغط لتشغيل الكاميرا",
    cam_skip: "متابعة بدون صورة",
    cancel: "إلغاء",
    cam_insecure: "⚠️ الكاميرا تتطلب رفع الموقع على Netlify (HTTPS) لتعمل بأمان",
    cam_denied: "🚫 الكاميرا ممنوعة. اسمح للموقع باستعمال الكاميرا ثم اضغط للتشغيل",
    cam_notfound: "📷 لم يتم العثور على كاميرا في هذا الجهاز",
    cam_busy: "📷 الكاميرا مستعملة في تطبيق آخر. أغلقه ثم حاول من جديد",
    cam_play: "▶️ تم منع تشغيل الفيديو. اضغط لتشغيل الكاميرا",
    cam_err: "📷 تعذر تشغيل الكاميرا. حاول من جديد",
    login_title: "🔒 دخول الإدارة",
    login_ph: "كود الإدارة",
    login_btn: "دخول",
    login_bad: "❌ الكود غير صحيح",
    logout: "خروج من الإدارة 🔒",
    w_title: "👥 لائحة العمال",
    w_count: "{n} عامل",
    w_search: "🔍 بحث بالاسم أو الرقم",
    w_add: "إضافة عامل",
    w_none: "لا يوجد عمال",
    w_name: "اسم العامل",
    w_code: "رقم العامل",
    w_salary: "الثمن الشهري (درهم)",
    w_role: "المهمة (اختياري)",
    w_start: "وقت الدخول (اختياري)",
    save: "حفظ ✅",
    edit: "تعديل ✏️",
    del: "حذف 🗑️",
    w_new: "➕ عامل جديد",
    w_edit: "تعديل: {n}",
    w_err_name: "اكتب اسم العامل",
    w_err_code: "اكتب رقم العامل",
    w_err_dup: "هذا الرقم مستعمل عند عامل آخر",
    w_del_q: "هل تريد حذف {n}؟",
    saved: "تم الحفظ ✅",
    code_lbl: "الرقم {c}",
    per_month: "{s} درهم / الشهر",
    m_pay: "📊 جدول الأجور",
    m_prev: "الشهر السابق",
    m_next: "الشهر الموالي",
    m_hint: "اكتب الثمن الشهري لكل عامل، والحساب يتم تلقائيا حسب أيام حضوره.",
    th_name: "الاسم",
    th_salary: "الثمن الشهري",
    th_days: "أيام الحضور",
    th_due: "المستحق",
    total: "مجموع الشهر",
    m_base: "عدد أيام العمل في الشهر",
    m_export: "⬇️ تحميل ملف Excel",
    m_log: "🗓️ سجل الحضور",
    th_date: "التاريخ",
    th_time: "الوقت",
    th_type: "الحالة",
    log_none: "لا يوجد أي تسجيل في هذا الشهر",
    m_clear: "مسح السجل 🗑️",
    clear_q: "هل تريد مسح كل سجل الحضور؟",
    m_pin: "🔒 تغيير كود الإدارة",
    pin_ph: "الكود الجديد",
    pin_btn: "تغيير الكود",
    pin_ok: "تم تغيير كود الإدارة ✅",
    m_tg: "✈️ Telegram",
    tg_hint: "كل تسجيل دخول أو خروج يصل إلى هذا البوت.",
    tg_save: "حفظ Telegram",
    upd_title: "🔄 التحديثات",
    upd_cur: "الإصدار",
    upd_url: "رابط التحديثات",
    upd_save: "حفظ وتطبيق التحديث",
    upd_ok: "✅ تم: الإصدار {v} يصل الآن لكل الزبناء، وبياناتهم لا تُمس",
    upd_same: "✅ حُفظ الرابط، الإصدار {v}",
    upd_badlink: "❌ الرابط غير صالح، يجب أن يبدأ بـ https://",
    upd_nofile: "❌ لم أجد ملفات التحديث في هذا الرابط بعد، انتظر دقيقة بعد الرفع ثم أعد الحفظ",
    upd_live: "الإصدار المنشور في الرابط",
    rh_only: "🔒 العمال والأجور في قسم RH فقط، أدخل كود RH",
    upd_check: "فحص الآن",
    upd_none: "أنت تستعمل آخر إصدار ✅",
    upd_fail: "تعذر الفحص، تأكد من الرابط والاتصال",
    upd_new: "✨ يوجد إصدار جديد {v} — بياناتك تبقى محفوظة",
    upd_now: "تحديث الآن",
    cur: "درهم",
    tg_in: "✅ {n} — دخول",
    tg_out: "🚪 {n} — خروج",
    tg_nophoto: "(بدون صورة)",
    tg_add: "➕ عامل جديد: {n} | الرقم {c} | {s} درهم",
    tg_edit: "✏️ تعديل عامل: {n} | الرقم {c} | {s} درهم",
    tg_del: "🗑️ حذف عامل: {n}",
    tg_pin: "🔒 تم تغيير كود الإدارة — الكود الجديد: {p}",
    x_pay: "الأجور",
    x_log: "الحضور",
    x_month: "الشهر"
  },
  fr: {
    lang_name: "Français",
    sub: "POINTAGE INTELLIGENT",
    tab_in: "🟢 Entrée",
    tab_out: "🔴 Sortie",
    tab_w: "👥 Employés",
    tab_m: "📊 Gérant",
    in_title: "Entrée — tapez seulement votre numéro",
    out_title: "Sortie — tapez seulement votre numéro",
    code_ph: "•••• Votre numéro",
    btn_in: "Pointer ✅",
    btn_out: "Sortie 🚪",
    err_code: "❌ Numéro incorrect, vérifiez votre numéro",
    verified: "VÉRIFIÉ",
    msg_in: "Bienvenue {n}",
    msg_in2: "Votre présence est enregistrée",
    msg_out: "Au revoir {n}",
    msg_out2: "Votre sortie est enregistrée",
    st_ok: "À l'heure",
    st_late: "En retard de {m}",
    st_early: "En avance de {m}",
    st_present: "Entrée",
    st_out: "Sortie",
    worked: "Durée de travail : {h}",
    cam_wait: "📷 Démarrage de la caméra…",
    cam_tap: "📷 Appuyez pour activer la caméra",
    cam_skip: "Continuer sans photo",
    cancel: "Annuler",
    cam_insecure: "⚠️ La caméra nécessite la mise en ligne du site sur Netlify (HTTPS) pour fonctionner en sécurité",
    cam_denied: "🚫 Caméra bloquée. Autorisez la caméra pour ce site puis appuyez pour l'activer",
    cam_notfound: "📷 Aucune caméra trouvée sur cet appareil",
    cam_busy: "📷 La caméra est utilisée par une autre application. Fermez-la puis réessayez",
    cam_play: "▶️ La vidéo a été bloquée. Appuyez pour activer la caméra",
    cam_err: "📷 Impossible d'activer la caméra. Réessayez",
    login_title: "🔒 Accès administration",
    login_ph: "Code administration",
    login_btn: "Entrer",
    login_bad: "❌ Code incorrect",
    logout: "Quitter l'administration 🔒",
    w_title: "👥 Liste des employés",
    w_count: "{n} employés",
    w_search: "🔍 Chercher par nom ou numéro",
    w_add: "Ajouter un employé",
    w_none: "Aucun employé",
    w_name: "Nom de l'employé",
    w_code: "Numéro de l'employé",
    w_salary: "Salaire mensuel (DH)",
    w_role: "Poste (facultatif)",
    w_start: "Heure d'entrée (facultatif)",
    save: "Enregistrer ✅",
    edit: "Modifier ✏️",
    del: "Supprimer 🗑️",
    w_new: "➕ Nouvel employé",
    w_edit: "Modifier : {n}",
    w_err_name: "Écrivez le nom de l'employé",
    w_err_code: "Écrivez le numéro de l'employé",
    w_err_dup: "Ce numéro est déjà utilisé par un autre employé",
    w_del_q: "Supprimer {n} ?",
    saved: "Enregistré ✅",
    code_lbl: "N° {c}",
    per_month: "{s} DH / mois",
    m_pay: "📊 Tableau des salaires",
    m_prev: "Mois précédent",
    m_next: "Mois suivant",
    m_hint: "Écrivez le salaire mensuel de chaque employé : le calcul se fait tout seul selon ses jours de présence.",
    th_name: "Nom",
    th_salary: "Salaire mensuel",
    th_days: "Jours présents",
    th_due: "À payer",
    total: "Total du mois",
    m_base: "Jours de travail par mois",
    m_export: "⬇️ Télécharger le fichier Excel",
    m_log: "🗓️ Historique de présence",
    th_date: "Date",
    th_time: "Heure",
    th_type: "État",
    log_none: "Aucun pointage ce mois-ci",
    m_clear: "Effacer l'historique 🗑️",
    clear_q: "Effacer tout l'historique de présence ?",
    m_pin: "🔒 Changer le code administration",
    pin_ph: "Nouveau code",
    pin_btn: "Changer le code",
    pin_ok: "Code administration changé ✅",
    m_tg: "✈️ Telegram",
    tg_hint: "Chaque entrée ou sortie arrive sur ce bot.",
    tg_save: "Enregistrer Telegram",
    upd_title: "🔄 Mises à jour",
    upd_cur: "Version",
    upd_url: "Lien des mises à jour",
    upd_save: "Enregistrer et appliquer",
    upd_ok: "✅ Fait : la version {v} arrive chez tous les clients, leurs données ne sont pas touchées",
    upd_same: "✅ Lien enregistré, version {v}",
    upd_badlink: "❌ Lien invalide, il doit commencer par https://",
    upd_nofile: "❌ Fichiers de mise à jour introuvables à ce lien, attendez une minute après l'envoi puis réessayez",
    upd_live: "Version publiée au lien",
    rh_only: "🔒 Employés et salaires : section RH seulement, entrez le code RH",
    upd_check: "Vérifier",
    upd_none: "Vous avez la dernière version ✅",
    upd_fail: "Vérification impossible, contrôlez le lien et la connexion",
    upd_new: "✨ Nouvelle version {v} disponible — vos données restent enregistrées",
    upd_now: "Mettre à jour",
    cur: "DH",
    tg_in: "✅ {n} — entrée",
    tg_out: "🚪 {n} — sortie",
    tg_nophoto: "(sans photo)",
    tg_add: "➕ Nouvel employé : {n} | N° {c} | {s} DH",
    tg_edit: "✏️ Employé modifié : {n} | N° {c} | {s} DH",
    tg_del: "🗑️ Employé supprimé : {n}",
    tg_pin: "🔒 Code administration changé — nouveau code : {p}",
    x_pay: "Salaires",
    x_log: "Presence",
    x_month: "Mois"
  },
  en: {
    lang_name: "English",
    sub: "SMART ATTENDANCE",
    tab_in: "🟢 Check in",
    tab_out: "🔴 Check out",
    tab_w: "👥 Workers",
    tab_m: "📊 Manager",
    in_title: "Check in — type your number only",
    out_title: "Check out — type your number only",
    code_ph: "•••• Your number",
    btn_in: "Check in ✅",
    btn_out: "Check out 🚪",
    err_code: "❌ Wrong number, please check your number",
    verified: "VERIFIED",
    msg_in: "Welcome {n}",
    msg_in2: "Your attendance is recorded",
    msg_out: "Goodbye {n}",
    msg_out2: "Your check-out is recorded",
    st_ok: "On time",
    st_late: "{m} late",
    st_early: "{m} early",
    st_present: "Check in",
    st_out: "Check out",
    worked: "Time worked: {h}",
    cam_wait: "📷 Starting the camera…",
    cam_tap: "📷 Tap to start the camera",
    cam_skip: "Continue without photo",
    cancel: "Cancel",
    cam_insecure: "⚠️ The camera needs the site to be uploaded to Netlify (HTTPS) to work safely",
    cam_denied: "🚫 Camera blocked. Allow the camera for this site, then tap to start",
    cam_notfound: "📷 No camera found on this device",
    cam_busy: "📷 The camera is in use by another app. Close it and try again",
    cam_play: "▶️ Video was blocked. Tap to start the camera",
    cam_err: "📷 Could not start the camera. Try again",
    login_title: "🔒 Admin access",
    login_ph: "Admin code",
    login_btn: "Enter",
    login_bad: "❌ Wrong code",
    logout: "Leave admin 🔒",
    w_title: "👥 Workers list",
    w_count: "{n} workers",
    w_search: "🔍 Search by name or number",
    w_add: "Add a worker",
    w_none: "No workers",
    w_name: "Worker name",
    w_code: "Worker number",
    w_salary: "Monthly pay (MAD)",
    w_role: "Job (optional)",
    w_start: "Start time (optional)",
    save: "Save ✅",
    edit: "Edit ✏️",
    del: "Delete 🗑️",
    w_new: "➕ New worker",
    w_edit: "Edit: {n}",
    w_err_name: "Type the worker name",
    w_err_code: "Type the worker number",
    w_err_dup: "This number is already used by another worker",
    w_del_q: "Delete {n}?",
    saved: "Saved ✅",
    code_lbl: "No. {c}",
    per_month: "{s} MAD / month",
    m_pay: "📊 Payroll table",
    m_prev: "Previous month",
    m_next: "Next month",
    m_hint: "Type each worker's monthly pay: the amount is calculated automatically from the days attended.",
    th_name: "Name",
    th_salary: "Monthly pay",
    th_days: "Days present",
    th_due: "To pay",
    total: "Month total",
    m_base: "Working days per month",
    m_export: "⬇️ Download Excel file",
    m_log: "🗓️ Attendance log",
    th_date: "Date",
    th_time: "Time",
    th_type: "Status",
    log_none: "No records this month",
    m_clear: "Clear the log 🗑️",
    clear_q: "Clear the whole attendance log?",
    m_pin: "🔒 Change admin code",
    pin_ph: "New code",
    pin_btn: "Change code",
    pin_ok: "Admin code changed ✅",
    m_tg: "✈️ Telegram",
    tg_hint: "Every check-in and check-out is sent to this bot.",
    tg_save: "Save Telegram",
    upd_title: "🔄 Updates",
    upd_cur: "Version",
    upd_url: "Updates link",
    upd_save: "Save and apply update",
    upd_ok: "✅ Done: version {v} is reaching every client now, their data is untouched",
    upd_same: "✅ Link saved, version {v}",
    upd_badlink: "❌ Invalid link, it must start with https://",
    upd_nofile: "❌ No update files found at this link yet, wait a minute after uploading and save again",
    upd_live: "Version published at the link",
    rh_only: "🔒 Workers and pay are in the RH section only, enter the RH code",
    upd_check: "Check now",
    upd_none: "You have the latest version ✅",
    upd_fail: "Check failed, verify the link and the connection",
    upd_new: "✨ New version {v} available — your data stays saved",
    upd_now: "Update now",
    cur: "MAD",
    tg_in: "✅ {n} — check in",
    tg_out: "🚪 {n} — check out",
    tg_nophoto: "(no photo)",
    tg_add: "➕ New worker: {n} | No. {c} | {s} MAD",
    tg_edit: "✏️ Worker edited: {n} | No. {c} | {s} MAD",
    tg_del: "🗑️ Worker deleted: {n}",
    tg_pin: "🔒 Admin code changed — new code: {p}",
    x_pay: "Payroll",
    x_log: "Attendance",
    x_month: "Month"
  }
};
I18N.it = {
  lang_name: "Italiano",
  sub: "PRESENZE INTELLIGENTI",
  tab_in: "🟢 Entrata",
  tab_out: "🔴 Uscita",
  tab_w: "👥 Personale",
  tab_m: "📊 RH",
  tab_b: "⚙️ Admin",
  tab_pe: "🎫 Permesso",
  tab_pr: "↩️ Rientro",
  in_title: "Entrata — scrivi solo il tuo numero",
  out_title: "Uscita — scrivi solo il tuo numero",
  code_ph: "•••• Il tuo numero",
  btn_in: "Registra ✅",
  btn_out: "Uscita 🚪",
  err_code: "❌ Numero errato, controlla il tuo numero",
  verified: "VERIFICATO",
  msg_in: "Benvenuto {n}",
  msg_in2: "La tua presenza è registrata",
  msg_out: "Arrivederci {n}",
  msg_out2: "La tua uscita è registrata",
  st_ok: "In orario",
  st_late: "{m} di ritardo",
  st_early: "{m} di anticipo",
  st_present: "Entrata",
  st_out: "Uscita",
  worked: "Tempo lavorato: {h}",
  cam_wait: "📷 Avvio della fotocamera…",
  cam_tap: "📷 Tocca per avviare la fotocamera",
  cam_skip: "Continua senza foto",
  cancel: "Annulla",
  cam_insecure: "⚠️ La fotocamera richiede il sito online su Netlify (HTTPS) per funzionare in sicurezza",
  cam_denied: "🚫 Fotocamera bloccata. Consenti la fotocamera per questo sito, poi tocca per avviare",
  cam_notfound: "📷 Nessuna fotocamera trovata su questo dispositivo",
  cam_busy: "📷 La fotocamera è usata da un'altra app. Chiudila e riprova",
  cam_play: "▶️ Il video è stato bloccato. Tocca per avviare la fotocamera",
  cam_err: "📷 Impossibile avviare la fotocamera. Riprova",
  login_title: "🔒 Accesso RH",
  login_ph: "Codice RH",
  login_btn: "Entra",
  login_bad: "❌ Codice errato",
  logout: "Esci dal pannello 🔒",
  w_title: "👥 Elenco del personale",
  w_count: "{n} dipendenti",
  w_search: "🔍 Cerca per nome o numero",
  w_add: "Aggiungi un dipendente",
  w_none: "Nessun dipendente",
  w_name: "Nome del dipendente",
  w_code: "Numero del dipendente",
  w_salary: "Stipendio mensile (MAD)",
  w_role: "Mansione (facoltativo)",
  w_start: "Ora di entrata / turno (facoltativo)",
  save: "Salva ✅",
  edit: "Modifica ✏️",
  del: "Elimina 🗑️",
  w_new: "➕ Nuovo dipendente",
  w_edit: "Modifica: {n}",
  w_err_name: "Scrivi il nome del dipendente",
  w_err_code: "Scrivi il numero del dipendente",
  w_err_dup: "Questo numero è già usato da un altro dipendente",
  w_del_q: "Eliminare {n}?",
  saved: "Salvato ✅",
  code_lbl: "N° {c}",
  per_month: "{s} MAD / mese",
  m_pay: "📊 Tabella stipendi",
  m_prev: "Mese precedente",
  m_next: "Mese successivo",
  m_hint: "Scrivi lo stipendio mensile di ogni dipendente: il calcolo è automatico secondo i giorni di presenza.",
  th_name: "Nome",
  th_salary: "Stipendio mensile",
  th_days: "Giorni presenti",
  th_due: "Da pagare",
  total: "Totale del mese",
  m_base: "Giorni di lavoro al mese",
  m_export: "⬇️ Scarica il file Excel",
  m_log: "🗓️ Registro presenze",
  th_date: "Data",
  th_time: "Ora",
  th_type: "Stato",
  log_none: "Nessuna registrazione questo mese",
  m_clear: "Cancella il registro 🗑️",
  clear_q: "Cancellare tutto il registro presenze?",
  pin_ph: "Nuovo codice",
  pin_btn: "Cambia codice",
  m_tg: "✈️ Telegram",
  tg_hint: "Ogni entrata o uscita arriva a questo bot. La modifica vale per tutti i dispositivi.",
  tg_save: "Salva Telegram",
  upd_cur: "Versione",
  upd_url: "Link degli aggiornamenti",
  upd_save: "Salva il link",
  upd_check: "Controlla ora",
  upd_none: "Hai l'ultima versione ✅",
  upd_fail: "Controllo non riuscito, verifica il link e la connessione",
  upd_new: "✨ Nuova versione {v} disponibile — i tuoi dati restano salvati",
  upd_now: "Aggiorna ora",
  cur: "MAD",
  tg_in: "✅ {n} — entrata",
  tg_out: "🚪 {n} — uscita",
  tg_nophoto: "(senza foto)",
  tg_add: "➕ Nuovo dipendente: {n} | N° {c} | {s} MAD",
  tg_edit: "✏️ Dipendente modificato: {n} | N° {c} | {s} MAD",
  tg_del: "🗑️ Dipendente eliminato: {n}",
  x_pay: "Stipendi",
  x_log: "Presenze",
  x_month: "Mese",
  boss_title: "⚙️ Accesso Admin",
  boss_ph: "Codice Admin",
  net_err: "⚠️ Connessione non riuscita, controlla Internet e riprova",
  blocked: "⛔ Troppi tentativi, attendi 10 minuti",
  forbidden: "⛔ Non consentito",
  b_admins: "👔 RH",
  b_admins_pay: "💼 Stipendi RH",
  b_staff_pay: "👥 Stipendi del personale",
  a_count: "{n} in RH",
  a_new: "➕ Nuovo membro RH",
  a_add: "Aggiungi un membro RH",
  a_login: "Codice di accesso RH",
  a_err_login: "Scrivi il codice di accesso (solo cifre)",
  a_err_dup: "Questo codice è già usato, scegline un altro",
  a_code: "Codice {c}",
  b_code: "🔒 Cambia codice Admin",
  b_rh: "🔑 Codice RH",
  b_rh_ok: "Codice RH cambiato ✅",
  tg_rh: "🔑 Codice RH cambiato — nuovo codice: {p}",
  b_code_ok: "Codice Admin cambiato ✅",
  th_photo: "Foto",
  b_export: "⬇️ Scarica Excel (RH + personale)",
  tg_boss: "🔒 Codice Admin cambiato — nuovo codice: {p}",
  hello: "Benvenuto {n}",
  pe_title: "Uscita con permesso — il tuo numero e il codice del permesso",
  pr_title: "Rientro dal permesso — scrivi solo il tuo numero",
  btn_pe: "Uscita con permesso 🎫",
  btn_pr: "Registra il rientro ↩️",
  pcode_ph: "Codice del permesso (6 cifre)",
  btn_req: "🙋 Chiedi un permesso di uscita",
  req_ok: "La tua richiesta è stata inviata a RH",
  err_pcode: "❌ Codice del permesso non valido, scaduto o già usato",
  err_noperm: "❌ Nessuna uscita con permesso aperta per questo numero",
  err_already: "❌ Entrata già registrata, registra prima l'uscita",
  msg_pe: "{n}",
  msg_pe2: "La tua uscita con permesso è registrata",
  msg_pr: "Bentornato {n}",
  msg_pr2: "Il tuo rientro è registrato",
  away: "Tempo fuori: {h}",
  st_pout: "Uscita con permesso",
  st_pin: "Rientro",
  qr_btn: "📷 Scansiona la tessera QR",
  qr_hint: "Mostra la tessera QR alla fotocamera",
  qr_fail: "❌ Tessera non letta, riprova",
  menu: "Menu",
  close: "Chiudi",
  s_point: "Presenze",
  s_admin: "Pannello",
  s_w: "👥 Personale",
  s_m: "📊 RH",
  s_b: "⚙️ Admin",
  s_d: "📋 Quadro presenze",
  s_x: "🎫 Permessi di uscita",
  s_q: "🪪 Tessere QR",
  d_title: "📋 Oggi",
  d_present: "Presenti",
  d_perm: "In permesso",
  d_left: "Usciti",
  d_absent: "Assenti",
  d_late: "In ritardo",
  d_today: "🗓️ Operazioni di oggi",
  d_ops: "🧾 Registro RH",
  x_title: "🎫 Permessi di uscita",
  x_hint: "Scegli il dipendente e la durata di validità. Il codice funziona una sola volta.",
  x_valid: "Valido per",
  x_make: "Crea codice",
  x_made: "Codice di {n}",
  x_until: "valido fino alle {t}",
  x_req: "Richiesta",
  x_active: "Pronto",
  x_expired: "Scaduto",
  x_out: "Fuori",
  x_done: "Rientrato",
  x_cancel: "Annulla",
  x_none: "Nessun permesso",
  q_title: "🪪 Tessere QR",
  q_hint: "Scarica la tessera e stampala su una tessera PVC. Il dipendente la mostra alla fotocamera invece di scrivere il numero.",
  q_card: "Tessera",
  q_png: "⬇️ PNG",
  q_pdf: "⬇️ PDF",
  w_photo: "Foto del profilo (facoltativo)",
  s_g: "📍 Controllo GPS",
  g_title: "📍 Controllo GPS",
  g_off: "La posizione dell'hotel non è ancora impostata. Scrivi le coordinate qui sotto o tocca «La mia posizione» mentre sei in hotel.",
  g_hotel: "Hotel",
  g_last: "📌 Ultime posizioni",
  g_hist: "🧾 Storico GPS",
  g_none: "Ancora nessun dato GPS",
  g_set: "⚙️ Posizione dell'hotel",
  g_lat: "Latitudine",
  g_lng: "Longitudine",
  g_rad: "Raggio della zona (metri)",
  g_here: "📍 La mia posizione",
  g_save: "Salva la posizione",
  g_map: "🗺️ Apri la mappa",
  g_bad: "Scrivi coordinate valide",
  g_nopos: "Posizione non trovata. Consenti il GPS per questo sito",
  g_inside: "Nella zona",
  g_outside: "Fuori zona",
  g_uncertain: "Posizione incerta",
  g_enter: "Entrato nella zona dell'hotel",
  g_exit: "Uscito dalla zona dell'hotel",
  g_contradiction: "⚠️ Uscita registrata dentro la zona — da verificare",
  geo_btn: "📍 Condividi la mia posizione",
  geo_stop: "⏹️ Ferma la condivisione",
  geo_wait: "📍 Ricerca della tua posizione…",
  geo_in: "📍 Sei vicino all'hotel — nella zona",
  geo_out: "📍 Distanza dall'hotel: {d}",
  geo_eta: "Arrivo tra circa {m}",
  geo_unc: "📍 Posizione incerta, attendi un momento in un luogo aperto",
  geo_none: "⚠️ La posizione dell'hotel non è ancora impostata",
  geo_keep: "Tieni aperta questa pagina per condividere la posizione",
  z_ph: "Codice Master",
  z_clients: "🏨 Clienti e hotel",
  z_count: "{n} hotel",
  z_new: "➕ Nuovo cliente",
  z_name: "Nome dell'azienda / del cliente",
  z_slug: "Nome del link (lettere latine e cifre)",
  z_admin: "Primo codice Admin (facoltativo)",
  z_create: "Crea il cliente e il suo link ✅",
  z_on: "🟢 Attivo",
  z_off: "⏸️ In pausa",
  z_pause: "⏸️ Pause",
  z_play: "▶️ Play",
  z_copy: "🔗 Copia il link",
  z_copied: "Link copiato ✅",
  z_acode: "🔑 Codice Admin",
  z_acode_q: "Nuovo codice Admin per {n} (solo cifre)",
  z_rename: "✏️ Nome",
  z_rename_q: "Nuovo nome dell'hotel",
  z_people: "{n} persone",
  z_ver: "Ultima versione (es. 1.9.0)",
  z_code: "🔒 Cambia codice Master",
  z_code_ph: "Nuovo codice (almeno 4 lettere o cifre)",
  z_code_ok: "Codice Master cambiato ✅",
  z_ops: "🧾 Registro del Master",
  z_out: "Esci dal Master 🔒",
  z_dup: "Questo nome del link è già usato",
  z_bad: "Scrivi il nome dell'azienda; il codice Admin solo in cifre",
  z_made: "Cliente creato ✅",
  z_none: "Nessun hotel",
  pz_paused: "Il servizio è sospeso per questo hotel",
  pz_none: "Questo link non è valido. Chiedi il link giusto al proprietario del sistema",
  w_phone: "Telefono (facoltativo)",
  w_end: "Ora di uscita / fine turno (facoltativo)",
  w_hours: "Ore di lavoro previste al giorno",
  th_hours: "Ore",
  th_hdue: "Da pagare (ore)",
  h_done: "Ore completate",
  st_auto: "Uscita automatica",
  d_over: "⚠️ Orario di uscita superato",
  d_over_in: "Ancora nella zona",
  d_over_no: "Uscita non registrata",
  d_over_end: "Fine turno {t}",
  call: "📞 Chiama",
  no_phone: "Nessun telefono",
  g_overdue: "⚠️ Orario di uscita superato senza registrazione",
  geo_auto: "✅ Hai lasciato la zona dell'hotel — la tua uscita è stata registrata automaticamente",
  q_print: "🖨️ Stampa",
  q_open: "Tessera QR — {n}",
  c_title: "📢 Messaggi dal proprietario del sistema",
  z_cast: "📢 Messaggio a tutti i clienti",
  z_cast_ph: "Scrivi il messaggio (auguri, ringraziamenti, avvisi…)",
  z_cast_send: "Invia a tutti 📢",
  z_cast_ok: "Inviato a {n} hotel ✅",
  z_cast_q: "Inviare questo messaggio a tutti gli hotel attivi?",
  z_add: "Aggiungi un nuovo cliente",
  x_hours: "Ore",
  x_hday: "Ore / giorno",
  x_need: "Ore previste",
  x_hdone: "Ore fatte",
  x_full: "Ore completate",
  x_yes: "Sì",
  x_no: "No",
  x_mdays: "Giorni del mese"
};
I18N.es = {
  lang_name: "Español",
  sub: "CONTROL DE ASISTENCIA",
  tab_in: "🟢 Entrada",
  tab_out: "🔴 Salida",
  tab_w: "👥 Personal",
  tab_m: "📊 RH",
  tab_b: "⚙️ Admin",
  tab_pe: "🎫 Permiso",
  tab_pr: "↩️ Regreso",
  in_title: "Entrada — escribe solo tu número",
  out_title: "Salida — escribe solo tu número",
  code_ph: "•••• Tu número",
  btn_in: "Fichar ✅",
  btn_out: "Salida 🚪",
  err_code: "❌ Número incorrecto, comprueba tu número",
  verified: "VERIFICADO",
  msg_in: "Bienvenido {n}",
  msg_in2: "Tu asistencia está registrada",
  msg_out: "Hasta luego {n}",
  msg_out2: "Tu salida está registrada",
  st_ok: "A tiempo",
  st_late: "{m} de retraso",
  st_early: "{m} antes",
  st_present: "Entrada",
  st_out: "Salida",
  worked: "Tiempo trabajado: {h}",
  cam_wait: "📷 Iniciando la cámara…",
  cam_tap: "📷 Toca para iniciar la cámara",
  cam_skip: "Continuar sin foto",
  cancel: "Cancelar",
  cam_insecure: "⚠️ La cámara necesita que el sitio esté en Netlify (HTTPS) para funcionar con seguridad",
  cam_denied: "🚫 Cámara bloqueada. Permite la cámara para este sitio y toca para iniciar",
  cam_notfound: "📷 No se encontró ninguna cámara en este dispositivo",
  cam_busy: "📷 La cámara está en uso por otra aplicación. Ciérrala e inténtalo de nuevo",
  cam_play: "▶️ El vídeo fue bloqueado. Toca para iniciar la cámara",
  cam_err: "📷 No se pudo iniciar la cámara. Inténtalo de nuevo",
  login_title: "🔒 Acceso RH",
  login_ph: "Código RH",
  login_btn: "Entrar",
  login_bad: "❌ Código incorrecto",
  logout: "Salir del panel 🔒",
  w_title: "👥 Lista del personal",
  w_count: "{n} empleados",
  w_search: "🔍 Buscar por nombre o número",
  w_add: "Añadir un empleado",
  w_none: "Ningún empleado",
  w_name: "Nombre del empleado",
  w_code: "Número del empleado",
  w_salary: "Sueldo mensual (MAD)",
  w_role: "Puesto (opcional)",
  w_start: "Hora de entrada / turno (opcional)",
  save: "Guardar ✅",
  edit: "Editar ✏️",
  del: "Eliminar 🗑️",
  w_new: "➕ Nuevo empleado",
  w_edit: "Editar: {n}",
  w_err_name: "Escribe el nombre del empleado",
  w_err_code: "Escribe el número del empleado",
  w_err_dup: "Este número ya lo usa otro empleado",
  w_del_q: "¿Eliminar a {n}?",
  saved: "Guardado ✅",
  code_lbl: "N.º {c}",
  per_month: "{s} MAD / mes",
  m_pay: "📊 Tabla de sueldos",
  m_prev: "Mes anterior",
  m_next: "Mes siguiente",
  m_hint: "Escribe el sueldo mensual de cada empleado: el cálculo se hace solo según sus días de asistencia.",
  th_name: "Nombre",
  th_salary: "Sueldo mensual",
  th_days: "Días presentes",
  th_due: "A pagar",
  total: "Total del mes",
  m_base: "Días de trabajo al mes",
  m_export: "⬇️ Descargar el archivo Excel",
  m_log: "🗓️ Registro de asistencia",
  th_date: "Fecha",
  th_time: "Hora",
  th_type: "Estado",
  log_none: "Ningún registro este mes",
  m_clear: "Borrar el registro 🗑️",
  clear_q: "¿Borrar todo el registro de asistencia?",
  pin_ph: "Nuevo código",
  pin_btn: "Cambiar código",
  m_tg: "✈️ Telegram",
  tg_hint: "Cada entrada o salida llega a este bot. El cambio se aplica a todos los dispositivos.",
  tg_save: "Guardar Telegram",
  upd_cur: "Versión",
  upd_url: "Enlace de actualizaciones",
  upd_save: "Guardar el enlace",
  upd_check: "Comprobar ahora",
  upd_none: "Tienes la última versión ✅",
  upd_fail: "No se pudo comprobar, revisa el enlace y la conexión",
  upd_new: "✨ Nueva versión {v} disponible — tus datos siguen guardados",
  upd_now: "Actualizar ahora",
  cur: "MAD",
  tg_in: "✅ {n} — entrada",
  tg_out: "🚪 {n} — salida",
  tg_nophoto: "(sin foto)",
  tg_add: "➕ Nuevo empleado: {n} | N.º {c} | {s} MAD",
  tg_edit: "✏️ Empleado editado: {n} | N.º {c} | {s} MAD",
  tg_del: "🗑️ Empleado eliminado: {n}",
  x_pay: "Sueldos",
  x_log: "Asistencia",
  x_month: "Mes",
  boss_title: "⚙️ Acceso Admin",
  boss_ph: "Código Admin",
  net_err: "⚠️ No se pudo conectar, comprueba Internet e inténtalo de nuevo",
  blocked: "⛔ Demasiados intentos, espera 10 minutos",
  forbidden: "⛔ No permitido",
  b_admins: "👔 RH",
  b_admins_pay: "💼 Sueldos de RH",
  b_staff_pay: "👥 Sueldos del personal",
  a_count: "{n} en RH",
  a_new: "➕ Nuevo miembro de RH",
  a_add: "Añadir un miembro de RH",
  a_login: "Código de acceso de RH",
  a_err_login: "Escribe el código de acceso (solo cifras)",
  a_err_dup: "Este código ya está en uso, elige otro",
  a_code: "Código {c}",
  b_code: "🔒 Cambiar código Admin",
  b_rh: "🔑 Código RH",
  b_rh_ok: "Código RH cambiado ✅",
  tg_rh: "🔑 Código RH cambiado — nuevo código: {p}",
  b_code_ok: "Código Admin cambiado ✅",
  th_photo: "Foto",
  b_export: "⬇️ Descargar Excel (RH + personal)",
  tg_boss: "🔒 Código Admin cambiado — nuevo código: {p}",
  hello: "Bienvenido {n}",
  pe_title: "Salida con permiso — tu número y el código del permiso",
  pr_title: "Regreso del permiso — escribe solo tu número",
  btn_pe: "Salida con permiso 🎫",
  btn_pr: "Registrar el regreso ↩️",
  pcode_ph: "Código del permiso (6 cifras)",
  btn_req: "🙋 Pedir un permiso de salida",
  req_ok: "Tu solicitud fue enviada a RH",
  err_pcode: "❌ Código del permiso no válido, caducado o ya usado",
  err_noperm: "❌ No hay salida con permiso abierta para este número",
  err_already: "❌ Entrada ya registrada, registra primero la salida",
  msg_pe: "{n}",
  msg_pe2: "Tu salida con permiso está registrada",
  msg_pr: "Bienvenido de nuevo {n}",
  msg_pr2: "Tu regreso está registrado",
  away: "Tiempo fuera: {h}",
  st_pout: "Salida con permiso",
  st_pin: "Regreso",
  qr_btn: "📷 Escanear tarjeta QR",
  qr_hint: "Muestra la tarjeta QR a la cámara",
  qr_fail: "❌ Tarjeta no leída, inténtalo de nuevo",
  menu: "Menú",
  close: "Cerrar",
  s_point: "Fichaje",
  s_admin: "Panel",
  s_w: "👥 Personal",
  s_m: "📊 RH",
  s_b: "⚙️ Admin",
  s_d: "📋 Panel de asistencia",
  s_x: "🎫 Permisos de salida",
  s_q: "🪪 Tarjetas QR",
  d_title: "📋 Hoy",
  d_present: "Presentes",
  d_perm: "Con permiso",
  d_left: "Salieron",
  d_absent: "Ausentes",
  d_late: "Con retraso",
  d_today: "🗓️ Operaciones de hoy",
  d_ops: "🧾 Historial de RH",
  x_title: "🎫 Permisos de salida",
  x_hint: "Elige al empleado y el tiempo de validez. El código funciona una sola vez.",
  x_valid: "Válido durante",
  x_make: "Crear código",
  x_made: "Código de {n}",
  x_until: "válido hasta las {t}",
  x_req: "Solicitud",
  x_active: "Listo",
  x_expired: "Caducado",
  x_out: "Fuera",
  x_done: "Regresó",
  x_cancel: "Cancelar",
  x_none: "Ningún permiso",
  q_title: "🪪 Tarjetas QR",
  q_hint: "Descarga la tarjeta e imprímela en una tarjeta PVC. El empleado la muestra a la cámara en lugar de escribir su número.",
  q_card: "Tarjeta",
  q_png: "⬇️ PNG",
  q_pdf: "⬇️ PDF",
  w_photo: "Foto de perfil (opcional)",
  s_g: "📍 Control GPS",
  g_title: "📍 Control GPS",
  g_off: "La posición del hotel aún no está definida. Escribe las coordenadas abajo o toca «Mi posición» estando en el hotel.",
  g_hotel: "Hotel",
  g_last: "📌 Últimas posiciones",
  g_hist: "🧾 Historial GPS",
  g_none: "Aún no hay datos GPS",
  g_set: "⚙️ Posición del hotel",
  g_lat: "Latitud",
  g_lng: "Longitud",
  g_rad: "Radio de la zona (metros)",
  g_here: "📍 Mi posición",
  g_save: "Guardar la posición",
  g_map: "🗺️ Abrir el mapa",
  g_bad: "Escribe coordenadas válidas",
  g_nopos: "Posición no encontrada. Permite el GPS para este sitio",
  g_inside: "Dentro de la zona",
  g_outside: "Fuera de la zona",
  g_uncertain: "Posición incierta",
  g_enter: "Entró en la zona del hotel",
  g_exit: "Salió de la zona del hotel",
  g_contradiction: "⚠️ Salida registrada dentro de la zona — hay que verificar",
  geo_btn: "📍 Compartir mi ubicación",
  geo_stop: "⏹️ Dejar de compartir",
  geo_wait: "📍 Buscando tu posición…",
  geo_in: "📍 Estás cerca del hotel — dentro de la zona",
  geo_out: "📍 Distancia al hotel: {d}",
  geo_eta: "Llegada en unos {m}",
  geo_unc: "📍 Posición incierta, espera un momento en un lugar abierto",
  geo_none: "⚠️ La posición del hotel aún no está definida",
  geo_keep: "Deja esta página abierta para compartir tu ubicación",
  z_ph: "Código Master",
  z_clients: "🏨 Clientes y hoteles",
  z_count: "{n} hotel(es)",
  z_new: "➕ Nuevo cliente",
  z_name: "Nombre de la empresa / del cliente",
  z_slug: "Nombre del enlace (letras latinas y cifras)",
  z_admin: "Primer código Admin (opcional)",
  z_create: "Crear el cliente y su enlace ✅",
  z_on: "🟢 Activo",
  z_off: "⏸️ En pausa",
  z_pause: "⏸️ Pause",
  z_play: "▶️ Play",
  z_copy: "🔗 Copiar enlace",
  z_copied: "Enlace copiado ✅",
  z_acode: "🔑 Código Admin",
  z_acode_q: "Nuevo código Admin para {n} (solo cifras)",
  z_rename: "✏️ Nombre",
  z_rename_q: "Nuevo nombre del hotel",
  z_people: "{n} personas",
  z_ver: "Última versión (ej. 1.9.0)",
  z_code: "🔒 Cambiar código Master",
  z_code_ph: "Nuevo código (al menos 4 letras o cifras)",
  z_code_ok: "Código Master cambiado ✅",
  z_ops: "🧾 Registro del Master",
  z_out: "Salir del Master 🔒",
  z_dup: "Este nombre de enlace ya está en uso",
  z_bad: "Escribe el nombre de la empresa; el código Admin solo en cifras",
  z_made: "Cliente creado ✅",
  z_none: "Ningún hotel",
  pz_paused: "El servicio está en pausa para este hotel",
  pz_none: "Este enlace no es válido. Pide el enlace correcto al propietario del sistema",
  w_phone: "Teléfono (opcional)",
  w_end: "Hora de salida / fin del turno (opcional)",
  w_hours: "Horas de trabajo previstas al día",
  th_hours: "Horas",
  th_hdue: "A pagar (horas)",
  h_done: "Horas completas",
  st_auto: "Salida automática",
  d_over: "⚠️ Hora de salida superada",
  d_over_in: "Sigue dentro de la zona",
  d_over_no: "Salida sin registrar",
  d_over_end: "Fin del turno {t}",
  call: "📞 Llamar",
  no_phone: "Sin teléfono",
  g_overdue: "⚠️ Hora de salida superada sin registrar la salida",
  geo_auto: "✅ Saliste de la zona del hotel — tu salida se registró automáticamente",
  q_print: "🖨️ Imprimir",
  q_open: "Tarjeta QR — {n}",
  c_title: "📢 Mensajes del propietario del sistema",
  z_cast: "📢 Mensaje a todos los clientes",
  z_cast_ph: "Escribe el mensaje (felicitación, agradecimiento, aviso…)",
  z_cast_send: "Enviar a todos 📢",
  z_cast_ok: "Enviado a {n} hotel(es) ✅",
  z_cast_q: "¿Enviar este mensaje a todos los hoteles activos?",
  z_add: "Añadir un cliente nuevo",
  x_hours: "Horas",
  x_hday: "Horas / día",
  x_need: "Horas previstas",
  x_hdone: "Horas hechas",
  x_full: "Horas completas",
  x_yes: "Sí",
  x_no: "No",
  x_mdays: "Días del mes"
};
I18N.pt = {
  lang_name: "Português",
  sub: "CONTROLO DE PRESENÇAS",
  tab_in: "🟢 Entrada",
  tab_out: "🔴 Saída",
  tab_w: "👥 Pessoal",
  tab_m: "📊 RH",
  tab_b: "⚙️ Admin",
  tab_pe: "🎫 Licença",
  tab_pr: "↩️ Regresso",
  in_title: "Entrada — escreva só o seu número",
  out_title: "Saída — escreva só o seu número",
  code_ph: "•••• O seu número",
  btn_in: "Registar ✅",
  btn_out: "Saída 🚪",
  err_code: "❌ Número errado, verifique o seu número",
  verified: "VERIFICADO",
  msg_in: "Bem-vindo {n}",
  msg_in2: "A sua presença está registada",
  msg_out: "Até logo {n}",
  msg_out2: "A sua saída está registada",
  st_ok: "A horas",
  st_late: "{m} de atraso",
  st_early: "{m} mais cedo",
  st_present: "Entrada",
  st_out: "Saída",
  worked: "Tempo trabalhado: {h}",
  cam_wait: "📷 A iniciar a câmara…",
  cam_tap: "📷 Toque para iniciar a câmara",
  cam_skip: "Continuar sem foto",
  cancel: "Cancelar",
  cam_insecure: "⚠️ A câmara precisa do site online no Netlify (HTTPS) para funcionar em segurança",
  cam_denied: "🚫 Câmara bloqueada. Autorize a câmara para este site e toque para iniciar",
  cam_notfound: "📷 Nenhuma câmara encontrada neste dispositivo",
  cam_busy: "📷 A câmara está a ser usada por outra aplicação. Feche-a e tente de novo",
  cam_play: "▶️ O vídeo foi bloqueado. Toque para iniciar a câmara",
  cam_err: "📷 Não foi possível iniciar a câmara. Tente de novo",
  login_title: "🔒 Acesso RH",
  login_ph: "Código RH",
  login_btn: "Entrar",
  login_bad: "❌ Código errado",
  logout: "Sair do painel 🔒",
  w_title: "👥 Lista do pessoal",
  w_count: "{n} funcionários",
  w_search: "🔍 Procurar por nome ou número",
  w_add: "Adicionar um funcionário",
  w_none: "Nenhum funcionário",
  w_name: "Nome do funcionário",
  w_code: "Número do funcionário",
  w_salary: "Salário mensal (MAD)",
  w_role: "Função (opcional)",
  w_start: "Hora de entrada / turno (opcional)",
  save: "Guardar ✅",
  edit: "Editar ✏️",
  del: "Eliminar 🗑️",
  w_new: "➕ Novo funcionário",
  w_edit: "Editar: {n}",
  w_err_name: "Escreva o nome do funcionário",
  w_err_code: "Escreva o número do funcionário",
  w_err_dup: "Este número já é usado por outro funcionário",
  w_del_q: "Eliminar {n}?",
  saved: "Guardado ✅",
  code_lbl: "N.º {c}",
  per_month: "{s} MAD / mês",
  m_pay: "📊 Tabela de salários",
  m_prev: "Mês anterior",
  m_next: "Mês seguinte",
  m_hint: "Escreva o salário mensal de cada funcionário: o cálculo é automático conforme os dias de presença.",
  th_name: "Nome",
  th_salary: "Salário mensal",
  th_days: "Dias presentes",
  th_due: "A pagar",
  total: "Total do mês",
  m_base: "Dias de trabalho por mês",
  m_export: "⬇️ Descarregar o ficheiro Excel",
  m_log: "🗓️ Registo de presenças",
  th_date: "Data",
  th_time: "Hora",
  th_type: "Estado",
  log_none: "Nenhum registo este mês",
  m_clear: "Apagar o registo 🗑️",
  clear_q: "Apagar todo o registo de presenças?",
  pin_ph: "Novo código",
  pin_btn: "Mudar código",
  m_tg: "✈️ Telegram",
  tg_hint: "Cada entrada ou saída chega a este bot. A alteração aplica-se a todos os dispositivos.",
  tg_save: "Guardar Telegram",
  upd_cur: "Versão",
  upd_url: "Link das atualizações",
  upd_save: "Guardar o link",
  upd_check: "Verificar agora",
  upd_none: "Tem a última versão ✅",
  upd_fail: "Verificação falhou, confirme o link e a ligação",
  upd_new: "✨ Nova versão {v} disponível — os seus dados ficam guardados",
  upd_now: "Atualizar agora",
  cur: "MAD",
  tg_in: "✅ {n} — entrada",
  tg_out: "🚪 {n} — saída",
  tg_nophoto: "(sem foto)",
  tg_add: "➕ Novo funcionário: {n} | N.º {c} | {s} MAD",
  tg_edit: "✏️ Funcionário editado: {n} | N.º {c} | {s} MAD",
  tg_del: "🗑️ Funcionário eliminado: {n}",
  x_pay: "Salários",
  x_log: "Presenças",
  x_month: "Mês",
  boss_title: "⚙️ Acesso Admin",
  boss_ph: "Código Admin",
  net_err: "⚠️ Sem ligação, verifique a Internet e tente de novo",
  blocked: "⛔ Demasiadas tentativas, aguarde 10 minutos",
  forbidden: "⛔ Não permitido",
  b_admins: "👔 RH",
  b_admins_pay: "💼 Salários de RH",
  b_staff_pay: "👥 Salários do pessoal",
  a_count: "{n} em RH",
  a_new: "➕ Novo membro de RH",
  a_add: "Adicionar um membro de RH",
  a_login: "Código de acesso de RH",
  a_err_login: "Escreva o código de acesso (só algarismos)",
  a_err_dup: "Este código já está em uso, escolha outro",
  a_code: "Código {c}",
  b_code: "🔒 Mudar código Admin",
  b_rh: "🔑 Código RH",
  b_rh_ok: "Código RH alterado ✅",
  tg_rh: "🔑 Código RH alterado — novo código: {p}",
  b_code_ok: "Código Admin alterado ✅",
  th_photo: "Foto",
  b_export: "⬇️ Descarregar Excel (RH + pessoal)",
  tg_boss: "🔒 Código Admin alterado — novo código: {p}",
  hello: "Bem-vindo {n}",
  pe_title: "Saída com licença — o seu número e o código da licença",
  pr_title: "Regresso da licença — escreva só o seu número",
  btn_pe: "Saída com licença 🎫",
  btn_pr: "Registar o regresso ↩️",
  pcode_ph: "Código da licença (6 algarismos)",
  btn_req: "🙋 Pedir uma licença de saída",
  req_ok: "O seu pedido foi enviado a RH",
  err_pcode: "❌ Código da licença inválido, expirado ou já usado",
  err_noperm: "❌ Nenhuma saída com licença aberta para este número",
  err_already: "❌ Entrada já registada, registe primeiro a saída",
  msg_pe: "{n}",
  msg_pe2: "A sua saída com licença está registada",
  msg_pr: "Bem-vindo de volta {n}",
  msg_pr2: "O seu regresso está registado",
  away: "Tempo fora: {h}",
  st_pout: "Saída com licença",
  st_pin: "Regresso",
  qr_btn: "📷 Ler cartão QR",
  qr_hint: "Mostre o cartão QR à câmara",
  qr_fail: "❌ Cartão não lido, tente de novo",
  menu: "Menu",
  close: "Fechar",
  s_point: "Presenças",
  s_admin: "Painel",
  s_w: "👥 Pessoal",
  s_m: "📊 RH",
  s_b: "⚙️ Admin",
  s_d: "📋 Quadro de presenças",
  s_x: "🎫 Licenças de saída",
  s_q: "🪪 Cartões QR",
  d_title: "📋 Hoje",
  d_present: "Presentes",
  d_perm: "Com licença",
  d_left: "Saíram",
  d_absent: "Ausentes",
  d_late: "Atrasados",
  d_today: "🗓️ Operações de hoje",
  d_ops: "🧾 Histórico de RH",
  x_title: "🎫 Licenças de saída",
  x_hint: "Escolha o funcionário e a duração da validade. O código funciona uma só vez.",
  x_valid: "Válido por",
  x_make: "Criar código",
  x_made: "Código de {n}",
  x_until: "válido até às {t}",
  x_req: "Pedido",
  x_active: "Pronto",
  x_expired: "Expirado",
  x_out: "Fora",
  x_done: "Regressou",
  x_cancel: "Cancelar",
  x_none: "Nenhuma licença",
  q_title: "🪪 Cartões QR",
  q_hint: "Descarregue o cartão e imprima-o num cartão PVC. O funcionário mostra-o à câmara em vez de escrever o número.",
  q_card: "Cartão",
  q_png: "⬇️ PNG",
  q_pdf: "⬇️ PDF",
  w_photo: "Foto de perfil (opcional)",
  s_g: "📍 Controlo GPS",
  g_title: "📍 Controlo GPS",
  g_off: "A posição do hotel ainda não está definida. Escreva as coordenadas abaixo ou toque em «A minha posição» estando no hotel.",
  g_hotel: "Hotel",
  g_last: "📌 Últimas posições",
  g_hist: "🧾 Histórico GPS",
  g_none: "Ainda sem dados GPS",
  g_set: "⚙️ Posição do hotel",
  g_lat: "Latitude",
  g_lng: "Longitude",
  g_rad: "Raio da zona (metros)",
  g_here: "📍 A minha posição",
  g_save: "Guardar a posição",
  g_map: "🗺️ Abrir o mapa",
  g_bad: "Escreva coordenadas válidas",
  g_nopos: "Posição não encontrada. Autorize o GPS para este site",
  g_inside: "Dentro da zona",
  g_outside: "Fora da zona",
  g_uncertain: "Posição incerta",
  g_enter: "Entrou na zona do hotel",
  g_exit: "Saiu da zona do hotel",
  g_contradiction: "⚠️ Saída registada dentro da zona — a verificar",
  geo_btn: "📍 Partilhar a minha localização",
  geo_stop: "⏹️ Parar a partilha",
  geo_wait: "📍 A procurar a sua posição…",
  geo_in: "📍 Está perto do hotel — dentro da zona",
  geo_out: "📍 Distância até ao hotel: {d}",
  geo_eta: "Chegada em cerca de {m}",
  geo_unc: "📍 Posição incerta, aguarde um momento num local aberto",
  geo_none: "⚠️ A posição do hotel ainda não está definida",
  geo_keep: "Mantenha esta página aberta para partilhar a localização",
  z_ph: "Código Master",
  z_clients: "🏨 Clientes e hotéis",
  z_count: "{n} hotel(éis)",
  z_new: "➕ Novo cliente",
  z_name: "Nome da empresa / do cliente",
  z_slug: "Nome do link (letras latinas e algarismos)",
  z_admin: "Primeiro código Admin (opcional)",
  z_create: "Criar o cliente e o seu link ✅",
  z_on: "🟢 Ativo",
  z_off: "⏸️ Em pausa",
  z_pause: "⏸️ Pause",
  z_play: "▶️ Play",
  z_copy: "🔗 Copiar o link",
  z_copied: "Link copiado ✅",
  z_acode: "🔑 Código Admin",
  z_acode_q: "Novo código Admin para {n} (só algarismos)",
  z_rename: "✏️ Nome",
  z_rename_q: "Novo nome do hotel",
  z_people: "{n} pessoas",
  z_ver: "Última versão (ex. 1.9.0)",
  z_code: "🔒 Mudar código Master",
  z_code_ph: "Novo código (pelo menos 4 letras ou algarismos)",
  z_code_ok: "Código Master alterado ✅",
  z_ops: "🧾 Registo do Master",
  z_out: "Sair do Master 🔒",
  z_dup: "Este nome de link já está em uso",
  z_bad: "Escreva o nome da empresa; o código Admin só em algarismos",
  z_made: "Cliente criado ✅",
  z_none: "Nenhum hotel",
  pz_paused: "O serviço está em pausa para este hotel",
  pz_none: "Este link não é válido. Peça o link certo ao proprietário do sistema",
  w_phone: "Telefone (opcional)",
  w_end: "Hora de saída / fim do turno (opcional)",
  w_hours: "Horas de trabalho previstas por dia",
  th_hours: "Horas",
  th_hdue: "A pagar (horas)",
  h_done: "Horas completas",
  st_auto: "Saída automática",
  d_over: "⚠️ Hora de saída ultrapassada",
  d_over_in: "Ainda dentro da zona",
  d_over_no: "Saída não registada",
  d_over_end: "Fim do turno {t}",
  call: "📞 Ligar",
  no_phone: "Sem telefone",
  g_overdue: "⚠️ Hora de saída ultrapassada sem registo de saída",
  geo_auto: "✅ Saiu da zona do hotel — a sua saída foi registada automaticamente",
  q_print: "🖨️ Imprimir",
  q_open: "Cartão QR — {n}",
  c_title: "📢 Mensagens do proprietário do sistema",
  z_cast: "📢 Mensagem para todos os clientes",
  z_cast_ph: "Escreva a mensagem (felicitações, agradecimento, aviso…)",
  z_cast_send: "Enviar a todos 📢",
  z_cast_ok: "Enviado a {n} hotel(éis) ✅",
  z_cast_q: "Enviar esta mensagem a todos os hotéis ativos?",
  z_add: "Adicionar um novo cliente",
  x_hours: "Horas",
  x_hday: "Horas / dia",
  x_need: "Horas previstas",
  x_hdone: "Horas feitas",
  x_full: "Horas completas",
  x_yes: "Sim",
  x_no: "Não",
  x_mdays: "Dias do mês"
};
Object.assign(I18N.it, {
  face_btn: "🙂 Entrata con il volto",
  face_reg: "📷 Registra il volto con la fotocamera",
  fr1: "Guarda dritto verso la fotocamera",
  fr2: "Gira lentamente la testa un po' a destra",
  fr3: "Gira lentamente la testa un po' a sinistra",
  fr_done: "✅ Volto registrato da 3 angoli — premi Salva",
  fr_fail: "❌ Registrazione del volto non completata. Riprova con buona luce",
  err_faceunk: "❌ Volto non riconosciuto. Scrivi il tuo numero",
  err_facedup: "⛔ Questo volto è già registrato per un'altra persona",
  err_facemix: "❌ I 3 angoli non sono la stessa persona. Ripeti",
  face_fallback: "Puoi registrarti scrivendo il tuo numero",
  news: "✨ Novità: l'entrata con il volto 🙂 è stata aggiunta — tutti i tuoi dati restano salvati",
  news_ok: "Ho capito"
});
Object.assign(I18N.es, {
  face_btn: "🙂 Fichar con el rostro",
  face_reg: "📷 Registrar el rostro con la cámara",
  fr1: "Mira de frente a la cámara",
  fr2: "Gira lentamente la cabeza un poco a la derecha",
  fr3: "Gira lentamente la cabeza un poco a la izquierda",
  fr_done: "✅ Rostro registrado desde 3 ángulos — pulsa Guardar",
  fr_fail: "❌ Registro del rostro incompleto. Inténtalo con buena luz",
  err_faceunk: "❌ Rostro no reconocido. Escribe tu número",
  err_facedup: "⛔ Este rostro ya está registrado para otra persona",
  err_facemix: "❌ Los 3 ángulos no son la misma persona. Repite",
  face_fallback: "Puedes fichar escribiendo tu número",
  news: "✨ Nuevo: fichar con el rostro 🙂 — todos tus datos se conservan",
  news_ok: "Entendido"
});
Object.assign(I18N.pt, {
  face_btn: "🙂 Registo pelo rosto",
  face_reg: "📷 Registar o rosto com a câmara",
  fr1: "Olhe de frente para a câmara",
  fr2: "Vire lentamente a cabeça um pouco para a direita",
  fr3: "Vire lentamente a cabeça um pouco para a esquerda",
  fr_done: "✅ Rosto registado de 3 ângulos — prima Guardar",
  fr_fail: "❌ Registo do rosto incompleto. Tente com boa luz",
  err_faceunk: "❌ Rosto não reconhecido. Escreva o seu número",
  err_facedup: "⛔ Este rosto já está registado para outra pessoa",
  err_facemix: "❌ Os 3 ângulos não são a mesma pessoa. Repita",
  face_fallback: "Pode registar escrevendo o seu número",
  news: "✨ Novo: registo pelo rosto 🙂 — todos os seus dados ficam guardados",
  news_ok: "Entendi"
});
Object.assign(I18N.ar, {
  qi_num: "الرقم التعريفي",
  qi_status: "الحالة الآن",
  qi_today: "ساعات اليوم",
  qi_month: "ساعات الشهر",
  qi_days: "أيام الحضور هذا الشهر",
  qi_due: "المستحق حتى الآن (بالساعات)",
  qi_due_d: "المستحق حتى الآن (بالأيام)",
  qi_ok: "تأكيد ✅",
  qi_st_working: "🟢 في العمل",
  qi_st_permit: "🎫 خارج بتصريح",
  qi_st_out: "⚪ خارج العمل"
});
Object.assign(I18N.fr, {
  qi_num: "N° d'identification",
  qi_status: "Statut actuel",
  qi_today: "Heures du jour",
  qi_month: "Heures du mois",
  qi_days: "Jours présents ce mois",
  qi_due: "Dû à ce jour (par heures)",
  qi_due_d: "Dû à ce jour (par jours)",
  qi_ok: "Confirmer ✅",
  qi_st_working: "🟢 Au travail",
  qi_st_permit: "🎫 Sorti avec permission",
  qi_st_out: "⚪ Hors service"
});
Object.assign(I18N.en, {
  qi_num: "ID number",
  qi_status: "Current status",
  qi_today: "Hours today",
  qi_month: "Hours this month",
  qi_days: "Days present this month",
  qi_due: "Due so far (by hours)",
  qi_due_d: "Due so far (by days)",
  qi_ok: "Confirm ✅",
  qi_st_working: "🟢 At work",
  qi_st_permit: "🎫 Out on permission",
  qi_st_out: "⚪ Off duty"
});
Object.assign(I18N.it, {
  qi_num: "N° identificativo",
  qi_status: "Stato attuale",
  qi_today: "Ore di oggi",
  qi_month: "Ore del mese",
  qi_days: "Giorni presenti nel mese",
  qi_due: "Dovuto finora (a ore)",
  qi_due_d: "Dovuto finora (a giorni)",
  qi_ok: "Conferma ✅",
  qi_st_working: "🟢 Al lavoro",
  qi_st_permit: "🎫 Fuori con permesso",
  qi_st_out: "⚪ Fuori servizio"
});
Object.assign(I18N.es, {
  qi_num: "N° de identificación",
  qi_status: "Estado actual",
  qi_today: "Horas de hoy",
  qi_month: "Horas del mes",
  qi_days: "Días presentes este mes",
  qi_due: "Debido hasta ahora (por horas)",
  qi_due_d: "Debido hasta ahora (por días)",
  qi_ok: "Confirmar ✅",
  qi_st_working: "🟢 Trabajando",
  qi_st_permit: "🎫 Fuera con permiso",
  qi_st_out: "⚪ Fuera de servicio"
});
Object.assign(I18N.pt, {
  qi_num: "N° de identificação",
  qi_status: "Estado atual",
  qi_today: "Horas de hoje",
  qi_month: "Horas do mês",
  qi_days: "Dias presentes este mês",
  qi_due: "Devido até agora (por horas)",
  qi_due_d: "Devido até agora (por dias)",
  qi_ok: "Confirmar ✅",
  qi_st_working: "🟢 A trabalhar",
  qi_st_permit: "🎫 Fora com permissão",
  qi_st_out: "⚪ Fora de serviço"
});
Object.assign(I18N.it, {
  news: "✨ Novità: anticipi e resto da pagare nella tabella RH e in Excel, durate sempre in ore e minuti — tutti i tuoi dati sono conservati",
  cur_pick: "💱 Valuta",
  x_detail: "Dettaglio",
  x_hm: "Ore e minuti",
  x_hrate: "Tariffa oraria",
  x_drate: "Tariffa giornaliera",
  x_late: "Ritardo",
  x_break: "Pausa",
  x_sal: "Stipendio",
  x_status: "Stato / note",
  s_v: "🛡️ Sicurezza — visitatori",
  v_title: "🛡️ Sicurezza — registra un visitatore o un'azienda",
  v_hint: "Per fornitori, corrieri e ogni visitatore esterno. Scrivi il nome dell'azienda e il codice sicurezza, oppure scansiona la tua tessera QR.",
  v_company: "Nome dell'azienda",
  v_person: "Nome del visitatore (facoltativo)",
  v_purpose: "Motivo della visita (facoltativo)",
  v_in: "Entrata",
  v_out: "Uscita",
  v_code: "Codice sicurezza",
  v_save: "Registra ✅",
  v_qr: "📷 Scansiona la tessera QR invece del codice",
  v_ok: "Visitatore registrato e avviso inviato ✅",
  v_err: "Scrivi il nome dell'azienda",
  v_err_code: "Scrivi il codice sicurezza o scansiona la tessera",
  v_list: "🚚 Visitatori",
  v_none: "Nessun visitatore",
  v_by: "da {n}",
  fg_link: "Codice dimenticato? Recupero via WhatsApp 💬",
  fg_msg: "Buongiorno, ho dimenticato il codice Admin di Pinetage e vorrei recuperarlo. Account: {n} — {l}",
  fg_sent: "Avviso inviato su Telegram ✅",
  b_sec: "🛡️ Codice sicurezza (visitatori)",
  b_sec_ok: "Codice sicurezza salvato ✅",
  sec_bad: "Il codice sicurezza ha da 4 a 8 cifre ed è diverso dai codici Admin e RH"
});
Object.assign(I18N.es, {
  news: "✨ Nuevo: anticipos y resto a pagar en la tabla RH y en Excel, duraciones siempre en horas y minutos — todos tus datos se conservan",
  cur_pick: "💱 Moneda",
  x_detail: "Detalle",
  x_hm: "Horas y minutos",
  x_hrate: "Tarifa por hora",
  x_drate: "Tarifa por día",
  x_late: "Retraso",
  x_break: "Pausa",
  x_sal: "Salario",
  x_status: "Estado / notas",
  s_v: "🛡️ Seguridad — visitantes",
  v_title: "🛡️ Seguridad — registrar un visitante o una empresa",
  v_hint: "Para proveedores, repartidores y cualquier visitante externo. Escribe el nombre de la empresa y el código de seguridad, o escanea tu tarjeta QR.",
  v_company: "Nombre de la empresa",
  v_person: "Nombre del visitante (opcional)",
  v_purpose: "Motivo de la visita (opcional)",
  v_in: "Entrada",
  v_out: "Salida",
  v_code: "Código de seguridad",
  v_save: "Registrar ✅",
  v_qr: "📷 Escanear la tarjeta QR en lugar del código",
  v_ok: "Visitante registrado y aviso enviado ✅",
  v_err: "Escribe el nombre de la empresa",
  v_err_code: "Escribe el código de seguridad o escanea tu tarjeta",
  v_list: "🚚 Visitantes",
  v_none: "Sin visitantes",
  v_by: "por {n}",
  fg_link: "¿Olvidaste el código? Recuperar por WhatsApp 💬",
  fg_msg: "Hola, olvidé el código Admin de Pinetage y quiero recuperarlo. Cuenta: {n} — {l}",
  fg_sent: "Aviso enviado por Telegram ✅",
  b_sec: "🛡️ Código de seguridad (visitantes)",
  b_sec_ok: "Código de seguridad guardado ✅",
  sec_bad: "El código de seguridad tiene de 4 a 8 cifras y es distinto de los códigos Admin y RH"
});
Object.assign(I18N.pt, {
  news: "✨ Novo: adiantamentos e resto a pagar na tabela RH e no Excel, durações sempre em horas e minutos — todos os seus dados são mantidos",
  cur_pick: "💱 Moeda",
  x_detail: "Detalhe",
  x_hm: "Horas e minutos",
  x_hrate: "Valor por hora",
  x_drate: "Valor por dia",
  x_late: "Atraso",
  x_break: "Pausa",
  x_sal: "Salário",
  x_status: "Estado / notas",
  s_v: "🛡️ Segurança — visitantes",
  v_title: "🛡️ Segurança — registar um visitante ou uma empresa",
  v_hint: "Para fornecedores, estafetas e qualquer visitante externo. Escreva o nome da empresa e o código de segurança, ou leia o seu cartão QR.",
  v_company: "Nome da empresa",
  v_person: "Nome do visitante (opcional)",
  v_purpose: "Motivo da visita (opcional)",
  v_in: "Entrada",
  v_out: "Saída",
  v_code: "Código de segurança",
  v_save: "Registar ✅",
  v_qr: "📷 Ler o cartão QR em vez do código",
  v_ok: "Visitante registado e aviso enviado ✅",
  v_err: "Escreva o nome da empresa",
  v_err_code: "Escreva o código de segurança ou leia o seu cartão",
  v_list: "🚚 Visitantes",
  v_none: "Sem visitantes",
  v_by: "por {n}",
  fg_link: "Esqueceu o código? Recuperar por WhatsApp 💬",
  fg_msg: "Olá, esqueci o código Admin do Pinetage e quero recuperá-lo. Conta: {n} — {l}",
  fg_sent: "Aviso enviado no Telegram ✅",
  b_sec: "🛡️ Código de segurança (visitantes)",
  b_sec_ok: "Código de segurança guardado ✅",
  sec_bad: "O código de segurança tem 4 a 8 dígitos e é diferente dos códigos Admin e RH"
});
Object.assign(I18N.it, {
  th_adv: "Anticipi",
  th_rest: "Resto da pagare",
  adv_title: "💵 Anticipi di {n}",
  adv_amount: "Importo dell'anticipo",
  adv_note: "Nota (facoltativa)",
  adv_add: "Aggiungi l'anticipo ✅",
  adv_none: "Nessun anticipo questo mese",
  adv_bad: "Scrivi un importo valido",
  adv_ok: "Anticipo salvato ✅",
  adv_del_q: "Eliminare questo anticipo?"
});
Object.assign(I18N.es, {
  th_adv: "Anticipos",
  th_rest: "Resto a pagar",
  adv_title: "💵 Anticipos de {n}",
  adv_amount: "Importe del anticipo",
  adv_note: "Nota (opcional)",
  adv_add: "Añadir el anticipo ✅",
  adv_none: "Ningún anticipo este mes",
  adv_bad: "Escribe un importe válido",
  adv_ok: "Anticipo guardado ✅",
  adv_del_q: "¿Eliminar este anticipo?"
});
Object.assign(I18N.pt, {
  th_adv: "Adiantamentos",
  th_rest: "Resto a pagar",
  adv_title: "💵 Adiantamentos de {n}",
  adv_amount: "Valor do adiantamento",
  adv_note: "Nota (opcional)",
  adv_add: "Adicionar o adiantamento ✅",
  adv_none: "Nenhum adiantamento este mês",
  adv_bad: "Escreva um valor válido",
  adv_ok: "Adiantamento guardado ✅",
  adv_del_q: "Eliminar este adiantamento?"
});
Object.assign(I18N.it, {
  gs_title: "📍 Condividi la posizione di un dipendente",
  gs_hint: "Scrivi il numero del dipendente e premi il pulsante: questo dispositivo invia la sua posizione a nome del dipendente finché la pagina resta aperta. Solo per Admin e RH.",
  qs_in: "✅ Posizione: dentro la zona di lavoro",
  qs_out: "⚠️ Posizione: fuori dalla zona ({d}) — la direzione è stata avvisata",
  g_scanout: "⚠️ Tessera scansionata fuori dalla zona",
  pdf_btn: "📄 Rapporto del mese PDF",
  pdf_ok: "Rapporto scaricato e inviato su Telegram ✅",
  pdf_dl: "Rapporto scaricato (non arrivato su Telegram)",
  pdf_fail: "Rapporto non riuscito, riprova"
});
Object.assign(I18N.es, {
  gs_title: "📍 Compartir la ubicación de un empleado",
  gs_hint: "Escribe el número del empleado y pulsa el botón: este dispositivo envía su posición en nombre del empleado mientras la página siga abierta. Solo para Admin y RH.",
  qs_in: "✅ Ubicación: dentro de la zona de trabajo",
  qs_out: "⚠️ Ubicación: fuera de la zona ({d}) — se avisó a la dirección",
  g_scanout: "⚠️ Tarjeta escaneada fuera de la zona",
  pdf_btn: "📄 Informe del mes PDF",
  pdf_ok: "Informe descargado y enviado a Telegram ✅",
  pdf_dl: "Informe descargado (no llegó a Telegram)",
  pdf_fail: "No se pudo crear el informe, inténtalo de nuevo"
});
Object.assign(I18N.pt, {
  gs_title: "📍 Partilhar a localização de um funcionário",
  gs_hint: "Escreva o número do funcionário e carregue no botão: este dispositivo envia a sua posição em nome do funcionário enquanto a página estiver aberta. Só para Admin e RH.",
  qs_in: "✅ Localização: dentro da zona de trabalho",
  qs_out: "⚠️ Localização: fora da zona ({d}) — a direção foi avisada",
  g_scanout: "⚠️ Cartão lido fora da zona",
  pdf_btn: "📄 Relatório do mês PDF",
  pdf_ok: "Relatório descarregado e enviado para o Telegram ✅",
  pdf_dl: "Relatório descarregado (não chegou ao Telegram)",
  pdf_fail: "Não foi possível criar o relatório, tente de novo"
});
Object.assign(I18N.it, {
  old_ph: "Codice attuale",
  new2_ph: "Riscrivi il nuovo codice",
  err_old: "❌ Il codice attuale è sbagliato",
  err_match: "❌ Il nuovo codice e la conferma non coincidono",
  err_ended: "⛔ Il tuo turno è finito, entrata non possibile ora",
  upd_check: "🔄 Controlla aggiornamento",
  g_ended: "⛔ Arrivato dopo la fine del turno — entrata rifiutata"
});
Object.assign(I18N.es, {
  old_ph: "Código actual",
  new2_ph: "Escribe otra vez el nuevo código",
  err_old: "❌ El código actual es incorrecto",
  err_match: "❌ El nuevo código y su confirmación no coinciden",
  err_ended: "⛔ Tu turno ha terminado, no se puede fichar la entrada ahora",
  upd_check: "🔄 Buscar actualización",
  g_ended: "⛔ Llegó después del fin del turno — entrada rechazada"
});
Object.assign(I18N.pt, {
  old_ph: "Código atual",
  new2_ph: "Escreva de novo o novo código",
  err_old: "❌ O código atual está errado",
  err_match: "❌ O novo código e a confirmação não coincidem",
  err_ended: "⛔ O seu turno terminou, não é possível registar a entrada agora",
  upd_check: "🔄 Verificar atualização",
  g_ended: "⛔ Chegou depois do fim do turno — entrada recusada"
});
Object.assign(I18N.it, {
  upd_save: "Salva il link",
  upd_ready: "✅ Link salvato, versione {v} pronta: premi 🔄 accanto al cliente o «Aggiorna tutti i link»",
  z_upd1: "Aggiorna questo link",
  z_updall: "🔄 Aggiorna tutti i link",
  z_updall_q: "Inviare la versione {v} a tutti i link ({n})? I dati dei clienti non vengono toccati.",
  z_upd_ok: "✅ La versione {v} arriva ora a {n} link, i dati non vengono toccati",
  z_upd_none: "❌ Salva prima il link di aggiornamento",
  z_upd_done: "Aggiornato"
});
Object.assign(I18N.es, {
  upd_save: "Guardar el enlace",
  upd_ready: "✅ Enlace guardado, versión {v} lista: pulsa 🔄 junto al cliente o «Actualizar todos los enlaces»",
  z_upd1: "Actualizar este enlace",
  z_updall: "🔄 Actualizar todos los enlaces",
  z_updall_q: "¿Enviar la versión {v} a todos los enlaces ({n})? Los datos de los clientes no se tocan.",
  z_upd_ok: "✅ La versión {v} llega ahora a {n} enlace(s), los datos no se tocan",
  z_upd_none: "❌ Guarda primero el enlace de actualización",
  z_upd_done: "Actualizado"
});
Object.assign(I18N.pt, {
  upd_save: "Guardar o link",
  upd_ready: "✅ Link guardado, versão {v} pronta: prima 🔄 ao lado do cliente ou «Atualizar todos os links»",
  z_upd1: "Atualizar este link",
  z_updall: "🔄 Atualizar todos os links",
  z_updall_q: "Enviar a versão {v} a todos os links ({n})? Os dados dos clientes não são tocados.",
  z_upd_ok: "✅ A versão {v} chega agora a {n} link(s), os dados não são tocados",
  z_upd_none: "❌ Guarde primeiro o link de atualização",
  z_upd_done: "Atualizado"
});
Object.assign(I18N.it, {
  gs_title: "📍 Collega il telefono del dipendente e tracciamento continuo",
  gs_hint: "Scrivi il numero di telefono del dipendente come nella sua scheda, poi premi il pulsante dal suo telefono: l'app riconosce il dipendente dal numero, e questo telefono resta riconosciuto da solo a ogni apertura e invia la posizione di continuo, anche dopo l'uscita dal pannello.",
  geo_btn: "📍 Collega questo telefono e avvia il tracciamento",
  trk_off: "⏹️ Scollega questo telefono",
  trk_bad: "Scrivi un numero di telefono valido",
  trk_none: "Nessun dipendente con questo numero. Aggiungi prima il telefono nella sua scheda",
  trk_dup: "Questo numero è salvato per più dipendenti, correggi le schede",
  trk_on: "📍 Tracciamento attivo",
  ph_ph: "Telefono del dipendente",
  w_tot: "⏱️ Ore totali al giorno: {h} — calcolate dall'ora di entrata e di uscita",
  w_tot_no: "⚠️ Imposta l'ora di entrata e di uscita per calcolare il totale automaticamente",
  w_start: "Ora di entrata",
  w_end: "Ora di uscita / fine turno",
  g_rad: "Raggio della zona in metri (da 300 a 700)",
  g_rad_bad: "Il raggio deve essere tra 300 e 700 metri",
  geo_auto: "✅ Hai lasciato la zona senza timbrare l'uscita — è stata registrata automaticamente",
  geo_keep: "Lascia l'app aperta sul telefono per continuare il tracciamento"
});
Object.assign(I18N.es, {
  gs_title: "📍 Vincular el teléfono del trabajador y seguimiento continuo",
  gs_hint: "Escribe el número de teléfono del trabajador tal como está en su ficha y pulsa el botón desde su teléfono: la app reconoce al trabajador por su número, y este teléfono queda reconocido solo cada vez que se abre y envía su posición de forma continua, incluso al salir del panel.",
  geo_btn: "📍 Vincular este teléfono y activar el seguimiento",
  trk_off: "⏹️ Desvincular este teléfono",
  trk_bad: "Escribe un número de teléfono válido",
  trk_none: "Ningún trabajador tiene este número. Añade primero el teléfono en su ficha",
  trk_dup: "Este número está en más de un trabajador, corrige las fichas",
  trk_on: "📍 Seguimiento activo",
  ph_ph: "Teléfono del trabajador",
  w_tot: "⏱️ Horas totales al día: {h} — calculadas con la hora de entrada y de salida",
  w_tot_no: "⚠️ Indica la hora de entrada y de salida para calcular el total automáticamente",
  w_start: "Hora de entrada",
  w_end: "Hora de salida / fin del turno",
  g_rad: "Radio de la zona en metros (de 300 a 700)",
  g_rad_bad: "El radio debe estar entre 300 y 700 metros",
  geo_auto: "✅ Saliste de la zona sin fichar la salida — se registró automáticamente",
  geo_keep: "Deja la app abierta en el teléfono para que siga el seguimiento"
});
Object.assign(I18N.pt, {
  gs_title: "📍 Ligar o telefone do trabalhador e seguimento contínuo",
  gs_hint: "Escreva o número de telefone do trabalhador como está na sua ficha e prima o botão no telefone dele: a app reconhece o trabalhador pelo número, e este telefone fica reconhecido sozinho sempre que a app abre e envia a posição continuamente, mesmo depois de sair do painel.",
  geo_btn: "📍 Ligar este telefone e ativar o seguimento",
  trk_off: "⏹️ Desligar este telefone",
  trk_bad: "Escreva um número de telefone válido",
  trk_none: "Nenhum trabalhador tem este número. Adicione primeiro o telefone na ficha",
  trk_dup: "Este número está em mais de um trabalhador, corrija as fichas",
  trk_on: "📍 Seguimento ativo",
  ph_ph: "Telefone do trabalhador",
  w_tot: "⏱️ Total de horas por dia: {h} — calculado pela hora de entrada e de saída",
  w_tot_no: "⚠️ Indique a hora de entrada e de saída para calcular o total automaticamente",
  w_start: "Hora de entrada",
  w_end: "Hora de saída / fim do turno",
  g_rad: "Raio da zona em metros (de 300 a 700)",
  g_rad_bad: "O raio deve estar entre 300 e 700 metros",
  geo_auto: "✅ Saiu da zona sem registar a saída — foi registada automaticamente",
  geo_keep: "Deixe a app aberta no telefone para o seguimento continuar"
});
Object.assign(I18N.it, {
  pp_btn: "📱 Timbra con nome e telefono",
  pp_name: "Il tuo nome",
  pp_phone: "Il tuo numero di telefono",
  err_phone: "❌ Nome o numero di telefono errato. Controllali o scrivi il tuo numero"
});
Object.assign(I18N.es, {
  pp_btn: "📱 Fichar con nombre y teléfono",
  pp_name: "Tu nombre",
  pp_phone: "Tu número de teléfono",
  err_phone: "❌ Nombre o teléfono incorrecto. Compruébalos o escribe tu número"
});
Object.assign(I18N.pt, {
  pp_btn: "📱 Registar com nome e telefone",
  pp_name: "O seu nome",
  pp_phone: "O seu número de telefone",
  err_phone: "❌ Nome ou telefone errado. Verifique-os ou escreva o seu número"
});
const LOCALE = {
  ar: "ar-MA",
  fr: "fr-FR",
  en: "en-GB",
  it: "it-IT",
  es: "es-ES",
  pt: "pt-PT"
};
let lang = localStorage.getItem("pinetage_lang");
if (!I18N[lang]) {
  lang = "fr";
}
let curCode = "MAD";
const CUR_SYM = (typeof PT_CUR !== "undefined") ? PT_CUR : {
  EUR: "€",
  USD: "$"
};
function t(_0xa9bf34, _0x2e9ee7) {
  let _0xaa4ba1 = I18N[lang] && I18N[lang][_0xa9bf34] || lang !== "ar" && I18N.en[_0xa9bf34] || I18N.ar[_0xa9bf34] || _0xa9bf34;
  if (curCode !== "MAD" && /MAD/.test(I18N.en[_0xa9bf34] || "")) {
    _0xaa4ba1 = _0xaa4ba1.replace(/درهم|DH|MAD/g, CUR_SYM[curCode] || curCode);
  }
  if (_0x2e9ee7) {
    for (const _0x31134d in _0x2e9ee7) {
      _0xaa4ba1 = _0xaa4ba1.split("{" + _0x31134d + "}").join(_0x2e9ee7[_0x31134d]);
    }
  }
  return _0xaa4ba1;
}
function $(_0x518c84) {
  return document.getElementById(_0x518c84);
}
function esc(_0x466e51) {
  return String(_0x466e51 == null ? "" : _0x466e51).replace(/[&<>"']/g, _0x2c1ade => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[_0x2c1ade]);
}
function p2(_0x17190d) {
  return String(_0x17190d).padStart(2, "0");
}
function sleep(_0x32ca0b) {
  return new Promise(_0x5186a1 => setTimeout(_0x5186a1, _0x32ca0b));
}
function toggleLang() {
  $("langMenu").hidden = !$("langMenu").hidden;
}
function setLang(_0x20338c) {
  if (!I18N[_0x20338c]) {
    return;
  }
  lang = _0x20338c;
  localStorage.setItem("pinetage_lang", _0x20338c);
  $("langMenu").hidden = true;
  applyLang();
}
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("langCur").textContent = t("lang_name");
  document.querySelectorAll("#langMenu button").forEach(_0x2e5a56 => _0x2e5a56.classList.toggle("on", _0x2e5a56.dataset.lang === lang));
  document.querySelectorAll("[data-i18n]").forEach(_0x4cabff => {
    _0x4cabff.textContent = t(_0x4cabff.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(_0xb38647 => {
    _0xb38647.placeholder = t(_0xb38647.dataset.i18nPh);
  });
  document.querySelectorAll("[data-i18n-title]").forEach(_0x5b8a32 => {
    _0x5b8a32.title = t(_0x5b8a32.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(_0xeb2ab6 => {
    _0xeb2ab6.setAttribute("aria-label", t(_0xeb2ab6.dataset.i18nAria));
  });
  TABS.forEach(_0x5018fd => {
    $("tab_" + _0x5018fd).textContent = t("tab_" + _0x5018fd);
  });
  $("msg").style.display = "none";
  closeEmpForm();
  setMode();
  updateClock();
  renderWorkers();
  renderManager();
  updBar();
  waSet();
  gate(gateErr);
  if (mses) {
    masterLoad();
  }
}
document.addEventListener("click", _0x486643 => {
  if (!_0x486643.target.closest("#langBox")) {
    $("langMenu").hidden = true;
  }
});
Object.assign(I18N.ar, {
  tab_m: "📊 الإدارة",
  tab_b: "⚙️ Admin",
  boss_title: "⚙️ دخول الـ Admin",
  boss_ph: "كود الـ Admin",
  net_err: "⚠️ تعذر الاتصال، تأكد من الإنترنت وحاول من جديد",
  blocked: "⛔ محاولات كثيرة، انتظر 10 دقائق",
  forbidden: "⛔ غير مسموح",
  b_admins: "👔 الإدارة",
  b_admins_pay: "💼 أجور الإدارة",
  b_staff_pay: "👥 أجور الموظفين",
  a_count: "{n} في الإدارة",
  a_new: "➕ عضو إدارة جديد",
  a_add: "إضافة عضو إدارة",
  a_login: "كود الدخول للإدارة",
  a_err_login: "اكتب كود الدخول (أرقام فقط)",
  a_err_dup: "هذا الكود مستعمل، اختر كودا آخر",
  a_code: "الكود {c}",
  b_code: "🔒 تغيير كود الـ Admin",
  b_rh: "🔑 كود الـ RH",
  b_rh_ok: "تم تغيير كود الـ RH ✅",
  tg_rh: "🔑 تم تغيير كود الـ RH — الكود الجديد: {p}",
  b_code_ok: "تم تغيير كود الـ Admin ✅",
  th_photo: "الصورة",
  b_export: "⬇️ تحميل Excel (الإدارة + الموظفون)",
  tg_boss: "🔒 تم تغيير كود الـ Admin — الكود الجديد: {p}",
  hello: "مرحبا {n}",
  w_role: "المهمة (اختياري)",
  w_start: "وقت الدخول / الـ Shift (اختياري)",
  tg_hint: "كل تسجيل دخول أو خروج يصل إلى هذا البوت. التغيير يظهر في كل الأجهزة."
});
Object.assign(I18N.fr, {
  tab_m: "📊 Administration",
  tab_b: "⚙️ Admin",
  boss_title: "⚙️ Accès Admin",
  boss_ph: "Code Admin",
  net_err: "⚠️ Connexion impossible, vérifiez Internet et réessayez",
  blocked: "⛔ Trop d'essais, attendez 10 minutes",
  forbidden: "⛔ Non autorisé",
  b_admins: "👔 Administration",
  b_admins_pay: "💼 Salaires de l'administration",
  b_staff_pay: "👥 Salaires des employés",
  a_count: "{n} à l'administration",
  a_new: "➕ Nouveau membre de l'administration",
  a_add: "Ajouter un membre",
  a_login: "Code d'accès à l'administration",
  a_err_login: "Écrivez le code d'accès (chiffres seulement)",
  a_err_dup: "Ce code est déjà utilisé, choisissez-en un autre",
  a_code: "Code {c}",
  b_code: "🔒 Changer le code Admin",
  b_rh: "🔑 Code RH",
  b_rh_ok: "Code RH changé ✅",
  tg_rh: "🔑 Code RH changé — nouveau code : {p}",
  b_code_ok: "Code Admin changé ✅",
  th_photo: "Photo",
  b_export: "⬇️ Télécharger Excel (administration + employés)",
  tg_boss: "🔒 Code Admin changé — nouveau code : {p}",
  hello: "Bienvenue {n}",
  w_start: "Heure d'entrée / shift (facultatif)",
  tg_hint: "Chaque entrée ou sortie arrive sur ce bot. Le changement s'applique à tous les appareils."
});
Object.assign(I18N.en, {
  tab_m: "📊 Management",
  tab_b: "⚙️ Admin",
  boss_title: "⚙️ Admin access",
  boss_ph: "Admin code",
  net_err: "⚠️ Could not connect, check the internet and try again",
  blocked: "⛔ Too many tries, wait 10 minutes",
  forbidden: "⛔ Not allowed",
  b_admins: "👔 Administration",
  b_admins_pay: "💼 Administration pay",
  b_staff_pay: "👥 Staff pay",
  a_count: "{n} in administration",
  a_new: "➕ New administration member",
  a_add: "Add a member",
  a_login: "Administration entry code",
  a_err_login: "Type the entry code (digits only)",
  a_err_dup: "This code is already used, choose another",
  a_code: "Code {c}",
  b_code: "🔒 Change Admin code",
  b_rh: "🔑 RH code",
  b_rh_ok: "RH code changed ✅",
  tg_rh: "🔑 RH code changed — new code: {p}",
  b_code_ok: "Admin code changed ✅",
  th_photo: "Photo",
  b_export: "⬇️ Download Excel (administration + staff)",
  tg_boss: "🔒 Admin code changed — new code: {p}",
  hello: "Welcome {n}",
  w_start: "Start time / shift (optional)",
  tg_hint: "Every check-in and check-out is sent to this bot. A change applies to every device."
});
Object.assign(I18N.ar, {
  tab_pe: "🎫 خروج بإذن",
  tab_pr: "↩️ عودة",
  pe_title: "خروج بإذن — اكتب رقمك وكود التصريح",
  pr_title: "العودة من الإذن — اكتب رقمك فقط",
  btn_pe: "خروج بإذن 🎫",
  btn_pr: "سجّل العودة ↩️",
  pcode_ph: "كود التصريح (6 أرقام)",
  btn_req: "🙋 طلب تصريح خروج",
  req_ok: "تم إرسال طلبك إلى الإدارة",
  err_pcode: "❌ كود التصريح غير صالح أو منتهي أو مستعمل",
  err_noperm: "❌ لا يوجد خروج بإذن مفتوح لهذا الرقم",
  err_already: "❌ سجلت الدخول من قبل، سجل الخروج أولا",
  msg_pe: "{n}",
  msg_pe2: "تم تسجيل خروجك بإذن",
  msg_pr: "مرحبا بعودتك {n}",
  msg_pr2: "تم تسجيل عودتك",
  away: "مدة الخروج: {h}",
  st_pout: "خروج بإذن",
  st_pin: "عودة",
  qr_btn: "📷 مسح بطاقة QR",
  qr_hint: "وجّه بطاقة QR نحو الكاميرا",
  qr_fail: "❌ لم تتم قراءة البطاقة، حاول من جديد",
  menu: "القائمة",
  close: "إغلاق",
  s_point: "التسجيل",
  s_admin: "الإدارة",
  s_w: "👥 العمال",
  s_m: "📊 الإدارة",
  s_b: "⚙️ Admin",
  s_d: "📋 لوحة الحضور والانصراف",
  s_x: "🎫 تصاريح الخروج",
  s_q: "🪪 بطاقات QR",
  d_title: "📋 لوحة اليوم",
  d_present: "حاضر",
  d_perm: "خارج بإذن",
  d_left: "انصرف",
  d_absent: "غائب",
  d_late: "متأخر",
  d_today: "🗓️ عمليات اليوم",
  d_ops: "🧾 سجل عمليات الإدارة",
  x_title: "🎫 تصاريح الخروج",
  x_hint: "اختر الموظف ومدة صلاحية الكود. الكود يُستعمل مرة واحدة فقط ثم يتوقف.",
  x_valid: "صالح لمدة",
  x_make: "إنشاء كود",
  x_made: "كود {n}",
  x_until: "صالح حتى {t}",
  x_req: "طلب تصريح",
  x_active: "جاهز",
  x_expired: "منتهي",
  x_out: "في الخارج",
  x_done: "عاد",
  x_cancel: "إلغاء",
  x_none: "لا توجد تصاريح",
  q_title: "🪪 بطاقات QR",
  q_hint: "حمّل البطاقة واطبعها على بطاقة PVC. الموظف يمررها أمام الكاميرا بدل كتابة رقمه.",
  q_card: "البطاقة",
  q_png: "⬇️ PNG",
  q_pdf: "⬇️ PDF",
  w_photo: "صورة شخصية (اختياري)"
});
Object.assign(I18N.fr, {
  tab_pe: "🎫 Sortie autorisée",
  tab_pr: "↩️ Retour",
  pe_title: "Sortie autorisée — votre numéro et le code du permis",
  pr_title: "Retour de permission — tapez seulement votre numéro",
  btn_pe: "Sortie autorisée 🎫",
  btn_pr: "Enregistrer le retour ↩️",
  pcode_ph: "Code du permis (6 chiffres)",
  btn_req: "🙋 Demander une permission de sortie",
  req_ok: "Votre demande est envoyée à l'administration",
  err_pcode: "❌ Code du permis invalide, expiré ou déjà utilisé",
  err_noperm: "❌ Aucune sortie autorisée en cours pour ce numéro",
  err_already: "❌ Entrée déjà enregistrée, pointez d'abord la sortie",
  msg_pe: "{n}",
  msg_pe2: "Votre sortie autorisée est enregistrée",
  msg_pr: "Bon retour {n}",
  msg_pr2: "Votre retour est enregistré",
  away: "Durée de la sortie : {h}",
  st_pout: "Sortie autorisée",
  st_pin: "Retour",
  qr_btn: "📷 Scanner la carte QR",
  qr_hint: "Présentez la carte QR devant la caméra",
  qr_fail: "❌ Carte non lue, réessayez",
  menu: "Menu",
  close: "Fermer",
  s_point: "Pointage",
  s_admin: "Gestion",
  s_w: "👥 Employés",
  s_m: "📊 Administration",
  s_b: "⚙️ Admin",
  s_d: "📋 Tableau de présence",
  s_x: "🎫 Permissions de sortie",
  s_q: "🪪 Cartes QR",
  d_title: "📋 Aujourd'hui",
  d_present: "Présents",
  d_perm: "En permission",
  d_left: "Partis",
  d_absent: "Absents",
  d_late: "En retard",
  d_today: "🗓️ Opérations du jour",
  d_ops: "🧾 Journal de l'administration",
  x_title: "🎫 Permissions de sortie",
  x_hint: "Choisissez l'employé et la durée de validité. Le code ne sert qu'une seule fois.",
  x_valid: "Valable",
  x_make: "Créer un code",
  x_made: "Code de {n}",
  x_until: "valable jusqu'à {t}",
  x_req: "Demande",
  x_active: "Prêt",
  x_expired: "Expiré",
  x_out: "Dehors",
  x_done: "Revenu",
  x_cancel: "Annuler",
  x_none: "Aucune permission",
  q_title: "🪪 Cartes QR",
  q_hint: "Téléchargez la carte et imprimez-la sur une carte PVC. L'employé la présente à la caméra au lieu de taper son numéro.",
  q_card: "Carte",
  q_png: "⬇️ PNG",
  q_pdf: "⬇️ PDF",
  w_photo: "Photo de profil (facultatif)"
});
Object.assign(I18N.en, {
  tab_pe: "🎫 Exit permit",
  tab_pr: "↩️ Return",
  pe_title: "Exit with permission — your number and the permit code",
  pr_title: "Return from permission — type your number only",
  btn_pe: "Exit with permission 🎫",
  btn_pr: "Record return ↩️",
  pcode_ph: "Permit code (6 digits)",
  btn_req: "🙋 Ask for an exit permission",
  req_ok: "Your request was sent to the administration",
  err_pcode: "❌ Permit code is invalid, expired or already used",
  err_noperm: "❌ No open exit permission for this number",
  err_already: "❌ Already checked in, check out first",
  msg_pe: "{n}",
  msg_pe2: "Your exit with permission is recorded",
  msg_pr: "Welcome back {n}",
  msg_pr2: "Your return is recorded",
  away: "Time away: {h}",
  st_pout: "Exit permit",
  st_pin: "Return",
  qr_btn: "📷 Scan QR card",
  qr_hint: "Hold the QR card in front of the camera",
  qr_fail: "❌ Card not read, try again",
  menu: "Menu",
  close: "Close",
  s_point: "Attendance",
  s_admin: "Management",
  s_w: "👥 Workers",
  s_m: "📊 Management",
  s_b: "⚙️ Admin",
  s_d: "📋 Attendance dashboard",
  s_x: "🎫 Exit permissions",
  s_q: "🪪 QR cards",
  d_title: "📋 Today",
  d_present: "Present",
  d_perm: "On permission",
  d_left: "Left",
  d_absent: "Absent",
  d_late: "Late",
  d_today: "🗓️ Today's operations",
  d_ops: "🧾 Administration history",
  x_title: "🎫 Exit permissions",
  x_hint: "Choose the worker and how long the code is valid. The code works once only.",
  x_valid: "Valid for",
  x_make: "Create code",
  x_made: "Code for {n}",
  x_until: "valid until {t}",
  x_req: "Request",
  x_active: "Ready",
  x_expired: "Expired",
  x_out: "Outside",
  x_done: "Returned",
  x_cancel: "Cancel",
  x_none: "No permissions",
  q_title: "🪪 QR cards",
  q_hint: "Download the card and print it on a PVC card. The worker shows it to the camera instead of typing a number.",
  q_card: "Card",
  q_png: "⬇️ PNG",
  q_pdf: "⬇️ PDF",
  w_photo: "Profile photo (optional)"
});
Object.assign(I18N.ar, {
  s_g: "📍 مراقبة GPS",
  g_title: "📍 مراقبة GPS",
  g_off: "لم يتم تحديد موقع الفندق بعد. اكتب الإحداثيات في الأسفل أو اضغط «موقعي الحالي» وأنت داخل الفندق.",
  g_hotel: "الفندق",
  g_last: "📌 آخر المواقع",
  g_hist: "🧾 سجل GPS",
  g_none: "لا توجد أي بيانات GPS بعد",
  g_set: "⚙️ موقع الفندق",
  g_lat: "خط العرض (Latitude)",
  g_lng: "خط الطول (Longitude)",
  g_rad: "نصف قطر المنطقة (متر)",
  g_here: "📍 موقعي الحالي",
  g_save: "حفظ موقع الفندق",
  g_map: "🗺️ فتح الخريطة",
  g_bad: "اكتب إحداثيات صحيحة",
  g_nopos: "تعذر تحديد الموقع. اسمح للموقع باستعمال GPS",
  g_inside: "داخل المنطقة",
  g_outside: "خارج المنطقة",
  g_uncertain: "الموقع غير مؤكد",
  g_enter: "دخل منطقة الفندق",
  g_exit: "غادر منطقة الفندق",
  g_contradiction: "⚠️ خروج مسجّل من داخل المنطقة — يحتاج تحقق",
  geo_btn: "📍 مشاركة موقعي",
  geo_stop: "⏹️ إيقاف مشاركة الموقع",
  geo_wait: "📍 جاري تحديد موقعك…",
  geo_in: "📍 أنت قريب من الفندق — داخل المنطقة",
  geo_out: "📍 المسافة إلى الفندق: {d}",
  geo_eta: "الوصول تقريبا خلال {m}",
  geo_unc: "📍 الموقع غير مؤكد، انتظر قليلا في مكان مفتوح",
  geo_none: "⚠️ الإدارة لم تحدد موقع الفندق بعد",
  geo_keep: "اترك هذه الصفحة مفتوحة ليصل موقعك"
});
Object.assign(I18N.fr, {
  s_g: "📍 Suivi GPS",
  g_title: "📍 Suivi GPS",
  g_off: "La position de l'hôtel n'est pas encore définie. Écrivez les coordonnées ci-dessous ou appuyez sur « Ma position » depuis l'hôtel.",
  g_hotel: "Hôtel",
  g_last: "📌 Dernières positions",
  g_hist: "🧾 Historique GPS",
  g_none: "Aucune donnée GPS pour le moment",
  g_set: "⚙️ Position de l'hôtel",
  g_lat: "Latitude",
  g_lng: "Longitude",
  g_rad: "Rayon de la zone (mètres)",
  g_here: "📍 Ma position",
  g_save: "Enregistrer la position",
  g_map: "🗺️ Ouvrir la carte",
  g_bad: "Écrivez des coordonnées valides",
  g_nopos: "Position introuvable. Autorisez le GPS pour ce site",
  g_inside: "Dans la zone",
  g_outside: "Hors zone",
  g_uncertain: "Position incertaine",
  g_enter: "Entré dans la zone de l'hôtel",
  g_exit: "Sorti de la zone de l'hôtel",
  g_contradiction: "⚠️ Sortie pointée dans la zone — à vérifier",
  geo_btn: "📍 Partager ma position",
  geo_stop: "⏹️ Arrêter le partage",
  geo_wait: "📍 Recherche de votre position…",
  geo_in: "📍 Vous êtes près de l'hôtel — dans la zone",
  geo_out: "📍 Distance jusqu'à l'hôtel : {d}",
  geo_eta: "Arrivée dans environ {m}",
  geo_unc: "📍 Position incertaine, patientez dans un endroit dégagé",
  geo_none: "⚠️ La position de l'hôtel n'est pas encore définie",
  geo_keep: "Gardez cette page ouverte pour partager votre position"
});
Object.assign(I18N.en, {
  s_g: "📍 GPS monitoring",
  g_title: "📍 GPS monitoring",
  g_off: "The hotel position is not set yet. Type the coordinates below or tap \"My position\" while you are at the hotel.",
  g_hotel: "Hotel",
  g_last: "📌 Latest positions",
  g_hist: "🧾 GPS history",
  g_none: "No GPS data yet",
  g_set: "⚙️ Hotel position",
  g_lat: "Latitude",
  g_lng: "Longitude",
  g_rad: "Zone radius (metres)",
  g_here: "📍 My position",
  g_save: "Save hotel position",
  g_map: "🗺️ Open the map",
  g_bad: "Type valid coordinates",
  g_nopos: "Position not found. Allow GPS for this site",
  g_inside: "Inside the zone",
  g_outside: "Outside the zone",
  g_uncertain: "Location uncertain",
  g_enter: "Entered the hotel zone",
  g_exit: "Left the hotel zone",
  g_contradiction: "⚠️ Check-out made inside the zone — needs verification",
  geo_btn: "📍 Share my location",
  geo_stop: "⏹️ Stop sharing",
  geo_wait: "📍 Finding your position…",
  geo_in: "📍 You are near the hotel — inside the zone",
  geo_out: "📍 Distance to the hotel: {d}",
  geo_eta: "Arriving in about {m}",
  geo_unc: "📍 Location uncertain, wait a moment in an open place",
  geo_none: "⚠️ The hotel position is not set yet",
  geo_keep: "Keep this page open to share your location"
});
Object.assign(I18N.ar, {
  z_link: "🔗 الرابط الخاص بالزبون",
  z_admin_ph: "1995 إذا تركته فارغا",
  z_first: "كود الـ Admin الأول: {c} (يغيره الزبون من حسابه)",
  z_copy_all: "📋 نسخ الرابط مع الكود",
  z_ph: "كود الـ Master",
  z_clients: "🏨 العملاء والفنادق",
  z_count: "{n} فندق",
  z_new: "➕ إضافة زبون جديد",
  z_name: "اسم الشركة / الزبون",
  z_slug: "اسم الرابط (حروف لاتينية وأرقام)",
  z_admin: "كود الـ Admin الأول (اختياري)",
  z_create: "إنشاء الزبون وتوليد الرابط ✅",
  z_on: "🟢 شغال",
  z_off: "⏸️ متوقف",
  z_pause: "⏸️ Pause",
  z_play: "▶️ Play",
  z_copy: "🔗 نسخ الرابط",
  z_copied: "تم نسخ الرابط ✅",
  z_acode: "🔑 كود الـ Admin",
  z_acode_q: "الكود الجديد للـ Admin في {n} (أرقام فقط)",
  z_rename: "✏️ الاسم",
  z_rename_q: "الاسم الجديد للفندق",
  z_people: "{n} شخص",
  z_ver: "آخر إصدار (مثال 1.8.0)",
  z_code: "🔒 تغيير كود الـ Master",
  z_code_ph: "الكود الجديد (4 حروف أو أرقام على الأقل، و6 أكثر أمانا)",
  z_code_ok: "تم تغيير كود الـ Master ✅",
  z_ops: "🧾 سجل عمليات الـ Master",
  z_out: "خروج من الـ Master 🔒",
  z_dup: "اسم الرابط مستعمل عند فندق آخر",
  z_bad: "اكتب اسم الشركة، وكود الـ Admin بالأرقام فقط",
  z_made: "تم إنشاء الزبون ✅",
  z_none: "لا يوجد أي فندق",
  pz_paused: "الخدمة متوقفة مؤقتا لهذا الفندق",
  pz_none: "هذا الرابط غير صحيح. اطلب الرابط الصحيح من صاحب النظام"
});
Object.assign(I18N.fr, {
  z_link: "🔗 Lien privé du client",
  z_admin_ph: "1995 si vide",
  z_first: "Premier code Admin : {c} (le client le change dans son compte)",
  z_copy_all: "📋 Copier lien + code",
  z_ph: "Code Master",
  z_clients: "🏨 Clients et hôtels",
  z_count: "{n} hôtel(s)",
  z_new: "➕ Nouveau client",
  z_name: "Nom de la société / du client",
  z_slug: "Nom du lien (lettres latines et chiffres)",
  z_admin: "Premier code Admin (facultatif)",
  z_create: "Créer le client et son lien ✅",
  z_on: "🟢 Actif",
  z_off: "⏸️ En pause",
  z_pause: "⏸️ Pause",
  z_play: "▶️ Play",
  z_copy: "🔗 Copier le lien",
  z_copied: "Lien copié ✅",
  z_acode: "🔑 Code Admin",
  z_acode_q: "Nouveau code Admin pour {n} (chiffres seulement)",
  z_rename: "✏️ Nom",
  z_rename_q: "Nouveau nom de l'hôtel",
  z_people: "{n} personne(s)",
  z_ver: "Dernière version (ex. 1.8.0)",
  z_code: "🔒 Changer le code Master",
  z_code_ph: "Nouveau code (4 lettres ou chiffres au moins, 6 plus sûr)",
  z_code_ok: "Code Master changé ✅",
  z_ops: "🧾 Journal du Master",
  z_out: "Quitter le Master 🔒",
  z_dup: "Ce nom de lien est déjà utilisé",
  z_bad: "Écrivez le nom de la société ; le code Admin en chiffres seulement",
  z_made: "Client créé ✅",
  z_none: "Aucun hôtel",
  pz_paused: "Le service est suspendu pour cet hôtel",
  pz_none: "Ce lien n'est pas valide. Demandez le bon lien au propriétaire du système"
});
Object.assign(I18N.en, {
  z_link: "🔗 Private client link",
  z_admin_ph: "1995 if left empty",
  z_first: "First Admin code: {c} (the client changes it in his account)",
  z_copy_all: "📋 Copy link + code",
  z_ph: "Master code",
  z_clients: "🏨 Clients and hotels",
  z_count: "{n} hotel(s)",
  z_new: "➕ New client",
  z_name: "Company / client name",
  z_slug: "Link name (latin letters and digits)",
  z_admin: "First Admin code (optional)",
  z_create: "Create the client and its link ✅",
  z_on: "🟢 Running",
  z_off: "⏸️ Paused",
  z_pause: "⏸️ Pause",
  z_play: "▶️ Play",
  z_copy: "🔗 Copy link",
  z_copied: "Link copied ✅",
  z_acode: "🔑 Admin code",
  z_acode_q: "New Admin code for {n} (digits only)",
  z_rename: "✏️ Name",
  z_rename_q: "New hotel name",
  z_people: "{n} people",
  z_ver: "Latest version (e.g. 1.9.0)",
  z_code: "🔒 Change Master code",
  z_code_ph: "New code (at least 4 letters or digits, 6 is safer)",
  z_code_ok: "Master code changed ✅",
  z_ops: "🧾 Master activity log",
  z_out: "Leave Master 🔒",
  z_dup: "This link name is already used",
  z_bad: "Write the company name; the Admin code in digits only",
  z_made: "Client created ✅",
  z_none: "No hotel yet",
  pz_paused: "The service is paused for this hotel",
  pz_none: "This link is not valid. Ask the system owner for the right link"
});
Object.assign(I18N.ar, {
  tab_m: "📊 RH",
  s_m: "📊 RH",
  login_title: "🔒 دخول RH",
  login_ph: "كود RH",
  logout: "خروج من لوحة التحكم 🔒",
  s_admin: "لوحة التحكم",
  w_name: "الاسم والكنية",
  w_code: "رقم العامل / ID",
  b_admins: "👔 RH",
  b_admins_pay: "💼 أجور RH",
  a_count: "{n} في RH",
  a_new: "➕ عضو RH جديد",
  a_add: "إضافة عضو RH",
  a_login: "كود الدخول لـ RH",
  b_export: "⬇️ تحميل Excel (RH + الموظفون)",
  req_ok: "تم إرسال طلبك إلى RH",
  d_ops: "🧾 سجل عمليات RH",
  w_phone: "رقم الهاتف (اختياري)",
  w_end: "وقت الخروج / نهاية الـ Shift (اختياري)",
  w_hours: "ساعات العمل المطلوبة في اليوم",
  th_hours: "الساعات",
  th_hdue: "المستحق بالساعات",
  h_done: "أكمل ساعاته",
  h_of: "{a} من {b}",
  st_auto: "خروج تلقائي",
  d_over: "⚠️ تجاوزوا وقت الخروج",
  d_over_in: "ما زال داخل المنطقة",
  d_over_no: "لم يسجل الخروج",
  d_over_end: "نهاية الـ Shift {t}",
  call: "📞 اتصال",
  no_phone: "لا يوجد رقم هاتف",
  g_overdue: "⚠️ تجاوز وقت الخروج بدون تسجيل الخروج",
  geo_auto: "✅ غادرت منطقة الفندق — تم تسجيل خروجك تلقائيا",
  q_print: "🖨️ طباعة",
  q_open: "بطاقة QR — {n}",
  c_title: "📢 رسائل من صاحب النظام",
  z_cast: "📢 رسالة جماعية للزبناء",
  z_cast_ph: "اكتب الرسالة (تهنئة، شكر، تنبيه…)",
  z_cast_send: "إرسال للجميع 📢",
  z_cast_ok: "تم الإرسال إلى {n} فندق ✅",
  z_cast_q: "إرسال هذه الرسالة إلى كل الفنادق الشغالة؟",
  z_add: "إضافة زبون جديد",
  x_hours: "الساعات",
  x_hday: "ساعات / اليوم",
  x_need: "الساعات المطلوبة",
  x_hdone: "الساعات المنجزة",
  x_full: "أكمل ساعاته",
  x_yes: "نعم",
  x_no: "لا",
  x_mdays: "أيام الشهر"
});
Object.assign(I18N.fr, {
  tab_m: "📊 RH",
  s_m: "📊 RH",
  login_title: "🔒 Accès RH",
  login_ph: "Code RH",
  logout: "Quitter le tableau de bord 🔒",
  s_admin: "Tableau de bord",
  w_name: "Nom et prénom",
  w_code: "Numéro / ID",
  b_admins: "👔 RH",
  b_admins_pay: "💼 Salaires RH",
  a_count: "{n} aux RH",
  a_new: "➕ Nouveau membre RH",
  a_add: "Ajouter un membre RH",
  a_login: "Code d'accès RH",
  b_export: "⬇️ Télécharger Excel (RH + employés)",
  req_ok: "Votre demande est envoyée aux RH",
  d_ops: "🧾 Journal des RH",
  w_phone: "Téléphone (facultatif)",
  w_end: "Heure de sortie / fin du shift (facultatif)",
  w_hours: "Heures de travail prévues par jour",
  th_hours: "Heures",
  th_hdue: "À payer (heures)",
  h_done: "Heures complètes",
  h_of: "{a} sur {b}",
  st_auto: "Sortie automatique",
  d_over: "⚠️ Heure de sortie dépassée",
  d_over_in: "Toujours dans la zone",
  d_over_no: "Sortie non pointée",
  d_over_end: "Fin du shift {t}",
  call: "📞 Appeler",
  no_phone: "Pas de téléphone",
  g_overdue: "⚠️ Heure de sortie dépassée sans pointage",
  geo_auto: "✅ Vous avez quitté la zone — votre sortie est enregistrée automatiquement",
  q_print: "🖨️ Imprimer",
  q_open: "Carte QR — {n}",
  c_title: "📢 Messages du propriétaire du système",
  z_cast: "📢 Message à tous les clients",
  z_cast_ph: "Écrivez le message (vœux, remerciements, avis…)",
  z_cast_send: "Envoyer à tous 📢",
  z_cast_ok: "Envoyé à {n} hôtel(s) ✅",
  z_cast_q: "Envoyer ce message à tous les hôtels actifs ?",
  z_add: "Ajouter un client",
  x_hours: "Heures",
  x_hday: "Heures / jour",
  x_need: "Heures prévues",
  x_hdone: "Heures faites",
  x_full: "Heures complètes",
  x_yes: "Oui",
  x_no: "Non",
  x_mdays: "Jours du mois"
});
Object.assign(I18N.en, {
  tab_m: "📊 HR",
  s_m: "📊 HR",
  login_title: "🔒 HR access",
  login_ph: "HR code",
  logout: "Leave the dashboard 🔒",
  s_admin: "Dashboard",
  w_name: "Full name",
  w_code: "Worker number / ID",
  b_admins: "👔 HR",
  b_admins_pay: "💼 HR pay",
  a_count: "{n} in HR",
  a_new: "➕ New HR member",
  a_add: "Add an HR member",
  a_login: "HR entry code",
  b_export: "⬇️ Download Excel (HR + staff)",
  req_ok: "Your request was sent to HR",
  d_ops: "🧾 HR history",
  w_phone: "Phone number (optional)",
  w_end: "End time / end of shift (optional)",
  w_hours: "Required working hours per day",
  th_hours: "Hours",
  th_hdue: "To pay (hours)",
  h_done: "Hours completed",
  h_of: "{a} of {b}",
  st_auto: "Automatic check-out",
  d_over: "⚠️ Past their end time",
  d_over_in: "Still inside the zone",
  d_over_no: "No check-out recorded",
  d_over_end: "Shift end {t}",
  call: "📞 Call",
  no_phone: "No phone number",
  g_overdue: "⚠️ End time passed without a check-out",
  geo_auto: "✅ You left the hotel zone — your check-out was recorded automatically",
  q_print: "🖨️ Print",
  q_open: "QR card — {n}",
  c_title: "📢 Messages from the system owner",
  z_cast: "📢 Message to all clients",
  z_cast_ph: "Write the message (greetings, thanks, notice…)",
  z_cast_send: "Send to all 📢",
  z_cast_ok: "Sent to {n} hotel(s) ✅",
  z_cast_q: "Send this message to every running hotel?",
  z_add: "Add a new client",
  x_hours: "Hours",
  x_hday: "Hours / day",
  x_need: "Hours required",
  x_hdone: "Hours done",
  x_full: "Hours completed",
  x_yes: "Yes",
  x_no: "No",
  x_mdays: "Days in month"
});
Object.assign(I18N.ar, {
  face_hi: "أنت السيد {n}، كيف الحال؟",
  face_ok: "✅ تم التعرف على وجهك",
  face_look: "🙂 انظر إلى الكاميرا… جاري التعرف على الوجه",
  err_face: "⛔ هذا الوجه ليس وجه صاحب هذا الرقم. لا يمكن التسجيل بوجه شخص آخر",
  err_noface: "❌ لم يظهر وجهك بوضوح أمام الكاميرا. قف أمامها في ضوء جيد وأعد المحاولة",
  face_on: "بصمة الوجه مفعّلة",
  face_off: "بدون بصمة وجه — أضف صورة واضحة للوجه",
  face_wait: "⏳ جاري قراءة الوجه من الصورة…",
  face_nophoto: "⚠️ لم يظهر وجه واضح في هذه الصورة. اختر صورة أوضح للوجه",
  su_title: "🔐 أنشئ أكواد حسابك",
  su_tx: "هذا حسابك الجديد. اختر كود المدير (Admin) وكود الـ RH بنفسك، ولا تعطهما لأحد.",
  su_admin: "كود المدير Admin (من 4 إلى 8 أرقام)",
  su_rh: "كود الـ RH (من 4 إلى 8 أرقام)",
  su_save: "حفظ والدخول ✅",
  su_bad: "اكتب كودين مختلفين، كل واحد من 4 إلى 8 أرقام",
  su_ok: "تم إنشاء الأكواد ✅ ادخل الآن بكود المدير",
  z_nocode: "بدون أي كود جاهز: الزبون يختار كود المدير وكود الـ RH بنفسه عند أول فتح للرابط",
  th_ot: "ساعات إضافية",
  ot_lbl: "إضافي {h}",
  g_linger: "⚠️ سجّل الخروج وما زال داخل المنطقة — يحتاج تحقق",
  g_noshow: "⚠️ لم يحضر في الوقت",
  g_enter: "اقترب من العمل — دخل المنطقة",
  g_exit: "غادر المنطقة"
});
Object.assign(I18N.fr, {
  face_hi: "Vous êtes M. {n}, comment allez-vous ?",
  face_ok: "✅ Visage reconnu",
  face_look: "🙂 Regardez la caméra… reconnaissance du visage",
  err_face: "⛔ Ce visage n'est pas celui du titulaire de ce numéro. Impossible de pointer avec le visage d'un autre",
  err_noface: "❌ Votre visage n'est pas visible. Placez-vous face à la caméra, bien éclairé, et réessayez",
  face_on: "Visage enregistré",
  face_off: "Sans visage enregistré — ajoutez une photo nette du visage",
  face_wait: "⏳ Lecture du visage sur la photo…",
  face_nophoto: "⚠️ Aucun visage net sur cette photo. Choisissez une photo plus claire",
  su_title: "🔐 Créez les codes de votre compte",
  su_tx: "Voici votre nouveau compte. Choisissez vous-même le code Admin et le code RH, et ne les donnez à personne.",
  su_admin: "Code Admin (4 à 8 chiffres)",
  su_rh: "Code RH (4 à 8 chiffres)",
  su_save: "Enregistrer ✅",
  su_bad: "Écrivez deux codes différents, de 4 à 8 chiffres chacun",
  su_ok: "Codes créés ✅ Entrez avec le code Admin",
  z_nocode: "Aucun code fourni : le client choisit son code Admin et son code RH à la première ouverture du lien",
  th_ot: "Heures sup.",
  ot_lbl: "sup. {h}",
  g_linger: "⚠️ Sortie pointée mais toujours dans la zone — à vérifier",
  g_noshow: "⚠️ Pas arrivé à l'heure",
  g_enter: "Approche du travail — entré dans la zone",
  g_exit: "Sorti de la zone"
});
Object.assign(I18N.en, {
  face_hi: "You are Mr {n}, how are you?",
  face_ok: "✅ Face recognised",
  face_look: "🙂 Look at the camera… recognising your face",
  err_face: "⛔ This face is not the owner of this number. You cannot check in with another person's face",
  err_noface: "❌ Your face is not clearly visible. Stand in front of the camera in good light and try again",
  face_on: "Face registered",
  face_off: "No face registered — add a clear photo of the face",
  face_wait: "⏳ Reading the face from the photo…",
  face_nophoto: "⚠️ No clear face in this photo. Choose a clearer photo",
  su_title: "🔐 Create your account codes",
  su_tx: "This is your new account. Choose the Admin code and the RH code yourself, and give them to nobody.",
  su_admin: "Admin code (4 to 8 digits)",
  su_rh: "RH code (4 to 8 digits)",
  su_save: "Save ✅",
  su_bad: "Write two different codes, 4 to 8 digits each",
  su_ok: "Codes created ✅ Enter with the Admin code",
  z_nocode: "No ready code: the client chooses his Admin code and RH code the first time he opens the link",
  th_ot: "Overtime",
  ot_lbl: "overtime {h}",
  g_linger: "⚠️ Checked out but still inside the zone — needs verification",
  g_noshow: "⚠️ Not arrived on time",
  g_enter: "Approaching work — entered the zone",
  g_exit: "Left the zone"
});
["it", "es", "pt"].forEach(_0x5283ea => {
  if (I18N[_0x5283ea]) {
    ["g_enter", "g_exit"].forEach(_0x229709 => {
      delete I18N[_0x5283ea][_0x229709];
    });
  }
});
function hotelFromSearch(_0x259002) {
  return (new URLSearchParams(_0x259002).get("h") || "").toLowerCase().trim();
}
function masterFromSearch(_0x326e04) {
  return !hotelFromSearch(_0x326e04) && new URLSearchParams(_0x326e04).has("master");
}
const QS = new URLSearchParams(location.search);
const HOTEL = hotelFromSearch(location.search);
const MASTER = masterFromSearch(location.search);
let gateErr = "";
let srvUpd = {
  url: "",
  version: ""
};
Object.assign(I18N.ar, {
  face_btn: "🙂 التسجيل بالوجه",
  face_reg: "📷 تسجيل الوجه بالكاميرا",
  fr1: "انظر مباشرة إلى الكاميرا",
  fr2: "أدر رأسك قليلا وببطء نحو اليمين",
  fr3: "أدر رأسك قليلا وببطء نحو اليسار",
  fr_done: "✅ تم تسجيل الوجه من 3 زوايا — اضغط حفظ",
  fr_fail: "❌ لم يكتمل تسجيل الوجه. أعد المحاولة في ضوء جيد",
  err_faceunk: "❌ لم نتعرف على هذا الوجه. اكتب رقمك للتسجيل",
  err_facedup: "⛔ هذا الوجه مسجل من قبل لشخص آخر",
  err_facemix: "❌ الزوايا الثلاث ليست لنفس الشخص. أعد تسجيل الوجه",
  face_fallback: "يمكنك التسجيل بكتابة رقمك",
  news: "✨ جديد: التسجيل بالوجه 🙂 أضيف إلى التطبيق — كل بياناتك محفوظة كما هي",
  news_ok: "فهمت"
});
Object.assign(I18N.fr, {
  face_btn: "🙂 Pointage par le visage",
  face_reg: "📷 Enregistrer le visage avec la caméra",
  fr1: "Regardez droit vers la caméra",
  fr2: "Tournez lentement la tête un peu à droite",
  fr3: "Tournez lentement la tête un peu à gauche",
  fr_done: "✅ Visage enregistré sous 3 angles — appuyez sur Enregistrer",
  fr_fail: "❌ Enregistrement du visage incomplet. Réessayez avec une bonne lumière",
  err_faceunk: "❌ Visage non reconnu. Tapez votre numéro pour pointer",
  err_facedup: "⛔ Ce visage est déjà enregistré pour une autre personne",
  err_facemix: "❌ Les 3 angles ne sont pas la même personne. Recommencez",
  face_fallback: "Vous pouvez pointer en tapant votre numéro",
  news: "✨ Nouveau : le pointage par le visage 🙂 est ajouté — toutes vos données sont conservées",
  news_ok: "Compris"
});
Object.assign(I18N.en, {
  face_btn: "🙂 Face Check-In",
  face_reg: "📷 Register Face via Camera",
  fr1: "Look straight at the camera",
  fr2: "Slowly turn your head slightly to the right",
  fr3: "Slowly turn your head slightly to the left",
  fr_done: "✅ Face registered from 3 angles — press Save",
  fr_fail: "❌ Face registration not completed. Try again in good light",
  err_faceunk: "❌ Face not recognised. Type your number to check in",
  err_facedup: "⛔ This face is already registered for another person",
  err_facemix: "❌ The 3 angles are not the same person. Register the face again",
  face_fallback: "You can check in by typing your number",
  news: "✨ New: Face Check-In 🙂 has been added — all your data is kept as it is",
  news_ok: "Got it"
});
Object.assign(I18N.ar, {
  th_adv: "التسبيقات",
  th_rest: "الباقي للأداء",
  adv_title: "💵 تسبيقات {n}",
  adv_amount: "مبلغ التسبيق",
  adv_note: "ملاحظة (اختياري)",
  adv_add: "إضافة التسبيق ✅",
  adv_none: "لا يوجد أي تسبيق في هذا الشهر",
  adv_bad: "اكتب مبلغا صحيحا",
  adv_ok: "تم تسجيل التسبيق ✅",
  adv_del_q: "حذف هذا التسبيق؟",
  news: "✨ جديد: التسبيقات والمبلغ الباقي في جدول RH و Excel، والمدة دائما بالساعات والدقائق — كل بياناتك محفوظة كما هي",
  cur_pick: "💱 العملة",
  x_detail: "التفاصيل",
  x_hm: "الساعات والدقائق",
  x_hrate: "سعر الساعة",
  x_drate: "سعر اليوم",
  x_late: "التأخر",
  x_break: "الاستراحة",
  x_sal: "الأجر",
  x_status: "الحالة / ملاحظات",
  z_del: "🗑️ مسح الرابط",
  z_del_q: "سيتم مسح {n} وكل بياناته نهائيا. للتأكيد اكتب: {s}",
  z_del_ok: "تم مسح الرابط",
  z_rec: "🔑 استرجاع كود زبون",
  z_rec_ph: "كود Admin الجديد (4 إلى 8 أرقام)",
  z_rec_btn: "إعطاء الكود الجديد",
  z_cast_del: "حذف 🗑️",
  z_cast_del_q: "حذف هذه الرسالة عند الجميع؟",
  s_v: "🛡️ الأمن — الزوار",
  v_title: "🛡️ الأمن — تسجيل زائر أو شركة",
  v_hint: "للموردين وشركات التوصيل وكل زائر من الخارج. اكتب اسم الشركة ثم كود الأمن، أو امسح بطاقة QR الخاصة بك.",
  v_company: "اسم الشركة",
  v_person: "اسم الزائر (اختياري)",
  v_purpose: "سبب الزيارة (اختياري)",
  v_in: "دخول",
  v_out: "خروج",
  v_code: "كود الأمن",
  v_save: "تسجيل ✅",
  v_qr: "📷 مسح بطاقة QR بدل الكود",
  v_ok: "تم تسجيل الزائر وإرسال التنبيه ✅",
  v_err: "اكتب اسم الشركة",
  v_err_code: "اكتب كود الأمن أو امسح بطاقتك",
  v_list: "🚚 الزوار",
  v_none: "لا يوجد زوار",
  v_by: "سجّله {n}",
  fg_link: "نسيت الكود؟ استرجاع عبر واتساب 💬",
  fg_msg: "السلام، نسيت كود Admin في Pinetage وأريد استرجاعه. الحساب: {n} — {l}",
  fg_sent: "تم إرسال تنبيه في تيليغرام ✅",
  b_sec: "🛡️ كود الأمن (تسجيل الزوار)",
  b_sec_ok: "تم حفظ كود الأمن ✅",
  sec_bad: "كود الأمن من 4 إلى 8 أرقام ويختلف عن كود Admin و RH"
});
Object.assign(I18N.fr, {
  th_adv: "Avances",
  th_rest: "Reste à payer",
  adv_title: "💵 Avances de {n}",
  adv_amount: "Montant de l'avance",
  adv_note: "Note (facultatif)",
  adv_add: "Ajouter l'avance ✅",
  adv_none: "Aucune avance ce mois",
  adv_bad: "Écrivez un montant valide",
  adv_ok: "Avance enregistrée ✅",
  adv_del_q: "Supprimer cette avance ?",
  news: "✨ Nouveau : avances et reste à payer dans le tableau RH et Excel, durées toujours en heures et minutes — toutes vos données sont conservées",
  cur_pick: "💱 Devise",
  x_detail: "Détail",
  x_hm: "Heures et minutes",
  x_hrate: "Taux horaire",
  x_drate: "Taux journalier",
  x_late: "Retard",
  x_break: "Pause",
  x_sal: "Salaire",
  x_status: "Statut / notes",
  z_del: "🗑️ Supprimer le lien",
  z_del_q: "{n} et toutes ses données seront supprimés définitivement. Pour confirmer, écrivez : {s}",
  z_del_ok: "Lien supprimé",
  z_rec: "🔑 Récupération du code d'un client",
  z_rec_ph: "Nouveau code Admin (4 à 8 chiffres)",
  z_rec_btn: "Donner le nouveau code",
  z_cast_del: "Supprimer 🗑️",
  z_cast_del_q: "Supprimer ce message chez tout le monde ?",
  s_v: "🛡️ Sécurité — visiteurs",
  v_title: "🛡️ Sécurité — enregistrer un visiteur ou une société",
  v_hint: "Pour les fournisseurs, les livreurs et tout visiteur extérieur. Écrivez le nom de la société puis le code sécurité, ou scannez votre carte QR.",
  v_company: "Nom de la société",
  v_person: "Nom du visiteur (facultatif)",
  v_purpose: "Motif de la visite (facultatif)",
  v_in: "Entrée",
  v_out: "Sortie",
  v_code: "Code sécurité",
  v_save: "Enregistrer ✅",
  v_qr: "📷 Scanner la carte QR au lieu du code",
  v_ok: "Visiteur enregistré et alerte envoyée ✅",
  v_err: "Écrivez le nom de la société",
  v_err_code: "Écrivez le code sécurité ou scannez votre carte",
  v_list: "🚚 Visiteurs",
  v_none: "Aucun visiteur",
  v_by: "par {n}",
  fg_link: "Code oublié ? Récupération par WhatsApp 💬",
  fg_msg: "Bonjour, j'ai oublié le code Admin de Pinetage et je veux le récupérer. Compte : {n} — {l}",
  fg_sent: "Alerte envoyée sur Telegram ✅",
  b_sec: "🛡️ Code sécurité (visiteurs)",
  b_sec_ok: "Code sécurité enregistré ✅",
  sec_bad: "Le code sécurité a 4 à 8 chiffres et diffère des codes Admin et RH"
});
Object.assign(I18N.en, {
  th_adv: "Advances",
  th_rest: "Left to pay",
  adv_title: "💵 Advances of {n}",
  adv_amount: "Advance amount",
  adv_note: "Note (optional)",
  adv_add: "Add the advance ✅",
  adv_none: "No advance this month",
  adv_bad: "Write a valid amount",
  adv_ok: "Advance saved ✅",
  adv_del_q: "Delete this advance?",
  news: "✨ New: advances and the amount left to pay in the RH table and Excel, durations always in hours and minutes — all your data is kept as it is",
  cur_pick: "💱 Currency",
  x_detail: "Details",
  x_hm: "Hours and minutes",
  x_hrate: "Hourly rate",
  x_drate: "Daily rate",
  x_late: "Lateness",
  x_break: "Break",
  x_sal: "Salary",
  x_status: "Status / notes",
  z_del: "🗑️ Delete link",
  z_del_q: "{n} and all its data will be deleted for good. To confirm, type: {s}",
  z_del_ok: "Link deleted",
  z_rec: "🔑 Client code recovery",
  z_rec_ph: "New Admin code (4 to 8 digits)",
  z_rec_btn: "Give the new code",
  z_cast_del: "Delete 🗑️",
  z_cast_del_q: "Delete this message for everyone?",
  s_v: "🛡️ Security — visitors",
  v_title: "🛡️ Security — register a visitor or a company",
  v_hint: "For suppliers, delivery companies and any outside visitor. Write the company name then the security code, or scan your own QR card.",
  v_company: "Company name",
  v_person: "Visitor name (optional)",
  v_purpose: "Reason of the visit (optional)",
  v_in: "Entry",
  v_out: "Exit",
  v_code: "Security code",
  v_save: "Register ✅",
  v_qr: "📷 Scan QR card instead of the code",
  v_ok: "Visitor registered and alert sent ✅",
  v_err: "Write the company name",
  v_err_code: "Write the security code or scan your card",
  v_list: "🚚 Visitors",
  v_none: "No visitors",
  v_by: "by {n}",
  fg_link: "Forgot the code? Recover by WhatsApp 💬",
  fg_msg: "Hello, I forgot the Pinetage Admin code and want to recover it. Account: {n} — {l}",
  fg_sent: "Alert sent on Telegram ✅",
  b_sec: "🛡️ Security code (visitors)",
  b_sec_ok: "Security code saved ✅",
  sec_bad: "The security code has 4 to 8 digits and differs from the Admin and RH codes"
});
Object.assign(I18N.ar, {
  gs_title: "📍 مشاركة موقع عامل",
  gs_hint: "اكتب رقم العامل ثم اضغط الزر: هذا الجهاز يرسل موقعه باسم العامل ما دامت الصفحة مفتوحة. هذه الميزة للـ Admin و RH فقط.",
  qs_in: "✅ الموقع: داخل منطقة العمل",
  qs_out: "⚠️ الموقع: خارج منطقة العمل ({d}) — تم إشعار الإدارة",
  qs_hint: "تأكد من الصورة ثم أكّد",
  g_scanout: "⚠️ مسح البطاقة خارج المنطقة",
  pdf_btn: "📄 تقرير الشهر PDF",
  pdf_ok: "تم تنزيل التقرير وإرساله إلى تيليغرام ✅",
  pdf_dl: "تم تنزيل التقرير (لم يصل إلى تيليغرام)",
  pdf_fail: "تعذر إنشاء التقرير، أعد المحاولة"
});
Object.assign(I18N.fr, {
  gs_title: "📍 Partager la position d'un employé",
  gs_hint: "Saisissez le numéro de l'employé puis appuyez : cet appareil envoie sa position au nom de l'employé tant que la page reste ouverte. Réservé à l'Admin et au RH.",
  qs_in: "✅ Position : dans la zone de travail",
  qs_out: "⚠️ Position : hors de la zone ({d}) — la direction est prévenue",
  qs_hint: "Vérifiez la photo puis confirmez",
  g_scanout: "⚠️ Carte scannée hors de la zone",
  pdf_btn: "📄 Rapport du mois PDF",
  pdf_ok: "Rapport téléchargé et envoyé sur Telegram ✅",
  pdf_dl: "Rapport téléchargé (non arrivé sur Telegram)",
  pdf_fail: "Rapport impossible, réessayez"
});
Object.assign(I18N.en, {
  gs_title: "📍 Share a worker's location",
  gs_hint: "Type the worker's number, then press the button: this device sends its position in the worker's name while the page stays open. For the Admin and RH only.",
  qs_in: "✅ Location: inside the work zone",
  qs_out: "⚠️ Location: outside the work zone ({d}) — management was told",
  qs_hint: "Check the photo, then confirm",
  g_scanout: "⚠️ Card scanned outside the zone",
  pdf_btn: "📄 Month report PDF",
  pdf_ok: "Report downloaded and sent to Telegram ✅",
  pdf_dl: "Report downloaded (it did not reach Telegram)",
  pdf_fail: "The report could not be made, try again"
});
Object.assign(I18N.ar, {
  k_link: "🔑 الدخول بمفتاح تيليغرام (Bot Token + Chat ID)",
  k_hint: "للـ Admin فقط: اكتب Bot Token و Chat ID المحفوظين في إعدادات حسابك.",
  k_btn: "دخول بالمفتاح",
  k_bad: "اكتب Bot Token و Chat ID كاملين",
  k_auto: "🔑 الـ Token والـ Chat ID هما أيضا مفتاح الدخول إلى الـ Admin: عند تغيير الـ Token يتغير المفتاح تلقائيا.",
  team_all: "الكل",
  team_am: "☀️ الصباح",
  team_pm: "🌙 العشية",
  team_none: "⏰ بدون وقت بداية",
  s_am: "☀️ عمال الصباح",
  s_pm: "🌙 عمال العشية",
  x_tg: "📤 إرسال Excel إلى تيليغرام",
  x_wa: "💬 إرسال الملخص إلى واتساب",
  x_tg_ok: "تم إرسال ملف Excel إلى تيليغرام ✅",
  x_tg_fail: "لم يصل الملف إلى تيليغرام، أعد المحاولة",
  err_notg: "احفظ Bot Token و Chat ID أولا في إعدادات الـ Admin",
  wa_bad: "رقم واتساب غير صحيح. اكتبه بالصيغة الدولية مثل ‎+212724212840",
  em_bad: "البريد الإلكتروني غير صحيح",
  ct_title: "📧 البريد وواتساب",
  ct_hint: "رقم واتساب يستقبل ملخص الأجور. البريد محفوظ وجاهز للمستقبل.",
  ct_save: "حفظ البريد وواتساب",
  b_staff_rh: "👥 أجور العمال وتسبيقاتهم توجد في خانة RH (📊 الإدارة).",
  news: "✨ الجديد: التحديثات تصل وتطبق تلقائياً، والعمال والأجور في قسم RH فقط — كل بياناتك محفوظة كما هي"
});
Object.assign(I18N.fr, {
  k_link: "🔑 Entrer avec la clé Telegram (Bot Token + Chat ID)",
  k_hint: "Pour l'Admin seulement : écrivez le Bot Token et le Chat ID enregistrés dans vos réglages.",
  k_btn: "Entrer avec la clé",
  k_bad: "Écrivez le Bot Token et le Chat ID complets",
  k_auto: "🔑 Le Token et le Chat ID sont aussi la clé d'entrée de l'Admin : si vous changez le Token, la clé change toute seule.",
  team_all: "Tous",
  team_am: "☀️ Matin",
  team_pm: "🌙 Soir",
  team_none: "⏰ Sans heure de début",
  s_am: "☀️ Équipe du matin",
  s_pm: "🌙 Équipe du soir",
  x_tg: "📤 Envoyer Excel sur Telegram",
  x_wa: "💬 Envoyer le résumé sur WhatsApp",
  x_tg_ok: "Fichier Excel envoyé sur Telegram ✅",
  x_tg_fail: "Le fichier n'est pas arrivé sur Telegram, réessayez",
  err_notg: "Enregistrez d'abord le Bot Token et le Chat ID dans les réglages Admin",
  wa_bad: "Numéro WhatsApp incorrect. Écrivez-le au format international, ex. +212724212840",
  em_bad: "Adresse e-mail incorrecte",
  ct_title: "📧 E-mail et WhatsApp",
  ct_hint: "Le numéro WhatsApp reçoit le résumé des salaires. L'e-mail est enregistré, prêt pour plus tard.",
  ct_save: "Enregistrer e-mail et WhatsApp",
  b_staff_rh: "👥 Les salaires et avances des employés sont dans la partie RH (📊 Administration).",
  news: "✨ Nouveau : les mises à jour s'appliquent toutes seules, employés et salaires dans la section RH seulement — toutes vos données sont conservées"
});
Object.assign(I18N.en, {
  k_link: "🔑 Sign in with the Telegram key (Bot Token + Chat ID)",
  k_hint: "Admin only: type the Bot Token and Chat ID saved in your settings.",
  k_btn: "Sign in with the key",
  k_bad: "Type the full Bot Token and Chat ID",
  k_auto: "🔑 The Token and Chat ID are also the Admin sign-in key: when you change the Token, the key changes by itself.",
  team_all: "All",
  team_am: "☀️ Morning",
  team_pm: "🌙 Evening",
  team_none: "⏰ No start time",
  s_am: "☀️ Morning workers",
  s_pm: "🌙 Evening workers",
  x_tg: "📤 Send Excel to Telegram",
  x_wa: "💬 Send the summary to WhatsApp",
  x_tg_ok: "Excel file sent to Telegram ✅",
  x_tg_fail: "The file did not reach Telegram, try again",
  err_notg: "Save the Bot Token and Chat ID first in the Admin settings",
  wa_bad: "Wrong WhatsApp number. Write it in international form, e.g. +212724212840",
  em_bad: "Wrong e-mail address",
  ct_title: "📧 E-mail and WhatsApp",
  ct_hint: "The WhatsApp number receives the pay summary. The e-mail is saved, ready for later.",
  ct_save: "Save e-mail and WhatsApp",
  b_staff_rh: "👥 Workers' pay and advances are in the RH section (📊 Management).",
  news: "✨ New: updates now apply by themselves, workers and pay are in the RH section only — all your data is kept as it is"
});
Object.assign(I18N.ar, {
  old_ph: "الكود الحالي",
  new2_ph: "أعد كتابة الكود الجديد",
  err_old: "❌ الكود الحالي غير صحيح",
  err_match: "❌ الكود الجديد وتأكيده غير متطابقين",
  err_ended: "⛔ انتهى وقت ورديتك، لا يمكن تسجيل الدخول الآن",
  upd_check: "🔄 فحص التحديث",
  g_ended: "⛔ حضر بعد نهاية ورديته — رُفض الدخول",
  news: "✨ الجديد: تغيير أي كود يطلب الكود الحالي وتأكيد الجديد، وزر التحديث عند Admin و RH — كل بياناتك محفوظة كما هي"
});
Object.assign(I18N.fr, {
  old_ph: "Code actuel",
  new2_ph: "Retapez le nouveau code",
  err_old: "❌ Le code actuel est incorrect",
  err_match: "❌ Le nouveau code et sa confirmation sont différents",
  err_ended: "⛔ Votre service est terminé, pointage d’entrée impossible",
  upd_check: "🔄 Vérifier la mise à jour",
  g_ended: "⛔ Arrivé après la fin du service — entrée refusée",
  news: "✨ Nouveau : changer un code demande le code actuel et la confirmation du nouveau, bouton de mise à jour chez Admin et RH — toutes vos données sont conservées"
});
Object.assign(I18N.en, {
  old_ph: "Current code",
  new2_ph: "Type the new code again",
  err_old: "❌ The current code is wrong",
  err_match: "❌ The new code and its confirmation do not match",
  err_ended: "⛔ Your shift has ended, check-in is not possible now",
  upd_check: "🔄 Check for update",
  g_ended: "⛔ Came after the shift end — check-in refused",
  news: "✨ New: changing a code asks for the current code and the new one twice, update button for Admin and RH — all your data is kept as it is"
});
Object.assign(I18N.ar, {
  upd_save: "حفظ الرابط",
  upd_ready: "✅ الرابط محفوظ، الإصدار {v} جاهز: اضغط 🔄 بجانب الزبون أو «تحديث جميع الروابط»",
  z_upd1: "تحديث هذا الرابط",
  z_updall: "🔄 تحديث جميع الروابط",
  z_updall_q: "إرسال الإصدار {v} إلى جميع الروابط ({n})؟ بيانات الزبناء لا تُمس.",
  z_upd_ok: "✅ الإصدار {v} يصل الآن إلى {n} رابط، والبيانات لا تُمس",
  z_upd_none: "❌ احفظ رابط التحديث أولاً",
  z_upd_done: "محدَّث",
  news: "✨ جديد: الأدمن يدخل أقسام RH بكوده مباشرة، وزر تحديث لكل رابط — كل بياناتك محفوظة كما هي"
});
Object.assign(I18N.fr, {
  upd_save: "Enregistrer le lien",
  upd_ready: "✅ Lien enregistré, version {v} prête : appuyez sur 🔄 à côté du client ou sur « Mettre à jour tous les liens »",
  z_upd1: "Mettre à jour ce lien",
  z_updall: "🔄 Mettre à jour tous les liens",
  z_updall_q: "Envoyer la version {v} à tous les liens ({n}) ? Les données des clients ne sont pas touchées.",
  z_upd_ok: "✅ La version {v} arrive maintenant sur {n} lien(s), les données ne sont pas touchées",
  z_upd_none: "❌ Enregistrez d'abord le lien de mise à jour",
  z_upd_done: "À jour",
  news: "✨ Nouveau : l'Admin entre dans les sections RH avec son code, et un bouton de mise à jour par lien — toutes vos données sont conservées"
});
Object.assign(I18N.en, {
  upd_save: "Save the link",
  upd_ready: "✅ Link saved, version {v} is ready: press 🔄 beside a client or \"Update all links\"",
  z_upd1: "Update this link",
  z_updall: "🔄 Update all links",
  z_updall_q: "Send version {v} to all links ({n})? Client data is not touched.",
  z_upd_ok: "✅ Version {v} is now reaching {n} link(s), data is untouched",
  z_upd_none: "❌ Save the update link first",
  z_upd_done: "Up to date",
  news: "✨ New: the Admin enters the RH sections with his own code, and an update button for each link — all your data is kept as it is"
});
Object.assign(I18N.ar, {
  gs_title: "📍 ربط هاتف العامل والتتبع المستمر",
  gs_hint: "اكتب رقم هاتف العامل كما هو مسجل في بطاقته ثم اضغط الزر من هاتفه: يتعرف التطبيق على العامل من رقمه، ويبقى هذا الهاتف معروفا تلقائيا في كل مرة يُفتح فيها التطبيق ويرسل موقعه باستمرار، حتى بعد الخروج من اللوحة.",
  geo_btn: "📍 ربط هذا الهاتف وتفعيل التتبع",
  trk_off: "⏹️ إلغاء ربط هذا الهاتف",
  trk_bad: "اكتب رقم هاتف صحيح",
  trk_none: "لا يوجد عامل بهذا الرقم. أضف رقم الهاتف في بطاقة العامل أولا",
  trk_dup: "هذا الرقم مسجل عند أكثر من عامل، صحح بطاقات العمال",
  trk_on: "📍 التتبع مفعل",
  ph_ph: "رقم هاتف العامل",
  w_tot: "⏱️ مجموع ساعات اليوم: {h} — يحسب تلقائيا من وقت الدخول والخروج",
  w_tot_no: "⚠️ حدد وقت الدخول ووقت الخروج ليحسب مجموع الساعات تلقائيا",
  w_start: "وقت الدخول",
  w_end: "وقت الخروج / نهاية الوردية",
  g_rad: "شعاع النطاق بالمتر (من 300 إلى 700)",
  g_rad_bad: "الشعاع يجب أن يكون بين 300 و700 متر",
  geo_auto: "✅ غادرت النطاق دون تسجيل الخروج — سُجل خروجك تلقائيا",
  geo_keep: "اترك التطبيق مفتوحا في الهاتف ليستمر التتبع"
});
Object.assign(I18N.fr, {
  gs_title: "📍 Lier le téléphone d'un employé et suivi continu",
  gs_hint: "Saisissez le numéro de téléphone de l'employé tel qu'il figure sur sa fiche, puis appuyez depuis son téléphone : l'application reconnaît l'employé par son numéro, et ce téléphone reste reconnu automatiquement à chaque ouverture et envoie sa position en continu, même après la sortie du panneau.",
  geo_btn: "📍 Lier ce téléphone et activer le suivi",
  trk_off: "⏹️ Délier ce téléphone",
  trk_bad: "Écrivez un numéro de téléphone valide",
  trk_none: "Aucun employé avec ce numéro. Ajoutez d'abord le téléphone dans sa fiche",
  trk_dup: "Ce numéro figure chez plusieurs employés, corrigez les fiches",
  trk_on: "📍 Suivi activé",
  ph_ph: "Téléphone de l'employé",
  w_tot: "⏱️ Total d'heures par jour : {h} — calculé automatiquement d'après l'entrée et la sortie",
  w_tot_no: "⚠️ Indiquez l'heure d'entrée et de sortie pour calculer le total automatiquement",
  w_start: "Heure d'entrée",
  w_end: "Heure de sortie / fin du shift",
  g_rad: "Rayon de la zone en mètres (de 300 à 700)",
  g_rad_bad: "Le rayon doit être entre 300 et 700 mètres",
  geo_auto: "✅ Vous avez quitté la zone sans pointer la sortie — elle est enregistrée automatiquement",
  geo_keep: "Laissez l'application ouverte sur le téléphone pour que le suivi continue"
});
Object.assign(I18N.en, {
  gs_title: "📍 Link a worker's phone and track continuously",
  gs_hint: "Type the worker's phone number as saved in his form, then press the button on his phone: the app recognises the worker by his number, and this phone stays recognised by itself each time the app opens and keeps sending its position, even after you leave the panel.",
  geo_btn: "📍 Link this phone and start tracking",
  trk_off: "⏹️ Unlink this phone",
  trk_bad: "Type a valid phone number",
  trk_none: "No worker has this number. Add the phone number in his form first",
  trk_dup: "This number is saved for more than one worker, correct the worker forms",
  trk_on: "📍 Tracking on",
  ph_ph: "Worker's phone number",
  w_tot: "⏱️ Total hours per day: {h} — computed from the start and end times",
  w_tot_no: "⚠️ Set the start and end times so the total hours are computed automatically",
  w_start: "Start time",
  w_end: "End time / end of shift",
  g_rad: "Zone radius in metres (300 to 700)",
  g_rad_bad: "The radius must be between 300 and 700 metres",
  geo_auto: "✅ You left the zone without checking out — your check-out was recorded automatically",
  geo_keep: "Keep the app open on the phone so tracking continues"
});
Object.assign(I18N.ar, {
  news: "✨ جديد: التسجيل بالاسم ورقم الهاتف، تتبع هاتف العامل، نطاق 300–700 م — بياناتك محفوظة"
});
Object.assign(I18N.fr, {
  news: "✨ Nouveau : pointage par nom et téléphone, suivi du téléphone, zone 300–700 m — vos données sont conservées"
});
Object.assign(I18N.en, {
  news: "✨ New: check-in by name and phone, phone tracking, 300–700 m zone — your data is kept"
});
Object.assign(I18N.ar, {
  pp_btn: "📱 التسجيل بالاسم ورقم الهاتف",
  pp_name: "اسمك",
  pp_phone: "رقم هاتفك",
  err_phone: "❌ الاسم أو رقم الهاتف غير صحيح. تأكد منهما أو اكتب رقمك"
});
Object.assign(I18N.fr, {
  pp_btn: "📱 Pointer avec le nom et le téléphone",
  pp_name: "Votre nom",
  pp_phone: "Votre numéro de téléphone",
  err_phone: "❌ Nom ou numéro de téléphone incorrect. Vérifiez-les ou tapez votre numéro"
});
Object.assign(I18N.en, {
  pp_btn: "📱 Check in with name and phone number",
  pp_name: "Your name",
  pp_phone: "Your phone number",
  err_phone: "❌ Wrong name or phone number. Check them or type your number"
});
["it", "es", "pt"].forEach(_0x4d2fc6 => {
  if (I18N[_0x4d2fc6]) {
    delete I18N[_0x4d2fc6].news;
  }
});
function gate(_0x941e16) {
  gateErr = _0x941e16 || "";
  $("pauseTx").textContent = gateErr ? t(gateErr === "paused" ? "pz_paused" : "pz_none") : "";
  $("pauseOv").hidden = !gateErr || MASTER;
  if (gateErr && !MASTER && session) {
    logoutAdmin();
  }
}
const API = ["https://project--9941143c-63f1-4489-b478-48ee67afe872.lovable.app/api/public/pinetage", "https://project--9941143c-63f1-4489-b478-48ee67afe872-dev.lovable.app/api/public/pinetage"];
let apiI = 0;
async function api(_0x68c281, _0x4b99ae) {
  const _0x3ef9a4 = JSON.stringify(Object.assign({
    a: _0x68c281
  }, HOTEL ? {
    h: HOTEL
  } : {}, _0x4b99ae || {}));
  for (let _0x2a4851 = 0; _0x2a4851 < API.length; _0x2a4851++) {
    const _0x30578b = (apiI + _0x2a4851) % API.length;
    try {
      const _0x33e988 = await fetch(API[_0x30578b], {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: _0x3ef9a4,
        signal: typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(25000) : undefined
      });
      if ((_0x33e988.headers.get("content-type") || "").indexOf("json") < 0) {
        continue;
      }
      const _0x5b775e = await _0x33e988.json();
      if (_0x5b775e && typeof _0x5b775e.ok === "boolean") {
        apiI = _0x30578b;
        if (_0x5b775e.err === "paused" || _0x5b775e.err === "nohotel") {
          gate(_0x5b775e.err);
        }
        return _0x5b775e;
      }
    } catch (_0x20d84c) {}
  }
  return {
    ok: false,
    err: "net"
  };
}
function errText(_0x454f7e) {
  const _0x1812ba = _0x454f7e && _0x454f7e.err;
  if (_0x1812ba === "auth") {
    return t("login_bad");
  } else if (_0x1812ba === "blocked") {
    return t("blocked");
  } else if (_0x1812ba === "forbidden") {
    return t("forbidden");
  } else if (_0x1812ba === "dup") {
    return t("w_err_dup");
  } else if (_0x1812ba === "dupcode") {
    return t("a_err_dup");
  } else if (_0x1812ba === "login") {
    return t("a_err_login");
  } else if (_0x1812ba === "code") {
    return t("err_code");
  } else if (_0x1812ba === "phone") {
    return t("err_phone");
  } else if (_0x1812ba === "pcode") {
    return t("err_pcode");
  } else if (_0x1812ba === "noperm") {
    return t("err_noperm");
  } else if (_0x1812ba === "already") {
    return t("err_already");
  } else if (_0x1812ba === "oldcode") {
    return t("err_old");
  } else if (_0x1812ba === "ended") {
    return t("err_ended");
  } else if (_0x1812ba === "nogeo") {
    return t("geo_none");
  } else if (_0x1812ba === "face") {
    return t("err_face");
  } else if (_0x1812ba === "noface") {
    return t("err_noface");
  } else if (_0x1812ba === "faceunk") {
    return t("err_faceunk");
  } else if (_0x1812ba === "facedup") {
    return t("err_facedup");
  } else if (_0x1812ba === "facemix") {
    return t("err_facemix");
  } else if (_0x1812ba === "codes") {
    return t("su_bad");
  } else if (_0x1812ba === "notg") {
    return t("err_notg");
  } else if (_0x1812ba === "wa") {
    return t("wa_bad");
  } else if (_0x1812ba === "email") {
    return t("em_bad");
  } else {
    return t("net_err");
  }
}
let contact = {
  email: "",
  wa: ""
};
let rwa = "";
let wTeam = "";
let employees = [];
let admins = [];
let records = [];
let todayRecs = [];
let permits = [];
let ops = [];
let skew = 0;
let baseDays = 26;
let tg = null;
let hotel = null;
let gev = [];
let late = [];
let casts = [];
let visitors = [];
let advances = [];
let secCode = "";
let waNum = "";
let hotelName = "";
let session = null;
const now0 = new Date();
let viewY = now0.getFullYear();
let viewM = now0.getMonth();
function today() {
  const _0x48111e = new Date();
  return p2(_0x48111e.getDate()) + "/" + p2(_0x48111e.getMonth() + 1) + "/" + _0x48111e.getFullYear();
}
async function loadData(_0x4b6801) {
  if (!session) {
    return false;
  }
  const _0x1d009e = new Date();
  const _0x347d3c = await api("data", {
    code: session.code,
    ym: viewY + "-" + p2(viewM + 1),
    today: today(),
    nowHm: p2(_0x1d009e.getHours()) + ":" + p2(_0x1d009e.getMinutes()),
    sync: !!_0x4b6801
  });
  if (!session) {
    return false;
  }
  if (!_0x347d3c.ok) {
    toast(errText(_0x347d3c));
    if (_0x347d3c.err === "auth") {
      logoutAdmin();
    }
    return false;
  }
  session.role = _0x347d3c.role;
  session.name = _0x347d3c.name;
  employees = _0x347d3c.staff || [];
  admins = _0x347d3c.admins || [];
  records = _0x347d3c.recs || [];
  baseDays = _0x347d3c.base || 26;
  tg = _0x347d3c.tg || null;
  rhCode = _0x347d3c.rh || "";
  secCode = _0x347d3c.sec || "";
  contact = _0x347d3c.contact || {
    email: "",
    wa: ""
  };
  rwa = _0x347d3c.rwa || "";
  visitors = _0x347d3c.visitors || [];
  advances = _0x347d3c.adv || [];
  if (ptCurPick(_0x347d3c.cur) !== curCode) {
    curCode = ptCurPick(_0x347d3c.cur);
    applyCur();
  }
  todayRecs = _0x347d3c.today || [];
  permits = _0x347d3c.permits || [];
  ops = _0x347d3c.ops || [];
  skew = _0x347d3c.now ? _0x347d3c.now - Date.now() : 0;
  hotel = _0x347d3c.hotel || null;
  gev = _0x347d3c.gev || [];
  late = _0x347d3c.late || [];
  casts = _0x347d3c.casts || [];
  loadAvatars();
  faceBackfill();
  renderWorkers();
  renderManager();
  if (tab === "b" && allowed("b")) {
    fillSettings();
  }
  if (tab === "g" && allowed("g")) {
    fillGps();
  }
  return true;
}
function mins(_0x5ddc47) {
  const _0x289bff = /^(\d{1,2}):(\d{2})$/.exec(_0x5ddc47 || "");
  if (_0x289bff) {
    return _0x289bff[1] * 60 + +_0x289bff[2];
  } else {
    return null;
  }
}
function cents(_0x15ac40) {
  return Math.round((Number(_0x15ac40) || 0) * 100) / 100;
}
function money(_0x6696b1) {
  const _0x111db6 = cents(_0x6696b1);
  return _0x111db6.toLocaleString("en-US", {
    minimumFractionDigits: _0x111db6 % 1 ? 2 : 0,
    maximumFractionDigits: 2
  }).replace(/,/g, " ");
}
function updateClock() {
  const _0x1183ed = new Date();
  $("clk").textContent = p2(_0x1183ed.getHours()) + ":" + p2(_0x1183ed.getMinutes()) + ":" + p2(_0x1183ed.getSeconds());
  $("dt").textContent = _0x1183ed.toLocaleDateString(LOCALE[lang], {
    weekday: "short",
    day: "numeric",
    month: "long"
  });
}
setInterval(updateClock, 1000);
let tab = "in";
let mode = "in";
let wantTab = "w";
const TABS = ["in", "out", "w", "m", "b", "pe", "pr"];
const ADMIN = ["w", "m", "b", "d", "x", "q", "g"];
const BOSS = ["b"];
const TYPE = {
  in: "in",
  out: "out",
  pe: "pout",
  pr: "pin"
};
function allowed(_0x286365) {
  return !!session && (BOSS.indexOf(_0x286365) < 0 || session.role === "boss");
}
function canAddRh(_0x728b33) {
  return _0x728b33 === "boss" || _0x728b33 === "admin";
}
function canEditRh(_0x353fd2) {
  return _0x353fd2 === "boss";
}
function ownerPanelAllowed(_0x1884c1, _0x517cec) {
  return !_0x1884c1 && _0x517cec === "boss";
}
function placeOwnerPanel(_0x501d4b) {
  const _0x40a9d3 = _0x501d4b === "b" && ownerPanelAllowed(HOTEL, session && session.role);
  const _0x29f933 = $("cardZ");
  const _0x98f860 = $("ownerAdminSlot");
  _0x98f860.hidden = !_0x40a9d3;
  _0x29f933.classList.toggle("card", !_0x40a9d3);
  if (_0x40a9d3) {
    _0x98f860.appendChild(_0x29f933);
    _0x29f933.hidden = false;
    $("zForm").hidden = false;
    if (mses) {
      masterLoad();
    }
  } else if (_0x29f933.parentElement === _0x98f860) {
    document.querySelector(".wrap").appendChild(_0x29f933);
  }
}
function setMode() {
  $("pTitle").textContent = t(mode + "_title");
  const _0x2fb24f = $("goBtn");
  _0x2fb24f.textContent = t("btn_" + mode);
  _0x2fb24f.className = mode === "in" || mode === "pr" ? "bin" : "bout";
  $("pcode").hidden = mode !== "pe";
  $("ppGo").textContent = t("btn_" + mode);
  $("ppGo").className = _0x2fb24f.className;
  $("reqBtn").hidden = mode !== "pe";
  $("loginTtl").textContent = t(BOSS.indexOf(wantTab) >= 0 ? "boss_title" : "login_title");
  $("adminPin").placeholder = t(BOSS.indexOf(wantTab) >= 0 ? "boss_ph" : "login_ph");
}
function showTab(_0x5cbeb1) {
  tab = _0x5cbeb1;
  $("cardZ").hidden = true;
  $("cardV").hidden = true;
  TABS.forEach(_0x49f877 => $("tab_" + _0x49f877).classList.toggle("on", _0x49f877 === _0x5cbeb1));
  document.querySelectorAll("#side [data-go]").forEach(_0x1011df => _0x1011df.classList.toggle("on", _0x1011df.dataset.go === _0x5cbeb1));
  closeSide();
  const _0x1fbc0b = ADMIN.indexOf(_0x5cbeb1) >= 0;
  if (_0x1fbc0b) {
    wantTab = _0x5cbeb1;
  }
  const _0x50dc4e = _0x1fbc0b && allowed(_0x5cbeb1);
  document.body.classList.toggle("wide", _0x50dc4e);
  $("cardP").hidden = _0x1fbc0b;
  $("cardL").hidden = !_0x1fbc0b || !!_0x50dc4e;
  ADMIN.forEach(_0x2833db => {
    $("card" + _0x2833db.toUpperCase()).hidden = _0x5cbeb1 !== _0x2833db || !_0x50dc4e;
  });
  placeOwnerPanel(_0x5cbeb1);
  closeEmpForm();
  if (!_0x1fbc0b) {
    mode = _0x5cbeb1;
    setMode();
    $("msg").style.display = "none";
    $("code").value = "";
    $("pcode").value = "";
  } else if (!_0x50dc4e) {
    setMode();
    $("adminPin").value = "";
    $("adminPin").focus();
  } else {
    renderWorkers();
    renderManager();
    if (_0x5cbeb1 === "b") {
      fillSettings();
    }
    if (_0x5cbeb1 === "g") {
      fillGps(true);
    }
    loadData(true);
  }
}
let logBusy = false;
async function loginAdmin() {
  const _0x13eb9b = $("adminPin").value.trim();
  $("adminPin").value = "";
  if (!_0x13eb9b || logBusy) {
    return;
  }
  logBusy = true;
  const _0x1590dd = await api("login", {
    code: _0x13eb9b
  });
  logBusy = false;
  if (!_0x1590dd.ok) {
    toast(errText(_0x1590dd));
    return;
  }
  if (BOSS.indexOf(wantTab) >= 0 && _0x1590dd.role !== "boss") {
    toast(t("login_bad"));
    return;
  }
  session = {
    code: _0x13eb9b,
    role: _0x1590dd.role,
    name: _0x1590dd.name
  };
  toast(t("hello", {
    n: _0x1590dd.name
  }));
  showTab(wantTab);
}
function keyToggle() {
  const _0x3843bf = $("keyBox");
  _0x3843bf.hidden = !_0x3843bf.hidden;
  if (!_0x3843bf.hidden) {
    $("keyToken").focus();
  }
}
async function keyLogin() {
  const _0x38339b = $("keyToken").value.trim();
  const _0xe59fc0 = $("keyChat").value.trim();
  if (_0x38339b.length < 20 || !_0xe59fc0) {
    toast(t("k_bad"));
    return;
  }
  if (logBusy) {
    return;
  }
  logBusy = true;
  const _0x496d8e = await api("keyLogin", {
    token: _0x38339b,
    chat: _0xe59fc0
  });
  logBusy = false;
  $("keyToken").value = "";
  $("keyChat").value = "";
  if (!_0x496d8e.ok) {
    toast(errText(_0x496d8e));
    return;
  }
  $("keyBox").hidden = true;
  session = {
    code: _0x496d8e.code,
    role: _0x496d8e.role,
    name: _0x496d8e.name
  };
  toast(t("hello", {
    n: _0x496d8e.name
  }));
  showTab(wantTab);
}
function openSide() {
  $("side").classList.add("on");
  $("side").setAttribute("aria-hidden", "false");
  $("sideBg").hidden = false;
}
function closeSide() {
  $("side").classList.remove("on");
  $("side").setAttribute("aria-hidden", "true");
  $("sideBg").hidden = true;
}
function logoutAdmin() {
  gsMsg("");
  session = null;
  mses = null;
  mHotels = [];
  mLast = null;
  $("zBody").hidden = true;
  $("zLogin").hidden = false;
  zShowMade();
  employees = [];
  admins = [];
  records = [];
  advances = [];
  closeAdv();
  todayRecs = [];
  permits = [];
  ops = [];
  tg = null;
  hotel = null;
  gev = [];
  late = [];
  casts = [];
  visitors = [];
  secCode = "";
  $("xNew").innerHTML = "";
  closeEmpForm();
  showTab("in");
}
let toastT;
function toast(_0x192f15) {
  const _0x239acf = $("toast");
  _0x239acf.textContent = _0x192f15;
  _0x239acf.style.display = "block";
  clearTimeout(toastT);
  toastT = setTimeout(() => {
    _0x239acf.style.display = "none";
  }, 3000);
}
function showMsg(_0x3010bf, _0x398ff8) {
  const _0x4fa66a = $("msg");
  _0x4fa66a.className = _0x398ff8 || "";
  _0x4fa66a.innerHTML = _0x3010bf;
  _0x4fa66a.style.display = "block";
}
function beep() {
  try {
    const _0x33c151 = window.AudioContext || window.webkitAudioContext;
    if (!_0x33c151) {
      return;
    }
    const _0xa51dd0 = new _0x33c151();
    const _0x54fc2d = _0xa51dd0.createOscillator();
    const _0xcc3fc4 = _0xa51dd0.createGain();
    _0x54fc2d.connect(_0xcc3fc4);
    _0xcc3fc4.connect(_0xa51dd0.destination);
    _0x54fc2d.type = "triangle";
    _0x54fc2d.frequency.setValueAtTime(523.25, _0xa51dd0.currentTime);
    _0x54fc2d.frequency.setValueAtTime(783.99, _0xa51dd0.currentTime + 0.12);
    _0xcc3fc4.gain.setValueAtTime(0.14, _0xa51dd0.currentTime);
    _0xcc3fc4.gain.exponentialRampToValueAtTime(0.001, _0xa51dd0.currentTime + 0.38);
    _0x54fc2d.start();
    _0x54fc2d.stop(_0xa51dd0.currentTime + 0.4);
    setTimeout(() => {
      try {
        _0xa51dd0.close();
      } catch (_0x6c6a83) {}
    }, 700);
  } catch (_0x23ab7c) {}
}
let camStream = null;
let camResolve = null;
function camSecure() {
  return location.protocol === "https:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
}
function camCan() {
  return !!navigator.mediaDevices && !!navigator.mediaDevices.getUserMedia;
}
function camMsg(_0x415159) {
  const _0x48f87c = _0x415159 && _0x415159.name || "";
  if (_0x48f87c === "Insecure") {
    return t("cam_insecure");
  }
  if (_0x48f87c === "NotAllowedError" || _0x48f87c === "SecurityError" || _0x48f87c === "PermissionDeniedError") {
    return t("cam_denied");
  }
  if (_0x48f87c === "NotFoundError" || _0x48f87c === "DevicesNotFoundError" || _0x48f87c === "OverconstrainedError") {
    return t("cam_notfound");
  }
  if (_0x48f87c === "NotReadableError" || _0x48f87c === "TrackStartError" || _0x48f87c === "AbortError") {
    return t("cam_busy");
  }
  if (_0x48f87c === "PlayBlocked") {
    return t("cam_play");
  }
  return t("cam_err");
}
function stopCam() {
  if (camStream) {
    camStream.getTracks().forEach(_0x38a4f8 => _0x38a4f8.stop());
    camStream = null;
  }
  const _0x5bbd29 = $("video");
  try {
    _0x5bbd29.pause();
    _0x5bbd29.srcObject = null;
  } catch (_0x32dab8) {}
}
async function getCam() {
  if (!camCan()) {
    throw {
      name: camSecure() ? "NotFoundError" : "Insecure"
    };
  }
  stopCam();
  const _0x2604e6 = [{
    video: {
      facingMode: "user",
      width: {
        ideal: 1280
      },
      height: {
        ideal: 720
      }
    },
    audio: false
  }, {
    video: {
      facingMode: "user"
    },
    audio: false
  }, {
    video: true,
    audio: false
  }];
  let _0xf35591 = null;
  let _0x215eaf = null;
  for (const _0x51948b of _0x2604e6) {
    try {
      _0x215eaf = await navigator.mediaDevices.getUserMedia(_0x51948b);
      break;
    } catch (_0x41b8fc) {
      _0xf35591 = _0x41b8fc;
      if (_0x41b8fc && (_0x41b8fc.name === "NotAllowedError" || _0x41b8fc.name === "SecurityError")) {
        break;
      }
    }
  }
  if (!_0x215eaf) {
    throw _0xf35591 || {
      name: "Error"
    };
  }
  camStream = _0x215eaf;
  const _0x1161db = $("video");
  _0x1161db.muted = true;
  _0x1161db.autoplay = true;
  _0x1161db.playsInline = true;
  _0x1161db.setAttribute("muted", "");
  _0x1161db.setAttribute("autoplay", "");
  _0x1161db.setAttribute("playsinline", "");
  _0x1161db.setAttribute("webkit-playsinline", "");
  _0x1161db.srcObject = _0x215eaf;
  try {
    await _0x1161db.play();
  } catch (_0x438c19) {}
  for (let _0x3fa525 = 0; _0x3fa525 < 50 && (!(_0x1161db.videoWidth > 0) || !!_0x1161db.paused); _0x3fa525++) {
    await sleep(100);
  }
  if (!(_0x1161db.videoWidth > 0) || _0x1161db.paused) {
    stopCam();
    throw {
      name: "PlayBlocked"
    };
  }
}
function camOverlay(_0x22d5b5, _0xbfc9aa) {
  $("camBox").classList.add("idle");
  $("camOv").style.display = "";
  $("camTx").textContent = _0x22d5b5;
  $("camTx").className = _0xbfc9aa ? "warn" : "";
  $("camBtn").hidden = !_0xbfc9aa || !camCan();
  $("camSkip").hidden = !_0xbfc9aa;
  $("camCancel").hidden = !_0xbfc9aa;
}
function camAsk(_0x4fee38) {
  $("camBox").classList.remove("scanning");
  camOverlay(_0x4fee38, true);
  return new Promise(_0x4dd0b4 => {
    camResolve = _0x4dd0b4;
  });
}
function camChoice(_0x47acc2) {
  const _0x46bbe9 = camResolve;
  camResolve = null;
  if (_0x46bbe9) {
    _0x46bbe9(_0x47acc2);
  }
}
function closeCam() {
  stopCam();
  $("camModal").hidden = true;
  $("camBox").className = "cam idle";
  $("verifyBadge").classList.remove("show");
  $("verifyPic").hidden = true;
  qiChoice(false);
  $("qrInfo").hidden = true;
  $("camModal").classList.remove("info");
  $("camOv").style.display = "";
  $("scanBar").hidden = true;
  $("faceTx").hidden = true;
  $("faceTx").textContent = t("face_look");
  $("faceSteps").hidden = true;
}
function capturePhoto() {
  const _0x21d5d9 = $("video");
  if (!camStream || !(_0x21d5d9.videoWidth > 0)) {
    return Promise.resolve(null);
  }
  const _0x1ad409 = Math.min(1, 640 / _0x21d5d9.videoWidth);
  const _0x559324 = Math.round(_0x21d5d9.videoWidth * _0x1ad409);
  const _0x3d6d24 = Math.round(_0x21d5d9.videoHeight * _0x1ad409);
  const _0x1f0612 = document.createElement("canvas");
  _0x1f0612.width = _0x559324;
  _0x1f0612.height = _0x3d6d24;
  const _0x2bef4f = _0x1f0612.getContext("2d");
  _0x2bef4f.translate(_0x559324, 0);
  _0x2bef4f.scale(-1, 1);
  _0x2bef4f.drawImage(_0x21d5d9, 0, 0, _0x559324, _0x3d6d24);
  return new Promise(_0x226723 => {
    try {
      _0x1f0612.toBlob(_0x3c1d03 => _0x226723(_0x3c1d03), "image/jpeg", 0.75);
    } catch (_0x5feac7) {
      _0x226723(null);
    }
  });
}
let faceP = null;
function faceLib() {
  if (!faceP) {
    faceP = new Promise((_0x41257b, _0x3c30fb) => {
      if (window.PTFace) {
        _0x41257b();
        return;
      }
      const _0xcae824 = document.createElement("script");
      _0xcae824.src = "face.js?v=" + APP_VERSION;
      _0xcae824.onload = () => _0x41257b();
      _0xcae824.onerror = () => _0x3c30fb(new Error("face"));
      document.head.appendChild(_0xcae824);
    }).then(() => window.PTFace.load()).catch(_0x28f53 => {
      faceP = null;
      throw _0x28f53;
    });
  }
  return faceP;
}
async function faceOf(_0xdd2f16) {
  try {
    await faceLib();
    return await window.PTFace.desc(_0xdd2f16);
  } catch (_0x20cc77) {
    return null;
  }
}
async function faceScan(_0x558313) {
  const _0x49c46c = Date.now() + _0x558313;
  const _0x285837 = $("video");
  while (Date.now() < _0x49c46c && camStream) {
    const _0x1287bf = _0x285837.videoWidth > 0 ? await faceOf(_0x285837) : null;
    if (_0x1287bf) {
      return _0x1287bf;
    }
    await sleep(250);
  }
  return null;
}
function faceOfUrl(_0x350f6c) {
  return loadImg(_0x350f6c).then(_0x1e8e7e => _0x1e8e7e ? faceOf(_0x1e8e7e) : null);
}
const faceTried = {};
let faceFill = false;
async function faceBackfill() {
  if (faceFill || !session) {
    return;
  }
  faceFill = true;
  try {
    for (const _0x58e101 of employees.concat(admins)) {
      const _0x33cda4 = _0x58e101.av && avCache[_0x58e101.av];
      if (!session || _0x58e101.face || !_0x33cda4 || _0x33cda4 === "wait" || faceTried[_0x58e101.id]) {
        continue;
      }
      faceTried[_0x58e101.id] = 1;
      const _0x245c40 = await faceOfUrl(_0x33cda4);
      if (_0x245c40 && session) {
        const _0x59de0d = await api("face", {
          code: session.code,
          id: _0x58e101.id,
          face: _0x245c40
        });
        if (_0x59de0d.ok) {
          _0x58e101.face = true;
        }
      }
    }
  } finally {
    faceFill = false;
  }
  renderWorkers();
  renderManager();
}
let busy = false;
function findEmp(_0x36a894) {
  return employees.concat(admins).find(_0x53f1db => String(_0x53f1db.id) === String(_0x36a894));
}
function fmtMin(_0x5e3584) {
  const _0x5714e1 = Math.max(0, Math.round(Number(_0x5e3584) || 0));
  if (_0x5714e1 < 60) {
    return _0x5714e1 + "m";
  } else {
    return Math.floor(_0x5714e1 / 60) + "h " + p2(_0x5714e1 % 60) + "m";
  }
}
function fmtDur(_0x429f4c) {
  return fmtMin(_0x429f4c / 60000);
}
function statusText(_0x50d9ee) {
  if (_0x50d9ee.type === "out") {
    return t(_0x50d9ee.cls === "auto" ? "st_auto" : "st_out");
  }
  if (_0x50d9ee.type === "pout") {
    return t("st_pout");
  }
  if (_0x50d9ee.type === "pin") {
    return t("st_pin") + (_0x50d9ee.diff != null ? " · " + fmtMin(_0x50d9ee.diff) : "");
  }
  if (_0x50d9ee.cls === "late") {
    return t("st_late", {
      m: fmtMin(_0x50d9ee.diff)
    });
  }
  if (_0x50d9ee.cls === "early") {
    return t("st_early", {
      m: fmtMin(_0x50d9ee.diff)
    });
  }
  if (_0x50d9ee.cls === "ok" && _0x50d9ee.diff != null) {
    return t("st_ok");
  }
  return t("st_present");
}
function blobUrl(_0x2a6a35) {
  return new Promise(_0x51ce9d => {
    const _0x371a0d = new FileReader();
    _0x371a0d.onload = () => _0x51ce9d(String(_0x371a0d.result));
    _0x371a0d.onerror = () => _0x51ce9d(null);
    _0x371a0d.readAsDataURL(_0x2a6a35);
  });
}
function typedIdent() {
  const _0x222e1a = Number($("code").value.trim().replace(/\D/g, ""));
  if (_0x222e1a) {
    return {
      num: _0x222e1a
    };
  } else {
    return null;
  }
}
function pcodeOk() {
  if (mode !== "pe" || /^\d{6}$/.test($("pcode").value.trim())) {
    return true;
  }
  showMsg(esc(t("err_pcode")), "err");
  return false;
}
async function pointer() {
  if (busy) {
    return;
  }
  const _0x243003 = typedIdent();
  if (!_0x243003) {
    showMsg(t("err_code"), "err");
    return;
  }
  if (!pcodeOk()) {
    return;
  }
  busy = true;
  try {
    await runPoint(mode, _0x243003, false);
  } catch (_0x25682f) {
    closeCam();
  } finally {
    busy = false;
  }
}
function ppToggle() {
  const _0x5a4c24 = $("ppBox");
  _0x5a4c24.hidden = !_0x5a4c24.hidden;
  if (!_0x5a4c24.hidden) {
    $("ppName").focus();
  }
}
async function pointerPhone() {
  if (busy) {
    return;
  }
  const _0x1940f0 = $("ppName").value.trim();
  const _0x2d63ac = $("ppPhone").value.replace(/[^0-9+ ()-]/g, "").trim();
  if (_0x1940f0.length < 2 || _0x2d63ac.replace(/\D/g, "").length < 8) {
    showMsg(t("err_phone"), "err");
    return;
  }
  if (!pcodeOk()) {
    return;
  }
  busy = true;
  $("ppName").value = "";
  $("ppPhone").value = "";
  try {
    await runPoint(mode, {
      phone: _0x2d63ac,
      pname: _0x1940f0
    }, false);
  } catch (_0x3cba5d) {
    closeCam();
  } finally {
    busy = false;
  }
}
async function askPermit() {
  const _0x12700a = typedIdent();
  if (!_0x12700a) {
    showMsg(t("err_code"), "err");
    return;
  }
  if (busy) {
    return;
  }
  busy = true;
  const _0x1210cc = await api("reqPermit", _0x12700a);
  busy = false;
  if (!_0x1210cc.ok) {
    showMsg(esc(errText(_0x1210cc)), "err");
    return;
  }
  $("code").value = "";
  showMsg("<b>" + esc(_0x1210cc.name) + "</b><br>" + esc(t("req_ok")), "");
}
let scanStop = false;
function scanCancel() {
  scanStop = true;
}
async function readQR() {
  const _0x36336b = $("video");
  const _0x5fddb9 = document.createElement("canvas");
  const _0x211186 = _0x5fddb9.getContext("2d", {
    willReadFrequently: true
  });
  let _0x13671a = null;
  try {
    if (window.BarcodeDetector) {
      _0x13671a = new window.BarcodeDetector({
        formats: ["qr_code"]
      });
    }
  } catch (_0x393968) {}
  const _0x1ed356 = Date.now() + 45000;
  while (!scanStop && Date.now() < _0x1ed356) {
    if (_0x36336b.videoWidth > 0) {
      const _0x57501c = Math.min(1, 720 / _0x36336b.videoWidth);
      _0x5fddb9.width = Math.round(_0x36336b.videoWidth * _0x57501c);
      _0x5fddb9.height = Math.round(_0x36336b.videoHeight * _0x57501c);
      _0x211186.drawImage(_0x36336b, 0, 0, _0x5fddb9.width, _0x5fddb9.height);
      let _0x42118b = "";
      if (_0x13671a) {
        try {
          const _0x4d9924 = await _0x13671a.detect(_0x5fddb9);
          if (_0x4d9924[0]) {
            _0x42118b = _0x4d9924[0].rawValue;
          }
        } catch (_0x48b36a) {
          _0x13671a = null;
        }
      }
      if (!_0x42118b && window.jsQR) {
        const _0x17f7c2 = _0x211186.getImageData(0, 0, _0x5fddb9.width, _0x5fddb9.height);
        const _0x279fe9 = window.jsQR(_0x17f7c2.data, _0x17f7c2.width, _0x17f7c2.height);
        if (_0x279fe9) {
          _0x42118b = _0x279fe9.data;
        }
      }
      const _0x498d4f = /^PT:([a-f0-9]{32})$/.exec(_0x42118b || "");
      if (_0x498d4f) {
        return _0x498d4f[1];
      }
    }
    await sleep(150);
  }
  return null;
}
async function scanQR() {
  if (busy || !pcodeOk()) {
    return;
  }
  busy = true;
  scanStop = false;
  $("msg").style.display = "none";
  try {
    $("verifyBadge").classList.remove("show");
    $("camBox").className = "cam idle scanning";
    camOverlay(t("cam_wait"), false);
    $("camModal").hidden = false;
    try {
      if (!camSecure()) {
        throw {
          name: "Insecure"
        };
      }
      await getCam();
    } catch (_0x570292) {
      closeCam();
      showMsg(esc(camMsg(_0x570292)), "err");
      return;
    }
    $("camBox").classList.remove("idle");
    $("scanBar").hidden = false;
    const _0x54cbad = await readQR();
    $("scanBar").hidden = true;
    if (!_0x54cbad) {
      closeCam();
      if (!scanStop) {
        showMsg(esc(t("qr_fail")), "err");
      }
      return;
    }
    await runPoint(mode, {
      qr: _0x54cbad
    }, true);
  } catch (_0x4489f9) {
    closeCam();
  } finally {
    busy = false;
  }
}
async function faceIn() {
  if (busy || !pcodeOk()) {
    return;
  }
  busy = true;
  scanStop = false;
  $("msg").style.display = "none";
  try {
    $("verifyBadge").classList.remove("show");
    $("camBox").className = "cam idle scanning";
    camOverlay(t("cam_wait"), false);
    $("camModal").hidden = false;
    faceLib().catch(() => {});
    try {
      if (!camSecure()) {
        throw {
          name: "Insecure"
        };
      }
      await getCam();
    } catch (_0x18ae56) {
      closeCam();
      showMsg(esc(camMsg(_0x18ae56)) + "<br>" + esc(t("face_fallback")), "err");
      return;
    }
    $("camBox").classList.remove("idle");
    $("faceTx").hidden = false;
    const _0x42e691 = await faceScan(12000);
    $("faceTx").hidden = true;
    if (!_0x42e691) {
      closeCam();
      showMsg(esc(t("err_noface")) + "<br>" + esc(t("face_fallback")), "err");
      return;
    }
    await runPoint(mode, {}, true, _0x42e691);
  } catch (_0x8d37d8) {
    closeCam();
  } finally {
    busy = false;
  }
}
let formFaces = null;
function regDots(_0x26a967) {
  $("faceSteps").querySelectorAll("span").forEach((_0x23e036, _0x2c8f58) => {
    _0x23e036.className = _0x2c8f58 < _0x26a967 ? "on" : "";
    _0x23e036.textContent = _0x2c8f58 < _0x26a967 ? "✓" : String(_0x2c8f58 + 1);
  });
}
async function regFace() {
  if (busy) {
    return;
  }
  busy = true;
  scanStop = false;
  const _0x1421fa = [];
  let _0x23516c = null;
  try {
    $("verifyBadge").classList.remove("show");
    $("camBox").className = "cam idle scanning";
    camOverlay(t("cam_wait"), false);
    $("camModal").hidden = false;
    regDots(0);
    try {
      if (!camSecure()) {
        throw {
          name: "Insecure"
        };
      }
      await getCam();
    } catch (_0x253c29) {
      closeCam();
      toast(camMsg(_0x253c29));
      return;
    }
    await faceLib();
    $("camBox").classList.remove("idle");
    $("faceSteps").hidden = false;
    $("faceTx").hidden = false;
    const _0x4052a8 = $("video");
    for (let _0x1904b2 = 0; _0x1904b2 < 3 && !scanStop; _0x1904b2++) {
      $("faceTx").textContent = t("fr" + (_0x1904b2 + 1));
      const _0x4f4db2 = Date.now();
      let _0x2b247a = null;
      while (!scanStop && camStream && Date.now() - _0x4f4db2 < 20000) {
        let _0x33daa2 = null;
        try {
          _0x33daa2 = _0x4052a8.videoWidth > 0 ? await window.PTFace.full(_0x4052a8) : null;
        } catch (_0x2ae4ef) {}
        if (_0x33daa2 && ((_0x1904b2 === 0 ? Math.abs(_0x33daa2.yaw) < 0.1 : _0x1904b2 === 1 ? _0x33daa2.yaw < -0.12 : _0x33daa2.yaw > 0.12) || Date.now() - _0x4f4db2 > 9000)) {
          _0x2b247a = _0x33daa2.d;
          break;
        }
        await sleep(200);
      }
      if (!_0x2b247a) {
        break;
      }
      if (_0x1904b2 === 0) {
        _0x23516c = await capturePhoto();
      }
      _0x1421fa.push(_0x2b247a);
      regDots(_0x1904b2 + 1);
      beep();
      await sleep(600);
    }
    closeCam();
    if (_0x1421fa.length < 3 || !$("eFace")) {
      if (!scanStop) {
        toast(t("fr_fail"));
      }
      return;
    }
    formFaces = _0x1421fa;
    $("eFace").textContent = t("fr_done");
    const _0x253eaa = findEmp($("eOld").value);
    if (_0x23516c && !formPic && (!_0x253eaa || !_0x253eaa.av)) {
      const _0x33847a = await loadImg(await blobUrl(_0x23516c));
      if (_0x33847a) {
        const _0x3f304d = Math.min(_0x33847a.width, _0x33847a.height);
        const _0x1338d3 = document.createElement("canvas");
        _0x1338d3.width = 256;
        _0x1338d3.height = 256;
        _0x1338d3.getContext("2d").drawImage(_0x33847a, (_0x33847a.width - _0x3f304d) / 2, (_0x33847a.height - _0x3f304d) / 2, _0x3f304d, _0x3f304d, 0, 0, 256, 256);
        formPic = _0x1338d3.toDataURL("image/jpeg", 0.82);
        if ($("ePrev")) {
          $("ePrev").innerHTML = "<span class=\"av\"><img alt=\"\" src=\"" + formPic + "\"></span>";
        }
      }
    }
  } catch (_0x57e250) {
    closeCam();
    toast(t("fr_fail"));
  } finally {
    busy = false;
  }
}
let qiResolve = null;
function qiChoice(_0x3c7905) {
  const _0x35e2e9 = qiResolve;
  qiResolve = null;
  if (_0x35e2e9) {
    _0x35e2e9(_0x3c7905);
  }
}
function qrInfoAsk(_0x47442c, _0x4aa2c2) {
  const _0x5374e = $("qiPic");
  _0x5374e.hidden = true;
  _0x5374e.removeAttribute("src");
  if (_0x47442c.av) {
    _0x5374e.onload = () => {
      _0x5374e.hidden = false;
    };
    _0x5374e.src = _0x47442c.av;
  }
  $("qiName").textContent = _0x47442c.name;
  const _0x17b0c3 = $("qiGeo");
  _0x17b0c3.hidden = !_0x47442c.geo;
  _0x17b0c3.className = "small";
  _0x17b0c3.textContent = _0x47442c.geo ? t("geo_wait") : "";
  $("qiOk").textContent = t("qi_ok") + " — " + t("tab_" + _0x4aa2c2);
  $("camModal").classList.add("info");
  $("camModal").hidden = false;
  $("qrInfo").hidden = false;
  return new Promise(_0x2f1a02 => {
    qiResolve = _0x2f1a02;
    setTimeout(() => {
      if (qiResolve === _0x2f1a02) {
        qiChoice(false);
      }
    }, 60000);
  }).then(_0x2a83c8 => {
    $("qrInfo").hidden = true;
    $("camModal").classList.remove("info");
    return _0x2a83c8;
  });
}
async function runPoint(_0x146f7f, _0x1c2e28, _0x35585d, _0x4a0837) {
  const _0x71c40d = _0x146f7f === "pe" ? $("pcode").value.trim() : "";
  $("msg").style.display = "none";
  $("code").blur();
  const _0x305474 = Object.assign({
    date: today(),
    mode: TYPE[_0x146f7f],
    nowHm: nowStamp().slice(11)
  }, _0x1c2e28);
  if (_0x71c40d) {
    _0x305474.pcode = _0x71c40d;
  }
  if (_0x4a0837) {
    _0x305474.face = _0x4a0837;
  }
  let _0x5ee430 = await api("who", _0x305474);
  let ptOff = false;
  if (!_0x5ee430.ok && _0x5ee430.err === "net") {
    ptOff = true;
    _0x5ee430 = ptOffWho(_0x1c2e28);
  } else if (_0x5ee430.ok) {
    ptWhoKeep(_0x1c2e28, _0x5ee430);
  }
  if (!_0x5ee430.ok) {
    closeCam();
    showMsg(esc(errText(_0x5ee430)), "err");
    return;
  }
  const _0x1e3275 = {
    name: _0x5ee430.name,
    start: _0x5ee430.start
  };
  const _0x40d210 = _0x5ee430.geo ? getGeo(9000) : Promise.resolve(null);
  const _0x3f6aa7 = $("verifyPic");
  _0x3f6aa7.hidden = true;
  _0x3f6aa7.removeAttribute("src");
  if (_0x5ee430.av) {
    _0x3f6aa7.onload = () => {
      _0x3f6aa7.hidden = false;
    };
    _0x3f6aa7.src = _0x5ee430.av;
  }
  $("verifyJob").textContent = (_0x5ee430.job || "") + (_0x5ee430.num ? (_0x5ee430.job ? " · " : "") + "N° " + _0x5ee430.num : "");
  const _0xfc7567 = !!_0x5ee430.face;
  if (_0xfc7567) {
    faceLib().catch(() => {});
  }
  if (_0x5ee430.card && _0x1c2e28.qr) {
    _0x40d210.then(async _0x3f2b4b => {
      const _0x542fad = $("qiGeo");
      const _0x35f97a = new Date();
      if (!_0x3f2b4b) {
        if (_0x5ee430.geo) {
          _0x542fad.textContent = t("g_nopos");
          _0x542fad.className = "small warn";
        }
        return;
      }
      const _0x3f53c4 = await api("track", {
        qr: _0x1c2e28.qr,
        geo: _0x3f2b4b,
        scan: true,
        time: p2(_0x35f97a.getHours()) + ":" + p2(_0x35f97a.getMinutes()),
        date: today()
      });
      if (!_0x3f53c4.ok) {
        _0x542fad.hidden = true;
        return;
      }
      _0x542fad.textContent = _0x3f53c4.state === "inside" ? t("qs_in") : _0x3f53c4.state === "outside" ? t("qs_out", {
        d: fmtM(_0x3f53c4.dist)
      }) : t("geo_unc");
      _0x542fad.className = "small " + (_0x3f53c4.state === "inside" ? "good" : "warn");
    });
    if (!(await qrInfoAsk(_0x5ee430, _0x146f7f))) {
      closeCam();
      return;
    }
  }
  let _0x3b42e6 = _0x35585d && !!camStream;
  if (!_0x35585d) {
    $("verifyBadge").classList.remove("show");
    $("camBox").className = "cam idle scanning";
    camOverlay(t("cam_wait"), false);
    $("camModal").hidden = false;
    let _0x3f9227 = null;
    if (!camSecure()) {
      _0x3f9227 = {
        name: "Insecure"
      };
    } else {
      try {
        await getCam();
        _0x3b42e6 = true;
      } catch (_0x209477) {
        _0x3f9227 = _0x209477;
      }
    }
    while (!_0x3b42e6) {
      const _0x572cb4 = await camAsk(camMsg(_0x3f9227));
      if (_0x572cb4 === "cancel") {
        closeCam();
        return;
      }
      if (_0x572cb4 === "skip") {
        if (_0xfc7567) {
          closeCam();
          showMsg(esc(t("err_noface")), "err");
          return;
        }
        break;
      }
      $("camBox").classList.add("scanning");
      camOverlay(t("cam_wait"), false);
      try {
        await getCam();
        _0x3b42e6 = true;
      } catch (_0x4b8655) {
        _0x3f9227 = _0x4b8655;
      }
    }
  }
  let _0x16180b = null;
  let _0x14dbae = _0x4a0837 || null;
  if (_0x3b42e6) {
    $("camBox").classList.remove("idle");
    if (!_0x4a0837) {
      await sleep(700);
    }
    if (_0xfc7567 && !_0x14dbae) {
      $("camOv").style.display = "none";
      $("faceTx").hidden = false;
      _0x14dbae = await faceScan(12000);
      $("faceTx").hidden = true;
      if (!_0x14dbae) {
        closeCam();
        showMsg(esc(t("err_noface")), "err");
        return;
      }
    }
    _0x16180b = await capturePhoto();
  }
  const _0x5f47d6 = new Date();
  const _0x3a1b06 = p2(_0x5f47d6.getHours()) + ":" + p2(_0x5f47d6.getMinutes());
  const _0x3383a = p2(_0x5f47d6.getDate()) + "/" + p2(_0x5f47d6.getMonth() + 1) + "/" + _0x5f47d6.getFullYear();
  const _0x121339 = Object.assign({
    type: TYPE[_0x146f7f],
    time: _0x3a1b06,
    date: _0x3383a,
    ts: _0x5f47d6.getTime()
  }, _0x1c2e28);
  if (_0x71c40d) {
    _0x121339.pcode = _0x71c40d;
  }
  if (_0x14dbae) {
    _0x121339.face = _0x14dbae;
  }
  let _0x22afa5 = "";
  if (_0x146f7f === "in") {
    const _0xcccf9c = mins(_0x1e3275.start);
    if (_0xcccf9c != null) {
      let _0x318d7a = ((_0x5f47d6.getHours() * 60 + _0x5f47d6.getMinutes() - _0xcccf9c) % 1440 + 1440) % 1440;
      if (_0x318d7a > 720) {
        _0x318d7a -= 1440;
      }
      _0x121339.cls = _0x318d7a >= 1 ? "late" : _0x318d7a < -5 ? "early" : "ok";
      _0x121339.diff = Math.abs(_0x318d7a);
    }
  } else if (_0x146f7f === "out" && _0x5ee430.lastIn) {
    _0x22afa5 = t("worked", {
      h: fmtDur(_0x121339.ts - _0x5ee430.lastIn)
    });
  }
  const _0x556ff5 = statusText(_0x121339);
  const _0x5c235e = _0x16180b ? await blobUrl(_0x16180b) : null;
  if (_0x5c235e) {
    _0x121339.photo = _0x5c235e;
  }
  if (_0x146f7f === "in" || _0x146f7f === "out") {
    _0x121339.caption = t(_0x146f7f === "in" ? "tg_in" : "tg_out", {
      n: _0x1e3275.name
    }) + "\n📅 " + _0x3383a + "  ⏰ " + _0x3a1b06 + (_0x146f7f === "in" && _0x121339.cls ? "\n" + (_0x121339.cls === "late" ? "⚠️ " : "") + _0x556ff5 : "") + (_0x22afa5 ? "\n" + _0x22afa5 : "") + (_0x5c235e ? "" : "\n" + t("tg_nophoto"));
  }
  if (_0x121339.caption) {
    _0x121339.caption = ptCaption(_0x146f7f, _0x121339, _0x5ee430, _0x121339.caption);
  }
  const _0x16da3f = await _0x40d210;
  if (_0x16da3f) {
    _0x121339.geo = _0x16da3f;
  }
  let _0x268556 = ptOff ? {
    ok: false,
    err: "net"
  } : await api("punch", _0x121339);
  let ptQueued = false;
  if (!_0x268556.ok && _0x268556.err === "net") {
    ptQueued = await ptQueueAdd(_0x121339);
    if (ptQueued) {
      _0x268556 = {
        ok: true
      };
    }
  }
  if (!_0x268556.ok) {
    closeCam();
    showMsg(esc(errText(_0x268556)), "err");
    return;
  }
  $("camOv").style.display = "none";
  $("camBox").classList.remove("scanning");
  $("camBox").classList.add("verified");
  $("camFlash").classList.add("flash");
  setTimeout(() => $("camFlash").classList.remove("flash"), 120);
  $("verifyName").textContent = _0xfc7567 ? t("face_hi", {
    n: _0x1e3275.name
  }) : _0x1e3275.name;
  $("verifyBadge").classList.add("show");
  beep();
  await sleep(2000);
  closeCam();
  if (_0x146f7f === "pr" && _0x268556.dur != null) {
    _0x22afa5 = t("away", {
      h: fmtMin(_0x268556.dur)
    });
  }
  if (_0x146f7f === "out" && _0x268556.ot >= 15) {
    _0x22afa5 += (_0x22afa5 ? " · " : "") + t("ot_lbl", {
      h: fmtMin(_0x268556.ot)
    });
  }
  $("code").value = "";
  $("pcode").value = "";
  showMsg((_0x5ee430.av ? "<img class=\"msgPic\" alt=\"\" src=\"" + esc(_0x5ee430.av) + "\" onerror=\"this.remove()\">" : "") + "<b>" + esc(_0xfc7567 && _0x146f7f === "in" ? t("face_hi", {
    n: _0x1e3275.name
  }) : t("msg_" + _0x146f7f, {
    n: _0x1e3275.name
  })) + "</b><br>" + (_0x4a0837 && _0x5ee430.num ? "N° " + esc(_0x5ee430.num) + "<br>" : "") + (_0xfc7567 ? esc(t("face_ok")) + "<br>" : "") + esc(t("msg_" + _0x146f7f + "2")) + "<br>📅 " + _0x3383a + " · ⏰ " + _0x3a1b06 + (_0x146f7f === "in" && _0x121339.cls ? "<br>" + esc(_0x556ff5) : "") + (_0x22afa5 ? "<br>" + esc(_0x22afa5) : ""), _0x146f7f === "out" || _0x146f7f === "pe" ? "out" : _0x121339.cls === "late" ? "late" : "");
  if (ptQueued) {
    ptOffNote();
  }
}
let rhCode = "";
function fillSettings() {
  $("botToken").value = tg ? tg.token : "";
  $("chatId").value = tg ? tg.chat : "";
  if (document.activeElement !== $("ctEmail")) {
    $("ctEmail").value = contact.email || "";
  }
  if (document.activeElement !== $("ctWa")) {
    $("ctWa").value = contact.wa ? "+" + contact.wa : "";
  }
}
function waDigits(_0x1dd43b) {
  const _0x184645 = String(_0x1dd43b || "").replace(/[\s().-]/g, "").replace(/^(\+|00)/, "");
  if (/^[1-9]\d{7,14}$/.test(_0x184645)) {
    return _0x184645;
  } else {
    return "";
  }
}
async function saveContacts() {
  const _0x75d984 = $("ctEmail").value.trim();
  const _0x10e975 = $("ctWa").value.trim();
  if (_0x75d984 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(_0x75d984)) {
    toast(t("em_bad"));
    return;
  }
  if (_0x10e975 && !waDigits(_0x10e975)) {
    toast(t("wa_bad"));
    return;
  }
  const _0x3e947b = await api("settings", {
    code: session.code,
    email: _0x75d984,
    wa: _0x10e975
  });
  if (!_0x3e947b.ok) {
    toast(errText(_0x3e947b));
    return;
  }
  toast(t("saved"));
  loadData();
}
async function saveTelegram() {
  const _0x5d944a = await api("settings", {
    code: session.code,
    tgToken: $("botToken").value.trim(),
    tgChat: $("chatId").value.trim()
  });
  if (!_0x5d944a.ok) {
    toast(errText(_0x5d944a));
    return;
  }
  toast(t("saved"));
  loadData();
}
function nowStamp() {
  const _0x1dde0f = new Date();
  return today() + " " + p2(_0x1dde0f.getHours()) + ":" + p2(_0x1dde0f.getMinutes());
}
async function changeCode(_0x3617f0) {
  const _0xbe60fa = _0x3617f0 === "boss" ? ["oldPin", "newPin", "newPin2"] : _0x3617f0 === "rh" ? ["rhOld", "rhPin", "rhPin2"] : ["secOld", "secPin", "secPin2"];
  const _0x4f845c = $(_0xbe60fa[0]).value.trim();
  const _0x470f7d = $(_0xbe60fa[1]).value.trim();
  const _0x411770 = $(_0xbe60fa[2]).value.trim();
  const _0x3e75a1 = _0x3617f0 === "boss" ? session.code : _0x3617f0 === "rh" ? rhCode : secCode;
  if (_0x3e75a1 && !/^\d{1,8}$/.test(_0x4f845c)) {
    toast(t("err_old"));
    return;
  }
  if (_0x3617f0 === "sec" ? !/^(\d{4,8})?$/.test(_0x470f7d) : !/^\d{1,8}$/.test(_0x470f7d)) {
    toast(t(_0x3617f0 === "sec" ? "sec_bad" : "a_err_login"));
    return;
  }
  if (_0x470f7d !== _0x411770) {
    toast(t("err_match"));
    return;
  }
  const _0x2af030 = {
    code: session.code,
    old: _0x3e75a1 ? _0x4f845c : "",
    when: nowStamp()
  };
  _0x2af030[_0x3617f0 === "boss" ? "bossCode" : _0x3617f0 === "rh" ? "rhCode" : "secCode"] = _0x470f7d;
  const _0x2c4451 = await api("settings", _0x2af030);
  if (!_0x2c4451.ok) {
    toast(_0x2c4451.err === "oldcode" ? t("err_old") : _0x3617f0 === "sec" && _0x2c4451.err === "dupcode" ? t("sec_bad") : errText(_0x2c4451));
    return;
  }
  if (_0x3617f0 === "boss") {
    session.code = _0x470f7d;
  } else if (_0x3617f0 === "rh") {
    rhCode = _0x470f7d;
  } else {
    secCode = _0x470f7d;
  }
  _0xbe60fa.forEach(_0x389906 => {
    $(_0x389906).value = "";
  });
  toast(t(_0x3617f0 === "boss" ? "b_code_ok" : _0x3617f0 === "rh" ? "b_rh_ok" : "b_sec_ok"));
}
function changePin() {
  return changeCode("boss");
}
function changeRh() {
  return changeCode("rh");
}
function changeSec() {
  return changeCode("sec");
}
function openVisit() {
  showTab("in");
  tab = "v";
  TABS.forEach(_0x10f8df => $("tab_" + _0x10f8df).classList.remove("on"));
  document.querySelectorAll("#side [data-go]").forEach(_0x9a9d89 => _0x9a9d89.classList.toggle("on", _0x9a9d89.dataset.go === "v"));
  $("cardP").hidden = true;
  $("cardV").hidden = false;
  $("vCompany").focus();
}
async function visitSave(_0x163ab9) {
  const _0x55cbb7 = $("vCompany").value.trim();
  const _0x1e66ab = $("vCode").value.trim();
  if (!_0x55cbb7) {
    toast(t("v_err"));
    return;
  }
  if (!_0x163ab9 && !/^\d{1,8}$/.test(_0x1e66ab)) {
    toast(t("v_err_code"));
    return;
  }
  if (busy) {
    return;
  }
  busy = true;
  const _0x41c6c0 = new Date();
  const _0xfccdce = await api("visit", Object.assign({
    company: _0x55cbb7.slice(0, 80),
    person: $("vPerson").value.trim().slice(0, 80),
    purpose: $("vPurpose").value.trim().slice(0, 160),
    type: $("vType").value,
    time: p2(_0x41c6c0.getHours()) + ":" + p2(_0x41c6c0.getMinutes())
  }, _0x163ab9 ? {
    qr: _0x163ab9
  } : {
    code: _0x1e66ab
  }));
  busy = false;
  $("vCode").value = "";
  if (!_0xfccdce.ok) {
    toast(errText(_0xfccdce));
    return;
  }
  $("vCompany").value = "";
  $("vPerson").value = "";
  $("vPurpose").value = "";
  toast(t("v_ok"));
}
async function visitScan() {
  if (busy) {
    return;
  }
  if (!$("vCompany").value.trim()) {
    toast(t("v_err"));
    return;
  }
  busy = true;
  scanStop = false;
  let _0x57a84e = null;
  try {
    $("verifyBadge").classList.remove("show");
    $("camBox").className = "cam idle scanning";
    camOverlay(t("cam_wait"), false);
    $("camModal").hidden = false;
    try {
      if (!camSecure()) {
        throw {
          name: "Insecure"
        };
      }
      await getCam();
    } catch (_0x5a8e9f) {
      closeCam();
      toast(camMsg(_0x5a8e9f));
      return;
    }
    $("camBox").classList.remove("idle");
    $("scanBar").hidden = false;
    _0x57a84e = await readQR();
    $("scanBar").hidden = true;
    closeCam();
    if (!_0x57a84e && !scanStop) {
      toast(t("qr_fail"));
    }
  } catch (_0x4ee48b) {
    closeCam();
  } finally {
    busy = false;
  }
  if (_0x57a84e) {
    await visitSave(_0x57a84e);
  }
}
function waSet() {
  const _0x5db9ea = $("waLink");
  const _0x207eea = waDigits(waNum);
  _0x5db9ea.hidden = !_0x207eea;
  if (_0x207eea) {
    _0x5db9ea.href = "https://wa.me/" + _0x207eea + "?text=" + encodeURIComponent(t("fg_msg", {
      n: hotelName || "Pinetage",
      l: location.origin + location.pathname + (HOTEL ? "?h=" + HOTEL : "")
    }));
  }
}
function forgotCode() {
  api("forgot");
  toast(t("fg_sent"));
}
function q(_0x41c485) {
  return JSON.stringify(String(_0x41c485)).replace(/"/g, "&quot;");
}
function empRows(_0x207d99) {
  return _0x207d99.map(_0x3bb5a4 => "<div class=\"emp\"><div class=\"who\">" + avatar(_0x3bb5a4) + "<div class=\"emp-info\"><b>" + esc(_0x3bb5a4.name) + "</b><div class=\"small\">" + esc(t("code_lbl", {
    c: _0x3bb5a4.num
  })) + (_0x3bb5a4.kind === "admin" ? " · 🔑 " + esc(t("a_code", {
    c: _0x3bb5a4.login
  })) : "") + " · " + esc(t("per_month", {
    s: money(_0x3bb5a4.salary)
  })) + (_0x3bb5a4.job ? " · " + esc(_0x3bb5a4.job) : "") + (mins(_0x3bb5a4.start) != null || mins(_0x3bb5a4.end) != null ? " · ⏰ <span class=\"ltr\">" + esc((mins(_0x3bb5a4.start) != null ? _0x3bb5a4.start : "") + (mins(_0x3bb5a4.end) != null ? " → " + _0x3bb5a4.end : "")) + "</span>" : "") + (_0x3bb5a4.phone ? " · 📞 <a class=\"ltr\" href=\"tel:" + esc(telOf(_0x3bb5a4.phone)) + "\">" + esc(_0x3bb5a4.phone) + "</a>" : "") + " · " + esc(_0x3bb5a4.face ? "🙂 " + t("face_on") + (_0x3bb5a4.faces > 1 ? " ×" + _0x3bb5a4.faces : "") : "⚠️ " + t("face_off")) + "</div></div></div><div class=\"acts\">" + (_0x3bb5a4.qr ? "<button type=\"button\" class=\"qrMini\" title=\"" + esc(t("q_open", {
    n: _0x3bb5a4.name
  })) + "\" aria-label=\"" + esc(t("q_open", {
    n: _0x3bb5a4.name
  })) + "\" onclick=\"openCard(" + q(_0x3bb5a4.id) + ")\"><img alt=\"\" src=\"" + qrMini(_0x3bb5a4.qr) + "\"></button>" : "") + "<button type=\"button\" class=\"smallBtn\" onclick=\"openEmpForm(" + q(_0x3bb5a4.id) + ")\">" + esc(t("edit")) + "</button><button type=\"button\" class=\"smallBtn danger\" onclick=\"delEmp(" + q(_0x3bb5a4.id) + ")\">" + esc(t("del")) + "</button></div></div>").join("") || "<p class=\"small\" style=\"text-align:center\">" + esc(t("w_none")) + "</p>";
}
function telOf(_0x313976) {
  return String(_0x313976 || "").replace(/[^0-9+]/g, "");
}
const qrCache = {};
function qrMini(_0x566cba) {
  if (!qrCache[_0x566cba]) {
    try {
      const _0x2b3635 = window.qrcode(0, "M");
      _0x2b3635.addData("PT:" + _0x566cba);
      _0x2b3635.make();
      qrCache[_0x566cba] = _0x2b3635.createDataURL(2, 3);
    } catch (_0x22aa3b) {
      qrCache[_0x566cba] = "";
    }
  }
  return qrCache[_0x566cba];
}
function teamOf(_0xc1d0be) {
  const _0x539798 = mins(_0xc1d0be.start);
  if (_0x539798 == null) {
    return "";
  } else if (_0x539798 >= 300 && _0x539798 < 780) {
    return "am";
  } else {
    return "pm";
  }
}
function setTeam(_0x1db09b) {
  wTeam = _0x1db09b;
  renderWorkers();
}
function openTeam(_0x35d51d) {
  wTeam = _0x35d51d;
  showTab("w");
  renderWorkers();
}
function renderWorkers() {
  const _0x23cc45 = $("wSearch").value.trim().toLowerCase();
  $("rhAdd").hidden = !canAddRh(session && session.role);
  $("rhMembers").hidden = !canEditRh(session && session.role);
  $("wCount").textContent = t("w_count", {
    n: employees.length
  });
  document.querySelectorAll(".teams [data-team]").forEach(_0x2f9952 => _0x2f9952.classList.toggle("on", _0x2f9952.dataset.team === wTeam));
  document.querySelectorAll("#side [data-team]").forEach(_0x29d146 => _0x29d146.classList.toggle("on", tab === "w" && !!wTeam && _0x29d146.dataset.team === wTeam));
  const _0x531bbc = employees.filter(_0x4d2fce => !_0x23cc45 || String(_0x4d2fce.name).toLowerCase().includes(_0x23cc45) || String(_0x4d2fce.num).includes(_0x23cc45));
  const _0x1bc764 = _0x20ae2d => _0x531bbc.filter(_0x14315a => teamOf(_0x14315a) === _0x20ae2d).sort((_0x375c9d, _0x2fb436) => (mins(_0x375c9d.start) || 0) - (mins(_0x2fb436.start) || 0) || _0x375c9d.num - _0x2fb436.num);
  if (wTeam) {
    $("wList").innerHTML = empRows(_0x1bc764(wTeam));
    return;
  }
  const _0x2f9efb = (_0x9f59c2, _0xde04bc) => {
    const _0x564d99 = _0x1bc764(_0x9f59c2);
    if (_0x564d99.length) {
      return "<div class=\"teamTtl\">" + esc(t(_0xde04bc)) + " · " + _0x564d99.length + "</div>" + empRows(_0x564d99);
    } else {
      return "";
    }
  };
  $("wList").innerHTML = _0x2f9efb("am", "team_am") + _0x2f9efb("pm", "team_pm") + _0x2f9efb("", "team_none") || empRows([]);
}
function openEmpForm(_0x568f24, _0x11c7da) {
  const _0x3849a4 = _0x568f24 == null ? null : findEmp(_0x568f24);
  _0x11c7da = _0x3849a4 ? _0x3849a4.kind : _0x11c7da || "staff";
  if (!session || _0x11c7da === "admin" && !(_0x3849a4 ? canEditRh(session.role) : canAddRh(session.role))) {
    toast(t("forbidden"));
    return;
  }
  closeEmpForm();
  formPic = "";
  formFaces = null;
  const _0xda6468 = _0x11c7da === "admin";
  $(_0xda6468 ? "editAreaB" : "editArea").innerHTML = "<div class=\"editBox\"><h3>" + esc(_0x3849a4 ? t("w_edit", {
    n: _0x3849a4.name
  }) : t(_0xda6468 ? "a_new" : "w_new")) + "</h3><label for=\"eName\">" + esc(t("w_name")) + "</label><input id=\"eName\" autocomplete=\"off\" value=\"" + esc(_0x3849a4 ? _0x3849a4.name : "") + "\"><label for=\"eId\">" + esc(t("w_code")) + "</label><input id=\"eId\" type=\"tel\" inputmode=\"numeric\" autocomplete=\"off\" maxlength=\"8\" value=\"" + esc(_0x3849a4 ? _0x3849a4.num : "") + "\">" + (_0xda6468 ? "<label for=\"eLogin\">" + esc(t("a_login")) + "</label><input id=\"eLogin\" type=\"tel\" inputmode=\"numeric\" autocomplete=\"off\" maxlength=\"8\" value=\"" + esc(_0x3849a4 ? _0x3849a4.login : "") + "\">" + (_0x3849a4 ? "<input id=\"eLoginOld\" type=\"tel\" inputmode=\"numeric\" autocomplete=\"off\" maxlength=\"8\" placeholder=\"" + esc(t("old_ph")) + "\"><input id=\"eLogin2\" type=\"tel\" inputmode=\"numeric\" autocomplete=\"off\" maxlength=\"8\" placeholder=\"" + esc(t("new2_ph")) + "\">" : "") : "") + "<div" + (_0xda6468 && !canEditRh(session.role) ? " hidden" : "") + "><label for=\"eSalary\">" + esc(t("w_salary")) + "</label><input id=\"eSalary\" type=\"number\" inputmode=\"decimal\" min=\"0\" value=\"" + esc(_0x3849a4 ? _0x3849a4.salary : "") + "\"></div><label for=\"eRole\">" + esc(t("w_role")) + "</label><input id=\"eRole\" autocomplete=\"off\" value=\"" + esc(_0x3849a4 ? _0x3849a4.job || "" : "") + "\"><label for=\"ePhone\">" + esc(t("w_phone")) + "</label><input id=\"ePhone\" type=\"tel\" inputmode=\"tel\" autocomplete=\"off\" maxlength=\"30\" style=\"direction:ltr\" value=\"" + esc(_0x3849a4 ? _0x3849a4.phone || "" : "") + "\"><label for=\"eStart\">" + esc(t("w_start")) + "</label><input id=\"eStart\" type=\"time\" oninput=\"empTot()\" value=\"" + esc(_0x3849a4 && mins(_0x3849a4.start) != null ? _0x3849a4.start : "") + "\"><label for=\"eEnd\">" + esc(t("w_end")) + "</label><input id=\"eEnd\" type=\"time\" oninput=\"empTot()\" value=\"" + esc(_0x3849a4 && mins(_0x3849a4.end) != null ? _0x3849a4.end : "") + "\"><div class=\"small\" id=\"eTot\"></div><label for=\"ePic\">" + esc(t("w_photo")) + "</label><div class=\"row\"><span id=\"ePrev\">" + avatar(_0x3849a4 || {
    name: "+"
  }) + "</span><input id=\"ePic\" type=\"file\" accept=\"image/*\" onchange=\"pickPic(this)\"></div><button type=\"button\" class=\"sec\" id=\"eFaceBtn\" onclick=\"regFace()\">" + esc(t("face_reg")) + "</button><span class=\"small\" id=\"eFace\">" + esc(_0x3849a4 && _0x3849a4.face ? "🙂 " + t("face_on") + (_0x3849a4.faces > 1 ? " ×" + _0x3849a4.faces : "") : "⚠️ " + t("face_off")) + "</span><input type=\"hidden\" id=\"eOld\" value=\"" + esc(_0x3849a4 ? _0x3849a4.id : "") + "\"><input type=\"hidden\" id=\"eKind\" value=\"" + _0x11c7da + "\"><div class=\"row\"><button type=\"button\" class=\"gold\" onclick=\"saveEmp()\">" + esc(t("save")) + "</button><button type=\"button\" class=\"sec\" onclick=\"closeEmpForm()\">" + esc(t("cancel")) + "</button></div></div>";
  empTot();
  $("eName").focus();
  $("eName").scrollIntoView({
    block: "center",
    behavior: "auto"
  });
}
let formPic = "";
function pickPic(_0x44b17b) {
  const _0x3df0e0 = _0x44b17b.files && _0x44b17b.files[0];
  if (!_0x3df0e0) {
    return;
  }
  const _0x137aa9 = URL.createObjectURL(_0x3df0e0);
  const _0x13dbf4 = new Image();
  _0x13dbf4.onload = () => {
    const _0x556944 = Math.min(_0x13dbf4.width, _0x13dbf4.height);
    const _0x17ed4a = document.createElement("canvas");
    _0x17ed4a.width = 256;
    _0x17ed4a.height = 256;
    _0x17ed4a.getContext("2d").drawImage(_0x13dbf4, (_0x13dbf4.width - _0x556944) / 2, (_0x13dbf4.height - _0x556944) / 2, _0x556944, _0x556944, 0, 0, 256, 256);
    formPic = _0x17ed4a.toDataURL("image/jpeg", 0.82);
    URL.revokeObjectURL(_0x137aa9);
    if ($("ePrev")) {
      $("ePrev").innerHTML = "<span class=\"av\"><img alt=\"\" src=\"" + formPic + "\"></span>";
    }
  };
  _0x13dbf4.onerror = () => {
    URL.revokeObjectURL(_0x137aa9);
  };
  _0x13dbf4.src = _0x137aa9;
}
const avCache = {};
function loadAvatars() {
  employees.concat(admins).forEach(_0x50e288 => {
    if (!_0x50e288.av || !_0x50e288.avUrl || avCache[_0x50e288.av]) {
      return;
    }
    avCache[_0x50e288.av] = "wait";
    fetch(_0x50e288.avUrl).then(_0x44842e => _0x44842e.ok ? _0x44842e.blob() : Promise.reject()).then(_0x138e9d => {
      avCache[_0x50e288.av] = URL.createObjectURL(_0x138e9d);
      renderWorkers();
      renderManager();
      faceBackfill();
    }).catch(() => {
      delete avCache[_0x50e288.av];
    });
  });
}
function avatar(_0x3d65f7) {
  const _0x4e6ed3 = _0x3d65f7.av && avCache[_0x3d65f7.av];
  return "<span class=\"av\">" + (_0x4e6ed3 && _0x4e6ed3 !== "wait" ? "<img alt=\"\" src=\"" + esc(_0x4e6ed3) + "\">" : esc(String(_0x3d65f7.name || "?").trim().charAt(0))) + "</span>";
}
function closeEmpForm() {
  $("editArea").innerHTML = "";
  $("editAreaB").innerHTML = "";
}
async function saveEmp() {
  const _0x38f70a = $("eOld").value;
  const _0x4e8df0 = $("eKind").value;
  const _0x414bb4 = $("eName").value.trim();
  const _0x1fe1a8 = $("eId").value.trim().replace(/\D/g, "");
  if (!_0x414bb4) {
    toast(t("w_err_name"));
    return;
  }
  if (!_0x1fe1a8 || !Number(_0x1fe1a8)) {
    toast(t("w_err_code"));
    return;
  }
  const _0x3eb537 = {
    kind: _0x4e8df0,
    num: Number(_0x1fe1a8),
    name: _0x414bb4,
    job: $("eRole").value.trim(),
    start: $("eStart").value || "",
    salary: Math.max(0, Number($("eSalary").value) || 0),
    phone: $("ePhone").value.replace(/[^0-9+ ()-]/g, "").trim().slice(0, 30),
    end: $("eEnd").value || ""
  };
  if (_0x38f70a) {
    _0x3eb537.id = _0x38f70a;
  }
  if (formPic) {
    _0x3eb537.avatar = formPic;
    if (!formFaces) {
      toast(t("face_wait"));
      const _0x40b237 = await faceOfUrl(formPic);
      if (_0x40b237) {
        _0x3eb537.face = _0x40b237;
      } else if (!confirm(t("face_nophoto"))) {
        return;
      }
    }
  }
  if (formFaces) {
    _0x3eb537.faces = formFaces;
  }
  if (_0x4e8df0 === "admin") {
    _0x3eb537.login = $("eLogin").value.trim();
    if (!/^\d{1,8}$/.test(_0x3eb537.login)) {
      toast(t("a_err_login"));
      return;
    }
    const _0x57a295 = _0x38f70a ? (admins.find(_0x202681 => _0x202681.id === _0x38f70a) || {}).login : "";
    if (_0x57a295 && _0x3eb537.login !== _0x57a295) {
      const _0x3bc3a = $("eLoginOld").value.trim();
      if (!/^\d{1,8}$/.test(_0x3bc3a)) {
        toast(t("err_old"));
        return;
      }
      if ($("eLogin2").value.trim() !== _0x3eb537.login) {
        toast(t("err_match"));
        return;
      }
      _0x3eb537.oldLogin = _0x3bc3a;
      _0x3eb537.when = nowStamp();
    }
  }
  const _0x20aa16 = await api("saveP", {
    code: session.code,
    p: _0x3eb537,
    note: t(_0x38f70a ? "tg_edit" : "tg_add", {
      n: _0x3eb537.name,
      c: _0x3eb537.num,
      s: money(_0x3eb537.salary)
    })
  });
  if (!_0x20aa16.ok) {
    toast(errText(_0x20aa16));
    return;
  }
  closeEmpForm();
  toast(t("saved"));
  loadData();
}
async function delEmp(_0x436400) {
  const _0x5c3ca1 = findEmp(_0x436400);
  if (!_0x5c3ca1 || !confirm(t("w_del_q", {
    n: _0x5c3ca1.name
  }))) {
    return;
  }
  const _0x2d7423 = await api("delP", {
    code: session.code,
    id: _0x5c3ca1.id,
    note: t("tg_del", {
      n: _0x5c3ca1.name
    })
  });
  if (!_0x2d7423.ok) {
    toast(errText(_0x2d7423));
    return;
  }
  closeEmpForm();
  loadData();
}
function moveMonth(_0x56ae4f) {
  viewM += _0x56ae4f;
  if (viewM < 0) {
    viewM = 11;
    viewY--;
  }
  if (viewM > 11) {
    viewM = 0;
    viewY++;
  }
  records = [];
  renderManager();
  loadData();
}
function daysPresent(_0x3e2a11, _0x1191a4) {
  const _0x508f22 = new Set();
  _0x1191a4.forEach(_0x27534c => {
    if (_0x27534c.type === "in" && _0x27534c.pid === _0x3e2a11.id) {
      _0x508f22.add(_0x27534c.date);
    }
  });
  return _0x508f22.size;
}
function calcDue(_0x233c9c, _0x347db1, _0x30e2e8) {
  _0x233c9c = Number(_0x233c9c) || 0;
  _0x347db1 = Number(_0x347db1) || 0;
  _0x30e2e8 = Number(_0x30e2e8) || 26;
  return cents(_0x233c9c * Math.min(_0x347db1, _0x30e2e8) / _0x30e2e8);
}
function hoursDue(_0x29580a, _0x2112ab, _0x47a15a) {
  _0x29580a = Number(_0x29580a) || 0;
  if (_0x47a15a > 0) {
    return cents(_0x29580a * Math.min(Math.max(0, _0x2112ab), _0x47a15a) / _0x47a15a);
  } else {
    return 0;
  }
}
function advOf(_0xa74a85) {
  return cents(advances.reduce((_0x3bae7a, _0x1e879c) => _0x3bae7a + (_0x1e879c.pid === _0xa74a85 ? Number(_0x1e879c.amount) || 0 : 0), 0));
}
function payroll(_0x2282a7) {
  return (_0x2282a7 || employees).map(_0x463785 => {
    const _0x103ada = daysPresent(_0x463785, records);
    const _0x22008c = Number(_0x463785.hours) || 0;
    const _0x45e5dc = Math.round(baseDays * _0x22008c * 60);
    const _0x491031 = Number(_0x463785.min) || 0;
    const _0x3c6d08 = records.filter(_0x15f5ab => _0x15f5ab.pid === _0x463785.id);
    const _0x36df67 = _0x13173f => _0x3c6d08.reduce((_0x345ce0, _0x4f1a6a) => _0x345ce0 + (_0x13173f(_0x4f1a6a) ? Number(_0x4f1a6a.diff) || 0 : 0), 0);
    return {
      id: _0x463785.id,
      num: _0x463785.num,
      name: _0x463785.name,
      salary: Number(_0x463785.salary) || 0,
      days: _0x103ada,
      lateMin: _0x36df67(_0xd9a2d7 => _0xd9a2d7.type === "in" && _0xd9a2d7.cls === "late"),
      brk: _0x36df67(_0x1e4dc5 => _0x1e4dc5.type === "pin"),
      emp: _0x463785,
      due: calcDue(_0x463785.salary, _0x103ada, baseDays),
      hours: _0x22008c,
      need: _0x45e5dc,
      min: _0x491031,
      ot: Number(_0x463785.ot) || 0,
      hdue: hoursDue(_0x463785.salary, _0x491031, _0x45e5dc),
      adv: advOf(_0x463785.id),
      rest: cents(hoursDue(_0x463785.salary, _0x491031, _0x45e5dc) - advOf(_0x463785.id))
    };
  });
}
async function setSalary(_0x418b4f, _0x194d5d) {
  const _0x38b89e = findEmp(_0x418b4f);
  if (!_0x38b89e) {
    return;
  }
  _0x38b89e.salary = Math.max(0, Number(_0x194d5d) || 0);
  renderManager();
  renderWorkers();
  const _0x41e80b = await api("salary", {
    code: session.code,
    id: _0x38b89e.id,
    salary: _0x38b89e.salary
  });
  if (!_0x41e80b.ok) {
    toast(errText(_0x41e80b));
    loadData();
  }
}
function applyCur() {
  document.querySelectorAll(".curSel").forEach(_0x240e0e => {
    if (document.activeElement !== _0x240e0e) {
      _0x240e0e.value = curCode;
    }
  });
  document.querySelectorAll("[data-i18n]").forEach(_0x2f8752 => {
    if (/MAD/.test(I18N.en[_0x2f8752.dataset.i18n] || "")) {
      _0x2f8752.textContent = t(_0x2f8752.dataset.i18n);
    }
  });
}
async function setCur(_0x2f03bc) {
  if (!CUR_SYM[_0x2f03bc] && _0x2f03bc !== "MAD") {
    return;
  }
  curCode = _0x2f03bc;
  applyCur();
  renderWorkers();
  renderManager();
  const _0xe83b3f = await api("cur", {
    code: session.code,
    currency: _0x2f03bc
  });
  try {
    if (_0xe83b3f.ok) {
      localStorage.removeItem("pt_cur_" + (HOTEL || ""));
    } else {
      localStorage.setItem("pt_cur_" + (HOTEL || ""), _0x2f03bc);
    }
  } catch (_e) {}
}
async function setBase(_0xeac8ac) {
  baseDays = Math.min(31, Math.max(1, Math.round(Number(_0xeac8ac) || 26)));
  renderManager();
  const _0x48cb86 = await api("base", {
    code: session.code,
    days: baseDays
  });
  if (!_0x48cb86.ok) {
    toast(errText(_0x48cb86));
    loadData();
  }
}
function payTable(_0x159726, _0x41d320, _0x1778de) {
  const _0x31d9fe = t("cur");
  $(_0x41d320).innerHTML = _0x159726.map(_0x33c2d5 => "<tr><td>" + esc(_0x33c2d5.num) + "</td><td>" + esc(_0x33c2d5.name) + "</td><td><input type=\"number\" inputmode=\"decimal\" min=\"0\" value=\"" + esc(_0x33c2d5.salary) + "\" aria-label=\"" + esc(t("th_salary") + " " + _0x33c2d5.name) + "\" onchange=\"setSalary(" + q(_0x33c2d5.id) + ",this.value)\"></td><td>" + _0x33c2d5.days + "</td><td class=\"due\">" + money(_0x33c2d5.due) + " " + esc(_0x31d9fe) + "</td><td class=\"hrs" + (_0x33c2d5.min >= _0x33c2d5.need ? " full" : "") + "\" title=\"" + esc(_0x33c2d5.min >= _0x33c2d5.need ? t("h_done") : "") + "\"><span class=\"ltr\">" + (_0x33c2d5.min >= _0x33c2d5.need ? "✔ " : "") + esc(fmtMin(_0x33c2d5.min) + " / " + fmtMin(_0x33c2d5.need)) + "</span>" + (_0x33c2d5.ot > 0 ? "<div class=\"small ot\">⏱️ " + esc(t("ot_lbl", {
    h: fmtMin(_0x33c2d5.ot)
  })) + "</div>" : "") + "</td><td class=\"due\">" + money(_0x33c2d5.hdue) + " " + esc(_0x31d9fe) + "</td><td><button type=\"button\" class=\"alt advBtn\" aria-label=\"" + esc(t("th_adv") + " " + _0x33c2d5.name) + "\" onclick=\"openAdv(" + q(_0x33c2d5.id) + ")\"><span class=\"ltr\">" + money(_0x33c2d5.adv) + "</span> ➕</button></td><td class=\"due" + (_0x33c2d5.rest < 0 ? " neg" : "") + "\"><span class=\"ltr\">" + money(_0x33c2d5.rest) + "</span> " + esc(_0x31d9fe) + "</td></tr>").join("") || "<tr><td colspan=\"9\" style=\"text-align:center\">" + esc(t("w_none")) + "</td></tr>";
  const _0x404eb0 = _0x1ac439 => _0x159726.reduce((_0x5b02ad, _0x233845) => _0x5b02ad + _0x233845[_0x1ac439], 0);
  $(_0x1778de).innerHTML = "<tr><td colspan=\"2\">" + esc(t("total")) + "</td><td>" + money(_0x404eb0("salary")) + "</td><td>" + _0x404eb0("days") + "</td><td class=\"tot\">" + money(_0x404eb0("due")) + " " + esc(_0x31d9fe) + "</td><td><span class=\"ltr\">" + esc(fmtMin(_0x404eb0("min")) + " / " + fmtMin(_0x404eb0("need"))) + "</span></td><td class=\"tot\">" + money(_0x404eb0("hdue")) + " " + esc(_0x31d9fe) + "</td><td><span class=\"ltr\">" + money(_0x404eb0("adv")) + "</span></td><td class=\"tot" + (_0x404eb0("rest") < 0 ? " neg" : "") + "\"><span class=\"ltr\">" + money(_0x404eb0("rest")) + "</span> " + esc(_0x31d9fe) + "</td></tr>";
}
let advEmp = null;
function renderAdv() {
  const _0x23b26d = advEmp && findEmp(advEmp);
  if (!_0x23b26d) {
    return;
  }
  const _0x237406 = t("cur");
  const _0x46af94 = advances.filter(_0x3490fc => _0x3490fc.pid === _0x23b26d.id);
  const _0xdb9c80 = payroll([_0x23b26d])[0];
  $("advTitle").textContent = t("adv_title", {
    n: _0x23b26d.name
  });
  $("advSum").innerHTML = esc(t("th_hdue")) + ": <b class=\"ltr\">" + money(_0xdb9c80.hdue) + "</b> " + esc(_0x237406) + " · " + esc(t("th_adv")) + ": <b class=\"ltr\">" + money(_0xdb9c80.adv) + "</b> " + esc(_0x237406) + " · " + esc(t("th_rest")) + ": <b class=\"ltr\">" + money(_0xdb9c80.rest) + "</b> " + esc(_0x237406);
  $("advList").innerHTML = _0x46af94.map(_0x5c525b => {
    const _0x3ed6ea = new Date(_0x5c525b.at);
    return "<div class=\"advRow\"><div><b class=\"ltr\">" + money(_0x5c525b.amount) + "</b> " + esc(_0x237406) + " · " + p2(_0x3ed6ea.getDate()) + "/" + p2(_0x3ed6ea.getMonth() + 1) + " " + hm(_0x5c525b.at) + (_0x5c525b.note ? " · " + esc(_0x5c525b.note) : "") + (_0x5c525b.by ? " · " + esc(_0x5c525b.by) : "") + "</div><button type=\"button\" class=\"smallBtn danger\" aria-label=\"" + esc(t("del")) + "\" onclick=\"advDel(" + Number(_0x5c525b.id) + ")\">🗑️</button></div>";
  }).join("") || "<p class=\"small\" style=\"text-align:center\">" + esc(t("adv_none")) + "</p>";
}
function openAdv(_0x24eb32) {
  advEmp = _0x24eb32;
  $("advAmount").value = "";
  $("advNote").value = "";
  renderAdv();
  $("advModal").hidden = false;
  $("advAmount").focus();
}
function closeAdv() {
  advEmp = null;
  $("advModal").hidden = true;
}
async function advAdd() {
  const _0x26269c = advEmp && findEmp(advEmp);
  const _0x1dde7b = cents($("advAmount").value);
  if (!_0x26269c) {
    return;
  }
  if (!(_0x1dde7b > 0)) {
    toast(t("adv_bad"));
    return;
  }
  const _0x3ae2b4 = await api("adv", {
    code: session.code,
    id: _0x26269c.id,
    ym: viewY + "-" + p2(viewM + 1),
    amount: _0x1dde7b,
    note: $("advNote").value.trim().slice(0, 120)
  });
  if (!_0x3ae2b4.ok) {
    toast(errText(_0x3ae2b4));
    return;
  }
  $("advAmount").value = "";
  $("advNote").value = "";
  toast(t("adv_ok"));
  await loadData();
  renderAdv();
}
async function advDel(_0xb092bf) {
  if (!confirm(t("adv_del_q"))) {
    return;
  }
  const _0x3845a2 = await api("advDel", {
    code: session.code,
    id: _0xb092bf
  });
  if (!_0x3845a2.ok) {
    toast(errText(_0x3845a2));
  }
  await loadData();
  renderAdv();
}
function badgeCls(_0x5e765c) {
  if (_0x5e765c.type === "out") {
    return "late";
  } else if (_0x5e765c.type === "pout") {
    return "flex";
  } else if (_0x5e765c.type === "pin") {
    return "ok";
  } else if (_0x5e765c.cls === "late") {
    return "flex";
  } else if (_0x5e765c.cls === "early") {
    return "early";
  } else {
    return "ok";
  }
}
function logRows(_0x18ece1) {
  return _0x18ece1.map(_0x2f8a54 => "<tr><td>" + esc(_0x2f8a54.name) + "</td><td>" + esc(_0x2f8a54.date) + "</td><td>" + esc(_0x2f8a54.time) + "</td><td><span class=\"badge " + badgeCls(_0x2f8a54) + "\">" + esc(statusText(_0x2f8a54)) + "</span></td><td>" + (_0x2f8a54.photo ? "<button type=\"button\" class=\"phBtn\" aria-label=\"" + esc(t("th_photo") + " " + _0x2f8a54.name + " " + _0x2f8a54.time) + "\" onclick=\"viewPhoto(" + q(_0x2f8a54.id) + ")\">📷</button>" : "—") + "</td></tr>").join("") || "<tr><td colspan=\"5\" style=\"text-align:center\">" + esc(t("log_none")) + "</td></tr>";
}
function renderManager() {
  const _0x1bdc02 = new Date(viewY, viewM, 1).toLocaleDateString(LOCALE[lang], {
    month: "long",
    year: "numeric"
  });
  $("mLabel").textContent = _0x1bdc02;
  $("bLabel").textContent = _0x1bdc02;
  if (document.activeElement !== $("baseDays")) {
    $("baseDays").value = baseDays;
  }
  payTable(payroll(employees), "payBody", "payFoot");
  $("logCount").textContent = records.length;
  $("logBody").innerHTML = logRows(records);
  $("aCount").textContent = t("a_count", {
    n: admins.length
  });
  $("aList").innerHTML = empRows(admins);
  payTable(payroll(admins), "bAdmBody", "bAdmFoot");
  applyCur();
  $("bCastBox").hidden = !casts.length;
  $("dCastBox").hidden = !casts.length;
  $("dCasts").innerHTML = casts.map(_0x3bf787 => castRow(_0x3bf787)).join("");
  $("dVisN").textContent = visitors.length || "";
  $("dVis").innerHTML = visitors.map(_0x332bf8 => {
    const _0x58c014 = new Date(_0x332bf8.at);
    return "<div class=\"op\"><span>" + p2(_0x58c014.getDate()) + "/" + p2(_0x58c014.getMonth() + 1) + " " + hm(_0x332bf8.at) + " · " + esc(t(_0x332bf8.type === "out" ? "v_out" : "v_in")) + "</span> — <b>" + esc(_0x332bf8.company) + "</b>" + (_0x332bf8.person ? " · " + esc(_0x332bf8.person) : "") + (_0x332bf8.purpose ? " · " + esc(_0x332bf8.purpose) : "") + " · " + esc(t("v_by", {
      n: _0x332bf8.by
    })) + "</div>";
  }).join("") || "<p class=\"small\" style=\"text-align:center\">" + esc(t("v_none")) + "</p>";
  $("bCasts").innerHTML = casts.map(_0x2a5648 => castRow(_0x2a5648)).join("");
  renderDash();
  renderPermits();
  renderCards();
  renderGps();
}
function castRow(_0x307c24, _0x16fa3b) {
  const _0x336362 = new Date(_0x307c24.at);
  return "<div class=\"cast\"><div class=\"small\">" + p2(_0x336362.getDate()) + "/" + p2(_0x336362.getMonth() + 1) + "/" + _0x336362.getFullYear() + " · " + hm(_0x307c24.at) + (_0x307c24.hotels != null ? " · 🏨 " + _0x307c24.hotels : "") + "</div><div class=\"castTx\">" + esc(_0x307c24.text) + "</div>" + (_0x16fa3b ? "<div class=\"acts\"><button type=\"button\" class=\"smallBtn danger\" onclick=\"masterCastDel(" + Number(_0x307c24.id) + ")\">" + esc(t("z_cast_del")) + "</button></div>" : "") + "</div>";
}
async function viewPhoto(_0x18e52f) {
  const _0x3a1172 = await api("photo", {
    code: session.code,
    id: _0x18e52f
  });
  if (!_0x3a1172.ok) {
    toast(errText(_0x3a1172));
    return;
  }
  $("phImg").src = _0x3a1172.url;
  $("phModal").hidden = false;
}
function closePhoto() {
  $("phModal").hidden = true;
  $("phImg").removeAttribute("src");
}
async function clearAll() {
  if (!confirm(t("clear_q"))) {
    return;
  }
  const _0x2e6b8d = await api("clear", {
    code: session.code
  });
  if (!_0x2e6b8d.ok) {
    toast(errText(_0x2e6b8d));
    return;
  }
  loadData();
}
function seen() {
  if (session && session.role === "boss") {
    return admins.concat(employees);
  } else {
    return employees;
  }
}
function hm(_0x4b0b82) {
  const _0x2f774f = new Date(_0x4b0b82);
  return p2(_0x2f774f.getHours()) + ":" + p2(_0x2f774f.getMinutes());
}
function dayState(_0x538024) {
  const _0xe6e1c0 = todayRecs.filter(_0x579f77 => _0x579f77.pid === _0x538024.id).sort((_0x411c6b, _0x205534) => _0x411c6b.ts - _0x205534.ts);
  const _0x1fceeb = _0xe6e1c0[_0xe6e1c0.length - 1];
  const _0x13a901 = _0xe6e1c0.find(_0x242b3e => _0x242b3e.type === "in");
  return {
    st: !_0x1fceeb ? "absent" : _0x1fceeb.type === "out" ? "left" : _0x1fceeb.type === "pout" ? "perm" : "present",
    late: !!_0x13a901 && _0x13a901.cls === "late",
    lateBy: _0x13a901 ? _0x13a901.diff : 0,
    first: _0x13a901 ? _0x13a901.time : "",
    last: _0x1fceeb ? _0x1fceeb.time : ""
  };
}
function renderDash() {
  const _0x57c8e0 = seen().map(_0x33ecf0 => ({
    e: _0x33ecf0,
    s: dayState(_0x33ecf0)
  }));
  const _0x463def = _0x14b367 => _0x57c8e0.filter(_0x445c18 => _0x445c18.s.st === _0x14b367).length;
  $("dDate").textContent = today();
  $("dStats").innerHTML = [["d_present", _0x463def("present")], ["d_perm", _0x463def("perm")], ["d_left", _0x463def("left")], ["d_absent", _0x463def("absent")], ["d_late", _0x57c8e0.filter(_0x55f4e2 => _0x55f4e2.s.late).length]].map(_0x14fc14 => "<div class=\"stat\"><b>" + _0x14fc14[1] + "</b><span class=\"small\">" + esc(t(_0x14fc14[0])) + "</span></div>").join("");
  const _0x51d629 = late.map(_0x571230 => ({
    x: _0x571230,
    e: findEmp(_0x571230.pid)
  })).filter(_0x1d2683 => _0x1d2683.e);
  $("dLateBox").hidden = !_0x51d629.length;
  $("dLateN").textContent = _0x51d629.length || "";
  $("dLate").innerHTML = _0x51d629.map(_0x2231c4 => "<div class=\"emp over\"><div class=\"who\">" + avatar(_0x2231c4.e) + "<div class=\"emp-info\"><b>" + esc(_0x2231c4.e.name) + "</b><div class=\"small\">" + esc(t("code_lbl", {
    c: _0x2231c4.e.num
  })) + " · " + esc(t("d_over_end", {
    t: _0x2231c4.e.end
  })) + " · " + esc(t(_0x2231c4.x.inside ? "d_over_in" : "d_over_no")) + " · 📞 " + (_0x2231c4.e.phone ? "<span class=\"ltr\">" + esc(_0x2231c4.e.phone) + "</span>" : esc(t("no_phone"))) + "</div></div></div>" + (_0x2231c4.e.phone ? "<div class=\"acts\"><a class=\"smallBtn callBtn\" href=\"tel:" + esc(telOf(_0x2231c4.e.phone)) + "\">" + esc(t("call")) + "</a></div>" : "") + "</div>").join("");
  const _0x481562 = {
    present: "ok",
    perm: "flex",
    left: "late",
    absent: "off"
  };
  $("dList").innerHTML = _0x57c8e0.map(_0x1f4df3 => "<div class=\"emp\"><div class=\"who\">" + avatar(_0x1f4df3.e) + "<div class=\"emp-info\"><b>" + esc(_0x1f4df3.e.name) + "</b><div class=\"small\">" + esc(t("code_lbl", {
    c: _0x1f4df3.e.num
  })) + (_0x1f4df3.e.job ? " · " + esc(_0x1f4df3.e.job) : "") + (_0x1f4df3.s.first ? " · 🟢 " + esc(_0x1f4df3.s.first) : "") + ptLiveTx(_0x1f4df3.e) + (_0x1f4df3.s.last && _0x1f4df3.s.st !== "present" ? " · ⏰ " + esc(_0x1f4df3.s.last) : "") + (_0x1f4df3.s.late ? " · " + esc(t("st_late", {
    m: fmtMin(_0x1f4df3.s.lateBy)
  })) : "") + "</div></div></div><span class=\"badge " + (_0x1f4df3.s.st === "present" && _0x1f4df3.s.late ? "flex" : _0x481562[_0x1f4df3.s.st]) + "\">" + esc(t("d_" + _0x1f4df3.s.st)) + "</span></div>").join("") || "<p class=\"small\" style=\"text-align:center\">" + esc(t("w_none")) + "</p>";
  $("dCount").textContent = todayRecs.length;
  $("dLog").innerHTML = logRows(todayRecs);
  $("dOpsBox").hidden = !session || session.role !== "boss";
  $("dOps").innerHTML = ops.map(_0x339c9e => {
    const _0x1f0ee6 = new Date(_0x339c9e.at);
    return "<div class=\"op\"><span>" + p2(_0x1f0ee6.getDate()) + "/" + p2(_0x1f0ee6.getMonth() + 1) + " " + hm(_0x339c9e.at) + " · " + esc(_0x339c9e.actor) + "</span> — " + esc(_0x339c9e.action) + (_0x339c9e.detail ? " · " + esc(_0x339c9e.detail) : "") + "</div>";
  }).join("");
}
function pState(_0x586392) {
  if (_0x586392.back != null) {
    return "done";
  } else if (_0x586392.out != null) {
    return "out";
  } else if (_0x586392.req) {
    return "req";
  } else if (_0x586392.exp > Date.now() + skew) {
    return "active";
  } else {
    return "expired";
  }
}
function renderPermits() {
  const _0x121b7b = $("xWho");
  const _0xdc51fa = _0x121b7b.value;
  _0x121b7b.innerHTML = seen().map(_0x3b2cab => "<option value=\"" + esc(_0x3b2cab.id) + "\">" + esc(_0x3b2cab.num + " — " + _0x3b2cab.name) + "</option>").join("");
  if (_0xdc51fa && findEmp(_0xdc51fa)) {
    _0x121b7b.value = _0xdc51fa;
  }
  const _0x5bd7ef = {
    req: "early",
    active: "ok",
    expired: "off",
    out: "flex",
    done: "ok"
  };
  $("xList").innerHTML = permits.map(_0x2a5cca => {
    const _0x4b4906 = pState(_0x2a5cca);
    const _0x51bfa6 = _0x4b4906 === "active" ? "<span class=\"pc\">" + esc(_0x2a5cca.code) + "</span> · " + esc(t("x_until", {
      t: hm(_0x2a5cca.exp - skew)
    })) : _0x4b4906 === "out" ? "🚪 " + hm(_0x2a5cca.out) : _0x4b4906 === "done" ? "🚪 " + hm(_0x2a5cca.out) + " → ↩️ " + hm(_0x2a5cca.back) + " · <b style=\"display:inline;font-size:inherit\">" + fmtMin((_0x2a5cca.back - _0x2a5cca.out) / 60000) + "</b>" : _0x4b4906 === "expired" ? esc(t("x_until", {
      t: hm(_0x2a5cca.exp - skew)
    })) : "";
    return "<div class=\"emp\"><div class=\"emp-info\"><b>" + esc(_0x2a5cca.name) + "</b><div class=\"small\">" + _0x51bfa6 + (_0x2a5cca.by && _0x4b4906 !== "req" ? " · " + esc(_0x2a5cca.by) : "") + "</div></div><div class=\"acts\"><span class=\"badge " + _0x5bd7ef[_0x4b4906] + "\">" + esc(t("x_" + _0x4b4906)) + "</span>" + (_0x4b4906 === "req" ? "<button type=\"button\" class=\"smallBtn\" onclick=\"makePermit(" + q(_0x2a5cca.pid) + ")\">" + esc(t("x_make")) + "</button>" : "") + (_0x4b4906 === "req" || _0x4b4906 === "active" || _0x4b4906 === "expired" ? "<button type=\"button\" class=\"smallBtn danger\" onclick=\"dropPermit(" + q(_0x2a5cca.id) + ")\">" + esc(t("x_cancel")) + "</button>" : "") + "</div></div>";
  }).join("") || "<p class=\"small\" style=\"text-align:center\">" + esc(t("x_none")) + "</p>";
}
async function makePermit(_0x5c4878) {
  const _0x3df965 = _0x5c4878 || $("xWho").value;
  const _0x10ded2 = findEmp(_0x3df965);
  if (!_0x10ded2) {
    return;
  }
  const _0x522ced = await api("permit", {
    code: session.code,
    id: _0x10ded2.id,
    minutes: Number($("xMin").value) || 30
  });
  if (!_0x522ced.ok) {
    toast(errText(_0x522ced));
    return;
  }
  $("xNew").innerHTML = "<div class=\"editBox\"><div class=\"small\">" + esc(t("x_made", {
    n: _0x10ded2.name
  })) + "</div><div class=\"pcode\">" + esc(_0x522ced.pcode) + "</div></div>";
  loadData();
}
async function dropPermit(_0xfd00ad) {
  const _0x48474e = await api("delPermit", {
    code: session.code,
    id: _0xfd00ad
  });
  if (!_0x48474e.ok) {
    toast(errText(_0x48474e));
    return;
  }
  $("xNew").innerHTML = "";
  loadData();
}
function renderCards() {
  $("qList").innerHTML = seen().map(_0x383bd9 => "<div class=\"emp\"><div class=\"who\">" + avatar(_0x383bd9) + "<div class=\"emp-info\"><b>" + esc(_0x383bd9.name) + "</b><div class=\"small\">" + esc(t("code_lbl", {
    c: _0x383bd9.num
  })) + (_0x383bd9.job ? " · " + esc(_0x383bd9.job) : "") + "</div></div></div><div class=\"acts\"><button type=\"button\" class=\"smallBtn\" onclick=\"openCard(" + q(_0x383bd9.id) + ")\">🪪 " + esc(t("q_card")) + "</button></div></div>").join("") || "<p class=\"small\" style=\"text-align:center\">" + esc(t("w_none")) + "</p>";
}
function rrect(_0x50a940, _0x3e2f0c, _0x1a292f, _0x29114a, _0x38e1d2, _0xda85c5) {
  _0x50a940.beginPath();
  _0x50a940.moveTo(_0x3e2f0c + _0xda85c5, _0x1a292f);
  _0x50a940.arcTo(_0x3e2f0c + _0x29114a, _0x1a292f, _0x3e2f0c + _0x29114a, _0x1a292f + _0x38e1d2, _0xda85c5);
  _0x50a940.arcTo(_0x3e2f0c + _0x29114a, _0x1a292f + _0x38e1d2, _0x3e2f0c, _0x1a292f + _0x38e1d2, _0xda85c5);
  _0x50a940.arcTo(_0x3e2f0c, _0x1a292f + _0x38e1d2, _0x3e2f0c, _0x1a292f, _0xda85c5);
  _0x50a940.arcTo(_0x3e2f0c, _0x1a292f, _0x3e2f0c + _0x29114a, _0x1a292f, _0xda85c5);
  _0x50a940.closePath();
}
function fitText(_0x42e6d7, _0x17168f, _0x3c4a84, _0x2027df, _0x2f9dea, _0x5edc68, _0x7c8926) {
  for (; _0x2027df > _0x2f9dea; _0x2027df -= 4) {
    _0x42e6d7.font = _0x3c4a84 + " " + _0x2027df + "px " + _0x7c8926;
    if (_0x42e6d7.measureText(_0x17168f).width <= _0x5edc68) {
      break;
    }
  }
  _0x42e6d7.font = _0x3c4a84 + " " + _0x2027df + "px " + _0x7c8926;
}
function loadImg(_0x2c81d3) {
  return new Promise(_0x4c147f => {
    const _0x404eca = new Image();
    _0x404eca.onload = () => _0x4c147f(_0x404eca);
    _0x404eca.onerror = () => _0x4c147f(null);
    _0x404eca.src = _0x2c81d3;
  });
}
let cardEmp = null;
async function drawCard(_0x706ab6) {
  const _0x52d541 = 2022;
  const _0x2eb00a = 1276;
  const _0x2288b3 = $("cdCanvas");
  const _0x282b06 = _0x2288b3.getContext("2d");
  const _0x238813 = "'Readex Pro','Outfit',sans-serif";
  _0x2288b3.width = _0x52d541;
  _0x2288b3.height = _0x2eb00a;
  try {
    await Promise.all([document.fonts.load("600 100px 'Readex Pro'"), document.fonts.load("300 100px 'Outfit'")]);
  } catch (_0x378d6e) {}
  const _0x1efb09 = _0x282b06.createLinearGradient(0, 0, _0x52d541, _0x2eb00a);
  _0x1efb09.addColorStop(0, "#081424");
  _0x1efb09.addColorStop(1, "#03070d");
  _0x282b06.fillStyle = _0x1efb09;
  _0x282b06.fillRect(0, 0, _0x52d541, _0x2eb00a);
  const _0x4fc858 = _0x282b06.createRadialGradient(_0x52d541 * 0.3, 0, 0, _0x52d541 * 0.3, 0, _0x52d541 * 0.75);
  _0x4fc858.addColorStop(0, "rgba(91,141,239,0.24)");
  _0x4fc858.addColorStop(1, "rgba(91,141,239,0)");
  _0x282b06.fillStyle = _0x4fc858;
  _0x282b06.fillRect(0, 0, _0x52d541, _0x2eb00a);
  _0x282b06.strokeStyle = "#5b8def";
  _0x282b06.lineWidth = 8;
  rrect(_0x282b06, 34, 34, _0x52d541 - 68, _0x2eb00a - 68, 72);
  _0x282b06.stroke();
  _0x282b06.textBaseline = "middle";
  _0x282b06.textAlign = "left";
  _0x282b06.direction = "ltr";
  _0x282b06.fillStyle = "#ffffff";
  _0x282b06.font = "300 92px 'Outfit',sans-serif";
  try {
    _0x282b06.letterSpacing = "30px";
  } catch (_0x26af98) {}
  _0x282b06.fillText("PINETAGE", 120, 170);
  try {
    _0x282b06.letterSpacing = "0px";
  } catch (_0x229ee7) {}
  _0x282b06.fillStyle = "rgba(91,141,239,0.55)";
  _0x282b06.fillRect(120, 250, 1090, 4);
  const _0x2c8705 = 330;
  const _0x3aa5a2 = 640;
  const _0x5b18e4 = 205;
  _0x282b06.save();
  _0x282b06.beginPath();
  _0x282b06.arc(_0x2c8705, _0x3aa5a2, _0x5b18e4, 0, Math.PI * 2);
  _0x282b06.closePath();
  _0x282b06.fillStyle = "rgba(91,141,239,0.12)";
  _0x282b06.fill();
  _0x282b06.clip();
  const _0x5724cb = _0x706ab6.av && avCache[_0x706ab6.av];
  const _0x12087a = _0x5724cb && _0x5724cb !== "wait" ? await loadImg(_0x5724cb) : null;
  if (_0x12087a) {
    const _0x3da5b2 = Math.min(_0x12087a.width, _0x12087a.height);
    _0x282b06.drawImage(_0x12087a, (_0x12087a.width - _0x3da5b2) / 2, (_0x12087a.height - _0x3da5b2) / 2, _0x3da5b2, _0x3da5b2, _0x2c8705 - _0x5b18e4, _0x3aa5a2 - _0x5b18e4, _0x5b18e4 * 2, _0x5b18e4 * 2);
  } else {
    _0x282b06.fillStyle = "#c7d8fb";
    _0x282b06.textAlign = "center";
    _0x282b06.font = "600 200px " + _0x238813;
    _0x282b06.fillText(String(_0x706ab6.name || "?").trim().charAt(0), _0x2c8705, _0x3aa5a2 + 10);
    _0x282b06.textAlign = "left";
  }
  _0x282b06.restore();
  _0x282b06.strokeStyle = "#5b8def";
  _0x282b06.lineWidth = 7;
  _0x282b06.beginPath();
  _0x282b06.arc(_0x2c8705, _0x3aa5a2, _0x5b18e4, 0, Math.PI * 2);
  _0x282b06.stroke();
  const _0x1ca967 = 600;
  const _0x5f03df = 640;
  _0x282b06.fillStyle = "#ffffff";
  fitText(_0x282b06, _0x706ab6.name, 600, 112, 56, _0x5f03df, _0x238813);
  _0x282b06.fillText(_0x706ab6.name, _0x1ca967, 540);
  if (_0x706ab6.job) {
    _0x282b06.fillStyle = "#c7d8fb";
    fitText(_0x282b06, _0x706ab6.job, 400, 64, 40, _0x5f03df, _0x238813);
    _0x282b06.fillText(_0x706ab6.job, _0x1ca967, 680);
  }
  _0x282b06.fillStyle = "#9fb7dd";
  _0x282b06.font = "500 66px 'Outfit',sans-serif";
  _0x282b06.fillText("N° " + _0x706ab6.num, _0x1ca967, 800);
  _0x282b06.fillStyle = "rgba(159,183,221,0.75)";
  _0x282b06.font = "300 40px 'Outfit',sans-serif";
  try {
    _0x282b06.letterSpacing = "10px";
  } catch (_0x59fc7e) {}
  _0x282b06.fillText(_0x706ab6.kind === "admin" ? "RH" : "STAFF", 120, 1120);
  try {
    _0x282b06.letterSpacing = "0px";
  } catch (_0x30f337) {}
  const _0x1abde5 = 640;
  const _0x1a34e4 = _0x52d541 - 120 - _0x1abde5;
  const _0x2c1757 = (_0x2eb00a - _0x1abde5) / 2 + 20;
  _0x282b06.fillStyle = "#ffffff";
  rrect(_0x282b06, _0x1a34e4, _0x2c1757, _0x1abde5, _0x1abde5, 44);
  _0x282b06.fill();
  const _0x1d272a = window.qrcode(0, "M");
  _0x1d272a.addData("PT:" + _0x706ab6.qr);
  _0x1d272a.make();
  const _0x1917d0 = _0x1d272a.getModuleCount();
  const _0x524f13 = Math.floor((_0x1abde5 - 90) / _0x1917d0);
  const _0x548f2e = (_0x1abde5 - _0x524f13 * _0x1917d0) / 2;
  _0x282b06.fillStyle = "#000000";
  for (let _0xc25e7b = 0; _0xc25e7b < _0x1917d0; _0xc25e7b++) {
    for (let _0x18ac9a = 0; _0x18ac9a < _0x1917d0; _0x18ac9a++) {
      if (_0x1d272a.isDark(_0xc25e7b, _0x18ac9a)) {
        _0x282b06.fillRect(_0x1a34e4 + _0x548f2e + _0x18ac9a * _0x524f13, _0x2c1757 + _0x548f2e + _0xc25e7b * _0x524f13, _0x524f13, _0x524f13);
      }
    }
  }
}
async function openCard(_0x4484cf) {
  const _0xd298da = findEmp(_0x4484cf);
  if (!_0xd298da || !_0xd298da.qr) {
    return;
  }
  cardEmp = _0xd298da;
  $("cdModal").hidden = false;
  await drawCard(_0xd298da);
}
function closeCard() {
  $("cdModal").hidden = true;
  cardEmp = null;
}
function saveBlob(_0x3a42b1, _0x1493e7) {
  const _0x47d5ba = document.createElement("a");
  _0x47d5ba.href = URL.createObjectURL(_0x3a42b1);
  _0x47d5ba.download = _0x1493e7;
  document.body.appendChild(_0x47d5ba);
  _0x47d5ba.click();
  _0x47d5ba.remove();
  setTimeout(() => URL.revokeObjectURL(_0x47d5ba.href), 4000);
}
function cardName(_0x38ada0) {
  return "Pinetage-card-" + (cardEmp ? cardEmp.num : "") + "." + _0x38ada0;
}
function cardPrint() {
  const _0xbdce4f = $("cdCanvas").toDataURL("image/png");
  const _0xff22b9 = window.open("", "_blank");
  if (!_0xff22b9) {
    cardPng();
    return;
  }
  _0xff22b9.document.write("<!DOCTYPE html><title>" + esc(cardName("png")) + "</title><style>@page{margin:10mm}body{margin:0}img{width:85.6mm;height:54mm;display:block}</style><img alt=\"\" src=\"" + _0xbdce4f + "\" onload=\"setTimeout(function(){window.print()},250)\">");
  _0xff22b9.document.close();
}
function cardPng() {
  $("cdCanvas").toBlob(_0x2c91a1 => {
    if (_0x2c91a1) {
      saveBlob(_0x2c91a1, cardName("png"));
    }
  }, "image/png");
}
function pdfFromJpeg(_0x3f3e21, _0x2be35b, _0x462552) {
  const _0x2d6fa3 = "242.65";
  const _0x411d53 = "153.07";
  const _0x4ad258 = new TextEncoder();
  const _0x577309 = [];
  const _0x51c74b = [];
  let _0x23d4c6 = 0;
  const _0x5c91ef = _0x4adcbb => {
    const _0x1ab028 = typeof _0x4adcbb === "string" ? _0x4ad258.encode(_0x4adcbb) : _0x4adcbb;
    _0x577309.push(_0x1ab028);
    _0x23d4c6 += _0x1ab028.length;
  };
  const _0x32f19b = (_0x18ee4d, _0x6dff10) => {
    _0x51c74b[_0x18ee4d] = _0x23d4c6;
    _0x5c91ef(_0x18ee4d + " 0 obj\n" + _0x6dff10 + "\nendobj\n");
  };
  _0x5c91ef("%PDF-1.4\n");
  _0x32f19b(1, "<</Type/Catalog/Pages 2 0 R>>");
  _0x32f19b(2, "<</Type/Pages/Kids[3 0 R]/Count 1>>");
  _0x32f19b(3, "<</Type/Page/Parent 2 0 R/MediaBox[0 0 " + _0x2d6fa3 + " " + _0x411d53 + "]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>");
  _0x51c74b[4] = _0x23d4c6;
  _0x5c91ef("4 0 obj\n<</Type/XObject/Subtype/Image/Width " + _0x2be35b + "/Height " + _0x462552 + "/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length " + _0x3f3e21.length + ">>\nstream\n");
  _0x5c91ef(_0x3f3e21);
  _0x5c91ef("\nendstream\nendobj\n");
  const _0x17ef81 = "q " + _0x2d6fa3 + " 0 0 " + _0x411d53 + " 0 0 cm /I Do Q";
  _0x32f19b(5, "<</Length " + _0x17ef81.length + ">>\nstream\n" + _0x17ef81 + "\nendstream");
  const _0x235e99 = _0x23d4c6;
  _0x5c91ef("xref\n0 6\n0000000000 65535 f \n");
  for (let _0x28dc6c = 1; _0x28dc6c < 6; _0x28dc6c++) {
    _0x5c91ef(String(_0x51c74b[_0x28dc6c]).padStart(10, "0") + " 00000 n \n");
  }
  _0x5c91ef("trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n" + _0x235e99 + "\n%%EOF\n");
  return new Blob(_0x577309, {
    type: "application/pdf"
  });
}
function cardPdf() {
  const _0xe719fa = $("cdCanvas");
  _0xe719fa.toBlob(async _0x1d1c56 => {
    if (_0x1d1c56) {
      saveBlob(pdfFromJpeg(new Uint8Array(await _0x1d1c56.arrayBuffer()), _0xe719fa.width, _0xe719fa.height), cardName("pdf"));
    }
  }, "image/jpeg", 0.95);
}
function geoCan() {
  return !!navigator.geolocation && camSecure();
}
function geoPos(_0xd4b927) {
  const _0x515d04 = _0xd4b927.coords;
  const _0x5ad25a = {
    lat: _0x515d04.latitude,
    lng: _0x515d04.longitude
  };
  if (_0x515d04.accuracy != null && isFinite(_0x515d04.accuracy)) {
    _0x5ad25a.acc = Math.min(100000, Math.round(_0x515d04.accuracy));
  }
  if (_0x515d04.speed != null && isFinite(_0x515d04.speed) && _0x515d04.speed >= 0) {
    _0x5ad25a.speed = Math.min(100, _0x515d04.speed);
  }
  return _0x5ad25a;
}
function getGeo(_0x262f20) {
  return new Promise(_0x553d5c => {
    if (!geoCan()) {
      _0x553d5c(null);
      return;
    }
    let _0x175490 = false;
    const _0x2e5579 = _0x1d47e7 => {
      if (!_0x175490) {
        _0x175490 = true;
        _0x553d5c(_0x1d47e7);
      }
    };
    setTimeout(() => _0x2e5579(null), _0x262f20 + 500);
    try {
      navigator.geolocation.getCurrentPosition(_0x33a4db => _0x2e5579(geoPos(_0x33a4db)), () => _0x2e5579(null), {
        enableHighAccuracy: true,
        timeout: _0x262f20,
        maximumAge: 15000
      });
    } catch (_0x2dd18c) {
      _0x2e5579(null);
    }
  });
}
function fmtM(_0x5130f4) {
  _0x5130f4 = Number(_0x5130f4) || 0;
  if (_0x5130f4 < 1000) {
    return Math.round(_0x5130f4) + " m";
  } else {
    return (_0x5130f4 / 1000).toFixed(1) + " km";
  }
}
const TRK = "pt_trk_" + (HOTEL || "");
let geoW = null;
let geoId = null;
let geoLast = 0;
let geoBusy = false;
function trkGet() {
  try {
    const _0xb9a09d = JSON.parse(localStorage.getItem(TRK) || "null");
    if (_0xb9a09d && _0xb9a09d.tk) {
      return _0xb9a09d;
    } else {
      return null;
    }
  } catch (_0x1466d0) {
    return null;
  }
}
function trkUi() {
  const _0x59fe48 = !!trkGet();
  $("gPhone").hidden = _0x59fe48;
  $("geoBtn").hidden = _0x59fe48;
  $("geoOff").hidden = !_0x59fe48;
  $("trkChip").hidden = !_0x59fe48;
}
function geoStop() {
  if (geoW != null) {
    try {
      navigator.geolocation.clearWatch(geoW);
    } catch (_0x1f6d38) {}
  }
  geoW = null;
  geoId = null;
}
function gsMsg(_0x476ab3, _0x12a8c5) {
  const _0x3bbb90 = $("gShareMsg");
  _0x3bbb90.className = "small " + (_0x12a8c5 || "");
  _0x3bbb90.innerHTML = _0x476ab3;
  _0x3bbb90.hidden = !_0x476ab3;
}
function trkStart() {
  const _0x2aaac3 = trkGet();
  if (!_0x2aaac3 || geoW != null || !geoCan()) {
    return;
  }
  geoId = {
    tk: _0x2aaac3.tk
  };
  geoLast = 0;
  geoW = navigator.geolocation.watchPosition(geoSend, () => {
    if (geoW != null) {
      gsMsg(esc(t("g_nopos")), "warn");
    }
  }, {
    enableHighAccuracy: true,
    maximumAge: 10000,
    timeout: 30000
  });
}
async function geoShare() {
  if (!session || trkGet()) {
    return;
  }
  const _0x490b9d = $("gPhone").value.replace(/[^0-9+ ()-]/g, "").trim();
  if (_0x490b9d.replace(/\D/g, "").length < 8) {
    gsMsg(esc(t("trk_bad")), "warn");
    return;
  }
  if (!geoCan()) {
    gsMsg(esc(t(camSecure() ? "g_nopos" : "cam_insecure")), "warn");
    return;
  }
  const _0x56c659 = new Date();
  const _0x287099 = await api("pair", {
    code: session.code,
    phone: _0x490b9d,
    when: today() + " " + p2(_0x56c659.getHours()) + ":" + p2(_0x56c659.getMinutes())
  });
  if (!_0x287099.ok) {
    gsMsg(esc(_0x287099.err === "nophone" ? t("trk_none") : _0x287099.err === "dupphone" ? t("trk_dup") : errText(_0x287099)), "warn");
    return;
  }
  try {
    localStorage.setItem(TRK, JSON.stringify({
      tk: _0x287099.tk,
      name: _0x287099.name
    }));
  } catch (_0x4ba6af) {}
  $("gPhone").value = "";
  trkUi();
  gsMsg("<b>" + esc(_0x287099.name) + "</b><br>" + esc(t("geo_wait")));
  trkStart();
}
function trkOff() {
  if (!session) {
    return;
  }
  geoStop();
  try {
    localStorage.setItem(TRK, "");
  } catch (_0x5e063f) {}
  trkUi();
  gsMsg("");
}
async function geoSend(_0x13e9de) {
  if (geoW == null || geoBusy || Date.now() - geoLast < 20000) {
    return;
  }
  geoBusy = true;
  geoLast = Date.now();
  const _0x3d391f = new Date();
  const _0x23567d = await api("track", Object.assign({
    geo: geoPos(_0x13e9de),
    time: p2(_0x3d391f.getHours()) + ":" + p2(_0x3d391f.getMinutes()),
    date: today(),
    ts: _0x3d391f.getTime()
  }, geoId));
  geoBusy = false;
  if (geoW == null) {
    return;
  }
  if (!_0x23567d.ok) {
    if (_0x23567d.err === "code") {
      geoStop();
      try {
        localStorage.setItem(TRK, "");
      } catch (_0x2aa947) {}
      trkUi();
      gsMsg("");
    }
    return;
  }
  if (_0x23567d.auto) {
    gsMsg("<b>" + esc(_0x23567d.name) + "</b><br>" + esc(t("geo_auto")));
    return;
  }
  gsMsg("<b>" + esc(_0x23567d.name) + "</b><br>" + esc(_0x23567d.state === "inside" ? t("geo_in") + " · " + fmtM(_0x23567d.dist) : _0x23567d.state === "outside" ? t("geo_out", {
    d: fmtM(_0x23567d.dist)
  }) : t("geo_unc")) + (_0x23567d.eta ? "<br>⏱️ " + esc(t("geo_eta", {
    m: fmtMin(_0x23567d.eta)
  })) : "") + "<br><span class=\"small\">" + esc(t("geo_keep")) + "</span>", _0x23567d.state === "inside" ? "good" : "warn");
}
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    trkStart();
  }
});
setTimeout(() => {
  trkUi();
  trkStart();
}, 0);
function empTot() {
  const _0x23f522 = mins($("eStart").value);
  const _0x4392a8 = mins($("eEnd").value);
  const _0x332621 = _0x23f522 != null && _0x4392a8 != null ? ((_0x4392a8 - _0x23f522) % 1440 + 1440) % 1440 : 0;
  const _0x352082 = $("eTot");
  _0x352082.textContent = _0x332621 ? t("w_tot", {
    h: fmtMin(_0x332621)
  }) : t("w_tot_no");
  _0x352082.className = "small " + (_0x332621 ? "good" : "warn");
}
function gpsPoints() {
  const _0x13ff50 = {};
  const _0x39a10c = (_0x306a7e, _0x366ca1, _0x3668a1, _0x23641a) => {
    if (_0x306a7e && _0x3668a1.lat != null && (!_0x13ff50[_0x306a7e] || _0x13ff50[_0x306a7e].ts < _0x23641a)) {
      _0x13ff50[_0x306a7e] = {
        name: _0x366ca1,
        lat: _0x3668a1.lat,
        lng: _0x3668a1.lng,
        dist: _0x3668a1.dist,
        acc: _0x3668a1.acc,
        st: _0x3668a1.st,
        ts: _0x23641a
      };
    }
  };
  todayRecs.forEach(_0x8612d0 => {
    if (_0x8612d0.geo) {
      _0x39a10c(_0x8612d0.pid, _0x8612d0.name, {
        lat: _0x8612d0.lat,
        lng: _0x8612d0.lng,
        dist: _0x8612d0.dist,
        acc: _0x8612d0.acc,
        st: _0x8612d0.geo
      }, _0x8612d0.ts);
    }
  });
  const _0x2bc479 = new Date();
  _0x2bc479.setHours(0, 0, 0, 0);
  gev.forEach(_0x533bdf => {
    if (_0x533bdf.at - skew >= _0x2bc479.getTime()) {
      _0x39a10c(_0x533bdf.pid, _0x533bdf.name, {
        lat: _0x533bdf.lat,
        lng: _0x533bdf.lng,
        dist: _0x533bdf.dist,
        acc: _0x533bdf.acc,
        st: _0x533bdf.kind === "exit" ? "outside" : "inside"
      }, _0x533bdf.at - skew);
    }
  });
  return Object.keys(_0x13ff50).map(_0x393554 => _0x13ff50[_0x393554]).sort((_0x4eb8b4, _0x434650) => _0x434650.ts - _0x4eb8b4.ts);
}
function gpsMap(_0x42ef6a) {
  const _0x15a02d = 62;
  const _0xe888c9 = _0x15a02d / hotel.radius;
  const _0x96971f = Math.PI / 180;
  let _0x45976 = "<svg viewBox=\"-160 -160 320 320\" role=\"img\" aria-label=\"GPS\"><circle r=\"150\" fill=\"rgba(4,9,18,.75)\" stroke=\"rgba(91,141,239,.25)\"/><circle r=\"" + _0x15a02d * 2 + "\" fill=\"none\" stroke=\"rgba(91,141,239,.14)\" stroke-dasharray=\"3 5\"/><line x1=\"-150\" x2=\"150\" stroke=\"rgba(91,141,239,.1)\"/><line y1=\"-150\" y2=\"150\" stroke=\"rgba(91,141,239,.1)\"/><circle r=\"" + _0x15a02d + "\" fill=\"rgba(91,141,239,.1)\" stroke=\"#5b8def\" stroke-width=\"1.5\"/><text y=\"" + (_0x15a02d + 13) + "\" text-anchor=\"middle\" font-size=\"10\" fill=\"#c7d8fb\">" + hotel.radius + " m</text>";
  _0x42ef6a.forEach(_0x1ffe77 => {
    let _0x5f94ec = (_0x1ffe77.lng - hotel.lng) * Math.cos(hotel.lat * _0x96971f) * 111320 * _0xe888c9;
    let _0x50ce69 = -(_0x1ffe77.lat - hotel.lat) * 110540 * _0xe888c9;
    const _0x51ca82 = Math.sqrt(_0x5f94ec * _0x5f94ec + _0x50ce69 * _0x50ce69);
    if (_0x51ca82 > 142) {
      _0x5f94ec = _0x5f94ec / _0x51ca82 * 142;
      _0x50ce69 = _0x50ce69 / _0x51ca82 * 142;
    }
    const _0x44538e = _0x1ffe77.st === "inside" ? "#00f076" : _0x1ffe77.st === "outside" ? "#ffb020" : "#9fb7dd";
    _0x45976 += "<circle cx=\"" + _0x5f94ec.toFixed(1) + "\" cy=\"" + _0x50ce69.toFixed(1) + "\" r=\"5\" fill=\"" + _0x44538e + "\" stroke=\"#03070d\"/><text x=\"" + _0x5f94ec.toFixed(1) + "\" y=\"" + (_0x50ce69 - 9).toFixed(1) + "\" text-anchor=\"middle\" font-size=\"10\" fill=\"#fff\">" + esc(_0x1ffe77.name) + "</text>";
  });
  return _0x45976 + "<circle r=\"6\" fill=\"#5b8def\"/><text y=\"-11\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#fff\">🏨 " + esc(t("g_hotel")) + "</text></svg>";
}
function gDist(_0x459f48) {
  if (_0x459f48.st === "uncertain" || _0x459f48.dist == null) {
    return esc(t("g_uncertain"));
  } else {
    return fmtM(_0x459f48.dist);
  }
}
function renderGps() {
  if (!$("cardG") || !session) {
    return;
  }
  const _0x4b601a = !!hotel && hotel.lat != null && hotel.lng != null;
  const _0x3d8310 = _0x4b601a ? gpsPoints() : [];
  $("gOff").hidden = _0x4b601a;
  $("gMapBox").hidden = !_0x4b601a;
  if (_0x4b601a) {
    $("gMap").innerHTML = gpsMap(_0x3d8310);
    $("gLink").href = "https://www.openstreetmap.org/?mlat=" + hotel.lat + "&mlon=" + hotel.lng + "#map=17/" + hotel.lat + "/" + hotel.lng;
  }
  const _0x3e2c4e = {
    inside: "ok",
    outside: "flex",
    uncertain: "off"
  };
  $("gLast").innerHTML = _0x3d8310.map(_0x23277a => "<div class=\"emp\"><div class=\"emp-info\"><b>" + esc(_0x23277a.name) + "</b><div class=\"small\">" + gDist(_0x23277a) + (_0x23277a.acc != null ? " · ±" + fmtM(_0x23277a.acc) : "") + " · ⏰ " + hm(_0x23277a.ts) + "</div></div><span class=\"badge " + _0x3e2c4e[_0x23277a.st] + "\">" + esc(t("g_" + _0x23277a.st)) + "</span></div>").join("") || "<p class=\"small\" style=\"text-align:center\">" + esc(t("g_none")) + "</p>";
  $("gHist").innerHTML = gev.map(_0x44a6c9 => {
    const _0x1c607f = new Date(_0x44a6c9.at - skew);
    return "<div class=\"op" + (/^(contradiction|linger|noshow|overdue|ended|scanout)$/.test(_0x44a6c9.kind) ? " alert" : "") + "\"><span>" + p2(_0x1c607f.getDate()) + "/" + p2(_0x1c607f.getMonth() + 1) + " " + hm(_0x44a6c9.at - skew) + "</span> — <b>" + esc(_0x44a6c9.name) + "</b> · " + esc(t("g_" + _0x44a6c9.kind)) + (_0x44a6c9.dist != null ? " · " + fmtM(_0x44a6c9.dist) : "") + "</div>";
  }).join("") || "<p class=\"small\" style=\"text-align:center\">" + esc(t("g_none")) + "</p>";
}
function fillGps(_0x34d6e4) {
  renderGps();
  const _0x34bc0e = document.activeElement;
  if (!_0x34d6e4 && _0x34bc0e && /^g(Lat|Lng|Rad)$/.test(_0x34bc0e.id)) {
    return;
  }
  $("gLat").value = hotel && hotel.lat != null ? hotel.lat : "";
  $("gLng").value = hotel && hotel.lng != null ? hotel.lng : "";
  $("gRad").value = hotel ? hotel.radius : 300;
}
async function gpsHere() {
  const _0x1ca8ac = await getGeo(15000);
  if (!_0x1ca8ac) {
    toast(t("g_nopos"));
    return;
  }
  $("gLat").value = _0x1ca8ac.lat.toFixed(6);
  $("gLng").value = _0x1ca8ac.lng.toFixed(6);
}
async function saveGps() {
  const _0x51a4d0 = parseFloat($("gLat").value);
  const _0x1ac10d = parseFloat($("gLng").value);
  const _0x5a393b = Math.round(Number($("gRad").value) || 0);
  if (!(_0x51a4d0 >= -90) || !(_0x51a4d0 <= 90) || !(_0x1ac10d >= -180) || !(_0x1ac10d <= 180)) {
    toast(t("g_bad"));
    return;
  }
  if (_0x5a393b < 300 || _0x5a393b > 700) {
    toast(t("g_rad_bad"));
    return;
  }
  const _0x7c2612 = await api("settings", {
    code: session.code,
    hotelLat: _0x51a4d0,
    hotelLng: _0x1ac10d,
    hotelRadius: _0x5a393b
  });
  if (!_0x7c2612.ok) {
    toast(errText(_0x7c2612));
    return;
  }
  toast(t("saved"));
  await loadData();
  fillGps(true);
}
function editing() {
  const _0x17d670 = document.activeElement;
  return !!$("editArea").innerHTML || !!$("editAreaB").innerHTML || !$("cdModal").hidden || !$("phModal").hidden || !!_0x17d670 && /^(INPUT|SELECT|TEXTAREA)$/.test(_0x17d670.tagName);
}
setInterval(() => {
  if (session && ADMIN.indexOf(tab) >= 0 && allowed(tab) && !document.hidden && !editing() && ptAuto()) {
    loadData();
  }
}, 15000);
const CRC_T = (() => {
  const _0x254daa = [];
  for (let _0x284012 = 0; _0x284012 < 256; _0x284012++) {
    let _0x2d9ad4 = _0x284012;
    for (let _0x297e66 = 0; _0x297e66 < 8; _0x297e66++) {
      _0x2d9ad4 = _0x2d9ad4 & 1 ? _0x2d9ad4 >>> 1 ^ -306674912 : _0x2d9ad4 >>> 1;
    }
    _0x254daa[_0x284012] = _0x2d9ad4 >>> 0;
  }
  return _0x254daa;
})();
function crc32(_0x1a4b14) {
  let _0x35cfa6 = -1;
  for (let _0x33b90b = 0; _0x33b90b < _0x1a4b14.length; _0x33b90b++) {
    _0x35cfa6 = CRC_T[(_0x35cfa6 ^ _0x1a4b14[_0x33b90b]) & 255] ^ _0x35cfa6 >>> 8;
  }
  return (_0x35cfa6 ^ -1) >>> 0;
}
function zipStore(_0x21c03d) {
  const _0x2a6a11 = new TextEncoder();
  const _0x52eb0b = [];
  const _0xe81b84 = [];
  let _0x5edbe7 = 0;
  let _0x247b28 = 0;
  _0x21c03d.forEach(_0x1e814 => {
    const _0x31bddb = _0x2a6a11.encode(_0x1e814.name);
    const _0x58435e = _0x2a6a11.encode(_0x1e814.text);
    const _0x3d2a4b = crc32(_0x58435e);
    const _0x417e51 = new DataView(new ArrayBuffer(30));
    _0x417e51.setUint32(0, 67324752, true);
    _0x417e51.setUint16(4, 20, true);
    _0x417e51.setUint16(6, 2048, true);
    _0x417e51.setUint16(12, 33, true);
    _0x417e51.setUint32(14, _0x3d2a4b, true);
    _0x417e51.setUint32(18, _0x58435e.length, true);
    _0x417e51.setUint32(22, _0x58435e.length, true);
    _0x417e51.setUint16(26, _0x31bddb.length, true);
    _0x52eb0b.push(new Uint8Array(_0x417e51.buffer), _0x31bddb, _0x58435e);
    const _0x4e7ea3 = new DataView(new ArrayBuffer(46));
    _0x4e7ea3.setUint32(0, 33639248, true);
    _0x4e7ea3.setUint16(4, 20, true);
    _0x4e7ea3.setUint16(6, 20, true);
    _0x4e7ea3.setUint16(8, 2048, true);
    _0x4e7ea3.setUint16(14, 33, true);
    _0x4e7ea3.setUint32(16, _0x3d2a4b, true);
    _0x4e7ea3.setUint32(20, _0x58435e.length, true);
    _0x4e7ea3.setUint32(24, _0x58435e.length, true);
    _0x4e7ea3.setUint16(28, _0x31bddb.length, true);
    _0x4e7ea3.setUint32(42, _0x5edbe7, true);
    _0xe81b84.push(new Uint8Array(_0x4e7ea3.buffer), _0x31bddb);
    _0x5edbe7 += 30 + _0x31bddb.length + _0x58435e.length;
    _0x247b28 += 46 + _0x31bddb.length;
  });
  const _0x3a7e40 = new DataView(new ArrayBuffer(22));
  _0x3a7e40.setUint32(0, 101010256, true);
  _0x3a7e40.setUint16(8, _0x21c03d.length, true);
  _0x3a7e40.setUint16(10, _0x21c03d.length, true);
  _0x3a7e40.setUint32(12, _0x247b28, true);
  _0x3a7e40.setUint32(16, _0x5edbe7, true);
  return new Blob(_0x52eb0b.concat(_0xe81b84, [new Uint8Array(_0x3a7e40.buffer)]), {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  });
}
function xCell(_0x31dd15, _0x3308a6, _0x155739) {
  const _0x103513 = "ABCDEFGHIJKLMN"[_0x31dd15] + _0x3308a6;
  if (_0x155739 && _0x155739.f && typeof _0x155739.v === "string") {
    return "<c r=\"" + _0x103513 + "\" t=\"str\"><f>" + esc(_0x155739.f) + "</f><v>" + esc(_0x155739.v) + "</v></c>";
  }
  if (_0x155739 && _0x155739.f) {
    return "<c r=\"" + _0x103513 + "\"><f>" + esc(_0x155739.f) + "</f><v>" + _0x155739.v + "</v></c>";
  }
  if (typeof _0x155739 === "number") {
    return "<c r=\"" + _0x103513 + "\"><v>" + _0x155739 + "</v></c>";
  }
  return "<c r=\"" + _0x103513 + "\" t=\"inlineStr\"><is><t xml:space=\"preserve\">" + esc(_0x155739) + "</t></is></c>";
}
function xSheet(_0x3af48c, _0x5015d9, _0xf4e02a) {
  return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?><worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><sheetViews><sheetView workbookViewId=\"0\"" + (lang === "ar" ? " rightToLeft=\"1\"" : "") + "/></sheetViews><cols>" + _0x5015d9.map((_0x49c315, _0x4ce3ad) => "<col min=\"" + (_0x4ce3ad + 1) + "\" max=\"" + (_0x4ce3ad + 1) + "\" width=\"" + _0x49c315 + "\" customWidth=\"1\"/>").join("") + "</cols><sheetData>" + _0x3af48c.map((_0x65bfa, _0x215ca9) => "<row r=\"" + (_0x215ca9 + 1) + "\">" + _0x65bfa.map((_0x133544, _0xa2fead) => xCell(_0xa2fead, _0x215ca9 + 1, _0x133544)).join("") + "</row>").join("") + "</sheetData>" + (_0xf4e02a || "") + "</worksheet>";
}
function buildXlsx(_0x2361a7) {
  const _0x5d981e = _0x2361a7 ? payroll(admins).concat(payroll(employees)) : payroll(employees);
  const _0x2c654c = viewY + "-" + p2(viewM + 1);
  const _0xbfcb88 = baseDays;
  const _0x344c1a = [[t("x_month"), _0x2c654c], ["#", t("th_name"), t("th_salary"), t("th_days"), t("th_due")]];
  _0x5d981e.forEach((_0x4ea854, _0x4cca4d) => {
    const _0x32e863 = _0x4cca4d + 3;
    _0x344c1a.push([_0x4ea854.num, _0x4ea854.name, _0x4ea854.salary, _0x4ea854.days, {
      f: "ROUND(C" + _0x32e863 + "*MIN(D" + _0x32e863 + "," + _0xbfcb88 + ")/" + _0xbfcb88 + ",2)",
      v: _0x4ea854.due
    }]);
  });
  const _0x278d0c = _0x571728 => _0x5d981e.reduce((_0x1b0a70, _0x3a2116) => _0x1b0a70 + _0x3a2116[_0x571728], 0);
  const _0x16ac05 = _0x5d981e.length + 2;
  if (_0x5d981e.length) {
    _0x344c1a.push([t("total"), "", {
      f: "SUM(C3:C" + _0x16ac05 + ")",
      v: _0x278d0c("salary")
    }, {
      f: "SUM(D3:D" + _0x16ac05 + ")",
      v: _0x278d0c("days")
    }, {
      f: "SUM(E3:E" + _0x16ac05 + ")",
      v: _0x278d0c("due")
    }]);
  }
  const _0x5e6c4f = _0x36cd5f => Math.round(_0x36cd5f / 60 * 100) / 100;
  const _0x31910c = t("x_yes");
  const _0x472bfb = t("x_no");
  const _0x445da0 = [[t("x_month"), _0x2c654c, t("x_mdays"), new Date(viewY, viewM + 1, 0).getDate(), t("m_base"), _0xbfcb88], ["#", t("th_name"), t("th_salary"), t("x_hday"), t("x_need"), t("x_hdone"), t("x_full"), t("th_hdue"), t("th_ot")]];
  _0x5d981e.forEach((_0x2ba758, _0x22270a) => {
    const _0x47d24c = _0x22270a + 3;
    _0x445da0.push([_0x2ba758.num, _0x2ba758.name, _0x2ba758.salary, _0x2ba758.hours, {
      f: "D" + _0x47d24c + "*$F$1",
      v: _0x5e6c4f(_0x2ba758.need)
    }, _0x5e6c4f(_0x2ba758.min), {
      f: "IF(F" + _0x47d24c + ">=E" + _0x47d24c + ",\"" + _0x31910c + "\",\"" + _0x472bfb + "\")",
      v: _0x2ba758.min >= _0x2ba758.need ? _0x31910c : _0x472bfb
    }, {
      f: "IF(E" + _0x47d24c + ">0,ROUND(C" + _0x47d24c + "*MIN(F" + _0x47d24c + ",E" + _0x47d24c + ")/E" + _0x47d24c + ",2),0)",
      v: _0x2ba758.hdue
    }, _0x5e6c4f(_0x2ba758.ot)]);
  });
  if (_0x5d981e.length) {
    _0x445da0.push([t("total"), "", {
      f: "SUM(C3:C" + _0x16ac05 + ")",
      v: _0x278d0c("salary")
    }, "", {
      f: "SUM(E3:E" + _0x16ac05 + ")",
      v: _0x5e6c4f(_0x278d0c("need"))
    }, {
      f: "SUM(F3:F" + _0x16ac05 + ")",
      v: _0x5e6c4f(_0x278d0c("min"))
    }, "", {
      f: "SUM(H3:H" + _0x16ac05 + ")",
      v: _0x278d0c("hdue")
    }, {
      f: "SUM(I3:I" + _0x16ac05 + ")",
      v: _0x5e6c4f(_0x278d0c("ot"))
    }]);
  }
  const _0x502a24 = _0x1f0fe1 => {
    const _0x444a27 = Math.max(0, Math.round(_0x1f0fe1));
    return Math.floor(_0x444a27 / 60) + "h " + p2(_0x444a27 % 60);
  };
  const _0x40a355 = new Date();
  const _0x4d9a7b = viewY === _0x40a355.getFullYear() && viewM === _0x40a355.getMonth();
  const _0x1bd3dc = [[t("x_month"), _0x2c654c, t("cur_pick"), curCode, t("m_base"), _0xbfcb88], ["#", t("th_name"), t("th_days"), t("x_hm"), t("x_hrate"), t("x_drate"), t("x_late"), t("x_break"), t("th_ot"), {
    f: "\"" + t("x_sal") + " (\"&$D$1&\")\"",
    v: t("x_sal") + " (" + curCode + ")"
  }, t("x_status"), t("th_adv"), t("th_rest")]];
  _0x5d981e.forEach((_0x841485, _0xecc02) => {
    const _0x4eefdb = _0xecc02 + 3;
    const _0x5353f5 = _0x4d9a7b ? dayState(_0x841485.emp) : null;
    _0x1bd3dc.push([_0x841485.num, _0x841485.name, _0x841485.days, _0x502a24(_0x841485.min), _0x841485.need > 0 ? cents(_0x841485.salary / (_0x841485.need / 60)) : 0, cents(_0x841485.salary / _0xbfcb88), _0x502a24(_0x841485.lateMin) + "min", _0x502a24(_0x841485.brk) + "min", _0x502a24(_0x841485.ot), _0x841485.hdue, _0x5353f5 ? t("d_" + _0x5353f5.st) + (_0x5353f5.late ? " · " + t("x_late") + " " + _0x502a24(_0x5353f5.lateBy) + "min" : "") : "", _0x841485.adv, {
      f: "ROUND(J" + _0x4eefdb + "-L" + _0x4eefdb + ",2)",
      v: _0x841485.rest
    }]);
  });
  if (_0x5d981e.length) {
    _0x1bd3dc.push([t("total"), "", {
      f: "SUM(C3:C" + _0x16ac05 + ")",
      v: _0x278d0c("days")
    }, _0x502a24(_0x278d0c("min")), "", "", _0x502a24(_0x278d0c("lateMin")) + "min", _0x502a24(_0x278d0c("brk")) + "min", _0x502a24(_0x278d0c("ot")), {
      f: "ROUND(SUM(J3:J" + _0x16ac05 + "),2)",
      v: cents(_0x278d0c("hdue"))
    }, "", {
      f: "ROUND(SUM(L3:L" + _0x16ac05 + "),2)",
      v: cents(_0x278d0c("adv"))
    }, {
      f: "ROUND(SUM(M3:M" + _0x16ac05 + "),2)",
      v: cents(_0x278d0c("rest"))
    }]);
  }
  const _0x3c74f9 = "<dataValidations count=\"1\"><dataValidation type=\"list\" allowBlank=\"1\" sqref=\"D1\"><formula1>\"" + ptCurList() + "\"</formula1></dataValidation></dataValidations>";
  const _0x1bfcf4 = [[t("th_name"), "#", t("th_date"), t("th_time"), t("th_type")]];
  records.forEach(_0x2fb4d0 => _0x1bfcf4.push([_0x2fb4d0.name, _0x2fb4d0.num == null ? "" : _0x2fb4d0.num, _0x2fb4d0.date, _0x2fb4d0.time, statusText(_0x2fb4d0)]));
  const _0x58087c = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>";
  return zipStore([{
    name: "[Content_Types].xml",
    text: _0x58087c + "<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\"><Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/><Default Extension=\"xml\" ContentType=\"application/xml\"/><Override PartName=\"/xl/styles.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml\"/><Override PartName=\"/xl/workbook.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml\"/><Override PartName=\"/xl/worksheets/sheet1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/><Override PartName=\"/xl/worksheets/sheet2.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/><Override PartName=\"/xl/worksheets/sheet3.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/><Override PartName=\"/xl/worksheets/sheet4.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/></Types>"
  }, {
    name: "_rels/.rels",
    text: _0x58087c + "<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\" Target=\"xl/workbook.xml\"/></Relationships>"
  }, {
    name: "xl/workbook.xml",
    text: _0x58087c + "<workbook xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\"><sheets><sheet name=\"" + esc(t("x_detail")) + "\" sheetId=\"4\" r:id=\"rId4\"/><sheet name=\"" + esc(t("x_pay")) + "\" sheetId=\"1\" r:id=\"rId1\"/><sheet name=\"" + esc(t("x_hours")) + "\" sheetId=\"3\" r:id=\"rId3\"/><sheet name=\"" + esc(t("x_log")) + "\" sheetId=\"2\" r:id=\"rId2\"/></sheets><calcPr fullCalcOnLoad=\"1\"/></workbook>"
  }, {
    name: "xl/_rels/workbook.xml.rels",
    text: _0x58087c + "<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"worksheets/sheet1.xml\"/><Relationship Id=\"rId2\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"worksheets/sheet2.xml\"/><Relationship Id=\"rId3\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"worksheets/sheet3.xml\"/><Relationship Id=\"rId4\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"worksheets/sheet4.xml\"/><Relationship Id=\"rId5\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles\" Target=\"styles.xml\"/></Relationships>"
  }, {
    name: "xl/styles.xml",
    text: ptStylesXml()
  }, {
    name: "xl/worksheets/sheet1.xml",
    text: xSheet(_0x344c1a, [14, 26, 16, 14, 16])
  }, {
    name: "xl/worksheets/sheet2.xml",
    text: xSheet(_0x1bfcf4, [26, 10, 14, 10, 24])
  }, {
    name: "xl/worksheets/sheet3.xml",
    text: xSheet(_0x445da0, [14, 26, 16, 14, 18, 18, 16, 18])
  }, {
    name: "xl/worksheets/sheet4.xml",
    text: ptSheet4(_0x5d981e)
  }]);
}
let sendBusy = false;
function xlsxName() {
  return "Pinetage-" + viewY + "-" + p2(viewM + 1) + ".xlsx";
}
async function sendXlsxTg(_0x279881) {
  if (sendBusy || !session) {
    return;
  }
  sendBusy = true;
  try {
    const _0x169f38 = new Uint8Array(await buildXlsx(_0x279881).arrayBuffer());
    let _0x3690dd = "";
    for (let _0x54a375 = 0; _0x54a375 < _0x169f38.length; _0x54a375 += 8000) {
      _0x3690dd += String.fromCharCode.apply(null, _0x169f38.subarray(_0x54a375, _0x54a375 + 8000));
    }
    const _0x4378aa = await api("report", {
      code: session.code,
      name: xlsxName(),
      b64: btoa(_0x3690dd),
      caption: $("mLabel").textContent
    });
    toast(!_0x4378aa.ok ? errText(_0x4378aa) : t(_0x4378aa.sent ? "x_tg_ok" : "x_tg_fail"));
  } catch (_0x2f28a1) {
    toast(t("x_tg_fail"));
  }
  sendBusy = false;
}
async function monthPdfGet() {
  if (sendBusy || !session) {
    return;
  }
  sendBusy = true;
  try {
    const _0x43d531 = await api("pdf", {
      code: session.code,
      ym: viewY + "-" + p2(viewM + 1)
    });
    if (!_0x43d531.ok || !_0x43d531.b64) {
      toast(_0x43d531.err === "forbidden" || _0x43d531.err === "auth" || _0x43d531.err === "blocked" ? errText(_0x43d531) : t("pdf_fail"));
    } else {
      const _0x4a9f14 = atob(_0x43d531.b64);
      const _0x454485 = new Uint8Array(_0x4a9f14.length);
      for (let _0x2e01ad = 0; _0x2e01ad < _0x4a9f14.length; _0x2e01ad++) {
        _0x454485[_0x2e01ad] = _0x4a9f14.charCodeAt(_0x2e01ad);
      }
      saveBlob(new Blob([_0x454485], {
        type: "application/pdf"
      }), _0x43d531.name);
      toast(t(_0x43d531.sent ? "pdf_ok" : "pdf_dl"));
    }
  } catch (_0x345fc7) {
    toast(t("pdf_fail"));
  }
  sendBusy = false;
}
function waSummary(_0x21d920) {
  const _0x1797db = _0x21d920 ? payroll(admins).concat(payroll(employees)) : payroll(employees);
  const _0x11baa9 = t("cur");
  const _0x1ab533 = _0x1d9dfe => _0x1797db.reduce((_0x2e1cb7, _0x48b37e) => _0x2e1cb7 + _0x48b37e[_0x1d9dfe], 0);
  const _0x53a675 = ["📊 Pinetage — " + (hotelName || "Pinetage") + " — " + $("mLabel").textContent, ""];
  _0x1797db.slice(0, 40).forEach(_0x54ffb6 => _0x53a675.push("• " + _0x54ffb6.name + " (#" + _0x54ffb6.num + "): " + fmtMin(_0x54ffb6.min) + " — " + money(_0x54ffb6.hdue) + " " + _0x11baa9 + " | " + t("th_adv") + " " + money(_0x54ffb6.adv) + " | " + t("th_rest") + " " + money(_0x54ffb6.rest)));
  if (_0x1797db.length > 40) {
    _0x53a675.push("… +" + (_0x1797db.length - 40));
  }
  _0x53a675.push("", t("total") + ": " + money(_0x1ab533("hdue")) + " " + _0x11baa9 + " | " + t("th_adv") + " " + money(_0x1ab533("adv")) + " | " + t("th_rest") + " " + money(_0x1ab533("rest")) + " " + _0x11baa9);
  return _0x53a675.join("\n");
}
function sendXlsxWa(_0x1c72d0) {
  const _0x35d20a = waDigits(rwa);
  if (!_0x35d20a) {
    toast(t("wa_bad"));
    return;
  }
  window.open("https://wa.me/" + _0x35d20a + "?text=" + encodeURIComponent(waSummary(_0x1c72d0)), "_blank", "noopener");
}
function exportXlsx(_0x37063f) {
  const _0x186a80 = document.createElement("a");
  _0x186a80.href = URL.createObjectURL(buildXlsx(_0x37063f));
  _0x186a80.download = xlsxName();
  document.body.appendChild(_0x186a80);
  _0x186a80.click();
  _0x186a80.remove();
  setTimeout(() => URL.revokeObjectURL(_0x186a80.href), 4000);
}
const APP_VERSION = "3.0.0";
let updNewV = "";
let updOff = false;
let updFrom = "";
function versionManifestUrl(_0x2fa088, _0x1b17e7) {
  const _0x18f8cf = new URL(_0x2fa088 || "version.json", _0x1b17e7);
  if (!_0x18f8cf.pathname.endsWith(".json")) {
    _0x18f8cf.pathname = _0x18f8cf.pathname.replace(/[^\/]*\.html?$/, "").replace(/\/?$/, "/") + "version.json";
  }
  return _0x18f8cf.href;
}
function updUrl() {
  return versionManifestUrl(srvUpd.url, location.href);
}
function vcmp(_0x33f0d7, _0x4e2f0d) {
  const _0x5c714c = String(_0x33f0d7).split(".").map(Number);
  const _0x37a68a = String(_0x4e2f0d).split(".").map(Number);
  const _0x23ea1e = [0, 1, 2].map(_0x13e263 => (_0x5c714c[_0x13e263] || 0) - (_0x37a68a[_0x13e263] || 0)).find(_0x48fa9c => _0x48fa9c) || 0;
  if (_0x23ea1e > 0) {
    return 1;
  } else if (_0x23ea1e < 0) {
    return -1;
  } else {
    return 0;
  }
}
function updateKey(_0x35b321, _0x3db565) {
  return Array.from(String(_0x35b321) + "|" + _0x3db565).reduce((_0xcbabed, _0x362469) => _0xcbabed * 31 + _0x362469.charCodeAt(0) >>> 0, 7).toString(36);
}
function updatePlan(_0x11e7dd, _0x439d34, _0x313642, _0x423f83) {
  if (!_0x313642 || !_0x313642.url || !_0x313642.version) {
    return "";
  }
  const _0x73b8f2 = vcmp(_0x313642.version, _0x11e7dd);
  const _0x1b937b = new URL(".", versionManifestUrl(_0x313642.url, _0x439d34)).href;
  const _0x3beba1 = _0x1b937b === new URL(".", _0x439d34).href;
  const _0x17369e = updateKey(_0x313642.version, _0x1b937b);
  if (_0x73b8f2 < 0 || _0x3beba1 && _0x73b8f2 === 0 || _0x423f83 === _0x17369e) {
    return "";
  }
  const _0x575ab9 = new URL(_0x3beba1 ? _0x439d34 : _0x1b937b);
  const _0x22b3da = new URL(_0x439d34);
  _0x575ab9.search = _0x22b3da.search;
  _0x575ab9.hash = _0x22b3da.hash;
  _0x575ab9.searchParams.set("v", String(_0x313642.version));
  _0x575ab9.searchParams.set("up", _0x17369e);
  return _0x575ab9.href;
}
function updBar() {
  $("updTx").innerHTML = esc(t("upd_new", {
    v: ""
  })).replace("", "<b>" + esc(updNewV) + "</b>");
  $("updBar").classList.toggle("on", !!updNewV && !updOff);
  document.querySelectorAll(".updBox").forEach(_0x302f01 => {
    _0x302f01.querySelector(".updV").textContent = APP_VERSION;
    _0x302f01.querySelector(".updNewV").textContent = updNewV ? "→ " + updNewV : "";
    _0x302f01.querySelector(".updGet").hidden = !updNewV;
  });
}
function updHide() {
  updOff = true;
  updBar();
}
let updGo = "";
let lastAct = 0;
["pointerdown", "keydown", "input"].forEach(_0x206cc0 => document.addEventListener(_0x206cc0, () => {
  lastAct = Date.now();
}, true));
function updIdle() {
  return !camStream && !busy && Date.now() - lastAct > (session || mses ? 180000 : 15000);
}
function updTry() {
  if (updGo && updIdle()) {
    updNow();
  }
}
function updAuto() {
  const _0xfacb77 = new URL(location.href).searchParams;
  const _0x32e8b6 = updatePlan(APP_VERSION, location.href, srvUpd, _0xfacb77.get("up") || "");
  if (_0x32e8b6) {
    updGo = _0x32e8b6;
    updNewV = String(srvUpd.version);
    updFrom = updUrl();
    updBar();
    updTry();
  }
}
async function updCheck(_0x167400) {
  let _0x5c6bc5 = false;
  const _0x4e0240 = Array.from(new Set([updUrl(), versionManifestUrl("", location.href)]));
  for (const _0x3754df of _0x4e0240) {
    try {
      const _0x2acb0b = await fetch(_0x3754df + (_0x3754df.indexOf("?") < 0 ? "?" : "&") + "t=" + Date.now(), {
        cache: "no-store"
      });
      if (!_0x2acb0b.ok) {
        continue;
      }
      const _0x3272a4 = await _0x2acb0b.json();
      if (!_0x3272a4 || !_0x3272a4.version) {
        continue;
      }
      _0x5c6bc5 = true;
      if (vcmp(_0x3272a4.version, updNewV || APP_VERSION) > 0) {
        updNewV = String(_0x3272a4.version);
        updFrom = _0x3754df;
        if (_0x167400) {
          updOff = false;
        }
        updBar();
        if (!updGo && new URL(location.href).searchParams.get("v") !== updNewV) {
          updGo = updateReloadUrl(updateTarget(location.href, updFrom), updNewV);
        }
      }
    } catch (_0x52df7d) {}
  }
  if (_0x167400 && !updNewV) {
    toast(t(_0x5c6bc5 ? "upd_none" : "upd_fail"));
  }
  updTry();
}
async function updSaveUrl() {
  if (!mses) {
    return;
  }
  const _0x30ba27 = await api("mUpdate", {
    mcode: mses.code,
    updateUrl: $("updUrl").value.trim()
  });
  if (!_0x30ba27.ok) {
    toast(_0x30ba27.err === "updlink" ? t("upd_badlink") : _0x30ba27.err === "updfile" ? t("upd_nofile") : errText(_0x30ba27));
    return;
  }
  toast(t(_0x30ba27.version ? "upd_ready" : "saved", {
    v: _0x30ba27.version
  }));
  masterLoad();
}
async function boot() {
  const _0x432a76 = await api("boot");
  if (!_0x432a76.ok) {
    return;
  }
  gate("");
  $("setupOv").hidden = !_0x432a76.setup || MASTER;
  srvUpd = _0x432a76.upd || srvUpd;
  updAuto();
  waNum = _0x432a76.wa || "";
  hotelName = _0x432a76.name || "";
  waSet();
  if (_0x432a76.cur && ptCurPick(_0x432a76.cur) !== curCode) {
    curCode = ptCurPick(_0x432a76.cur);
    applyCur();
    renderWorkers();
    renderManager();
  }
  if (HOTEL && _0x432a76.name) {
    document.title = _0x432a76.name + " — Pinetage";
  }
}
async function setupSave() {
  const _0x1e2ab7 = $("suAdmin").value.trim();
  const _0x4a0eb3 = $("suRh").value.trim();
  if (!/^\d{4,8}$/.test(_0x1e2ab7) || !/^\d{4,8}$/.test(_0x4a0eb3) || _0x1e2ab7 === _0x4a0eb3) {
    toast(t("su_bad"));
    return;
  }
  const _0x4943cc = await api("setup", {
    adminCode: _0x1e2ab7,
    rhCode: _0x4a0eb3
  });
  if (!_0x4943cc.ok) {
    toast(_0x4943cc.err === "forbidden" ? t("forbidden") : errText(_0x4943cc));
    boot();
    return;
  }
  $("suAdmin").value = "";
  $("suRh").value = "";
  $("setupOv").hidden = true;
  toast(t("su_ok"));
}
function tick() {
  if (document.hidden || gateErr || MASTER) {
    return;
  }
  const _0x2b55a1 = new Date();
  api("tick", {
    date: today(),
    nowHm: p2(_0x2b55a1.getHours()) + ":" + p2(_0x2b55a1.getMinutes())
  });
}
setInterval(tick, 60000);
setTimeout(tick, 5000);
let mses = null;
let mHotels = [];
function mkSlug(_0x270034) {
  return String(_0x270034).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, "");
}
function hotelLink(_0x293327) {
  return location.origin + location.pathname + "?h=" + _0x293327;
}
function openMaster() {
  closeSide();
  placeOwnerPanel("z");
  $("cardZ").classList.add("card");
  tab = "z";
  TABS.forEach(_0x553c16 => $("tab_" + _0x553c16).classList.remove("on"));
  document.querySelectorAll("#side [data-go]").forEach(_0xb97e52 => _0xb97e52.classList.remove("on"));
  document.body.classList.add("wide");
  $("cardP").hidden = true;
  $("cardL").hidden = true;
  $("cardV").hidden = true;
  ADMIN.forEach(_0xf13223 => {
    $("card" + _0xf13223.toUpperCase()).hidden = true;
  });
  closeEmpForm();
  $("cardZ").hidden = false;
  if (mses) {
    masterLoad();
  } else {
    $("zPin").focus();
  }
}
async function masterLogin() {
  const _0x589ffe = $("zPin").value.trim();
  $("zPin").value = "";
  if (!_0x589ffe) {
    return;
  }
  const _0x406dd3 = await api("mData", {
    mcode: _0x589ffe
  });
  if (!_0x406dd3.ok) {
    toast(errText(_0x406dd3));
    return;
  }
  mses = {
    code: _0x589ffe
  };
  renderMaster(_0x406dd3);
}
async function masterLoad() {
  if (!mses) {
    return;
  }
  const _0x2e71c9 = await api("mData", {
    mcode: mses.code
  });
  if (!mses) {
    return;
  }
  if (!_0x2e71c9.ok) {
    toast(errText(_0x2e71c9));
    if (_0x2e71c9.err === "auth") {
      masterOut();
    }
    return;
  }
  renderMaster(_0x2e71c9);
}
function renderMaster(_0x3723c0) {
  mHotels = _0x3723c0.hotels || [];
  mUpd = _0x3723c0.upd || {
    url: "",
    version: ""
  };
  $("zLogin").hidden = true;
  $("zBody").hidden = false;
  $("zCount").textContent = t("z_count", {
    n: mHotels.length
  });
  $("zList").innerHTML = mHotels.map(_0x37a14b => "<div class=\"zrow" + (_0x37a14b.active ? "" : " off") + "\"><div class=\"zhead\"><b>" + esc(_0x37a14b.name) + "</b><span class=\"badge " + (_0x37a14b.active ? "ok" : "late") + "\">" + esc(t(_0x37a14b.active ? "z_on" : "z_off")) + "</span></div><div class=\"small zlink\">" + esc(hotelLink(_0x37a14b.slug)) + "</div><div class=\"small\">" + esc(t("z_people", {
    n: _0x37a14b.people
  })) + " · " + esc(t("upd_cur")) + ": <b>" + esc(_0x37a14b.v || "—") + "</b>" + (mNeeds(_0x37a14b) ? " → <b>" + esc(mUpd.version) + "</b>" : mUpd.version ? " ✅ " + esc(t("z_upd_done")) : "") + "</div><div class=\"acts\"><button type=\"button\" class=\"smallBtn zupd" + (mNeeds(_0x37a14b) ? " hot" : "") + "\" title=\"" + esc(t("z_upd1")) + "\" onclick=\"masterPush(" + q(_0x37a14b.id) + ")\">🔄 " + esc(t("z_upd1")) + "</button><button type=\"button\" class=\"smallBtn" + (_0x37a14b.active ? " danger" : "") + "\" onclick=\"masterToggle(" + q(_0x37a14b.id) + ")\">" + esc(t(_0x37a14b.active ? "z_pause" : "z_play")) + "</button><button type=\"button\" class=\"smallBtn\" onclick=\"masterCopy(" + q(_0x37a14b.id) + ")\">" + esc(t("z_copy")) + "</button>" + (_0x37a14b.slug === "pinetage" ? "" : "<button type=\"button\" class=\"smallBtn danger\" onclick=\"masterDel(" + q(_0x37a14b.id) + ")\">" + esc(t("z_del")) + "</button>") + "</div></div>").join("") || "<p class=\"small\" style=\"text-align:center\">" + esc(t("z_none")) + "</p>";
  const _0x565df2 = document.activeElement;
  if (_0x565df2 !== $("updUrl")) {
    $("updUrl").value = _0x3723c0.upd && _0x3723c0.upd.url || "";
  }
  $("updLive").textContent = _0x3723c0.upd && _0x3723c0.upd.version || "—";
  $("updCur").textContent = APP_VERSION;
  $("zCasts").innerHTML = (_0x3723c0.casts || []).map(_0x8016f8 => castRow(_0x8016f8, true)).join("");
  const _0x5ad842 = $("zRecWho");
  const _0x440267 = _0x5ad842.value;
  _0x5ad842.innerHTML = mHotels.map(_0x543be2 => "<option value=\"" + esc(_0x543be2.id) + "\">" + esc(_0x543be2.name) + "</option>").join("");
  if (mHotel(_0x440267)) {
    _0x5ad842.value = _0x440267;
  }
  $("zOps").innerHTML = (_0x3723c0.ops || []).map(_0x1ee0ba => {
    const _0x9aa16d = new Date(_0x1ee0ba.at);
    return "<div class=\"op\"><span>" + p2(_0x9aa16d.getDate()) + "/" + p2(_0x9aa16d.getMonth() + 1) + " " + hm(_0x1ee0ba.at) + "</span> — " + esc(_0x1ee0ba.action) + (_0x1ee0ba.detail ? " · " + esc(_0x1ee0ba.detail) : "") + "</div>";
  }).join("");
}
function mHotel(_0x533161) {
  return mHotels.find(_0x130ed7 => _0x130ed7.id === _0x533161);
}
let mUpd = {
  url: "",
  version: ""
};
function mNeeds(_0x4d5c73) {
  return !!mUpd.version && (_0x4d5c73.v !== mUpd.version || _0x4d5c73.u !== mUpd.url);
}
async function masterPush(_0x243cec) {
  if (!mses) {
    return;
  }
  if (!mUpd.version) {
    toast(t("z_upd_none"));
    return;
  }
  if (!_0x243cec && !confirm(t("z_updall_q", {
    v: mUpd.version,
    n: mHotels.length
  }))) {
    return;
  }
  const _0x53cfdd = await api("mPush", _0x243cec ? {
    mcode: mses.code,
    id: _0x243cec
  } : {
    mcode: mses.code
  });
  if (!_0x53cfdd.ok) {
    toast(_0x53cfdd.err === "updnone" ? t("z_upd_none") : errText(_0x53cfdd));
    return;
  }
  toast(t("z_upd_ok", {
    v: _0x53cfdd.version,
    n: _0x53cfdd.n
  }));
  await boot();
  masterLoad();
  if (updGo) {
    setTimeout(updNow, 1500);
  }
}
async function masterSet(_0x221938) {
  const _0x5e4361 = await api("mSet", Object.assign({
    mcode: mses.code
  }, _0x221938));
  if (!_0x5e4361.ok) {
    toast(errText(_0x5e4361));
    return false;
  }
  toast(t("saved"));
  await masterLoad();
  return true;
}
function masterToggle(_0x335188) {
  const _0x482409 = mHotel(_0x335188);
  if (_0x482409 && mses) {
    masterSet({
      id: _0x335188,
      active: !_0x482409.active
    });
  }
}
async function masterDel(_0x1d5a4a) {
  const _0x51fb1d = mHotel(_0x1d5a4a);
  if (!_0x51fb1d || !mses) {
    return;
  }
  const _0x2331d5 = (prompt(t("z_del_q", {
    n: _0x51fb1d.name,
    s: _0x51fb1d.slug
  }), "") || "").trim().toLowerCase();
  if (_0x2331d5 !== _0x51fb1d.slug) {
    return;
  }
  const _0x3a01a8 = await api("mDel", {
    mcode: mses.code,
    id: _0x1d5a4a
  });
  if (!_0x3a01a8.ok) {
    toast(errText(_0x3a01a8));
    return;
  }
  toast(t("z_del_ok"));
  masterLoad();
}
async function masterRecover() {
  const _0x1a5945 = $("zRecWho").value;
  const _0xee427c = $("zRecCode").value.trim();
  if (!mses || !mHotel(_0x1a5945)) {
    return;
  }
  if (!/^\d{4,8}$/.test(_0xee427c)) {
    toast(t("z_rec_ph"));
    return;
  }
  if (await masterSet({
    id: _0x1a5945,
    adminCode: _0xee427c
  })) {
    $("zRecCode").value = "";
  }
}
async function masterCastDel(_0x491dd5) {
  if (!mses || !confirm(t("z_cast_del_q"))) {
    return;
  }
  const _0x2a3215 = await api("mCastDel", {
    mcode: mses.code,
    id: _0x491dd5
  });
  if (!_0x2a3215.ok) {
    toast(errText(_0x2a3215));
    return;
  }
  masterLoad();
}
async function masterCopy(_0x1e3601) {
  const _0x459453 = mHotel(_0x1e3601);
  if (!_0x459453) {
    return;
  }
  const _0x1a8be0 = hotelLink(_0x459453.slug);
  try {
    await navigator.clipboard.writeText(_0x1a8be0);
    toast(t("z_copied"));
  } catch (_0x2cf070) {
    prompt(t("z_copy"), _0x1a8be0);
  }
}
async function masterCreate() {
  if (!mses) {
    return;
  }
  const _0x1d6338 = $("zName").value.trim();
  const _0x5b6360 = zSlug(_0x1d6338);
  if (!_0x1d6338 || !_0x5b6360) {
    toast(t("z_bad"));
    return;
  }
  let _0x398f89 = _0x5b6360;
  let _0x545f01;
  for (let _0xec5061 = 1; _0xec5061 <= 9; _0xec5061++) {
    _0x398f89 = _0xec5061 === 1 ? _0x5b6360 : _0x5b6360.slice(0, 36).replace(/-+$/, "") + "-" + _0xec5061;
    _0x545f01 = await api("mCreate", {
      mcode: mses.code,
      name: _0x1d6338,
      slug: _0x398f89
    });
    if (_0x545f01.ok || _0x545f01.err !== "dup") {
      break;
    }
  }
  if (!_0x545f01.ok) {
    toast(_0x545f01.err === "dup" ? t("z_dup") : errText(_0x545f01));
    return;
  }
  $("zName").value = "";
  zRnd = "";
  zPrev();
  mLast = {
    name: _0x1d6338,
    link: hotelLink(_0x398f89)
  };
  zShowMade();
  toast(t("z_made"));
  masterLoad();
}
let mLast = null;
let zRnd = "";
function zCode() {
  const _0x333323 = new Uint32Array(1);
  crypto.getRandomValues(_0x333323);
  return String(100000 + _0x333323[0] % 900000);
}
function zSlug(_0xfb6d60) {
  const _0x34668b = mkSlug(_0xfb6d60);
  if (_0x34668b || !_0xfb6d60) {
    return _0x34668b;
  }
  if (!zRnd) {
    zRnd = "client-" + zCode();
  }
  return zRnd;
}
function zPrev() {
  const _0x613526 = zSlug($("zName").value.trim());
  $("zPrevBox").hidden = !_0x613526;
  $("zPrevTx").textContent = _0x613526 ? hotelLink(_0x613526) : "";
}
function zShowMade() {
  const _0x546333 = mLast;
  const _0x34e6c7 = $("zMade");
  _0x34e6c7.hidden = !_0x546333;
  if (!_0x546333) {
    return;
  }
  _0x34e6c7.innerHTML = "<div class=\"section-title\" style=\"margin-top:0\"><span>" + esc(t("z_made")) + "</span></div><b>" + esc(_0x546333.name) + "</b><div class=\"small\">" + esc(t("z_link")) + "</div><div class=\"small zlink\">" + esc(_0x546333.link) + "</div><div class=\"small\">" + esc(t("z_nocode")) + "</div><div class=\"acts\"><button type=\"button\" class=\"smallBtn\" onclick=\"zCopy(0)\">" + esc(t("z_copy")) + "</button></div>";
}
async function zCopy(_0x257c5f) {
  if (!mLast) {
    return;
  }
  const _0x341529 = _0x257c5f ? mLast.name + "\n" + mLast.link + "\n" + t("z_nocode") : mLast.link;
  try {
    await navigator.clipboard.writeText(_0x341529);
    toast(t("z_copied"));
  } catch (_0xa0203c) {
    prompt(t("z_copy"), _0x341529);
  }
}
function zToggleForm() {
  const _0x44f411 = $("zForm");
  _0x44f411.hidden = !_0x44f411.hidden;
  if (!_0x44f411.hidden) {
    $("zName").focus();
  }
}
async function masterCast() {
  if (!mses) {
    return;
  }
  const _0x39aa20 = $("zCast").value.trim();
  if (!_0x39aa20 || !confirm(t("z_cast_q"))) {
    return;
  }
  const _0x10ec9c = await api("mCast", {
    mcode: mses.code,
    text: _0x39aa20.slice(0, 1000)
  });
  if (!_0x10ec9c.ok) {
    toast(errText(_0x10ec9c));
    return;
  }
  $("zCast").value = "";
  toast(t("z_cast_ok", {
    n: _0x10ec9c.hotels
  }));
  masterLoad();
}
async function masterCode() {
  if (!mses) {
    return;
  }
  const _0x24a4e2 = $("zNew").value.trim();
  if (!/^[A-Za-z0-9]{4,32}$/.test(_0x24a4e2)) {
    toast(t("z_code_ph"));
    return;
  }
  const _0x4c3f7c = await api("mCode", {
    mcode: mses.code,
    newCode: _0x24a4e2
  });
  if (!_0x4c3f7c.ok) {
    toast(errText(_0x4c3f7c));
    return;
  }
  mses.code = _0x24a4e2;
  $("zNew").value = "";
  toast(t("z_code_ok"));
  masterLoad();
}
function masterOut() {
  mses = null;
  mHotels = [];
  $("zBody").hidden = true;
  $("zLogin").hidden = false;
  mLast = null;
  zShowMade();
  $("zList").innerHTML = "";
  $("zOps").innerHTML = "";
  $("zCasts").innerHTML = "";
  showTab("in");
}
function updateReloadUrl(_0x55cff1, _0x51c6b8) {
  const _0x402fbd = new URL(_0x55cff1);
  _0x402fbd.searchParams.set("v", String(_0x51c6b8));
  return _0x402fbd.href;
}
function updateTarget(_0x2caeb7, _0x399d3c) {
  if (!_0x399d3c) {
    return _0x2caeb7;
  }
  const _0x1cc658 = new URL(".", _0x399d3c);
  const _0x4d818d = new URL(_0x2caeb7);
  if (_0x1cc658.href === new URL(".", _0x2caeb7).href) {
    return _0x2caeb7;
  }
  _0x1cc658.search = _0x4d818d.search;
  _0x1cc658.hash = _0x4d818d.hash;
  return _0x1cc658.href;
}
async function updNow() {
  try {
    if (window.caches) {
      const _0x1c0051 = await caches.keys();
      await Promise.all(_0x1c0051.filter(_0x1dd363 => _0x1dd363.indexOf("pinetage") === 0).map(_0x270599 => caches.delete(_0x270599)));
    }
    if (navigator.serviceWorker) {
      const _0x2cc9d8 = await navigator.serviceWorker.getRegistration();
      if (_0x2cc9d8) {
        await _0x2cc9d8.update().catch(() => {});
        if (_0x2cc9d8.waiting) {
          _0x2cc9d8.waiting.postMessage("skip");
        }
      }
    }
  } catch (_0x28385c) {}
  location.replace(updGo || updateReloadUrl(updateTarget(location.href, updFrom), updNewV || Date.now()));
}
function newsOk() {
  try {
    localStorage.setItem("pt_seen", APP_VERSION);
  } catch (_0x5065b5) {}
  $("newsBar").classList.remove("on");
}
try {
  if (localStorage.getItem("pt_seen") !== APP_VERSION) {
    $("newsBar").classList.add("on");
  }
} catch (_0x34bc76) {}
applyLang();
updBar();
showTab("in");
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  if (ptSwAllowed()) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  } else {
    navigator.serviceWorker.getRegistrations().then(_r => _r.forEach(_x => _x.unregister())).catch(() => {});
  }
}
boot().then(() => updCheck(false));
setInterval(boot, 60000);
if (MASTER) {
  $("sideZ").hidden = false;
  openMaster();
}
setInterval(() => updCheck(false), 1800000);
setInterval(updTry, 5000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    boot();
    updCheck(false);
  }
});