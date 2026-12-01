"use strict";
const QURAN_API_URL = "https://api.alquran.cloud/v1/quran/quran-uthmani",
  TAFSIR_API_BASE = "https://quranenc.com/api/v1/translation/aya/arabic_mokhtasar/",
  QURAN_STORE_KEY = "quran_uthmani_cache_v2",
  START_KEY = "wird_start_date_v2",
  AMOUNT_KEY = "wird_daily_hizb_v2",
  DONE_KEY = "wird_done_map_v2",
  TAFSIR_CACHE_PREFIX = "wird_tafsir_mokhtasar_v1_",
  AYAH_RECITER_KEY = "wird_ayah_reciter_v1_",
  FULL_SURAH_RECITER_KEY = "wird_full_surah_reciter_v1_",
  EVERYAYAH_AUDIO_BASE = "https://everyayah.com/data",
  TIMED_QURAN_AUDIO_BASE = "https://cdn.mualim.app",
  TIMED_QURAN_HF_BASE = "https://huggingface.co/datasets/zaibihassan/Quranic-Recitation-Data/resolve/main",
  AYAH_RECITERS = {
    husary_mujawwad: {
      label: "محمود خليل الحصري — مجوّد",
      type: "ayah",
      folder: "Husary_128kbps_Mujawwad",
      fullSurahBase: "https://server13.mp3quran.net/husr/Almusshaf-Al-Mojawwad/"
    },
    minshawi_mujawwad: {
      label: "محمد صديق المنشاوي — مجوّد",
      type: "ayah",
      folder: "Minshawy_Mujawwad_192kbps",
      fullSurahBase: "https://server10.mp3quran.net/minsh/Almusshaf-Al-Mojawwad/"
    },
    muhammad_ayyoub_murattal: {
      label: "محمد أيوب — ترتيل",
      type: "ayah",
      folder: "Muhammad_Ayyoub_128kbps",
      fullSurahBase: "https://server8.mp3quran.net/ayyub/"
    },
    luhaidan_murattal: {
      get label() { return "محمد اللحيدان — ترتيل"; },
      type: "timed-surah",
      slug: "muhammad-al-luhaidan-murattal",
      folderName: "Muhammad Al Luhaidan (Murattal)",
      fullSurahBase: "https://server8.mp3quran.net/lhdan/"
    },
    yasser_dossari_murattal: {
      label: "ياسر الدوسري — ترتيل",
      type: "ayah",
      folder: "Yasser_Ad-Dussary_128kbps",
      fullSurahBase: "https://server11.mp3quran.net/yasser/"
    },
    alafasy_murattal: {
      label: "مشاري راشد العفاسي — ترتيل",
      type: "ayah",
      folder: "Alafasy_128kbps",
      fullSurahBase: "https://server8.mp3quran.net/afs/"
    }
  },
  ZAD_EXTRA_RECITERS = [["mq118_mur","محمود خليل الحصري — ترتيل","mahmoud-husary/r1/","Husary_128kbps"],["mq112_mur","محمد صديق المنشاوي — ترتيل","muhammad-minshawi/r1/","Minshawy_Murattal_128kbps"],["mq51_mur","عبدالباسط عبدالصمد — ترتيل","abdulbasit-abdulsamad/r3/","Abdul_Basit_Murattal_192kbps"],["mq51_muj","عبدالباسط عبدالصمد — مجوّد","abdulbasit-abdulsamad/r1/","Abdul_Basit_Mujawwad_128kbps"],["mq106_muj","محمد الطبلاوي — مجوّد","muhammad-tablawi/r2/",0],["mq106_mur","محمد الطبلاوي — ترتيل","muhammad-tablawi/r1/",0],["mq102_mur","ماهر المعيقلي — ترتيل","maher-muaiqly/r1/","MaherAlMuaiqly128kbps"],["mq102_muj","ماهر المعيقلي — مجوّد","maher-muaiqly/r3/",0],["mq121_muj","محمود علي البنا — مجوّد","mahmoud-banna/r2/",0],["mq125_muj","مصطفى إسماعيل — مجوّد","mustafa-ismail/r2/",0],["mq54_mur","عبدالرحمن السديس — ترتيل","abdulrahman-sudais/r1/","Abdurrahmaan_As-Sudais_192kbps"],["mq31_mur","سعود الشريم — ترتيل","saud-shuraim/r1/","Saood_ash-Shuraym_128kbps"],["mq43_mur","صلاح البدير — ترتيل","salah-budair/r1/","Salah_Al_Budair_128kbps"],["mq74_mur","علي بن عبدالرحمن الحذيفي — ترتيل","ali-hudhaifi/r1/","Hudhaify_128kbps"],["mq89_mur","هاني الرفاعي — ترتيل","hani-rifai/r1/","Hani_Rifai_192kbps"],["mq5_mur","أحمد بن علي العجمي — ترتيل","ahmad-ajmi/r1/","ahmed_ibn_ali_al_ajamy_128kbps"],["mq30_mur","سعد الغامدي — ترتيل","saad-ghamdi/r1/","Ghamadi_40kbps"],["mq4_mur","أبو بكر الشاطري — ترتيل","abubakr-shatri/r1/","Abu_Bakr_Ash-Shaatree_128kbps"],["mq21_mur","خالد القحطاني — ترتيل","khalid-qahtani/r1/","Khaalid_Abdullaah_al-Qahtaanee_192kbps"],["mq60_mur","عبدالله بصفر — ترتيل","abdullah-basfar/r1/","Abdullah_Basfar_192kbps"],["mq59_mur","عبدالله المطرود — ترتيل","abdullah-matrood/r1/","Abdullah_Matroud_128kbps"],["mq86_mur","ناصر القطامي — ترتيل","nasser-qatami/r1/","Nasser_Alqatami_128kbps"],["mq46_mur","صلاح بو خاطر — ترتيل","salah-bukhatir/r1/","Salaah_AbdulRahman_Bukhatir_128kbps"],["mq111_mur","محمد جبريل — ترتيل","muhammad-jibreel/r1/","Muhammad_Jibreel_128kbps"],["mq115_mur","محمد عبدالكريم — ترتيل","muhammad-abdulkareem/r1/","Muhammad_AbdulKareem_128kbps"],["mq76_mur","علي جابر — ترتيل","ali-jaber/r1/","Ali_Jaber_64kbps"],["mq81_mur","فارس عباد — ترتيل","fares-abbad/r1/","Fares_Abbad_64kbps"],["mq24_mur","خليفة الطنيجي — ترتيل","khalifa-tunaiji/r1/","khalefa_al_tunaiji_64kbps"],["mq9_mur","أحمد نعينع — ترتيل","ahmad-naina/r1/","Ahmed_Neana_128kbps"],["mq10_mur","أكرم العلاقمي — ترتيل","akram-alaqmi/r1/","Akram_AlAlaqimy_128kbps"],["mq32_mur","سهل ياسين — ترتيل","sahl-yassin/r1/","Sahl_Yassin_128kbps"],["mq152_mur","ياسر سلامة — ترتيل","yasser-salama/r1/","Yaser_Salamah_128kbps"],["mq67_mur","عبدالمحسن القاسم — ترتيل","abdulmohsen-qasim/r1/","Muhsin_Al_Qasim_192kbps"],["mq1_mur","إبراهيم الأخضر — ترتيل","ibrahim-akhdar/r1/",0],["mq3_mur","إبراهيم العسيري — ترتيل","ibrahim-asiri/r1/",0],["mq49_mur","عبدالبارئ الثبيتي — ترتيل","abdulbari-thubaiti/r1/",0],["mq58_mur","عبدالله البعيجان — ترتيل","abdullah-buaijan/r1/",0],["mq61_mur","عبدالله خياط — ترتيل","abdullah-khayyat/r1/",0],["mq62_mur","عبدالله عواد الجهني — ترتيل","abdullah-juhani/r1/","Abdullaah_3awwaad_Al-Juhaynee_128kbps"],["mq56_mur","عبدالعزيز الزهراني — ترتيل","abdulaziz-zahrani/r1/",0],["mq77_mur","علي حجاج السويسي — ترتيل","ali-souissi/r1/","Ali_Hajjaj_AlSuesy_128kbps"],["mq87_mur","نبيل الرفاعي — ترتيل","nabil-rifai/r1/","Nabil_Rifa3i_48kbps"],["mq20_mur","خالد الجليل — ترتيل","khalid-jalil/r1/",0],["mq22_mur","خالد عبدالكافي — ترتيل","khalid-abdulkafi/r1/",0],["mq44_mur","صلاح الهاشم — ترتيل","salah-hashim/r1/",0],["mq66_mur","عبدالمحسن الحارثي — ترتيل","abdulmohsen-harthi/r1/",0],["mq69_mur","عبدالمحسن العبيكان — ترتيل","abdulmohsen-obaikan/r1/",0],["mq70_mur","عبدالهادي أحمد كناكري — ترتيل","abdulhadi-kanakeri/r1/",0],["mq72_mur","عبدالولي الأركاني — ترتيل","abdulwali-arkani/r1/",0],["mq78_mur","عماد زهير حافظ — ترتيل","imad-hafez/r1/",0],["mq88_mur","نعمة الحسان — ترتيل","neama-hassan/r1/",0],["mq93_mur","ياسر القرشي — ترتيل","yasser-qurashi/r1/",0],["mq97_mur","يوسف الشويعي — ترتيل","yousef-shoaey/r1/",0],["mq139_mur","ماجد الزامل — ترتيل","majed-zamil/r1/",0],["mq136_mur","عبدالإله بن عون — ترتيل","abdulelah-aoun/r1/",0],["mq160_mur","عادل الكلباني — ترتيل","adel-kalbani/r1/",0],["mq181_mur","جمعان العصيمي — ترتيل","jamaan-osaimi/r1/",0],["mq197_mur","معيض الحارثي — ترتيل","moeedh-harthi/r1/",0],["mq217_mur","بندر بليله — ترتيل","bandar-baleela/r1/",0],["mq219_mur","وديع اليمني — ترتيل","wadee-yamani/r1/",0],["mq245_mur","منصور السالمي — ترتيل","mansour-salimi/r1/",0],["mq254_mur","بدر التركي — ترتيل","badr-turki/r1/",0],["mq257_mur","سعد المقرن — ترتيل","saad-muqrin/r1/",0],["mq259_mur","أحمد النفيس — ترتيل","ahmad-nufais/r1/",0],["mq271_mur","نذير المالكي — ترتيل","nadhir-maliki/r1/",0],["mq285_mur","سلمان الصديق — ترتيل","salman-siddiq/r1/",0],["mq301_mur","فيصل الهاجري — ترتيل","faisal-hajri/r1/",0],["mq302_mur","أنس العمادي — ترتيل","anas-emadi/r1/",0],["mq304_mur","عبدالكريم الحازمي — ترتيل","abdulkareem-hazmi/r1/",0],["mq42_mur","صالح الهبدان — ترتيل","saleh-habdan/r1/",0],["mq40_mur","صالح الصاهود — ترتيل","saleh-sahood/r1/",0],["mq36_mur","سيد رمضان — ترتيل","sayed-ramadan/r1/",0],["mq33_mur","زكي داغستاني — ترتيل","zaki-daghistani/r1/",0],["mq17_mur","توفيق الصايغ — ترتيل","tawfeeq-sayegh/r1/",0],["mq13_mur","الزين محمد أحمد — ترتيل","zain-ahmad/r1/",0],["mq12_mur","إدريس أبكر — ترتيل","idrees-abkar/r1/",0],["mq8_mur","أحمد صابر — ترتيل","ahmad-saber/r1/",0],["mq6_mur","أحمد الحواشي — ترتيل","ahmad-hawashi/r1/",0],["mq18_mur","جمال شاكر عبدالله — ترتيل","jamal-abdullah/r1/",0],["mq25_mur","داود حمزة — ترتيل","dawood-hamza/r1/",0],["mq38_mur","شيرزاد عبدالرحمن طاهر — ترتيل","shirzad-taher/r1/",0],["mq39_mur","صابر عبدالحكم — ترتيل","saber-abdulhakam/r1/",0],["mq47_mur","مختار الحاج — ترتيل","mukhtar-haj/r1/",0],["mq48_mur","عادل ريان — ترتيل","adel-rayyan/r1/",0],["mq55_mur","عبدالعزيز الأحمد — ترتيل","abdulaziz-ahmad/r1/",0],["mq63_mur","عبدالله غيلان — ترتيل","abdullah-ghailan/r1/",0],["mq64_mur","عبدالرشيد صوفي — ترتيل","abdulrasheed-sufi/r3/",0],["mq71_mur","عبدالودود حنيف — ترتيل","abdulwadood-haneef/r1/",0],["mq79_mur","عبدالعزيز التركي — ترتيل","abdulaziz-turki/r1/",0],["mq96_mur","يحيى حوا — ترتيل","yahya-hawwa/r1/",0],["mq98_mur","عبدالله عبدل — ترتيل","abdullah-abdal/r1/",0],["mq110_mur","محمد صالح عالم شاه — ترتيل","muhammad-shah/r1/",0],["mq126_mur","مصطفى اللاهوني — ترتيل","mustafa-lahouni/r1/",0],["mq127_mur","مصطفى رعد العزاوي — ترتيل","mustafa-azzawi/r1/",0]],
  DAILY_AYAH_RECITER_KEYS = (() => {
    const keys = ["husary_mujawwad", "minshawi_mujawwad", "muhammad_ayyoub_murattal", "yasser_dossari_murattal", "alafasy_murattal"];
    for (const [k, label, base, folder] of ZAD_EXTRA_RECITERS) {
      AYAH_RECITERS[k] = folder ? { label, type: "ayah", folder, fullSurahBase: "https://cdn.mp3quran.net/audio/" + base } : { label, type: "surah-only", fullSurahBase: "https://cdn.mp3quran.net/audio/" + base };
      if (folder) keys.push(k)
    }
    return keys
  })(),
  DAILY_AYAH_RECITERS = Object.fromEntries(DAILY_AYAH_RECITER_KEYS.map(e => [e, AYAH_RECITERS[e]]));
let ayahAudioPlayer = null,
  activeAyahAudio = null,
  ayahAudioRequestToken = 0;
const ayahTimingCache = new Map;
let fullSurahAudioPlayer = null,
  activeFullSurahAudio = null,
  fullSurahAudioRequestToken = 0,
  fullQuranAudioListRendered = !1;
const THEME_KEY = "wird_theme_v1",
  PALETTE_KEY = "wird_palette_v1",
  ZAD_PALETTE_KEY = "zad_palette_v1",
  BOOK_FILE_NAME = "الأصول الثلاثة وأدلتها.pdf",
  QURAN_PDF_FILE_NAME = "القرآن الكريم.pdf";
let bookPdfUrl = "",
  quranPdfUrl = "",
  quran = null,
  flatAyahs = [],
  portions = [],
  currentPortion = 1,
  dailyHizb = 1;

function $(e) {
  return document.getElementById(e)
}
const AVAILABLE_PALETTES = ZadAppearance.names;

function applyPalette(value, persist = true) {
  if(persist) ZadAppearance.set(value);
  else ZadAppearance.activate();
}
function choosePalette(value) {
  ZadAppearance.set(value,'wird');
  $("palettePanel")?.classList.add("hidden");
}
function togglePaletteMenu(event) {
  event?.stopPropagation();
  window.ZadSettings?.open();
}
function initPalette() { ZadAppearance.activate(); }
function getSavedModulePalette(module) { return ZadAppearance.get(module); }
function applyModulePalette(module) { ZadAppearance.activate(module); }

function applyTheme(e, t = !0) {
  const a = "light" === e ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", a);
  const r = $("themeToggle");
  if (r) {
    const e = "dark" === a;
    r.textContent = e ? "☀️" : "🌙", r.setAttribute("aria-label", e ? ZadI18n.t("quran.cd0a505606") : ZadI18n.t("quran.a9e77d8f66")), r.title = e ? ZadI18n.t("quran.754f3b741b") : ZadI18n.t("quran.c5a20c864d")
  }
  const n = document.querySelector('meta[name="theme-color"]');
  if (n && n.setAttribute("content", "dark" === a ? "#0a2419" : "#f4efe4"), t) try {
    Zad.storage.setItem(THEME_KEY, a)
  } catch (e) {}
}

function toggleTheme() {
  applyTheme("dark" === (document.documentElement.getAttribute("data-theme") || "dark") ? "light" : "dark")
}

function initTheme() {
  applyTheme(Zad.storage.getItem('zad_theme_v2') || Zad.storage.getItem(THEME_KEY) || 'light', false);
}

function localTodayISO() {
  const e = new Date;
  return `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`
}

function daysBetween(e, t) {
  const [a, r, n] = e.split("-").map(Number), [o, i, u] = t.split("-").map(Number);
  return Math.floor((Date.UTC(o, i - 1, u) - Date.UTC(a, r - 1, n)) / 864e5)
}

function arabicDigits(e) {
  return ZadI18n.number(e)
}

function escapeHTML(e) {
  return String(e ?? "").replace(/[&<>'"]/g, e => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;"
  } [e]))
}

function normalizeArabic(e) {
  return (e || "").replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "").replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
}

function getStoredAmount() {
  return 2 === Number(Zad.storage.getItem(AMOUNT_KEY) || "1") ? 2 : 1
}

function showInstantQuranShell(e = ZadI18n.t("quran.8789771d24")) {
  const t = $("loading");
  t && t.classList.add("hidden");
  const a = $("wirdContent");
  a && !quran && (a.innerHTML = `<div class="status" data-layout="s16">${escapeHTML(e)}</div>`)
}
async function init() {
  window.__zadQuranState = "loading";
  dailyHizb = getStoredAmount();
  syncAmountControls();
  const saved = Zad.storage.getItem(START_KEY);
  $('startDate').value = /^\d{4}-\d{2}-\d{2}$/.test(saved || '') ? saved : localTodayISO();
  showInstantQuranShell();
  quran = null;
  try {
    const cached = Zad.storage.getItem(QURAN_STORE_KEY);
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        validateQuran(parsed);
        quran = parsed;
      } catch (_) {
        Zad.storage.removeItem(QURAN_STORE_KEY);
      }
    }
    if (!quran) {
      const response = await Zad.fetch(QURAN_API_URL, {
        cache: 'force-cache'
      });
      if (!response.ok) throw new Error('unavailable');
      const payload = await response.json();
      validateQuran(payload.data);
      quran = payload.data;
      Zad.storage.setItem(QURAN_STORE_KEY, JSON.stringify(quran));
    }
    prepareData();
    window.__zadQuranState = 'ready';
    if ($('surahSelect')) fillSurahs();
    showToday();
    if ($('loadMsg')) $('loadMsg').textContent = ZadI18n.t("quran.c1ecfe3ce2");
    document.dispatchEvent(new CustomEvent('zad:quran-ready'));
  } catch (_) {
    quran = null;
    window.__zadQuranState = "error";
    __zadWirdInitStarted = false;
    const message = ZadI18n.t("quran.6b8a988568");
    if ($('loadMsg')) $('loadMsg').textContent = message;
    const reader = $('v22ReaderWorkspace');
    if (reader) reader.innerHTML = '<div class="empty-state"><p>' + Zad.escape(message) + '</p><button data-quran-retry>' + (ZadI18n.t("quran-reader.14d5786f2e")) + '</button><a href="reader.html?book=quran">' + (ZadI18n.t("quran.e613eb096e")) + '</a></div>';
  }
}

function validateQuran(e) {
  if (!e || !Array.isArray(e.surahs) || 114 !== e.surahs.length) throw new Error(ZadI18n.t("quran.d1623c0f88"));
  const t = e.surahs.reduce((e, t) => e + (Array.isArray(t.ayahs) ? t.ayahs.length : 0), 0);
  if (6236 !== t) throw new Error(ZadI18n.t("quran.7c1bdd3ed7", {v0:(t)}));
  let verseIndex = 0;
  for (const [chapterIndex,t] of e.surahs.entries()) {
    if (t.number !== chapterIndex+1 || !t.name || !Array.isArray(t.ayahs) || !t.ayahs.length) throw new Error(ZadI18n.t("quran.a879402b7b", {v0:(t.number||"?")}));
    for (const [i,e] of t.ayahs.entries())
      if (e.number !== ++verseIndex || e.numberInSurah !== i+1 || "string" != typeof e.text || !e.text.trim()) throw new Error(ZadI18n.t("quran.709e482e28", {v0:(t.name)}))
  }
}

function prepareData() {
  flatAyahs = [];
  for (const e of quran.surahs)
    for (const t of e.ayahs) flatAyahs.push({
      ...t,
      surahNumber: e.number,
      surahName: e.name,
      englishName: e.englishName
    });
  rebuildPortions()
}

function rebuildPortions() {
  const e = 4 * dailyHizb,
    t = 240 / e;
  portions = Array.from({
    length: t
  }, () => []);
  for (const a of flatAyahs) {
    const r = Number(a.hizbQuarter || 1),
      n = Math.min(t - 1, Math.max(0, Math.floor((r - 1) / e)));
    portions[n].push(a)
  }
  updateSummaryLabels()
}

function updateSummaryLabels() {
  const e = portions.length || (2 === dailyHizb ? 30 : 60);
  $("khatmaPill").textContent = ZadI18n.t("quran.6b239c3163", {v0:(arabicDigits(e))}), $("amountPill").textContent = 2 === dailyHizb ? ZadI18n.t("quran.e3c80af5f3") : ZadI18n.t("quran.6591068372"), $("markWirdDoneBtn") && ($("markWirdDoneBtn").textContent = 2 === dailyHizb ? ZadI18n.t("quran.61b768546f") : ZadI18n.t("quran.17c0fb060f")), $("settingsHint").textContent = 2 === dailyHizb ? ZadI18n.t("quran.531666d32e") : ZadI18n.t("quran.064c9c6ab0")
}

function fillSurahs() {
  const e = $("surahSelect");
  e && (e.innerHTML = quran.surahs.map(e => ("<option value=\"" + (e.number) + "\">" + ZadI18n.html("quran.f64d41894f",{v0:(arabicDigits(e.number)),v1:(escapeHTML(e.name)),v2:(arabicDigits(e.ayahs.length))}) + "</option>")).join(""), renderSurah(1))
}
initPalette(), initTheme();
const MAIN_APP_KEY = "alwird_main_section_v1";

function switchMainApp(e, t = !0) {
  const a = "zad" === e,
    r = document.getElementById("wirdModule"),
    n = document.getElementById("zadModule"),
    o = document.querySelector("nav.tabs"),
    i = document.getElementById("mainSwitchWird"),
    u = document.getElementById("mainSwitchZad");
  if (r && n && i && u && (r.classList.toggle("hidden", a), n.classList.toggle("hidden", !a), o && o.classList.toggle("hidden", a), i.classList.toggle("active", !a), u.classList.toggle("active", a), i.setAttribute("aria-selected", String(!a)), u.setAttribute("aria-selected", String(a)), Zad.storage.setItem(MAIN_APP_KEY, a ? "zad" : "wird"), applyModulePalette(a ? "zad" : "wird"), t)) {
    const e = a ? n : r;
    e.classList.remove("moduleFade"), e.offsetWidth, e.classList.add("moduleFade"), window.scrollTo({
      top: 0,
      behavior: "auto"
    })
  }
}

function showPage(e) {
  activeAyahAudio && stopAyahAudio(), activeFullSurahAudio && stopFullSurahAudio(), document.getElementById("wirdModule")?.classList.contains("hidden") && switchMainApp("wird", !1), document.querySelectorAll(".page").forEach(e => e.classList.add("hidden")), $(e).classList.remove("hidden"), document.querySelectorAll(".tabs button").forEach(e => e.classList.remove("active")), $("tab-" + e).classList.add("active"), "quran" === e && openQuranMushaf(), "quranAudio" === e && initFullQuranAudioSection(), window.scrollTo({
    top: 0,
    behavior: "auto"
  })
}

function syncAmountControls() {
  $("dailyAmountHome").value = String(dailyHizb), $("dailyAmountSettings").value = String(dailyHizb)
}

function changeDailyAmount(e) {
  dailyHizb = 2 === Number(e) ? 2 : 1, Zad.storage.setItem(AMOUNT_KEY, String(dailyHizb)), syncAmountControls(), flatAyahs.length ? (rebuildPortions(), showToday()) : updateSummaryLabels()
}

function getAutoPortion() {
  const start = Zad.storage.getItem(START_KEY) || localTodayISO();
  const days = daysBetween(start, localTodayISO());
  return portions.length ? (Number.isFinite(days) ? Math.max(0, days) : 0) % portions.length + 1 : 1;
}

function showToday() {
  portions.length && (currentPortion = getAutoPortion(), renderPortion(currentPortion))
}

function changePortion(e) {
  portions.length && (currentPortion += e, currentPortion < 1 && (currentPortion = portions.length), currentPortion > portions.length && (currentPortion = 1), renderPortion(currentPortion))
}

function renderPortion(index) {
  const arr = portions[index - 1] || [],
    first = arr[0],
    last = arr.at(-1),
    done = getDoneMap()[portionDateKey(index)];
  $('todayTitle').textContent = ZadI18n.t("quran.02cd57a646") + arabicDigits(index) + ZadI18n.t("quran.23c256bce3") + arabicDigits(portions.length);
  $('todayMeta').textContent = first && last ? first.surahName + ' ' + arabicDigits(first.numberInSurah) + ' — ' + last.surahName + ' ' + arabicDigits(last.numberInSurah) : '';
  const completed = Object.keys(getDoneMap()).filter(k => k.startsWith((Zad.storage.getItem(START_KEY) || localTodayISO()) + '_hizb_' + dailyHizb + '_')).length;
  const pct = Math.min(100, Math.round(completed / Math.max(1, portions.length) * 100));
  $('progressInner').style.width = pct + '%';
  $('progressText').textContent = ZadI18n.t("quran.057ff8cc58") + arabicDigits(completed);
  $('wirdContent').textContent = '';
  document.dispatchEvent(new CustomEvent('zad:wird-updated', {
    detail: {
      index,
      done
    }
  }));
}

function ayahDomId(e) {
  return `${e.surahNumber}_${e.numberInSurah}`
}

function stripRepeatedBismillah(e, t) {
  if (!e || 1 !== t.numberInSurah || 1 === t.surahNumber || 9 === t.surahNumber) return e;
  let a = String(e).replace(/^\s+/, "");
  if (a.startsWith("﷽")) return a.slice(1).replace(/^\s+/, "");
  const r = "بسماللهالرحمنالرحيم";
  let n = "",
    o = 0;
  for (const e of a)
    if (o += e.length, !/[\u064B-\u065F\u0670\u06D6-\u06ED\s]/u.test(e)) {
      if (n += e.replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي"), n === r) return a.slice(o).replace(/^[\u064B-\u065F\u0670\u06D6-\u06ED\s]+/u, "");
      if (!r.startsWith(n)) break
    } return a
}

function cleanQuranDisplayText(value) {
  return String(value ?? '');
}

function getSelectedAyahReciter() {
  try {
    const e = Zad.storage.getItem(AYAH_RECITER_KEY);
    if (e && DAILY_AYAH_RECITERS[e]) return e
  } catch (e) {}
  return "husary_mujawwad"
}

function getSelectedFullSurahReciter() {
  try {
    const e = Zad.storage.getItem(FULL_SURAH_RECITER_KEY);
    if (e && AYAH_RECITERS[e]) return e
  } catch (e) {}
  return "husary_mujawwad"
}

function reciterOptionsGrouped(list, sel) {
  const g = {m: "", t: ""};
  for (const [k, a] of Object.entries(list)) g[/مجوّد/.test(a.label) ? "m" : "t"] += `<option value="${k}"${k===sel?" selected":""}>${escapeHTML(a.label)}</option>`;
  return `<optgroup label="ترتيل">${g.t}</optgroup><optgroup label="مجوّد">${g.m}</optgroup>`
}

function renderAyahReciterOptions() {
  return reciterOptionsGrouped(DAILY_AYAH_RECITERS, getSelectedAyahReciter())
}

function renderFullSurahReciterOptions() {
  return reciterOptionsGrouped(AYAH_RECITERS, getSelectedFullSurahReciter())
}

function syncReciterSelectors(e) {
  document.querySelectorAll(".ayahReciterSelect").forEach(t => {
    t.value !== e && (t.value = e)
  })
}

function clearAyahAudioStatuses() {
  document.querySelectorAll(".ayahAudioStatus").forEach(e => {
    e.textContent = "", e.classList.remove("bad")
  })
}

function changeAyahReciter(e) {
  if (AYAH_RECITERS[e]) {
    try {
      Zad.storage.setItem(AYAH_RECITER_KEY, e)
    } catch (e) {}
    if (stopAyahAudio(), ayahAudioPlayer) try {
      ayahAudioPlayer.pause(), ayahAudioPlayer.removeAttribute("src"), ayahAudioPlayer.load()
    } catch (e) {}
    stopFullSurahAudio(), clearAyahAudioStatuses(), syncReciterSelectors(e)
  }
}

function changeFullSurahReciter(e) {
  if (!AYAH_RECITERS[e]) return;
  try {
    Zad.storage.setItem(FULL_SURAH_RECITER_KEY, e)
  } catch (e) {}
  stopAyahAudio(), stopFullSurahAudio();
  const t = $("fullSurahReciterSelect");
  t && t.value !== e && (t.value = e);
  const a = $("fullSurahAudioStatus");
  a && (a.textContent = ZadI18n.t("quran.76520796ef", {v0:(AYAH_RECITERS[e].label)}))
}

function padAyahAudioNumber(e) {
  return String(Number(e)).padStart(3, "0")
}

function getAyahAudioPlayer() {
  return ayahAudioPlayer || (ayahAudioPlayer = new Audio, ayahAudioPlayer.preload = "auto", ayahAudioPlayer.playsInline = !0, ayahAudioPlayer.addEventListener("timeupdate", () => {
    if (activeAyahAudio && activeAyahAudio.endSeconds && ayahAudioPlayer.currentTime >= activeAyahAudio.endSeconds) {
      const e = activeAyahAudio;
      stopAyahAudio(!1);
      const t = $(`audioStatus_${e.id}`);
      t && (t.textContent = ZadI18n.t("quran.314204311e"))
    }
  }), ayahAudioPlayer.addEventListener("ended", () => {
    if (!activeAyahAudio) return;
    const e = activeAyahAudio;
    stopAyahAudio(!1);
    const t = $(`audioStatus_${e.id}`);
    t && (t.textContent = ZadI18n.t("quran.314204311e"))
  }), ayahAudioPlayer)
}

function setAyahAudioStatus(e, t, a = !1) {
  const r = $(`audioStatus_${e}`);
  r && (r.textContent = t || "", r.classList.toggle("bad", Boolean(a)))
}

function resetAyahAudioButton(e) {
  if (!e) return;
  const t = $(`audioBtn_${e}`);
  t && (t.disabled = !1, t.classList.remove("playing"), t.textContent = ZadI18n.t("quran.f0d0f186c5"))
}

function stopAyahAudio(e = !0) {
  if (e && (ayahAudioRequestToken += 1), ayahAudioPlayer) try {
    ayahAudioPlayer.pause()
  } catch (e) {}
  activeAyahAudio && (resetAyahAudioButton(activeAyahAudio.id), activeAyahAudio = null)
}

function pbReadVarint(e, t) {
  let a = 0,
    r = 1,
    n = 0;
  for (; t.pos < e.length;) {
    const o = e[t.pos++];
    if (a += (127 & o) * r, !(128 & o)) return a;
    if (r *= 128, n += 1, n > 9) throw new Error(ZadI18n.t("quran.fcd0a4c209"))
  }
  throw new Error(ZadI18n.t("quran.31ab102314"))
}

function pbReadLengthBytes(e, t) {
  const a = pbReadVarint(e, t),
    r = t.pos,
    n = r + a;
  if (n > e.length) throw new Error(ZadI18n.t("quran.4e5124cc5b"));
  return t.pos = n, e.subarray(r, n)
}

function pbSkipField(e, t, a) {
  if (0 !== a)
    if (1 !== a) {
      if (2 === a) {
        const a = pbReadVarint(e, t);
        return void(t.pos += a)
      }
      if (5 !== a) throw new Error(ZadI18n.t("quran.48ae5d7113"));
      t.pos += 4
    } else t.pos += 8;
  else pbReadVarint(e, t)
}

function parseWordSegmentPb(e) {
  const t = {
    pos: 0
  };
  let a = null,
    r = null;
  for (; t.pos < e.length;) {
    const n = pbReadVarint(e, t),
      o = Math.floor(n / 8),
      i = n % 8;
    if (0 === i) {
      const n = pbReadVarint(e, t);
      3 === o ? a = n : 4 === o && (r = n)
    } else pbSkipField(e, t, i)
  }
  return {
    startMs: a,
    endMs: r
  }
}

function parseVerseSegmentsPb(e) {
  const t = {
    pos: 0
  };
  let a = null,
    r = null;
  for (; t.pos < e.length;) {
    const n = pbReadVarint(e, t),
      o = n % 8;
    if (1 === Math.floor(n / 8) && 2 === o) {
      const n = parseWordSegmentPb(pbReadLengthBytes(e, t));
      null !== n.startMs && (null === a || n.startMs < a) && (a = n.startMs), null !== n.endMs && (null === r || n.endMs > r) && (r = n.endMs)
    } else pbSkipField(e, t, o)
  }
  return null === a ? null : {
    startMs: a,
    endMs: null === r ? a : r
  }
}

function parseTimingMapEntryPb(e) {
  const t = {
    pos: 0
  };
  let a = "",
    r = null;
  const n = new TextDecoder("utf-8");
  for (; t.pos < e.length;) {
    const o = pbReadVarint(e, t),
      i = Math.floor(o / 8),
      u = o % 8;
    1 === i && 2 === u ? a = n.decode(pbReadLengthBytes(e, t)) : 2 === i && 2 === u ? r = parseVerseSegmentsPb(pbReadLengthBytes(e, t)) : pbSkipField(e, t, u)
  }
  return {
    key: a,
    range: r
  }
}

function parseSurahTimingPb(e) {
  const t = new Uint8Array(e),
    a = {
      pos: 0
    },
    r = {};
  for (; a.pos < t.length;) {
    const e = pbReadVarint(t, a),
      n = e % 8;
    if (1 === Math.floor(e / 8) && 2 === n) {
      const e = parseTimingMapEntryPb(pbReadLengthBytes(t, a));
      e.key && e.range && (r[e.key] = e.range)
    } else pbSkipField(t, a, n)
  }
  return r
}

function timedReciterUrls(e, t, a) {
  const r = padAyahAudioNumber(t),
    n = encodeURIComponent(e.folderName).replace(/%2F/gi, "/");
  return [`${TIMED_QURAN_AUDIO_BASE}/${e.slug}/${r}.${a}`, `${TIMED_QURAN_HF_BASE}/${n}/${r}/${r}.${a}`]
}
async function fetchTimedSurahRanges(e, t) {
  const a = AYAH_RECITERS[e],
    r = `${e}:${t}`;
  if (ayahTimingCache.has(r)) return ayahTimingCache.get(r);
  let n = null;
  for (const o of timedReciterUrls(a, t, "pb")) try {
    const e = await Zad.fetch(o, {
      cache: "force-cache"
    });
    if (!e.ok) throw new Error(`HTTP ${e.status}`);
    const t = parseSurahTimingPb(await e.arrayBuffer());
    if (!Object.keys(t).length) throw new Error(ZadI18n.t("quran.4c2407fe22"));
    return ayahTimingCache.set(r, t), t
  } catch (e) {
    n = e
  }
  throw n || new Error(ZadI18n.t("quran.b111f1b901"))
}

function getTimedVerseRange(e, t, a) {
  if (!e) return null;
  const r = Number(t),
    n = Number(a),
    o = [`${r}:${n}`, `${String(r).padStart(3,"0")}:${n}`, `${r}:${String(n).padStart(3,"0")}`, `${String(r).padStart(3,"0")}:${String(n).padStart(3,"0")}`];
  for (const t of o)
    if (e[t]) return e[t];
  const i = `:${n}`,
    u = `:${String(n).padStart(3,"0")}`;
  for (const [t, a] of Object.entries(e))
    if (t.endsWith(i) || t.endsWith(u)) {
      const e = Number(String(t).split(":")[0]);
      if (!Number.isFinite(e) || e === r) return a
    } return null
}

function waitForAudioSeek(e, t, a = 3500) {
  return new Promise(r => {
    let n = !1;
    const o = () => {
        n || (n = !0, clearTimeout(s), e.removeEventListener("seeked", u), e.removeEventListener("canplay", l), r())
      },
      i = () => Number.isFinite(e.currentTime) && Math.abs(e.currentTime - t) < 1.5,
      u = () => o(),
      l = () => {
        i() && o()
      },
      s = setTimeout(o, a);
    e.addEventListener("seeked", u, {
      once: !0
    }), e.addEventListener("canplay", l);
    try {
      "function" == typeof e.fastSeek ? e.fastSeek(t) : e.currentTime = t
    } catch (a) {
      try {
        e.currentTime = t
      } catch (e) {}
    }
    i() && setTimeout(o, 40)
  })
}

function waitForAudioMetadata(e, t = 15e3) {
  return e.readyState >= 1 ? Promise.resolve() : new Promise((a, r) => {
    let n = !1;
    const o = t => {
        n || (n = !0, clearTimeout(l), e.removeEventListener("loadedmetadata", i), e.removeEventListener("error", u), t ? r(t) : a())
      },
      i = () => o(),
      u = () => o(new Error(ZadI18n.t("quran.092b415a8c"))),
      l = setTimeout(() => o(new Error(ZadI18n.t("quran.bc81669af7"))), t);
    e.addEventListener("loadedmetadata", i, {
      once: !0
    }), e.addEventListener("error", u, {
      once: !0
    })
  })
}
async function playDirectAyahAudio(e, t, a, r) {
  const n = getAyahAudioPlayer(),
    o = `${EVERYAYAH_AUDIO_BASE}/${e.folder}/${padAyahAudioNumber(t)}${padAyahAudioNumber(a)}.mp3`;
  n.muted = !1, n.src = o, n.currentTime = 0, activeAyahAudio.endSeconds = null, r === ayahAudioRequestToken && await n.play()
}
async function loadSingleTimedAudioSource(e, t, a) {
  if (a !== ayahAudioRequestToken) return !1;
  e.pause();
  try {
    e.removeAttribute("src"), e.load()
  } catch (e) {}
  e.src = t, e.muted = !0, e.preload = "auto", e.load();
  const r = e.play().catch(() => null);
  return await waitForAudioMetadata(e, 15e3), await r, a === ayahAudioRequestToken
}
async function loadTimedAudioSource(e, t, a) {
  let r = null;
  for (const n of t) {
    if (a !== ayahAudioRequestToken) return !1;
    try {
      return await loadSingleTimedAudioSource(e, n, a), !0
    } catch (e) {
      r = e
    }
  }
  throw r || new Error(ZadI18n.t("quran.092b415a8c"))
}
async function playTimedAyahAudio(e, t, a, r, n) {
  const o = getAyahAudioPlayer(),
    i = [],
    u = t.fullSurahBase ? `${t.fullSurahBase}${padAyahAudioNumber(a)}.mp3` : "";
  u && i.push(u), timedReciterUrls(t, a, "opus").forEach(e => {
    e && !i.includes(e) && i.push(e)
  });
  let l = !1,
    s = Promise.resolve();
  try {
    o.pause();
    try {
      o.removeAttribute("src"), o.load()
    } catch (e) {}
    o.src = i[0], o.muted = !0, o.preload = "auto", o.load(), s = o.play().catch(() => null), l = !0
  } catch (e) {}
  const c = await fetchTimedSurahRanges(e, a);
  if (n !== ayahAudioRequestToken) return;
  const d = getTimedVerseRange(c, a, r);
  if (!d || !Number.isFinite(d.startMs)) throw new Error(ZadI18n.t("quran.98f353197e"));
  const h = getTimedVerseRange(c, a, r + 1),
    A = 1 === Number(r) ? 0 : Math.max(0, d.startMs / 1e3 - .08);
  let y;
  y = h && Number.isFinite(h.startMs) ? Math.max(Number(d.endMs || d.startMs) / 1e3 + .45, h.startMs / 1e3 + .04) : Number(d.endMs || d.startMs) / 1e3 + 2;
  let f = null;
  for (let t = 0; t < i.length; t++) {
    const a = i[t];
    if (n !== ayahAudioRequestToken) return;
    try {
      if (0 === t && l ? (await waitForAudioMetadata(o, 15e3), await s) : await loadSingleTimedAudioSource(o, a, n), n !== ayahAudioRequestToken) return;
      if (await waitForAudioSeek(o, A, 5e3), n !== ayahAudioRequestToken) return;
      return activeAyahAudio.endSeconds = Math.max(A + .45, y), o.muted = !1, void(o.paused && await o.play())
    } catch (e) {
      f = e;
      try {
        o.pause()
      } catch (e) {}
      l = !1
    }
  }
  throw f || new Error(ZadI18n.t("quran.441fdb3f49"))
}
async function playAyahAudio(e, t) {
  const a = `${e}_${t}`,
    r = $(`audioBtn_${a}`);
  if (!r) return;
  if (getAyahAudioPlayer(), activeAyahAudio && activeAyahAudio.id === a) return stopAyahAudio(), void setAyahAudioStatus(a, ZadI18n.t("quran.d317c75a24"));
  stopFullSurahAudio(), stopAyahAudio(!1);
  const n = ++ayahAudioRequestToken,
    o = getSelectedAyahReciter(),
    i = AYAH_RECITERS[o];
  activeAyahAudio = {
    id: a,
    reciterKey: o,
    endSeconds: null
  }, r.disabled = !1, r.classList.add("playing"), r.textContent = ZadI18n.t("quran.a57fb3ade5"), setAyahAudioStatus(a, ZadI18n.t("quran.ba0b80ad0c", {v0:(i.label)}));
  try {
    if ("timed-surah" === i.type ? await playTimedAyahAudio(o, i, e, t, n) : await playDirectAyahAudio(i, e, t, n), n !== ayahAudioRequestToken) return;
    r.disabled = !1, r.classList.add("playing"), r.textContent = ZadI18n.t("quran.a57fb3ade5"), setAyahAudioStatus(a, ZadI18n.t("quran.d299dad576", {v0:(i.label)}))
  } catch (e) {
    if (console.error(e), n !== ayahAudioRequestToken) return;
    stopAyahAudio(!1), setAyahAudioStatus(a, ZadI18n.t("quran.bde6afb945"), !1)
  }
}

function getFullSurahAudioPlayer() {
  return fullSurahAudioPlayer || (fullSurahAudioPlayer = new Audio, fullSurahAudioPlayer.preload = "auto", fullSurahAudioPlayer.playsInline = !0, fullSurahAudioPlayer.addEventListener("playing", () => {
    if (!activeFullSurahAudio) return;
    const e = activeFullSurahAudio,
      t = $(`fullSurahBtn_${e.surahNumber}`);
    t && (t.disabled = !1, t.classList.add("playing"), t.textContent = ZadI18n.t("quran.a57fb3ade5"));
    const a = AYAH_RECITERS[e.reciterKey],
      r = $("fullSurahAudioStatus");
    r && (r.textContent = ZadI18n.t("quran.0955394c7b", {v0:(e.surahName),v1:(a.label)}))
  }), fullSurahAudioPlayer.addEventListener("ended", () => {
    if (!activeFullSurahAudio) return;
    const e = activeFullSurahAudio;
    stopFullSurahAudio(!1);
    const t = $("fullSurahAudioStatus");
    t && (t.textContent = ZadI18n.t("quran.e65402a5b7", {v0:(e.surahName)}))
  }), fullSurahAudioPlayer.addEventListener("error", () => {
    activeFullSurahAudio && handleFullSurahAudioError(new Error(ZadI18n.t("quran.10161a6b0c")))
  }), fullSurahAudioPlayer)
}

function resetFullSurahButtons() {
  document.querySelectorAll(".quranAudioPlayBtn").forEach(e => {
    e.classList.remove("playing"), e.disabled = !1, e.textContent = ZadI18n.t("quran.209c789b95")
  })
}

function stopFullSurahAudio(e = !0) {
  if (e && (fullSurahAudioRequestToken += 1), fullSurahAudioPlayer) try {
    fullSurahAudioPlayer.pause(), fullSurahAudioPlayer.currentTime = 0, fullSurahAudioPlayer.removeAttribute("src"), fullSurahAudioPlayer.load()
  } catch (e) {}
  resetFullSurahButtons(), activeFullSurahAudio = null
}

function stopAllQuranAudio() {
  try {
    stopAyahAudio()
  } catch (e) {}
  try {
    stopFullSurahAudio()
  } catch (e) {}
}

function handleFullSurahAudioError() {
  stopFullSurahAudio(false);
  const status = $('fullSurahAudioStatus');
  if (status) status.textContent = ZadI18n.t("quran.7b8befd816");
}

function fullSurahFileUrl(e, t) {
  const a = String(e.fullSurahBase || "");
  return a ? `${a}${padAyahAudioNumber(t)}.mp3` : ""
}
async function playFullSurah(e) {
  if (!quran || !Array.isArray(quran.surahs)) return;
  const t = quran.surahs.find(t => Number(t.number) === Number(e));
  if (!t) return;
  if (activeFullSurahAudio && activeFullSurahAudio.surahNumber === t.number) {
    stopFullSurahAudio();
    const e = $("fullSurahAudioStatus");
    return void(e && (e.textContent = ZadI18n.t("quran.d317c75a24")))
  }
  stopAyahAudio(), stopFullSurahAudio(!1);
  const a = ++fullSurahAudioRequestToken,
    r = getSelectedFullSurahReciter(),
    n = AYAH_RECITERS[r],
    o = fullSurahFileUrl(n, t.number),
    i = $(`fullSurahBtn_${t.number}`);
  if (!o) return;
  activeFullSurahAudio = {
    token: a,
    surahNumber: t.number,
    surahName: t.name,
    reciterKey: r
  }, resetFullSurahButtons(), i && (i.classList.add("playing"), i.textContent = ZadI18n.t("quran.a57fb3ade5"));
  const u = $("fullSurahAudioStatus");
  u && (u.textContent = ZadI18n.t("quran.b4f76b4b77", {v0:(t.name),v1:(n.label)}));
  try {
    const e = getFullSurahAudioPlayer();
    if (e.pause(), e.src = o, e.currentTime = 0, e.preload = "auto", e.load(), await e.play(), a !== fullSurahAudioRequestToken) return
  } catch (e) {
    if (a !== fullSurahAudioRequestToken) return;
    handleFullSurahAudioError(e)
  }
}

function renderFullQuranAudioSurahs() {
  const e = $("quranAudioSurahList");
  e && quran && Array.isArray(quran.surahs) && (e.innerHTML = quran.surahs.map(e => ("\n    <div class=\"quranAudioSurah\">\n      <div>\n        <div class=\"quranAudioSurahName\">" + (arabicDigits(e.number)) + " — " + (escapeHTML(e.name)) + "</div>\n        <div class=\"quranAudioSurahMeta\">" + ZadI18n.html("quran.aecf733746",{v0:(arabicDigits(e.ayahs.length))}) + "</div>\n      </div>\n      <button id=\"fullSurahBtn_" + (e.number) + "\" class=\"secondary quranAudioPlayBtn\" type=\"button\" data-ui-click=\"playFullSurah\" data-ui-arg=\"" + (e.number) + "\">" + ZadI18n.html("quran.209c789b95") + "</button>\n    </div>\n  ")).join(""))
}

function initFullQuranAudioSection() {
  const e = $("fullSurahReciterSelect");
  if (e && (e.options.length || (e.innerHTML = renderFullSurahReciterOptions()), e.value = getSelectedFullSurahReciter()), !fullQuranAudioListRendered && quran && Array.isArray(quran.surahs)) renderFullQuranAudioSurahs(), fullQuranAudioListRendered = !0;
  else if (!fullQuranAudioListRendered) {
    const e = $("fullSurahAudioStatus");
    e && (e.textContent = ZadI18n.t("quran.b77f104703"))
  }
}

function renderAyahList(e) {
  let t = "",
    a = null;
  for (const r of e) {
    r.surahNumber !== a && (t += `<div class="surahTitle">${escapeHTML(r.surahName)}</div>`, 1 !== r.surahNumber && 9 !== r.surahNumber && (t += ("<div class=\"bismillah\">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>")), a = r.surahNumber);
    const e = ayahDomId(r);
    t += ("\n      <article class=\"ayahBlock\">\n        <div class=\"ayahMeta\">" + ZadI18n.html("quran.62276a88a5",{v0:(escapeHTML(r.surahName)),v1:(arabicDigits(r.numberInSurah))}) + "</div>\n        <div class=\"ayahText\"><span class=\"ayahSourceText\">" + (escapeHTML(cleanQuranDisplayText(r.text))) + "</span> <span class=\"ayahNumber\">﴿" + (arabicDigits(r.numberInSurah)) + "﴾</span></div>\n        <div class=\"ayahTools row\">\n          <button class=\"secondary\" id=\"tafsirBtn_" + (e) + "\" data-ui-click=\"toggleTafsir\" data-ui-arg=\"" + (r.surahNumber) + "\" data-ui-extra=\"" + (r.numberInSurah) + "\">" + ZadI18n.html("quran.c576b23227") + "</button>\n          <button class=\"secondary ayahAudioBtn\" id=\"audioBtn_" + (e) + "\" data-ui-click=\"playAyahAudio\" data-ui-arg=\"" + (r.surahNumber) + "\" data-ui-extra=\"" + (r.numberInSurah) + "\">" + ZadI18n.html("quran.f0d0f186c5") + "</button>\n          <select class=\"ayahReciterSelect\" aria-label=\"" + ZadI18n.html("quran-reader.30c636a4e4") + "\" data-ui-change=\"changeAyahReciter\">" + (renderAyahReciterOptions()) + "</select>\n          <div id=\"audioStatus_" + (e) + "\" class=\"ayahAudioStatus\" aria-live=\"polite\"></div>\n        </div>\n        <div id=\"tafsir_" + (e) + "\" class=\"tafsirBox hidden\" aria-live=\"polite\"></div>\n      </article>")
  }
  return t || ("<div class=\"status\">" + ZadI18n.html("quran.3c1dfff402") + "</div>")
}

function renderSurah(number) {
  const target = $('surahContent');
  const surah = quran?.surahs?.find(s => s.number === number);
  if (target && surah) target.innerHTML = renderAyahList(surah.ayahs.map(a => ({
    ...a,
    surahNumber: surah.number,
    surahName: surah.name
  })));
}

function searchQuran() {
  const e = normalizeArabic($("searchInput").value.trim());
  if (e.length < 2) return void($("searchResults").innerHTML = ("<div class=\"status\">" + ZadI18n.html("quran.e51a0f5f31") + "</div>"));
  const t = flatAyahs.filter(t => normalizeArabic(t.text).includes(e)).slice(0, 80);
  $("searchResults").innerHTML = t.length ? renderAyahList(t) : ("<div class=\"status\">" + ZadI18n.html("quran.c19b06bfe3") + "</div>")
}
async function toggleTafsir(e, t) {
  const a = `${e}_${t}`,
    r = $(`tafsir_${a}`),
    n = $(`tafsirBtn_${a}`);
  if (!r || !n) return;
  if (!r.classList.contains("hidden")) return r.classList.add("hidden"), void(n.textContent = ZadI18n.t("quran.c576b23227"));
  if (r.classList.remove("hidden"), n.textContent = ZadI18n.t("quran.81c16e3588"), "1" === r.dataset.loaded) return;
  r.textContent = ZadI18n.t("quran.0831089d25"), n.disabled = !0;
  const o = `${TAFSIR_CACHE_PREFIX}${e}_${t}`;
  try {
    const a = Zad.storage.getItem(o);
    if (a) return r.textContent = a, void(r.dataset.loaded = "1");
    const n = await Zad.fetch(`${TAFSIR_API_BASE}${e}/${t}`, {
      cache: "force-cache"
    });
    if (!n.ok) throw new Error(ZadI18n.t("quran.7681a50093", {v0:(n.status)}));
    const i = await n.json(),
      u = i && i.result ? i.result : i,
      l = u && "string" == typeof u.translation ? u.translation.trim() : "";
    if (!l) throw new Error(ZadI18n.t("quran.2884dd18f0"));
    const s = u && Array.isArray(u.footnotes) ? u.footnotes.filter(Boolean).map(e => "string" == typeof e ? e : e.text || e.content || "").filter(Boolean) : [],
      c = s.length ? ZadI18n.t("quran.f6d27c669e", {v0:(l),v1:(s.join("\n"))}) : l;
    r.textContent = c, r.dataset.loaded = "1";
    try {
      Zad.storage.setItem(o, c)
    } catch (e) {}
  } catch (e) {
    console.error(e), r.innerHTML = ("<span class=\"bad\">" + ZadI18n.html("quran.fbd80e923e") + "</span>"), r.dataset.loaded = "0"
  } finally {
    n.disabled = !1
  }
}

function getQuranPdfUrl() {
  return new URL('quran.pdf', location.href).href;
}

function openQuranMushaf() {
  location.href = 'reader.html?book=quran';
}

function openQuranMushafExternal() {
  try {
    window.open(getQuranPdfUrl(), "_blank", "noopener,noreferrer") || alert(ZadI18n.t("quran.ca26257d05"))
  } catch (e) {
    console.error(e), alert(ZadI18n.t("quran.083c173e9d"))
  }
}

function saveQuranPdf() {
  try {
    const e = document.createElement("a");
    e.href = getQuranPdfUrl(), e.download = "القرآن الكريم.pdf", document.body.appendChild(e), e.click(), e.remove()
  } catch (e) {
    console.error(e), alert(ZadI18n.t("quran.83eb17f592"))
  }
}

function getBookPdfUrl() {
  return new URL('book.pdf', location.href).href;
}

function openBook() {
  location.href = 'reader.html?book=usul';
}

function closeBook() {
  const e = $("bookViewerCard"),
    t = $("bookViewer");
  t && t.removeAttribute("src"), e && e.classList.add("hidden")
}

function openBookExternal() {
  try {
    window.open(getBookPdfUrl(), "_blank", "noopener,noreferrer") || alert(ZadI18n.t("quran.8b94506a2f"))
  } catch (e) {
    console.error(e), alert(ZadI18n.t("quran.1ab192d90b"))
  }
}

function saveBookPdf() {
  try {
    const e = document.createElement("a");
    e.href = getBookPdfUrl(), e.download = BOOK_FILE_NAME, document.body.appendChild(e), e.click(), e.remove()
  } catch (e) {
    console.error(e), alert(ZadI18n.t("quran.3122325352"))
  }
}

function saveSettings() {
  const start = $('startDate').value || localTodayISO();
  Zad.storage.setItem(START_KEY, start);
  Zad.storage.setItem(AMOUNT_KEY, String(dailyHizb));
  showToday();
  Zad.toast(ZadI18n.t("quran.58d1f7e44b"));
}

function resetTodayStart() {
  $("startDate").value = localTodayISO(), saveSettings()
}

function portionDateKey(e) {
  return `${Zad.storage.getItem(START_KEY)||localTodayISO()}_hizb_${dailyHizb}_portion_${e}`
}

function getDoneMap() {
  return Zad.readJSON(DONE_KEY, {});
}

function markDone() {
  const e = getDoneMap();
  e[portionDateKey(currentPortion)] = !0, Zad.storage.setItem(DONE_KEY, JSON.stringify(e)), renderPortion(currentPortion)
}

function clearProgress() {
  confirm(ZadI18n.t("quran.26d2f802ec")) && (Zad.storage.removeItem(DONE_KEY), renderPortion(currentPortion))
}

function clearQuranCache() {
  Zad.storage.removeItem(QURAN_STORE_KEY);
  quran = null;
  flatAyahs = [];
  portions = [];
  init().then(() => window.v22InitQuranReader?.());
}
window.stopAllQuranAudio = stopAllQuranAudio, window.stopAyahAudio = stopAyahAudio, window.stopFullSurahAudio = stopFullSurahAudio, window.initFullQuranAudioSection = initFullQuranAudioSection, document.addEventListener("click", () => {
  const e = $("palettePanel");
  e && e.classList.add("hidden")
});
let __zadWirdInitStarted = !1;
window.zadEnsureWirdInit = function() {
  __zadWirdInitStarted || (__zadWirdInitStarted = !0, init())
}

document.addEventListener('click', event => {
  if (event.target.closest('[data-quran-retry]')) init().then(() => window.v22InitQuranReader?.());
});

// These summary labels are generated after Quran data loads, so refresh their render site.
document.addEventListener('zad:language', () => {
  updateSummaryLabels();
  if(fullQuranAudioListRendered)renderFullQuranAudioSurahs();
  const audioStatus=document.getElementById('fullSurahAudioStatus');
  if(audioStatus)audioStatus.textContent=ZadI18n.t('quran-reader.0c7775c313');
});
