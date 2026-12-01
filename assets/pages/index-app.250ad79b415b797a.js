/* Fixed UI commands for the legacy controls. Only code named here can run;
   user-visible strings and DOM attributes are never evaluated as JavaScript. */
(() => {
  'use strict';
  function dispatch(event) {
    const key = 'data-ui-' + event.type;
    const el = event.target.closest?.('[' + key + ']');
    if (!el || el.disabled || ('uiSelf' in el.dataset && event.target !== el)) return;
    if (event.type === 'submit') event.preventDefault();
    const arg = el.dataset.uiArg;
    switch (el.getAttribute(key)) {
      case 'changeAyahReciter': return window.changeAyahReciter?.(el.value);
      case 'changeDailyAmount': return window.changeDailyAmount?.(el.value);
      case 'changeFullSurahReciter': return window.changeFullSurahReciter?.(el.value);
      case 'changePortion': return window.changePortion?.(Number(arg));
      case 'clearProgress': return window.clearProgress?.();
      case 'clearQuranCache': return window.clearQuranCache?.();
      case 'closeZadHelp': return window.closeZadHelp?.();
      case 'hadithClearSearch': return window.hadithClearSearch?.();
      case 'hadithCopy': return window.hadithCopy?.(arg);
      case 'hadithQuickSearch': return window.hadithQuickSearch?.(arg);
      case 'hadithRenderOffline': return window.hadithRenderOffline?.();
      case 'hadithSearchOfficial': return window.hadithSearchOfficial?.();
      case 'hadithVerify': return window.hadithVerify?.(arg);
      case 'heartAnotherRemedy': return window.heartAnotherRemedy?.(arg);
      case 'heartChooseAzkar': return window.heartChooseAzkar?.(arg);
      case 'heartChooseMood': return window.heartChooseMood?.(arg);
      case 'heartChooseTasbih': return window.heartChooseTasbih?.(arg);
      case 'heartCompleteDaily': return window.heartCompleteDaily?.();
      case 'heartCopyDaily': return window.heartCopyDaily?.();
      case 'heartCopyDhikr': return window.heartCopyDhikr?.(arg);
      case 'heartCopyRemedy': return window.heartCopyRemedy?.(arg);
      case 'heartDhikrAdd': return window.heartDhikrAdd?.(arg);
      case 'heartRenderGharib': return window.heartRenderGharib?.();
      case 'heartShowPage': return window.heartShowPage?.(arg);
      case 'heartTasbihAdd': return window.heartTasbihAdd?.();
      case 'heartTasbihResetSession': return window.heartTasbihResetSession?.();
      case 'heartTasbihUndo': return window.heartTasbihUndo?.();
      case 'playAyahAudio': return window.playAyahAudio?.(Number(arg), Number(el.dataset.uiExtra));
      case 'playFullSurah': return window.playFullSurah?.(Number(arg));
      case 'resetTodayStart': return window.resetTodayStart?.();
      case 'saveSettings': return window.saveSettings?.();
      case 'searchQuran': return window.searchQuran?.();
      case 'showPage': return window.showPage?.(arg);
      case 'switchMainApp': return window.switchMainApp?.(arg);
      case 'toggleTafsir': return window.toggleTafsir?.(Number(arg), Number(el.dataset.uiExtra));
      case 'zaFilterLibrary': return window.zaFilterLibrary?.();
      case 'zadAuthSignIn': return window.zadAuthSignIn?.();
      case 'zadAuthSignOut': return window.zadAuthSignOut?.();
      case 'zadAuthSignUp': return window.zadAuthSignUp?.();
      case 'zadChangePassword': return window.zadChangePassword?.(arg === 'true');
      case 'zadChangeUsername': return window.zadChangeUsername?.(arg === 'true');
      case 'zadClaimAzkarPoints': return window.zadClaimAzkarPoints?.(arg, el);
      case 'zadCloseAuth': return window.zadCloseAuth?.();
      case 'zadCloseLeaderboard': return window.zadCloseLeaderboard?.();
      case 'zadCloseMyPanelPage': return window.zadCloseMyPanelPage?.();
      case 'zadClosePointsPanel': return window.zadClosePointsPanel?.();
      case 'zadCloseStats': return window.zadCloseStats?.();
      case 'zadCompleteWirdForPoints': return window.zadCompleteWirdForPoints?.(Number(arg));
      case 'zadCopyMessage': return window.zadCopyMessage?.(arg);
      case 'zadGoPage': return window.zadGoPage?.(Number(arg));
      case 'zadMyPanelGoBack': return window.zadMyPanelGoBack?.();
      case 'zadMyPanelShow': return window.zadMyPanelShow?.(arg);
      case 'zadOpenPanelAccountSettings': return window.zadOpenPanelAccountSettings?.();
      case 'zadPanelSignIn': return window.zadPanelSignIn?.();
      case 'zadPanelSignOut': return window.zadPanelSignOut?.();
      case 'zadPanelSignUp': return window.zadPanelSignUp?.();
      case 'zadShowAuthScreen': return window.zadShowAuthScreen?.(arg, el.dataset.uiExtra === 'true');
      case 'zadToggleFavorite': return window.zadToggleFavorite?.(arg);
      case 'zadTogglePointsPanel': return window.zadTogglePointsPanel?.(event);
    }
  }
  for (const type of ['click','input','change','submit']) document.addEventListener(type, dispatch);
})();

;
/* Metadata is separate from the immutable PDF assets. Identified from their title pages. */
window.ZadDocuments = Object.freeze([{
  id: 'quran',
  title: 'القرآن الكريم',
  englishTitle: 'The Holy Quran',
  author: '',
  category: 'quran',
  file: 'quran.pdf',
  pages: 569,
  get description() { return ZadI18n.t("documents.b5b4dd5f08"); }
}, {
  id: 'tawhid',
  title: 'كتاب التوحيد',
  englishTitle: 'Kitab al-Tawhid',
  author: 'محمد بن عبد الوهاب',
  category: 'aqidah',
  file: 'kitab_al_tawhid.pdf',
  pages: 168,
  get description() { return ZadI18n.t("documents.02c273d4ba"); }
}, {
  id: 'wasitiyyah',
  title: 'العقيدة الواسطية',
  englishTitle: 'Al-Aqidah al-Wasitiyyah',
  author: 'أحمد بن عبد الحليم ابن تيمية',
  category: 'aqidah',
  file: 'al_aqidah_al_wasitiyyah.pdf',
  pages: 160,
  get description() { return ZadI18n.t("documents.0d973c5e29"); }
}, {
  id: 'usul',
  title: 'الأصول الثلاثة وأدلتها',
  englishTitle: 'The Three Fundamental Principles',
  author: 'محمد بن عبد الوهاب',
  category: 'aqidah',
  file: 'thalathat_al_usul.pdf',
  aliases: ['book.pdf'],
  pages: 34,
  get description() { return ZadI18n.t("documents.5252ba2a89"); }
}]);
window.ZadLibrary = (() => {
  const e = Zad.escape;

  function title(b) {
    return document.documentElement.lang === 'ar' || document.documentElement.lang === 'ur' ? b.title : b.englishTitle;
  }

  function card(b) {
    return `<article class="book-card zaLibraryBook" data-lib-cat="${b.category}" data-lib-search="${e(Zad.normalize(b.title+' '+b.englishTitle+' '+b.author))}"><div class="book-cover ${b.category}" aria-hidden="true"><img src="assets/icons/crescent.svg" alt="" width="26" height="26"><span lang="ar" dir="rtl">${e(b.title)}</span><small lang="ar" dir="rtl">${e(b.author)}</small></div><div class="book-copy"><span class="eyebrow">${b.category==='quran'?(ZadI18n.t("documents.78cbb551f8")):(ZadI18n.t("gateways.4c70ca74a0"))}</span><h3 dir="auto">${e(title(b))}</h3><p dir="rtl" lang="ar">${e(b.author)}</p><small>${ZadI18n.number(b.pages)} ${ZadI18n.t("document-reader.b7ef0df4eb")}</small><a class="text-link" href="reader.html?book=${b.id}">${ZadI18n.t("documents.57c5fd88ff")} ${Zad.icon('arrow')}</a></div></article>`;
  }

  function render() {
    const ar = Zad.isArabic();
    return `<div class="library-tools"><label class="search-field">${Zad.icon('search')}<input id="zaLibrarySearch" type="search" aria-label="${ZadI18n.t("documents.23f6d05c18")}" placeholder="${ZadI18n.t("documents.bc3b34e09d")}" data-ui-input="zaFilterLibrary"></label><label class="category-field"><span>${ZadI18n.t("documents.3a7c87ed01")}</span><select id="zaLibraryCategory" data-ui-change="zaFilterLibrary"><option value="all">${ZadI18n.t("documents.0cd28eaa03")}</option><option value="quran">${ZadI18n.t("documents.78cbb551f8")}</option><option value="aqidah">${ZadI18n.t("gateways.4c70ca74a0")}</option></select></label></div><div class="library-grid">${ZadDocuments.map(card).join('')}</div><p id="zaLibraryEmpty" class="empty-state hidden" role="status">${ZadI18n.t("documents.caace8cf39")}</p>`;
  }

  function filter() {
    const q = Zad.normalize(document.getElementById('zaLibrarySearch')?.value);
    const cat = document.getElementById('zaLibraryCategory')?.value || 'all';
    let n = 0;
    document.querySelectorAll('.zaLibraryBook').forEach(c => {
      const show = (!q || c.dataset.libSearch.includes(q)) && (cat === 'all' || c.dataset.libCat === cat);
      c.classList.toggle('hidden', !show);
      if (show) n++;
    });
    document.getElementById('zaLibraryEmpty')?.classList.toggle('hidden', n > 0);
  }
  return {
    render,
    card,
    filter
  };
})();


;
/* Source adapters only. No Quran text or translation is generated by this module. */
window.ZadQuranSources = (() => {
  'use strict';
  const names = {
    en: 'english',
    fr: 'french',
    id: 'indonesian',
    tr: 'turkish',
    ur: 'urdu',
    es: 'spanish'
  };
  const fallback = {
    en: 'en.sahih',
    fr: 'fr.hamidullah',
    id: 'id.indonesian',
    tr: 'tr.diyanet',
    ur: 'ur.jalandhry',
    es: 'es.cortes'
  };
  const cache = new Map();
  let resourcePromise = null,
    resourceFailedAt = 0;
  async function resources() {
    if (resourceFailedAt && Date.now() - resourceFailedAt < 60000) throw new Error('resource unavailable');
    if (!resourcePromise) resourcePromise = Zad.fetch('https://api.quran.com/api/v4/resources/translations?language=en').then(async r => {
      if (!r.ok) throw new Error('resource unavailable');
      const j = await r.json();
      if (!Array.isArray(j.translations)) throw new Error('invalid resource list');
      return j.translations;
    }).catch(error => {
      resourcePromise = null;
      resourceFailedAt = Date.now();
      throw error;
    });
    return resourcePromise;
  }

  function selectResource(list, code) {
    const rows = list.filter(r => String(r.language_name || '').toLowerCase() === names[code]);
    const preferred = {
      en: 131,
      id: 33
    } [code];
    return rows.find(r => Number(r.id || r.resource_id) === preferred) || rows[0] || null;
  }
  async function primary(chapter, code) {
    const resource = selectResource(await resources(), code);
    if (!resource) throw new Error('language unavailable');
    const id = Number(resource.id || resource.resource_id);
    if (!Number.isInteger(id) || id < 1) throw new Error('invalid resource');
    const r = await Zad.fetch(`https://api.quran.com/api/v4/quran/translations/${id}?chapter_number=${chapter}&fields=verse_number,verse_key,chapter_id`);
    if (!r.ok) throw new Error('translation unavailable');
    const j = await r.json(),
      map = new Map();
    for (const row of j.translations || [])
      if (new RegExp('^' + chapter + ':\\d+$').test(String(row.verse_key)) && typeof row.text === 'string') map.set(row.verse_key, Zad.plainHTML(row.text));
    if (!map.size) throw new Error('empty translation');
    map.source = 'Quran.com · ' + String(resource.name || resource.author_name || id);
    return map;
  }
  async function secondary(chapter, code) {
    const edition = fallback[code];
    if (!edition) throw new Error('language unavailable');
    const r = await Zad.fetch(`https://api.alquran.cloud/v1/surah/${chapter}/${edition}`);
    if (!r.ok) throw new Error('translation unavailable');
    const j = await r.json(),
      data = j.data;
    if (!data || Number(data.number) !== chapter || data.edition?.language !== code || data.edition?.identifier !== edition || !Array.isArray(data.ayahs)) throw new Error('invalid translation');
    const map = new Map(data.ayahs.filter(a => Number.isInteger(Number(a.numberInSurah)) && typeof a.text === 'string').map(a => [chapter + ':' + a.numberInSurah, a.text]));
    if (!map.size) throw new Error('empty translation');
    const name = data.edition.englishName && data.edition.englishName !== 'Unknown' ? data.edition.englishName : data.edition.name;
    map.source = 'Al Quran Cloud · ' + String(name || edition);
    map.fallback = true;
    return map;
  }
  async function translations(chapter, code) {
    chapter = Number(chapter);
    if (!Number.isInteger(chapter) || chapter < 1 || chapter > 114 || !fallback[code]) return new Map();
    const key = code + ':' + chapter;
    if (cache.has(key)) return cache.get(key);
    const task = primary(chapter, code).catch(() => secondary(chapter, code));
    cache.set(key, task);
    try {
      return await task;
    } catch (_) {
      cache.delete(key);
      return new Map();
    }
  }
  return {
    translations,
    selectResource
  };
})();


;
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

;
(() => {
  const t = [{
      id: "all",
      get title() { return ZadI18n.t("steadfastness.65f276da33"); }
    }, {
      id: "quran",
      get title() { return ZadI18n.t("steadfastness.3a0f580787"); }
    }, {
      id: "sunnah",
      get title() { return ZadI18n.t("steadfastness.34f9e43b6b"); }
    }, {
      id: "sahaba",
      get title() { return ZadI18n.t("steadfastness.cd10526a64"); }
    }, {
      id: "books",
      get title() { return ZadI18n.t("steadfastness.4590203cda"); }
    }, {
      id: "fav",
      get title() { return ZadI18n.t("steadfastness.9f29089415"); }
    }],
    e = [{
      id: "q_s_01",
      section: "quran",
      type: "short",
      title: "لا تقنط",
      source: "قال تعالى: «لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ» — الزمر: 53",
      text: "لا تجعل ذنب الأمس يمنعك من توبة اليوم. باب الله أوسع من خوفك وأرحم من ظنك.",
      lesson: "ابدأ بالاستغفار، ثم أصلح ما تستطيع إصلاحه."
    }, {
      id: "q_s_02",
      section: "quran",
      type: "short",
      title: "مع العسر يسر",
      source: "قال تعالى: «فَإِنَّ مَعَ الْعُسْرِ يُسْرًا» — الشرح: 5",
      text: "العسر لا يأتي وحده؛ معه لطف خفي وفتح لا تراه الآن.",
      lesson: "لا تحكم على حياتك من لحظة ضيق."
    }, {
      id: "q_s_03",
      section: "quran",
      type: "short",
      title: "حسبك الله",
      source: "قال تعالى: «وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ» — الطلاق: 3",
      text: "من توكل على الله لم ينكسر قلبه وإن تأخرت الأسباب.",
      lesson: "اعمل بالأسباب، واترك النتيجة لله."
    }, {
      id: "q_s_04",
      section: "quran",
      type: "short",
      title: "الذكر طمأنينة",
      source: "قال تعالى: «أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ» — الرعد: 28",
      text: "القلب لا يهدأ بكثرة الكلام، بل يطمئن حين يعود إلى ربه.",
      lesson: "اجعل لك وردًا يوميًا ولو قليلًا."
    }, {
      id: "q_s_05",
      section: "quran",
      type: "short",
      title: "ربك لا ينسى",
      source: "قال تعالى: «وَمَا كَانَ رَبُّكَ نَسِيًّا» — مريم: 64",
      text: "قد ينسى الناس تعبك، لكن الله لا يضيع خطوة صدق ولا دمعة صبر.",
      lesson: "يكفيك أن الله يعلم ما في قلبك."
    }, {
      id: "q_s_06",
      section: "quran",
      type: "short",
      title: "ادفع بالتي هي أحسن",
      source: "قال تعالى: «ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ» — فصلت: 34",
      text: "ليس كل انتصار أن ترد. أحيانًا الانتصار أن ترتقي فوق الإساءة.",
      lesson: "اختر الرد الذي يحفظ دينك وكرامتك."
    }, {
      id: "q_s_07",
      section: "quran",
      type: "short",
      title: "استعن بالله",
      source: "قال تعالى: «اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ» — البقرة: 153",
      text: "حين تثقل الحياة، لا تحملها وحدك. افتح باب الصلاة، تجد قلبك أخف.",
      lesson: "اجعل الصلاة أول حل لا آخر محاولة."
    }, {
      id: "q_s_08",
      section: "quran",
      type: "short",
      title: "لا تحزن",
      source: "قال تعالى: «لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا» — التوبة: 40",
      text: "المعية مع الله تغيّر معنى الخوف، وتجعل القلب ثابتًا ولو ضاق المكان.",
      lesson: "قل عند الخوف: الله معي."
    }, {
      id: "q_s_09",
      section: "quran",
      type: "short",
      title: "وقل رب زدني علمًا",
      source: "قال تعالى: «وَقُل رَّبِّ زِدْنِي عِلْمًا» — طه: 114",
      text: "كلما زاد علم الإنسان عرف قدر جهله، فطلب من الله زيادة لا غرورًا.",
      lesson: "تعلم كل يوم شيئًا ينفعك."
    }, {
      id: "q_s_10",
      section: "quran",
      type: "short",
      title: "لا يكلف الله نفسًا",
      source: "قال تعالى: «لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا» — البقرة: 286",
      text: "ما دمت في الامتحان، ففيك قدرة على العبور بإذن الله.",
      lesson: "لا تقل لا أستطيع قبل أن تستعين بالله وتجرب."
    }, {
      id: "q_l_01",
      section: "quran",
      type: "long",
      title: "رسالة إلى قلب متعب",
      source: "رسالة مستوحاة من معاني الصبر والتوكل في القرآن",
      text: "يا صاحب القلب المتعب، ليست كل الأبواب التي أُغلقت في وجهك عقوبة، قد يكون بعضها حماية. وليست كل التأخيرات حرمانًا، قد يكون فيها إعداد لقلبك حتى يستقبل النعمة دون أن تضيع منه. القرآن لا يطلب منك أن تكون بلا خوف، ولكنه يعلمك أين تذهب بخوفك. ولا يطلب منك أن تكون بلا ضعف، ولكنه يريك أن الضعف إذا اتصل بالله صار قوة. قل لنفسك: سأفعل ما أقدر عليه، وسأترك ما لا أقدر عليه لمن يملك الأمر كله.",
      lesson: "عند التعب: صل ركعتين، واكتب ما يقلقك، ثم اسعَ في سبب واحد فقط بدل الغرق في كل الهموم."
    }, {
      id: "q_l_02",
      section: "quran",
      type: "long",
      title: "حين يضيق الطريق",
      source: "رسالة مستوحاة من قوله تعالى: «فإن مع العسر يسرا»",
      text: "حين يضيق الطريق لا يعني أن الرحلة انتهت، بل قد يعني أن الله يريد منك أن تسير بوعي أكبر. العسر يعلّمك أن تتخفف من التعلق بالناس، وأن ترى نعمًا كنت تظنها عادية. اليسر لا يأتي دائمًا في صورة مال أو منصب؛ قد يأتي في صبر لم تكن تملكه، أو صحبة صالحة، أو فكرة تنقذك، أو باب رزق صغير يفتح بعده أبوابًا كبيرة. لا تقل: انتهى الأمر. قل: يا رب أرني اليسر الذي جعلته مع هذا العسر.",
      lesson: "استبدل سؤال: لماذا حدث هذا؟ بسؤال: ماذا يريد الله أن أتعلم من هذا؟"
    }, {
      id: "q_l_03",
      section: "quran",
      type: "long",
      title: "القرآن يصنع محاربًا لا محطمًا",
      source: "رسالة مستوحاة من هدايات القرآن",
      text: "القرآن لا يصنع إنسانًا هشًا تهزمه كلمة، ولا قلبًا ينهار عند أول خسارة. القرآن يعلّمك أن الدنيا دار اختبار، وأن الإنسان يُبتلى بقدر ما يحمل من أمانة. المحارب الحقيقي ليس من لا يبكي، بل من يبكي ثم يقوم. وليس من لا يتألم، بل من يجعل الألم طريقًا إلى الله لا طريقًا إلى اليأس. اقرأ القرآن كرسائل موجهة إليك، لا كنص بعيد عن حياتك؛ ستجد فيه جواب القلق، ودواء الغضب، وسند الوحدة، وبوصلة القرار.",
      lesson: "اجعل لك كل يوم آية واحدة تقرؤها وتسأل: ما العمل الذي تطلبه مني هذه الآية؟"
    }, {
      id: "q_l_04",
      section: "quran",
      type: "long",
      title: "بين الخوف والرجاء",
      source: "رسالة مستوحاة من آيات الرحمة والمحاسبة",
      text: "القلب يحتاج جناحين: خوف يمنعه من الغفلة، ورجاء يمنعه من اليأس. من عاش بالخوف وحده احترق، ومن عاش بالرجاء وحده تراخى. القرآن يجمع لك الطريقين؛ يخبرك أن الله شديد العقاب حتى لا تستهين، ويخبرك أنه غفور رحيم حتى لا تنهار. فكن عبدًا يسير إلى الله بقلب حي: إذا أخطأ تاب، وإذا أحسن لم يغتر، وإذا ابتُلي صبر، وإذا أُعطي شكر.",
      lesson: "وازن يومك: استغفار عند التقصير، وشكر عند النعمة، وعمل صالح عند القدرة."
    }, {
      id: "q_l_05",
      section: "quran",
      type: "long",
      title: "رسالة في الرزق",
      source: "رسالة مستوحاة من قوله تعالى: «وفي السماء رزقكم وما توعدون»",
      text: "الرزق ليس مالًا فقط، فقد يرزقك الله قلبًا راضيًا، أو زوجة صالحة، أو ولدًا بارًا، أو صحة في البدن، أو سترًا لا يعرف الناس قيمته. لا تضيق معنى الرزق حتى لا تضيق على نفسك باب الشكر. اسعَ في رزقك بكرامة، ولا تجعل طلب الرزق يأخذك من الرازق. من عرف أن رزقه بيد الله لم يذل قلبه لعبد، ولم يترك العمل بحجة التوكل.",
      lesson: "اسعَ بقوة، واطلب الحلال، ولا تظلم أحدًا من أجل مال زائل."
    }, {
      id: "s_s_01",
      section: "sunnah",
      type: "short",
      title: "الأعمال بالنيات",
      source: "قال رسول الله ﷺ: «إنما الأعمال بالنيات» — متفق عليه",
      text: "قد يتشابه العملان في الشكل، ويفترقان عند الله بسبب النية.",
      lesson: "صحح نيتك قبل أن تبدأ."
    }, {
      id: "s_s_02",
      section: "sunnah",
      type: "short",
      title: "الكلمة الطيبة",
      source: "قال رسول الله ﷺ: «والكلمة الطيبة صدقة» — متفق عليه",
      text: "الكلمة الطيبة صدقة؛ لأنها قد ترفع روحًا أو تطمئن قلبًا.",
      lesson: "قل خيرًا أو اصمت عن الشر."
    }, {
      id: "s_s_03",
      section: "sunnah",
      type: "short",
      title: "القوة الحقيقية",
      source: "قال رسول الله ﷺ: «ليس الشديد بالصرعة...» — متفق عليه",
      text: "الشديد هو الذي يملك نفسه عند الغضب، لا الذي يغلب الناس بلسانه أو يده.",
      lesson: "إذا غضبت، اسكت وتوضأ وغيّر مكانك."
    }, {
      id: "s_s_04",
      section: "sunnah",
      type: "short",
      title: "الدين النصيحة",
      source: "قال رسول الله ﷺ: «الدين النصيحة» — رواه مسلم",
      text: "النصيحة ليست فضيحة، بل رحمة تُقال بأدب وتُراد بها مصلحة.",
      lesson: "انصح سرًا، وابدأ بالرفق."
    }, {
      id: "s_s_05",
      section: "sunnah",
      type: "short",
      title: "يسروا ولا تعسروا",
      source: "قال رسول الله ﷺ: «يسروا ولا تعسروا» — متفق عليه",
      text: "الدين لا يطلب منك أن تنفر الناس، بل أن تفتح لهم باب الخير بالحكمة.",
      lesson: "كن سببًا في قرب الناس من الله لا نفورهم."
    }, {
      id: "s_s_06",
      section: "sunnah",
      type: "short",
      title: "لا تغضب",
      source: "وصية النبي ﷺ: «لا تغضب» — رواه البخاري",
      text: "الغضب لحظة قصيرة قد تترك جرحًا طويلًا.",
      lesson: "تدرّب على تأخير الرد حتى يهدأ قلبك."
    }, {
      id: "s_s_07",
      section: "sunnah",
      type: "short",
      title: "تبسمك صدقة",
      source: "معنى حديث: «تبسمك في وجه أخيك صدقة» — رواه الترمذي",
      text: "الابتسامة عبادة سهلة، لكنها تترك أثرًا في القلوب.",
      lesson: "لا تستهن باللطف البسيط."
    }, {
      id: "s_s_08",
      section: "sunnah",
      type: "short",
      title: "ترك ما لا يعنيك",
      source: "قال رسول الله ﷺ: «من حسن إسلام المرء تركه ما لا يعنيه» — رواه الترمذي وغيره",
      text: "راحة القلب تبدأ حين يترك الإنسان ما لا يخصه ولا ينفعه.",
      lesson: "لا تدخل في كل جدال، ولا تطارد كل خبر."
    }, {
      id: "s_l_01",
      section: "sunnah",
      type: "long",
      title: "وصية نبوية للمحارب",
      source: "رسالة مستوحاة من جوامع وصايا النبي ﷺ",
      text: "كان النبي ﷺ يربّي أصحابه على قوة القلب قبل قوة الجسد. علّمهم أن النية أساس العمل، وأن الغضب يُهزم بالحلم، وأن الكلمة قد تكون صدقة، وأن تبسّم الإنسان في وجه أخيه عبادة. هذه السنن الصغيرة تصنع إنسانًا كبيرًا؛ إنسانًا لا يترك أخلاقه عند باب العمل، ولا ينسى رحمته وقت الخلاف، ولا يبيع آخرته من أجل انتصار سريع. المحارب الذي يتبع سنة النبي ﷺ يعرف أن أعظم معاركه ليست مع الناس، بل مع نفسه: مع غضبه، وكبره، وحسده، وكسله، ولسانه.",
      lesson: "اختر خلقًا نبويًا واحدًا هذا الأسبوع ودرّب نفسك عليه حتى يصبح عادة."
    }, {
      id: "s_l_02",
      section: "sunnah",
      type: "long",
      title: "القلب الذي يحب الخير",
      source: "رسالة مستوحاة من حديث: «لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه»",
      text: "الإيمان ليس شعورًا داخليًا فقط، بل يظهر في طريقة نظرتك للناس. أن تحب لأخيك ما تحب لنفسك يعني أن تفرح بنجاحه، وأن لا تتمنى زوال نعمته، وأن تعينه إن استطعت، وأن تكف أذاك عنه. القلب الذي يحب الخير للناس يعيش أكثر راحة؛ لأنه لا يحترق بالمقارنة، ولا يتعب بالحسد، ولا يضيق برزق كتبه الله لغيره. وكلما صفا القلب اتسعت الحياة.",
      lesson: "ادعُ اليوم لشخص نجح أو رُزق، وقل: اللهم بارك له وزدني من فضلك."
    }, {
      id: "s_l_03",
      section: "sunnah",
      type: "long",
      title: "سنن صغيرة تغير اليوم",
      source: "رسالة مستوحاة من هدي النبي ﷺ في الحياة اليومية",
      text: "هناك سنن تبدو بسيطة لكنها تصنع فرقًا عظيمًا: أن تبدأ يومك بذكر الله، أن تسمي قبل طعامك، أن تحمد الله بعده، أن تبتسم في وجه من تلقاه، أن تخفض صوتك، أن تكظم غيظك، أن تصل رحمك، أن تنام وقلبك لا يحمل حقدًا. هذه التفاصيل الصغيرة تشبه قطرات الماء؛ لا تصنع نهرًا في يوم، لكنها مع الاستمرار تغيّر مجرى الحياة.",
      lesson: "لا تبحث عن عمل ضخم فقط. أصلح التفاصيل الصغيرة، فهي التي تصنع الشخصية."
    }, {
      id: "c_s_01",
      section: "sahaba",
      type: "short",
      title: "أبو بكر والثبات",
      source: "من معاني سيرة أبي بكر الصديق رضي الله عنه",
      text: "الثبات ليس كثرة كلام، بل صدق قلب يظهر وقت الشدة.",
      lesson: "اثبت على الحق ولو قلّ المؤيدون."
    }, {
      id: "c_s_02",
      section: "sahaba",
      type: "short",
      title: "عمر والعدل",
      source: "من معاني سيرة عمر بن الخطاب رضي الله عنه",
      text: "العدل قوة، والظلم ضعف ولو كان صاحبه صاحب منصب.",
      lesson: "ابدأ العدل من قراراتك الصغيرة."
    }, {
      id: "c_s_03",
      section: "sahaba",
      type: "short",
      title: "عثمان والحياء",
      source: "من معاني سيرة عثمان بن عفان رضي الله عنه",
      text: "الحياء لا يمنع صاحبه من القوة، بل يمنعه من القبيح.",
      lesson: "استحِ من الله قبل الناس."
    }, {
      id: "c_s_04",
      section: "sahaba",
      type: "short",
      title: "علي والحكمة",
      source: "من معاني سيرة علي بن أبي طالب رضي الله عنه",
      text: "ليس كل صمت ضعفًا؛ أحيانًا يكون الصمت حكمة تمنع فتنة.",
      lesson: "اختر وقت الكلام كما تختار الكلام نفسه."
    }, {
      id: "c_s_05",
      section: "sahaba",
      type: "short",
      title: "بلال والحرية",
      source: "من معاني سيرة بلال بن رباح رضي الله عنه",
      text: "من عرف الله تحرر قلبه، ولو ظن الناس أنهم يملكون جسده.",
      lesson: "لا تجعل قلبك عبدًا لمدح أو خوف."
    }, {
      id: "c_s_06",
      section: "sahaba",
      type: "short",
      title: "خالد والعمل",
      source: "من معاني سيرة خالد بن الوليد رضي الله عنه",
      text: "المهارة نعمة، لكنها تحتاج إخلاصًا حتى تكون في ميزان الخير.",
      lesson: "اجعل قوتك في خدمة الحق."
    }, {
      id: "c_l_01",
      section: "sahaba",
      type: "long",
      title: "مدرسة الصحابة",
      source: "رسالة مستوحاة من سِيَر الصحابة رضي الله عنهم",
      text: "الصحابة لم يكونوا ملائكة، بل بشرًا آمنوا فصدقوا، وتعلموا فعملوا، وأخطأ بعضهم فتاب، وابتُلوا فثبتوا. في سيرتهم نتعلم أن الدين ليس كلامًا جميلًا فقط، بل مواقف. أبو بكر يعلمنا الثبات حين يضطرب الناس. عمر يعلمنا أن العدل عبادة ومسؤولية. عثمان يعلمنا أن الحياء لا يناقض القوة. علي يعلمنا أن العلم والشجاعة يحتاجان حكمة. ومن مجموع سيرتهم نفهم أن القرب من النبي ﷺ صنع رجالًا ونساءً يحملون الرسالة لا بالشعارات، بل بالأخلاق والعمل والتضحية.",
      lesson: "اقرأ كل أسبوع سيرة صحابي واحد، واكتب خلقًا واحدًا تريد أن تتعلمه منه."
    }, {
      id: "c_l_02",
      section: "sahaba",
      type: "long",
      title: "رسالة من سيرة بلال",
      source: "رسالة مستوحاة من ثبات بلال بن رباح رضي الله عنه",
      text: "في سيرة بلال رضي الله عنه معنى عظيم: قد يملك الناس جسد الإنسان، لكنهم لا يملكون قلبه إذا امتلأ بالتوحيد. كان الأذى شديدًا، لكن كلمة الإيمان كانت أقوى من الألم. وهذا يعلمك أن الحرية الحقيقية تبدأ من الداخل؛ من قلب لا يعبد إلا الله، ولا يبيع يقينه من أجل راحة مؤقتة. كل إنسان له امتحان، وقد يكون امتحانك في كلمة حق، أو صبر على أذى، أو ثبات أمام إغراء. فاجعل في قلبك كلمة لا تتنازل عنها: الله ربي، ورضاه غايتي.",
      lesson: "اسأل نفسك: ما الشيء الذي لا أريد أن أتنازل عنه مهما كان الضغط؟"
    }, {
      id: "c_l_03",
      section: "sahaba",
      type: "long",
      title: "رسالة من عدل عمر",
      source: "رسالة مستوحاة من سيرة عمر بن الخطاب رضي الله عنه",
      text: "العدل ليس شعارًا يعلقه الإنسان على كلامه، بل ميزان يضعه على نفسه أولًا. عمر رضي الله عنه بقي في ذاكرة الأمة لأنه فهم أن القوة بلا عدل تتحول إلى خوف، وأن المنصب بلا مراقبة لله يصبح فتنة. كل واحد منا له دائرة مسؤولية: بيت، عمل، فريق، قرار، كلمة. وفي كل دائرة هناك فرصة للعدل أو الظلم. لا تنتظر منصبًا كبيرًا لتكون عادلًا؛ ابدأ من أصغر موقف: لا تظلم في حكم، لا تجرح في خصومة، لا تحابِ على حساب الحق.",
      lesson: "قبل أي قرار يؤثر في غيرك، اسأل: هل أرضى أن يُعاملني الناس بهذا القرار؟"
    }, {
      id: "d_01",
      section: "daily",
      type: "short",
      title: "ذكر الصباح",
      source: "من الأذكار العامة المشروعة",
      text: "سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر.",
      lesson: "قلها عشر مرات بقلب حاضر."
    }, {
      id: "d_02",
      section: "daily",
      type: "short",
      title: "استغفار قصير",
      source: "من الأذكار العامة",
      text: "أستغفر الله العظيم وأتوب إليه.",
      lesson: "كررها كلما شعرت بثقل الذنب أو الهم."
    }, {
      id: "d_03",
      section: "daily",
      type: "short",
      title: "دعاء الثبات",
      source: "دعاء مأثور: «يا مقلب القلوب ثبت قلبي على دينك»",
      text: "يا مقلب القلوب ثبت قلبي على دينك.",
      lesson: "قلها عند الفتن وكثرة التشتت."
    }, {
      id: "d_04",
      section: "daily",
      type: "short",
      title: "دعاء الهم",
      source: "من جوامع الدعاء",
      text: "اللهم إني أعوذ بك من الهم والحزن، والعجز والكسل.",
      lesson: "اجمع بين الدعاء والعمل على إزالة السبب."
    }, {
      id: "d_05",
      section: "daily",
      type: "long",
      title: "خطة يوم مؤمن",
      source: "برنامج عملي يومي",
      text: "ابدأ يومك بصلاة الفجر أو بالمحافظة على أول صلاة في وقتها إن فاتك الفجر. اقرأ ولو صفحة من القرآن. قل أذكارًا قليلة لكن ثابتة. في العمل، راقب الله في الوقت والكلمة والمال. في البيت، كن لينًا؛ فالقرباء أولى بحسن خلقك. قبل النوم، سامح من استطعت، واستغفر عما قصرت، واكتب نعمة واحدة تشكر الله عليها. بهذا لا يصبح اليوم مثاليًا، لكنه يصبح يومًا فيه اتجاه صحيح.",
      lesson: "لا تنتظر يومًا خاليًا من المشاكل لتكون قريبًا من الله."
    }, {
      id: "b_01",
      section: "books",
      type: "book",
      title: "رسائل من القرآن — بطاقة كتاب",
      source: "قسم للملخصات والملاحظات الشخصية",
      text: "هذا القسم مخصص لإضافة ملخصك الشخصي من الكتاب، مثل: أهم فكرة، أكثر رسالة أثرت فيك، وكيف ستطبقها في حياتك. لا يتم وضع نص الكتاب كاملًا إلا بإذن رسمي من صاحب الحقوق.",
      lesson: "اكتب ملخصك أنت، ولا تنسخ الكتاب كاملًا."
    }, {
      id: "b_02",
      section: "books",
      type: "book",
      title: "رسائل من النبي — بطاقة كتاب",
      source: "قسم للملخصات والملاحظات الشخصية",
      text: "يمكن تحويل كل فصل أو رسالة إلى بطاقة قصيرة: عنوان الفكرة، الحديث أو المعنى العام، ثم تطبيق عملي. هكذا يكون التطبيق مفيدًا وقانونيًا.",
      lesson: "اجعل التطبيق مساحة تعلم لا نسخًا مخالفًا."
    }, {
      id: "b_03",
      section: "books",
      type: "book",
      title: "رسائل من الصحابة — بطاقة كتاب",
      source: "قسم للملخصات والملاحظات الشخصية",
      text: "ضع هنا ملاحظاتك الخاصة بعد القراءة: موقف من السيرة، الخلق المستفاد، ومثال عملي في الحياة اليومية.",
      lesson: "كل قراءة لا تتحول إلى عمل تبقى ناقصة."
    }],
    s = {
      quran: 150,
      prophet: 314,
      sahaba: 150
    },
    o = {
      quran: "quran",
      prophet: "sunnah",
      sahaba: "sahaba"
    },
    n = {
      quran: "رسائل من القرآن",
      prophet: "رسائل من النبي ﷺ",
      sahaba: "رسائل من الصحابة"
    },
    a = "zad_resume_warrior_section_v1",
    i = "zad_resume_warrior_page_v1";
  let l = Zad.storage.getItem(a) || "all";
  ["all", "quran", "sunnah", "sahaba", "books", "fav"].includes(l) || (l = "all");
  let c = Math.min(100, Math.max(1, Number(Zad.storage.getItem(i) || 1) || 1)),
    r = [];
  try {
    r = Zad.readJSON("zad_favorites_integrated", [])
  } catch (t) {
    r = []
  }
  const d = t => document.getElementById(t),
    u = t => ZadI18n.number(t),
    p = e => (t.find(t => t.id === e) || {}).title || e;

  function h(t, e) {
    return {
      id: `page_${t}_${e}`,
      section: o[t],
      type: "bookpage",
      title: ZadI18n.t("steadfastness.5bcdb1b452", {v0:(n[t]),v1:(u(e))}),
      source: ZadI18n.t("steadfastness.d37818d575", {v0:(u(e))}),
      get text() { return ZadI18n.t("steadfastness.99e0cc1aba"); },
      get lesson() { return ZadI18n.t("steadfastness.a24c881834"); },
      bookKey: t,
      page: e
    }
  }
  const _ = [];
  Object.entries(s).forEach(([t, e]) => {
    for (let s = 1; s <= e; s++) _.push(h(t, s))
  });
  const g = [...e, ..._];

  function y() {
    if (!d("zadCountAll")) return;
    const t = "fav" === l ? g.filter(t => r.includes(t.id) && "book" !== t.type) : ("all" === l || "books" === l) ? g.filter(t => "book" !== t.type && "bookpage" !== t.type) : g.filter(t => t.section === l && "book" !== t.type && "bookpage" !== t.type),
      e = t.filter(t => "short" === t.type).length,
      o = t.filter(t => "long" === t.type || "bookpage" === t.type).length,
      n = t.filter(t => r.includes(t.id)).length;
    d("zadCountAll").textContent = u(t.length), d("zadCountShort").textContent = u(e), d("zadCountLong").textContent = u(o), d("zadCountFav").textContent = u(n), d("zadCountAllLabel") && (d("zadCountAllLabel").textContent = {
      get all() { return ZadI18n.t("steadfastness.d42e0447a1"); },
      get quran() { return ZadI18n.t("steadfastness.3a0f580787"); },
      get sunnah() { return ZadI18n.t("steadfastness.34f9e43b6b"); },
      get sahaba() { return ZadI18n.t("steadfastness.cd10526a64"); },
      get fav() { return ZadI18n.t("steadfastness.9f29089415"); }
    } [l] || ZadI18n.t("steadfastness.ebce03dc8d"))
  }

  function b() {
    const e = d("zadTabs");
    e && (e.innerHTML = "", t.forEach(t => {
      const s = document.createElement("button");
      s.type = "button", s.className = "zadTab" + (t.id === l ? " active" : ""), s.textContent = t.title, s.onclick = () => {
        l = t.id, c = 1;
        try {
          Zad.storage.setItem(a, l), Zad.storage.setItem(i, "1")
        } catch (t) {}
        b(), y(), x(), requestAnimationFrame(() => {
          const e = "books" === t.id ? d("zadBooksArea") : d("zadTabs");
          e && e.scrollIntoView({
            behavior: "auto",
            block: "start"
          })
        })
      }, e.appendChild(s)
    }))
  }

  function x() {
    const t = d("zadBooksArea"),
      e = d("zadCards"),
      s = d("zadPager");
    if (!t || !e || !s) return;
    t.classList.toggle("hidden", l !== "books");t.setAttribute("aria-hidden", String(l !== "books"));
    const o = function() {
        const t = Zad.normalize(d("zadSearchInput")?.value || ""),
          e = d("zadTypeFilter")?.value || "all";
        return g.filter(s => {
          if ("book" === s.type || ("bookpage" === s.type && l !== "fav")) return !1;
          const o = "all" === l || "books" === l || s.section === l || "fav" === l && r.includes(s.id),
            n = "bookpage" === s.type ? "long" : s.type,
            a = "all" === e || n === e,
            i = Zad.normalize(`${s.title||""} ${s.source||""} ${s.text||""} ${s.lesson||""} ${p(s.section)}`);
          return o && a && (!t || i.includes(t))
        })
      }(),
      n = 24 * ((c = Math.min(c, Math.max(1, Math.ceil(o.length / 24)))) - 1),
      a = o.slice(n, n + 24);
    if (!a.length) return e.innerHTML = ("<div class=\"zadEmpty\">" + ZadI18n.html("steadfastness.99e054643a") + "<br>" + ZadI18n.html("steadfastness.9052189e78") + "</div>"), void(s.innerHTML = "");
    e.innerHTML = a.map(t => `<article class="zadMessageCard">${function(t){const e=r.includes(t.id),s=`<div class="zadTags"><span class="zadTag">${p(t.section)}</span><span class="zadTag">${o=t.type,"short"===o?ZadI18n.t("steadfastness.5afba9761c"):"long"===o?ZadI18n.t("steadfastness.766c6d8134"):"bookpage"===o?ZadI18n.t("steadfastness.b774e2f72d"):o}</span></div><h3>${t.title}</h3><div class="zadSource">${t.source||""}</div>`;var o;return"bookpage"===t.type?("" + (s) + "<p class=\"zadText\">" + (t.text) + "</p><div class=\"zadLesson\"><strong>" + ZadI18n.html("steadfastness.e7e4855435") + "</strong> " + (t.lesson) + "</div><div class=\"zadActions\"><span class=\"status\">" + ZadI18n.html("steadfastness.fb62a60e0e") + "</span><button class=\"secondary zadFav " + (e?"active":"") + "\" data-ui-click=\"zadToggleFavorite\" data-ui-arg=\"" + (t.id) + "\">" + (e?ZadI18n.t("steadfastness.45827da641"):ZadI18n.t("steadfastness.fdc32ca4bc")) + "</button></div>"):("" + (s) + "<p class=\"zadText\">" + (t.text||"") + "</p><div class=\"zadLesson\"><strong>" + ZadI18n.html("steadfastness.00f8f28a38") + "</strong> " + (t.lesson||"") + "</div><div class=\"zadActions\"><button class=\"zadFav " + (e?"active":"") + "\" data-ui-click=\"zadToggleFavorite\" data-ui-arg=\"" + (t.id) + "\">" + (e?ZadI18n.t("steadfastness.a9ca8ea27e"):ZadI18n.t("steadfastness.fdc32ca4bc")) + "</button><button class=\"secondary\" data-ui-click=\"zadCopyMessage\" data-ui-arg=\"" + (t.id) + "\">" + ZadI18n.html("heart-hadith.29a0e2739a") + "</button></div>")}(t)}</article>`).join(""),
      function(t) {
        const e = d("zadPager");
        if (!e) return;
        const s = Math.max(1, Math.ceil(t / 24));
        c > s && (c = s), e.innerHTML = t <= 24 ? "" : ("<button class=\"secondary\" " + (c<=1?"disabled":"") + " data-ui-click=\"zadGoPage\" data-ui-arg=\"-1\">" + ZadI18n.html("quran-reader.a9e9d06710") + "</button><span class=\"zadPagerInfo\">" + ZadI18n.html("steadfastness.f779f323cd",{v0:(u(c)),v1:(u(s))}) + "</span><button class=\"secondary\" " + (c>=s?"disabled":"") + " data-ui-click=\"zadGoPage\" data-ui-arg=\"1\">" + ZadI18n.html("quran-reader.5cf7af74fd") + "</button>")
      }(o.length)
  }

  function z() {
    b(), y(),
      function() {
        const t = e.filter(t => "short" === t.type || "long" === t.type);
        if (!t.length || !d("zadDailyText")) return;
        const s = t[Math.floor(Date.now() / 864e5) % t.length];
        d("zadDailyText").innerHTML = `<strong>${s.title}</strong><br>${s.text}<br><span data-layout="s15">${s.lesson||""}</span>`
      }(), x(), d("zadSearchInput")?.addEventListener("input", () => {
        c = 1, x()
      }), d("zadTypeFilter")?.addEventListener("change", () => {
        c = 1, x()
      }), document.addEventListener("click", t => {
        const e = d("zadPalettePanel");
        !e || e.classList.contains("hidden") || t.target.closest("#zadPalettePanel") || t.target.closest('[onclick*="toggleZadPaletteMenu"]') || e.classList.add("hidden")
      })
  }
  window.zadToggleFavorite = function(t) {
    r = r.includes(t) ? r.filter(e => e !== t) : [...r, t],
      function() {
        try {
          Zad.storage.setItem("zad_favorites_integrated", JSON.stringify(r))
        } catch (t) {}
      }(), y(), x()
  }, window.zadCopyMessage = function(t) {
    const s = e.find(e => e.id === t);
    if (!s) return;
    const o = ZadI18n.t("steadfastness.eb13190b62", {v0:(s.title),v1:(s.source||""),v2:(s.text||""),v3:(s.lesson||"")});
    navigator.clipboard?.writeText ? navigator.clipboard.writeText(o).then(() => Zad.toast(ZadI18n.t("steadfastness.830cba11db"))).catch(() => prompt(ZadI18n.t("steadfastness.660ea91212"), o)) : prompt(ZadI18n.t("steadfastness.660ea91212"), o)
  }, window.zadGoPage = function(t) {
    c = Math.max(1, c + t);
    try {
      Zad.storage.setItem(i, String(c))
    } catch (t) {}
    x(), d("zadCards")?.scrollIntoView({
      behavior: "auto",
      block: "start"
    })
  }, window.toggleZadPaletteMenu = function(event) {
    event?.stopPropagation();window.ZadSettings?.open();
  }, window.chooseZadPalette = function(color) {
    ZadAppearance.set(color,'zad');d("zadPalettePanel")?.classList.add("hidden");
  }, window.openZadHelp = function() {
    d("zadHelpModal")?.classList.add("show")
  }, window.closeZadHelp = function() {
    d("zadHelpModal")?.classList.remove("show")
  };
  document.addEventListener('zad:language',()=>{if(f){b();y();x();}});
  let f = !1;
  window.zadEnsureZadInit = function() {
    f || (f = !0, z())
  }
})()


;
! function() {
  "use strict";
  const t = "heart_palette_v1",
    e = "heart_daily_done_v1",
    a = "heart_visit_days_v1",
    n = "heart_azkar_v1",
    o = "heart_tasbih_totals_v1",
    r = "heart_tasbih_daily_v1",
    i = "hadith_palette_v1",
    c = [{
      id: "h01",
      cat: "النية",
      text: "إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى.",
      source: "متفق عليه"
    }, {
      id: "h02",
      cat: "الدين",
      text: "الدين النصيحة.",
      source: "رواه مسلم"
    }, {
      id: "h03",
      cat: "الأخلاق",
      text: "المسلم من سلم المسلمون من لسانه ويده.",
      source: "متفق عليه"
    }, {
      id: "h04",
      cat: "الأخوة",
      text: "لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه.",
      source: "متفق عليه"
    }, {
      id: "h05",
      cat: "اللسان",
      text: "من كان يؤمن بالله واليوم الآخر فليقل خيرًا أو ليصمت.",
      source: "متفق عليه"
    }, {
      id: "h06",
      cat: "الصدقة",
      text: "الكلمة الطيبة صدقة.",
      source: "متفق عليه"
    }, {
      id: "h07",
      cat: "الغضب",
      text: "لا تغضب.",
      source: "رواه البخاري"
    }, {
      id: "h08",
      cat: "الغضب",
      text: "ليس الشديد بالصرعة، إنما الشديد الذي يملك نفسه عند الغضب.",
      source: "متفق عليه"
    }, {
      id: "h09",
      cat: "الرفق",
      text: "إن الله رفيق يحب الرفق في الأمر كله.",
      source: "متفق عليه"
    }, {
      id: "h10",
      cat: "الرحمة",
      text: "من لا يَرحم لا يُرحم.",
      source: "متفق عليه"
    }, {
      id: "h11",
      cat: "التعاون",
      text: "والله في عون العبد ما كان العبد في عون أخيه.",
      source: "رواه مسلم"
    }, {
      id: "h12",
      cat: "الستر",
      text: "من ستر مسلمًا ستره الله في الدنيا والآخرة.",
      source: "رواه مسلم"
    }, {
      id: "h13",
      cat: "العلم",
      text: "من سلك طريقًا يلتمس فيه علمًا، سهل الله له به طريقًا إلى الجنة.",
      source: "رواه مسلم"
    }, {
      id: "h14",
      cat: "القرآن",
      text: "خيركم من تعلم القرآن وعلمه.",
      source: "رواه البخاري"
    }, {
      id: "h15",
      cat: "الطهارة",
      text: "الطهور شطر الإيمان.",
      source: "رواه مسلم"
    }, {
      id: "h16",
      cat: "العمل",
      text: "أحب الأعمال إلى الله أدومها وإن قل.",
      source: "متفق عليه"
    }, {
      id: "h17",
      cat: "الصلاة على النبي",
      text: "من صلى علي واحدة صلى الله عليه بها عشرًا.",
      source: "رواه مسلم"
    }, {
      id: "h18",
      cat: "الذكر",
      text: "كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم.",
      source: "متفق عليه"
    }, {
      id: "h19",
      cat: "الذكر",
      text: "لا حول ولا قوة إلا بالله كنز من كنوز الجنة.",
      source: "متفق عليه"
    }, {
      id: "h20",
      cat: "الرضا",
      text: "عجبًا لأمر المؤمن، إن أمره كله له خير.",
      source: "رواه مسلم"
    }, {
      id: "h21",
      cat: "الصبر",
      text: "ما أعطي أحد عطاء خيرًا وأوسع من الصبر.",
      source: "متفق عليه"
    }, {
      id: "h22",
      cat: "التوبة",
      text: "التائب من الذنب كمن لا ذنب له.",
      source: "رواه ابن ماجه، وحسنه الألباني"
    }, {
      id: "h23",
      cat: "حسن الظن",
      text: "أنا عند ظن عبدي بي، وأنا معه إذا ذكرني.",
      source: "متفق عليه"
    }, {
      id: "h24",
      cat: "الفقه",
      text: "من يرد الله به خيرًا يفقهه في الدين.",
      source: "متفق عليه"
    }, {
      id: "h25",
      cat: "التيسير",
      text: "يسروا ولا تعسروا، وبشروا ولا تنفروا.",
      source: "متفق عليه"
    }, {
      id: "h26",
      cat: "القوة",
      text: "المؤمن القوي خير وأحب إلى الله من المؤمن الضعيف، وفي كل خير.",
      source: "رواه مسلم"
    }, {
      id: "h27",
      cat: "التقوى",
      text: "اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن.",
      source: "رواه الترمذي وقال: حديث حسن"
    }, {
      id: "h28",
      cat: "الأخلاق",
      text: "البر حسن الخلق.",
      source: "رواه مسلم"
    }, {
      id: "h29",
      cat: "المعروف",
      text: "لا تحقرن من المعروف شيئًا، ولو أن تلقى أخاك بوجه طلق.",
      source: "رواه مسلم"
    }, {
      id: "h30",
      cat: "الدلالة على الخير",
      text: "من دل على خير فله مثل أجر فاعله.",
      source: "رواه مسلم"
    }],
    s = ["سُبْحَانَ اللهِ وَبِحَمْدِهِ", "أَسْتَغْفِرُ اللهَ وَأَتُوبُ إِلَيْهِ", "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ", "الْحَمْدُ للهِ", "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ", "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ", "حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيلُ", "سُبْحَانَ اللهِ وَالْحَمْدُ للهِ وَاللهُ أَكْبَرُ", "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ", "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ"],
    d = ["heart-hadith.9d35ac750a", "heart-hadith.09d71c516b", "heart-hadith.d1b7b6bf53", "heart-hadith.5283d35d7e", "heart-hadith.52bb5a3d5b", "heart-hadith.f0c17f9066", "heart-hadith.466da69421", "heart-hadith.667326d92d", "heart-hadith.1aca5d532f", "heart-hadith.6138c5dedc", "heart-hadith.2a3b51276e", "heart-hadith.bec819a5b1", "heart-hadith.3139e721c9", "heart-hadith.5405ba405b", "heart-hadith.b6fc1c079a", "heart-hadith.f279d9ebce", "heart-hadith.eeacf6c451", "heart-hadith.d5413cafcb", "heart-hadith.393060f212", "heart-hadith.fb7011a21d", "heart-hadith.a2d7f62d36", "heart-hadith.a16c9c87f6", "heart-hadith.5b4bb7506d", "heart-hadith.ef6c629dab", "heart-hadith.f9b6df7fa8", "heart-hadith.ed506cb088", "heart-hadith.0809e6a4d5", "heart-hadith.408dc01b54", "heart-hadith.edfe613532", "heart-hadith.eda8fba653"],
    u = [
      ["أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", "الرعد: ٢٨"],
      ["قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَى أَنْفُسِهِمْ لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ", "الزمر: ٥٣"],
      ["وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ", "الطلاق: ٣"],
      ["إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", "البقرة: ١٥٣"],
      ["لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ", "إبراهيم: ٧"],
      ["وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ", "آل عمران: ١٣٤"],
      ["فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا", "الشرح: ٥–٦"],
      ["لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", "البقرة: ٢٨٦"],
      ["وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ", "الحديد: ٤"],
      ["وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ", "ق: ١٦"],
      ["فَإِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ", "البقرة: ١٨٦"],
      ["وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا", "العنكبوت: ٦٩"],
      ["وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنْتُمُ الْأَعْلَوْنَ إِنْ كُنْتُمْ مُؤْمِنِينَ", "آل عمران: ١٣٩"],
      ["قُلْ لَنْ يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا", "التوبة: ٥١"],
      ["إِنَّهُ لَا يَيْأَسُ مِنْ رَوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ", "يوسف: ٨٧"],
      ["فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ", "البقرة: ١٥٢"],
      ["رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ", "الفرقان: ٧٤"],
      ["وَبِالْوَالِدَيْنِ إِحْسَانًا", "الإسراء: ٢٣"],
      ["إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ", "الحجرات: ١٠"],
      ["وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا بِهِ شَيْئًا وَبِالْوَالِدَيْنِ إِحْسَانًا", "النساء: ٣٦"],
      ["يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنْكَرِ وَاصْبِرْ عَلَى مَا أَصَابَكَ", "لقمان: ١٧"],
      ["إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ", "النحل: ٩٠"],
      ["يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَكُونُوا مَعَ الصَّادِقِينَ", "التوبة: ١١٩"],
      ["فَاقْرَؤُوا مَا تَيَسَّرَ مِنَ الْقُرْآنِ", "المزمل: ٢٠"],
      ["قَدْ أَفْلَحَ مَنْ تَزَكَّى ۝ وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّى", "الأعلى: ١٤–١٥"],
      ["قَدْ أَفْلَحَ الْمُؤْمِنُونَ ۝ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ", "المؤمنون: ١–٢"],
      ["يَا أَيُّهَا الَّذِينَ آمَنُوا تُوبُوا إِلَى اللَّهِ تَوْبَةً نَصُوحًا", "التحريم: ٨"],
      ["يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنْظُرْ نَفْسٌ مَا قَدَّمَتْ لِغَدٍ", "الحشر: ١٨"],
      ["وَلَمَنْ صَبَرَ وَغَفَرَ إِنَّ ذَلِكَ لَمِنْ عَزْمِ الْأُمُورِ", "الشورى: ٤٣"],
      ["مَثَلُ الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنْبَتَتْ سَبْعَ سَنَابِلَ", "البقرة: ٢٦١"]
    ].map((t, e) => ({
      verse: t[0],
      verseSource: t[1],
      hadith: c[e].text,
      hadithSource: c[e].source,
      dhikr: s[e % s.length],
      action: d[e]
    })),
    l = {
      worried: {
        get label() { return ZadI18n.t("heart-hadith.19c155bfe2"); },
        icon: "",
        title: "للهَمِّ بابٌ إلى الدعاء",
        verse: "وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
        source: "الطلاق: ٣",
        dua: "لا إله إلا الله العظيم الحليم، لا إله إلا الله رب العرش العظيم، لا إله إلا الله رب السماوات ورب الأرض ورب العرش الكريم.",
        duaSource: "دعاء الكرب — متفق عليه",
        get action() { return ZadI18n.t("heart-hadith.4803bbeefb"); }
      },
      afraid: {
        get label() { return ZadI18n.t("heart-hadith.07267e2345"); },
        icon: "",
        title: "استعن بالله وخذ بالأسباب",
        verse: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
        source: "آل عمران: ١٧٣",
        dua: "اللهم إني أسألك العفو والعافية في الدنيا والآخرة.",
        duaSource: "رواه أبو داود وابن ماجه وصححه أهل العلم",
        get action() { return ZadI18n.t("heart-hadith.ccc9e82619"); }
      },
      guilty: {
        get label() { return ZadI18n.t("heart-hadith.a1cadecdfa"); },
        icon: "",
        title: "لا تقنط من رحمة الله",
        verse: "لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا",
        source: "الزمر: ٥٣",
        dua: "اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي، وأبوء بذنبي، فاغفر لي؛ فإنه لا يغفر الذنوب إلا أنت.",
        duaSource: "سيد الاستغفار — رواه البخاري",
        get action() { return ZadI18n.t("heart-hadith.664067f022"); }
      },
      weak: {
        get label() { return ZadI18n.t("heart-hadith.a88be6bfd5"); },
        icon: "",
        title: "ابدأ بالقليل الدائم",
        verse: "أَلَمْ يَأْنِ لِلَّذِينَ آمَنُوا أَنْ تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ اللَّهِ",
        source: "الحديد: ١٦",
        dua: "يا مقلب القلوب ثبت قلبي على دينك.",
        duaSource: "رواه الترمذي وصححه",
        get action() { return ZadI18n.t("heart-hadith.b731956fce"); }
      },
      angry: {
        get label() { return ZadI18n.t("heart-hadith.40591428db"); },
        icon: "",
        title: "القوة في ملك النفس",
        verse: "وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ",
        source: "آل عمران: ١٣٤",
        dua: "أعوذ بالله من الشيطان الرجيم.",
        duaSource: "أرشد إليها النبي ﷺ عند الغضب — متفق عليه",
        get action() { return ZadI18n.t("heart-hadith.ee3f20db64"); }
      },
      lonely: {
        get label() { return ZadI18n.t("heart-hadith.646071a3e1"); },
        icon: "",
        title: "ربك قريب منك",
        verse: "وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ",
        source: "ق: ١٦",
        dua: "اللهم رحمتك أرجو، فلا تكلني إلى نفسي طرفة عين، وأصلح لي شأني كله، لا إله إلا أنت.",
        duaSource: "رواه أبو داود وحسنه أهل العلم",
        get action() { return ZadI18n.t("heart-hadith.53e7ec071c"); }
      },
      steady: {
        get label() { return ZadI18n.t("heart-hadith.78d9f97f58"); },
        icon: "",
        title: "اسأل الله ثبات القلب",
        verse: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا",
        source: "آل عمران: ٨",
        dua: "اللهم مصرف القلوب صرف قلبي على طاعتك.",
        duaSource: "رواه مسلم",
        get action() { return ZadI18n.t("heart-hadith.64583bee32"); }
      },
      grateful: {
        get label() { return ZadI18n.t("heart-hadith.1168258371"); },
        icon: "",
        title: "الشكر يحفظ النعم",
        verse: "لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
        source: "إبراهيم: ٧",
        dua: "اللهم أعني على ذكرك وشكرك وحسن عبادتك.",
        duaSource: "رواه أبو داود والنسائي وصححه",
        get action() { return ZadI18n.t("heart-hadith.4213ee83a8"); }
      }
    },
    h = {
      worried: [l.worried, {
        ...l.worried,
        title: "إن مع العسر يسرًا",
        verse: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
        source: "الشرح: ٥",
        get action() { return ZadI18n.t("heart-hadith.394bb63fee"); }
      }],
      afraid: [l.afraid, {
        ...l.afraid,
        title: "الله معك",
        verse: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا",
        source: "التوبة: ٤٠",
        get action() { return ZadI18n.t("heart-hadith.e823f465da"); }
      }],
      guilty: [l.guilty, {
        ...l.guilty,
        title: "باب التوبة مفتوح",
        verse: "وَهُوَ الَّذِي يَقْبَلُ التَّوْبَةَ عَنْ عِبَادِهِ وَيَعْفُو عَنِ السَّيِّئَاتِ",
        source: "الشورى: ٢٥",
        get action() { return ZadI18n.t("heart-hadith.28ea7394b3"); }
      }],
      weak: [l.weak, {
        ...l.weak,
        title: "ابدأ بما تستطيع",
        verse: "فَاتَّقُوا اللَّهَ مَا اسْتَطَعْتُمْ",
        source: "التغابن: ١٦",
        get action() { return ZadI18n.t("heart-hadith.1f684b5873"); }
      }],
      angry: [l.angry, {
        ...l.angry,
        title: "ادفع بالتي هي أحسن",
        verse: "ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ",
        source: "فصلت: ٣٤",
        get action() { return ZadI18n.t("heart-hadith.a431405f67"); }
      }],
      lonely: [l.lonely, {
        ...l.lonely,
        title: "الله قريب",
        verse: "فَإِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ",
        source: "البقرة: ١٨٦",
        get action() { return ZadI18n.t("heart-hadith.8a44f229c3"); }
      }],
      steady: [l.steady, {
        ...l.steady,
        title: "اثبت على الطريق",
        verse: "فَاسْتَقِمْ كَمَا أُمِرْتَ",
        source: "هود: ١١٢",
        get action() { return ZadI18n.t("heart-hadith.b955f9dd94"); }
      }],
      grateful: [l.grateful, {
        ...l.grateful,
        title: "اذكروا نعمة الله",
        verse: "وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ",
        source: "المائدة: ٧",
        get action() { return ZadI18n.t("heart-hadith.81de244fe8"); }
      }]
    },
    m = {};

  function p(t) {
    const e = h[t] || [l[t]];
    return e[Number(m[t] || 0) % e.length]
  }
  const f = {
      morning: {
        title: "أذكار الصباح",
        benefit: "افتتاح اليوم بالتوحيد والاستعانة والشكر، وطلب العافية والحفظ، وإحياء سنة النبي ﷺ.",
        url: "https://dorar.net/azkar/mukhtasar/343"
      },
      evening: {
        title: "أذكار المساء",
        benefit: "ختم النهار بالذكر، وتجديد التوكل والاستعاذة، والاستعداد لليل بقلب حاضر.",
        url: "https://dorar.net/azkar/mukhtasar/343"
      },
      sleep: {
        title: "أذكار النوم",
        benefit: "تفويض النفس إلى الله، والتحصن بالقرآن، وختم اليوم بالتوحيد والذكر.",
        url: "https://dorar.net/azkar/mukhtasar/355"
      },
      wake: {
        title: "أذكار الاستيقاظ",
        benefit: "حمد الله على رد الروح، وبدء اليقظة بذكر الله قبل الانشغال بالدنيا.",
        url: "https://dorar.net/azkar/mukhtasar"
      },
      distress: {
        title: "أدعية الكرب وآيات الرجاء",
        benefit: "أدعية ثابتة وآيات تذكّر بالرجاء والتوكل. لا تجعل للآيات عددًا مخصوصًا بلا دليل، وخذ بالأسباب الشرعية والطبية عند الحاجة.",
        url: "https://dorar.net/azkar/mukhtasar"
      }
    },
    g = [{
      text: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
      source: "الرعد: ٢٨"
    }, {
      text: "لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ",
      source: "الزمر: ٥٣"
    }, {
      text: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
      source: "الشرح: ٥–٦"
    }, {
      text: "وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
      source: "الطلاق: ٣"
    }, {
      text: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
      source: "آل عمران: ١٧٣"
    }, {
      text: "وَأُفَوِّضُ أَمْرِي إِلَى اللَّهِ إِنَّ اللَّهَ بَصِيرٌ بِالْعِبَادِ",
      source: "غافر: ٤٤"
    }, {
      text: "رَبِّ إِنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ",
      source: "الأنبياء: ٨٣"
    }],
    w = {
      morning: [{
        id: "m1",
        text: "قراءة سورة الإخلاص، وسورة الفلق، وسورة الناس.",
        count: 3,
        source: "ثلاث مرات صباحًا — رواه أبو داود والترمذي وصححه"
      }, {
        id: "m2",
        text: "رَضِيتُ بِاللهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",
        count: 3,
        source: "رواه أبو داود والترمذي وصححه"
      }, {
        id: "m3",
        text: "بِسْمِ اللهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ.",
        count: 3,
        source: "رواه أبو داود والترمذي وصححه"
      }, {
        id: "m4",
        text: "سُبْحَانَ اللهِ وَبِحَمْدِهِ.",
        count: 100,
        source: "رواه مسلم"
      }, {
        id: "m5",
        text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.",
        count: 1,
        source: "صححه ابن حجر والألباني، وصحح إسناده ابن باز"
      }, {
        id: "m6",
        text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ للهِ، وَالْحَمْدُ للهِ، لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.",
        count: 1,
        source: "رواه مسلم"
      }, {
        id: "m7",
        text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي؛ فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",
        count: 1,
        source: "سيد الاستغفار — رواه البخاري"
      }, {
        id: "m8",
        text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.",
        count: 1,
        source: "رواه أبو داود وابن ماجه وصححه أهل العلم"
      }, {
        id: "m9",
        text: "يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
        count: 1,
        source: "رواه النسائي في الكبرى وحسنه أهل العلم"
      }, {
        id: "m10",
        text: "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
        count: 10,
        source: "رواه أحمد وصححه أهل العلم"
      }, {
        id: "m11",
        text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ.",
        count: 1,
        source: "رواه أبو داود والترمذي وصححه"
      }, {
        id: "m12",
        text: "سُبْحَانَ اللهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.",
        count: 3,
        source: "رواه مسلم"
      }, {
        id: "m13",
        text: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.",
        count: 1,
        source: "رواه أبو داود وحسنه أهل العلم"
      }, {
        id: "m14",
        text: "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَكَلِمَةِ الْإِخْلَاصِ، وَدِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَمِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ.",
        count: 1,
        source: "رواه أحمد والنسائي وصححه أهل العلم — للصباح"
      }],
      evening: [{
        id: "e1",
        text: "قراءة سورة الإخلاص، وسورة الفلق، وسورة الناس.",
        count: 3,
        source: "ثلاث مرات مساءً — رواه أبو داود والترمذي وصححه"
      }, {
        id: "e2",
        text: "رَضِيتُ بِاللهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",
        count: 3,
        source: "رواه أبو داود والترمذي وصححه"
      }, {
        id: "e3",
        text: "بِسْمِ اللهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ.",
        count: 3,
        source: "رواه أبو داود والترمذي وصححه"
      }, {
        id: "e4",
        text: "سُبْحَانَ اللهِ وَبِحَمْدِهِ.",
        count: 100,
        source: "رواه مسلم"
      }, {
        id: "e5",
        text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.",
        count: 1,
        source: "صححه ابن حجر والألباني، وصحح إسناده ابن باز"
      }, {
        id: "e6",
        text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ للهِ، وَالْحَمْدُ للهِ، لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ.",
        count: 1,
        source: "رواه مسلم"
      }, {
        id: "e7",
        text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي؛ فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",
        count: 1,
        source: "سيد الاستغفار — رواه البخاري"
      }, {
        id: "e8",
        text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي.",
        count: 1,
        source: "رواه أبو داود وابن ماجه وصححه أهل العلم"
      }, {
        id: "e9",
        text: "يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",
        count: 1,
        source: "رواه النسائي في الكبرى وحسنه أهل العلم"
      }, {
        id: "e10",
        text: "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
        count: 10,
        source: "رواه أحمد وصححه أهل العلم"
      }, {
        id: "e11",
        text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ.",
        count: 1,
        source: "رواه أبو داود والترمذي وصححه"
      }, {
        id: "e12",
        text: "أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",
        count: 3,
        source: "ورد في المساء ثلاثًا — رواه الترمذي وصححه"
      }, {
        id: "e13",
        text: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ.",
        count: 1,
        source: "رواه أبو داود وحسنه أهل العلم"
      }],
      sleep: [{
        id: "s1",
        text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.",
        count: 1,
        source: "رواه البخاري"
      }, {
        id: "s2",
        text: "قراءة آية الكرسي.",
        count: 1,
        source: "رواه البخاري"
      }, {
        id: "s3",
        text: "قراءة الآيتين الأخيرتين من سورة البقرة.",
        count: 1,
        source: "متفق عليه"
      }, {
        id: "s4",
        text: "قراءة الإخلاص والفلق والناس، ثم النفث في الكفين ومسح ما استطاع من الجسد.",
        count: 3,
        source: "رواه البخاري"
      }, {
        id: "s5",
        text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.",
        count: 1,
        source: "متفق عليه"
      }, {
        id: "s6",
        text: "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ.",
        count: 1,
        source: "متفق عليه"
      }, {
        id: "s7",
        text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.",
        count: 3,
        source: "رواه أبو داود والترمذي وصححه"
      }, {
        id: "s8",
        text: "سُبْحَانَ اللهِ ٣٣، وَالْحَمْدُ للهِ ٣٣، وَاللهُ أَكْبَرُ ٣٤.",
        count: 1,
        source: "تسبيح فاطمة رضي الله عنها — متفق عليه"
      }, {
        id: "s9",
        text: "اللَّهُمَّ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْيَاهَا، إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا، وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ.",
        count: 1,
        source: "رواه مسلم"
      }],
      wake: [{
        id: "w1",
        text: "الْحَمْدُ للهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.",
        count: 1,
        source: "متفق عليه"
      }, {
        id: "w2",
        text: "الْحَمْدُ للهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ.",
        count: 1,
        source: "رواه الترمذي وحسنه"
      }, {
        id: "w3",
        text: "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ للهِ، وَسُبْحَانَ اللهِ، وَلَا إِلَهَ إِلَّا اللهُ، وَاللهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ.",
        count: 1,
        source: "ذكر من تعارَّ من الليل — رواه البخاري"
      }],
      distress: [{
        id: "d1",
        text: "لَا إِلَهَ إِلَّا اللهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ.",
        count: 1,
        source: "دعاء الكرب — متفق عليه"
      }, {
        id: "d2",
        text: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.",
        count: 1,
        source: "دعاء يونس عليه السلام — الأنبياء: ٨٧، وجاء فضله في حديث صحيح"
      }, {
        id: "d3",
        text: "اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ.",
        count: 1,
        source: "رواه أبو داود وحسنه أهل العلم"
      }, {
        id: "d4",
        text: "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ، سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلَاءَ حُزْنِي، وَذَهَابَ هَمِّي.",
        count: 1,
        source: "رواه أحمد وصححه أهل العلم"
      }, {
        id: "d5",
        text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ.",
        count: 1,
        source: "رواه البخاري"
      }, {
        id: "d6",
        text: "حَسْبُنَا اللهُ وَنِعْمَ الْوَكِيلُ.",
        count: 1,
        source: "آل عمران: ١٧٣"
      }, {
        id: "d7",
        text: "يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ.",
        count: 1,
        source: "دعاء ثابت في السنة"
      }, {
        id: "d8",
        text: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ.",
        count: 1,
        source: "كنز من كنوز الجنة — متفق عليه"
      }]
    },
    v = {
      get morning() { return ZadI18n.t("heart-hadith.04d5401d1c"); },
      get evening() { return ZadI18n.t("heart-hadith.3886059dc4"); },
      get sleep() { return ZadI18n.t("heart-hadith.0031f4fc40"); },
      get wake() { return ZadI18n.t("heart-hadith.d8b9dd1b69"); },
      get distress() { return ZadI18n.t("heart-hadith.b0d08e4f04"); }
    },
    b = [{
      word: "أَبًّا",
      meaning: "ما ترعاه الأنعام من النبات.",
      source: "عبس: ٣١"
    }, {
      word: "سَجَى",
      meaning: "سكن واشتد ظلامه.",
      source: "الضحى: ٢"
    }, {
      word: "العِهْن",
      meaning: "الصوف المصبوغ بألوان مختلفة.",
      source: "القارعة: ٥"
    }, {
      word: "قَسْوَرَة",
      meaning: "الأسد، وقيل الرماة والصيادون.",
      source: "المدثر: ٥١"
    }, {
      word: "الصَّمَد",
      meaning: "السيد الكامل المقصود في الحوائج.",
      source: "الإخلاص: ٢"
    }, {
      word: "الكَوْثَر",
      meaning: "الخير الكثير، ومنه نهر أعطاه الله لنبيه ﷺ في الجنة.",
      source: "الكوثر: ١"
    }, {
      word: "الأَوَّاب",
      meaning: "كثير الرجوع إلى الله بالتوبة والطاعة.",
      source: "ص: ١٧"
    }, {
      word: "سُنْدُس",
      meaning: "رقيق الحرير والديباج.",
      source: "الكهف: ٣١"
    }, {
      word: "إِسْتَبْرَق",
      meaning: "غليظ الديباج والحرير.",
      source: "الكهف: ٣١"
    }, {
      word: "مُهْطِعِين",
      meaning: "مسرعين، مادّي أعناقهم، مقبلين بأبصارهم.",
      source: "إبراهيم: ٤٣"
    }, {
      word: "مَقْمَحُون",
      meaning: "رافعو الرؤوس مع غضّ الأبصار بسبب الأغلال.",
      source: "يس: ٨"
    }, {
      word: "ضِيزَى",
      meaning: "جائرة ناقصة غير عادلة.",
      source: "النجم: ٢٢"
    }, {
      word: "حُطَمَة",
      meaning: "نار تحطم ما يُلقى فيها وتكسره.",
      source: "الهمزة: ٤"
    }, {
      word: "نَضَّاخَتَان",
      meaning: "فوارتان بالماء لا تنقطعان.",
      source: "الرحمن: ٦٦"
    }, {
      word: "وَصِيد",
      meaning: "فناء الكهف أو بابه.",
      source: "الكهف: ١٨"
    }, {
      word: "غِسْلِين",
      meaning: "ما يسيل من أهل النار من صديد ونحوه.",
      source: "الحاقة: ٣٦"
    }, {
      word: "زَقُّوم",
      meaning: "شجرة في جهنم جعلها الله طعامًا لأهل النار.",
      source: "الصافات: ٦٢"
    }, {
      word: "مَسْغَبَة",
      meaning: "مجاعة وشدة جوع.",
      source: "البلد: ١٤"
    }, {
      word: "كُبْكِبُوا",
      meaning: "أُلقي بعضهم فوق بعض وقُلبوا في النار.",
      source: "الشعراء: ٩٤"
    }, {
      word: "الطَّارِق",
      meaning: "النجم الذي يظهر ليلًا، وفسره الله بالنجم الثاقب.",
      source: "الطارق: ١–٣"
    }],
    x = [{
      id: "subhan",
      label: "سُبْحَانَ الله"
    }, {
      id: "hamd",
      label: "الْحَمْدُ لله"
    }, {
      id: "takbir",
      label: "اللهُ أَكْبَر"
    }, {
      id: "tahlil",
      label: "لَا إِلَهَ إِلَّا الله"
    }, {
      id: "istighfar",
      label: "أَسْتَغْفِرُ الله"
    }, {
      id: "salat",
      label: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّد ﷺ"
    }];
  let y = "home",
    S = "morning",
    A = "subhan",
    $ = 0;
  const T = t => document.getElementById(t),
    L = () => {
      const t = new Date;
      return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`
    },
    k = t => ZadI18n.number(t),
    E = (t, e) => {
      try {
        return Zad.readJSON(t, e)
      } catch (t) {
        return e
      }
    },
    _ = (t, e) => {
      try {
        Zad.storage.setItem(t, JSON.stringify(e))
      } catch (t) {}
    },
    C = t => String(t || "").replace(/[\u064B-\u065F\u0670]/g, "").replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase();

  function M(t) {
    return "hadith" === t ? "hadith_theme_v1" : "heart" === t ? "heart_theme_v1" : "zad" === t ? "zad_theme_v1" : "undefined" != typeof THEME_KEY ? THEME_KEY : "wird_theme_v1"
  }

  function P(t, e, a) {
    try {
      const n = Zad.storage.getItem(t);
      return e.includes(n) ? n : a
    } catch (t) {
      return a
    }
  }

  function z(e) {
    ZadAppearance.activate(e);
    const theme=Zad.storage.getItem("zad_theme_v2") || P(M(e), ["dark", "light"], "light");
    if(typeof applyTheme==='function')applyTheme(theme,false);
    D();
  }

  function D() {
    const t = "light" !== document.documentElement.getAttribute("data-theme") ? "☀️" : "🌙",
      e = T("heartThemeToggle");
    e && (e.textContent = t);
    const a = T("hadithThemeToggle");
    a && (a.textContent = t), document.querySelectorAll('#zadModule .zadAppearanceBtn[onclick*="toggleTheme"]').forEach(e => e.textContent = t)
  }
  const I = window.switchMainApp;

  function H() {
    return Math.floor((new Date).setHours(0, 0, 0, 0) / 864e5) % u.length
  }

  function O() {
    const t = u[H()],
      a = T("heartDailyPack");
    if (!a) return;
    a.innerHTML = ("\n      <div class=\"heartDailyItem\"><small>" + ZadI18n.html("heart-hadith.d751d1f718") + "</small><p data-layout=\"s9\">" + ZadI18n.source(t.verse) + "</p><span class=\"heartSource\">" + ZadI18n.source(t.verseSource) + "</span></div>\n      <div class=\"heartDailyItem\"><small>" + ZadI18n.html("heart-hadith.c1fe214c21") + "</small><p>" + ZadI18n.source(t.hadith) + "</p><span class=\"heartSource\">" + ZadI18n.source(t.hadithSource) + "</span></div>\n      <div class=\"heartDailyItem\"><small>" + ZadI18n.html("heart-hadith.db8f54ba6c") + "</small><p data-layout=\"s10\">" + ZadI18n.source(t.dhikr) + "</p></div>\n      <div class=\"heartDailyItem\"><small>" + ZadI18n.html("heart-hadith.6e39110dc8") + "</small><p>" + (ZadI18n.ui(t.action)) + "</p></div>");
    const n = E(e, {})[L()],
      o = T("heartDailyDone");
    o && (o.classList.toggle("done", !!n), o.textContent = n ? ZadI18n.t("heart-hadith.ab1e584413") : ZadI18n.t("heart-hadith.5b01eb5142"))
  }

  function R() {
    const t = T("heartMoodGrid");
    t && (t.innerHTML = Object.entries(l).map(([t, e]) => `<button id="heartMood-${t}" data-ui-click="heartChooseMood" data-ui-arg="${t}">${e.icon} ${e.label}</button>`).join(""))
  }

  function N(t) {
    const e = p(t);
    e && (document.querySelectorAll("#heartMoodGrid button").forEach(t => t.classList.remove("active")), T("heartMood-" + t)?.classList.add("active"), T("heartRemedyResult").innerHTML = ("<h3>" + (e.icon) + " " + (e.title) + "</h3><div class=\"verse\">" + ZadI18n.source(e.verse) + "</div><div class=\"status\" data-layout=\"s11\">" + ZadI18n.source(e.source) + "</div><div class=\"heartActionBox\"><b>" + ZadI18n.html("heart-hadith.4927cd5a6c") + "</b><br>" + ZadI18n.source(e.dua) + "<div class=\"status\" data-layout=\"s12\">" + ZadI18n.source(e.duaSource) + "</div></div><div class=\"heartActionBox\"><b>" + ZadI18n.html("heart-hadith.dd6d1d1a82") + "</b><br>" + (ZadI18n.ui(e.action)) + "</div><div class=\"row\" data-layout=\"s13\"><button data-ui-click=\"heartAnotherRemedy\" data-ui-arg=\"" + (t) + "\">" + ZadI18n.html("heart-hadith.45ce0ac48f") + "</button><button class=\"secondary\" data-ui-click=\"heartCopyRemedy\" data-ui-arg=\"" + (t) + "\">" + ZadI18n.html("heart-hadith.8ce4f331de") + "</button></div>"))
  }

  function B() {
    return E(n, {})[L()] || {}
  }

  function j() {
    const t = T("heartAzkarGroups");
    t && (t.innerHTML = Object.keys(w).map(t => `<button class="${t===S?"active":""}" data-ui-click="heartChooseAzkar" data-ui-arg="${t}">${v[t]}</button>`).join("")), W()
  }

  function W() {
    const t = T("heartDhikrList");
    if (!t) return;
    const e = B(),
      a = f[S],
      n = T("heartAzkarIntro");
    n && a && (n.innerHTML = ("<strong>" + (ZadI18n.ui(a.title)) + "</strong>" + (ZadI18n.ui(a.benefit)) + "<br><a href=\"" + (a.url) + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + ZadI18n.html("heart-hadith.20b9d5dc61") + "</a>"));
    const o = "distress" === S ? ("<div class=\"heartCalmVerses\"><div class=\"status\" data-layout=\"s11\">" + ZadI18n.html("heart-hadith.21a26b71b8") + "</div>" + (g.map(t=>`<div class="heartCalmVerse">${t.text}<small>${t.source}</small></div>`).join("")) + "</div>") : "",
      r = w[S].every(t => Number(e[t.id] || 0) >= Number(t.count || 1)),
      i = !!window.zadWasAzkarClaimed?.(S),
      c = "morning" === S || "evening" === S ? `<div class="zadAzkarPointsClaim"><button type="button" data-ui-click="zadClaimAzkarPoints" data-ui-arg="${S}" ${r&&!i?"":"disabled"}>${i?ZadI18n.t("heart-hadith.010b34e899"):r?ZadI18n.t("heart-hadith.485a6bc39c"):ZadI18n.t("heart-hadith.99dbfac089")} ${"morning"===S?ZadI18n.t("heart-hadith.e40f0fc849"):ZadI18n.t("heart-hadith.0e2e265a8e")} ${r||i?"✅":"⏳"} <strong>+١٠</strong></button><small>${r?ZadI18n.t("heart-hadith.d03ba77c84"):ZadI18n.t("heart-hadith.b91f7e7e84")}</small></div>` : "";
    t.innerHTML = o + w[S].map(t => {
      const a = Math.min(Number(e[t.id] || 0), t.count),
        n = a >= t.count;
      return ("<article class=\"heartDhikr " + (n?"completed":"") + "\"><div class=\"heartDhikrText\">" + ZadI18n.source(t.text) + "</div><div class=\"heartDhikrMeta\"><span>" + ZadI18n.source(t.source) + "</span><span>" + (k(a)) + " / " + (k(t.count)) + "</span></div><div class=\"heartDhikrActions\"><button data-ui-click=\"heartDhikrAdd\" data-ui-arg=\"" + (t.id) + "\">" + (n?ZadI18n.t("heart-hadith.3ebfcd0b44"):ZadI18n.t("heart-hadith.6d9f0da3d4")) + "</button><button class=\"secondary\" data-ui-click=\"heartCopyDhikr\" data-ui-arg=\"" + (t.id) + "\">" + ZadI18n.html("heart-hadith.29a0e2739a") + "</button></div></article>")
    }).join("") + c
  }

  function G() {
    return E(o, {})
  }

  function V() {
    const t = T("heartTasbihSelector");
    t && (t.innerHTML = x.map(t => `<button class="${t.id===A?"active":""}" data-ui-click="heartChooseTasbih" data-ui-arg="${t.id}">${t.label}</button>`).join(""));
    const e = x.find(t => t.id === A) || x[0],
      a = G();
    T("heartCounterLabel") && (T("heartCounterLabel").textContent = e.label), T("heartCounterButton") && (T("heartCounterButton").textContent = k($)), T("heartTasbihSession") && (T("heartTasbihSession").textContent = ZadI18n.t("heart-hadith.56b6b983a5", {v0:(k($))})), T("heartTasbihTotal") && (T("heartTasbihTotal").textContent = ZadI18n.t("heart-hadith.dffbbaeb43", {v0:(k(Number(a[A]||0)))}))
  }

  function Y(t) {
    return C(String(t || "").replace(/[«»“”]/g, " "))
  }
  window.switchMainApp = function(t, e = !0) {
    const a = ["wird", "zad", "heart", "hadith"].includes(t) ? t : "wird",
      n = {
        wird: T("wirdModule"),
        zad: T("zadModule"),
        heart: T("heartModule"),
        hadith: T("hadithModule")
      },
      o = {
        wird: T("mainSwitchWird"),
        zad: T("mainSwitchZad"),
        heart: T("mainSwitchHeart"),
        hadith: T("mainSwitchHadith")
      };
    if (!(n.wird && n.zad && n.heart && n.hadith)) return "function" == typeof I ? I(a, e) : void 0;
    Object.entries(n).forEach(([t, e]) => e.classList.toggle("hidden", t !== a));
    const r = document.querySelector("nav.tabs");
    r && r.classList.toggle("hidden", "wird" !== a), Object.entries(o).forEach(([t, e]) => {
      e && (e.classList.toggle("active", t === a), e.setAttribute("aria-selected", String(t === a)))
    });
    try {
      Zad.storage.setItem("undefined" != typeof MAIN_APP_KEY ? MAIN_APP_KEY : "alwird_main_section_v1", a)
    } catch (t) {}
    if (z(a), "heart" === a && Z(), "hadith" === a && hadithRenderOffline(), e) {
      const t = n[a];
      t.classList.remove("moduleFade"), t.offsetWidth, t.classList.add("moduleFade"), window.scrollTo({
        top: 0,
        behavior: "auto"
      })
    }
  }, window.toggleTheme = function() {
    const t = T("hadithModule")?.classList.contains("hidden") ? T("heartModule")?.classList.contains("hidden") ? T("zadModule")?.classList.contains("hidden") ? "wird" : "zad" : "heart" : "hadith",
      e = "dark" === (document.documentElement.getAttribute("data-theme") || "dark") ? "light" : "dark";
    "function" == typeof applyTheme && applyTheme(e, !1);
    try {
      Zad.storage.setItem(M(t), e)
    } catch (t) {}
    D()
  }, window.toggleHeartPalette = function(event) {
    event?.stopPropagation();window.ZadSettings?.open();
  }, window.chooseHeartPalette = function(color) {
    ZadAppearance.set(color,'heart');T("heartPalettePanel")?.classList.add("hidden");
  }, window.toggleHadithPalette = function(event) {
    event?.stopPropagation();window.ZadSettings?.open();
  }, window.chooseHadithPalette = function(color) {
    ZadAppearance.set(color,'hadith');T("hadithPalettePanel")?.classList.add("hidden");
  }, window.heartShowPage = function(t) {
    ["home", "daily", "remedy", "azkar", "gharib", "tasbih"].includes(t) || (t = "home"), T("heartModule")?.classList.contains("hidden") && window.switchMainApp("heart", !1), y = t, T("heartModule")?.setAttribute("data-heart-section", t), document.querySelectorAll("#heartModule .heartPage").forEach(t => t.classList.add("hidden")), T("heartPage-" + t)?.classList.remove("hidden"), document.querySelectorAll("#heartModule .heartTabs button").forEach(t => t.classList.remove("active")), T("heartTab-" + t)?.classList.add("active"), "daily" === t && O(), "remedy" === t && R(), "azkar" === t && j(), "gharib" === t && heartRenderGharib(), "tasbih" === t && V(), window.scrollTo({
      top: 0,
      behavior: "auto"
    })
  }, window.heartCompleteDaily = function() {
    const t = E(e, {});
    t[L()] = !0, _(e, t), U(), O(), Z(), Q(ZadI18n.t("heart-hadith.ed73544a8e"))
  }, window.heartCopyDaily = function() {
    const t = u[H()];
    J(ZadI18n.t("heart-hadith.0ef6222d83", {v0:(t.verse),v1:(t.verseSource),v2:(t.hadith),v3:(t.hadithSource),v4:(t.dhikr),v5:(ZadI18n.ui(t.action))}), ZadI18n.t("heart-hadith.99ca815dd2"))
  }, window.heartChooseMood = function(t) {
    l[t] && (m[t] = 0, N(t))
  }, window.heartAnotherRemedy = function(t) {
    const e = h[t] || [];
    e.length && (m[t] = (Number(m[t] || 0) + 1) % e.length, N(t))
  }, window.heartCopyRemedy = function(t) {
    const e = p(t);
    e && J(ZadI18n.t("heart-hadith.89ebbf46fa", {v0:(e.title),v1:(e.verse),v2:(e.source),v3:(e.dua),v4:(e.duaSource),v5:(ZadI18n.ui(e.action))}), ZadI18n.t("heart-hadith.e348fc3738"))
  }, window.heartChooseAzkar = function(t) {
    S = w[t] ? t : "morning", j()
  }, window.heartDhikrAdd = function(t) {
    const e = Object.values(w).flat().find(e => e.id === t);
    if (!e) return;
    const a = B();
    a[t] = Math.min(Number(a[t] || 0) + 1, e.count),
      function(t) {
        const e = E(n, {});
        e[L()] = t, _(n, e)
      }(a), U(), W(), Z(), a[t] >= e.count && Q(ZadI18n.t("heart-hadith.238ce14cc1"))
  }, window.heartCopyDhikr = function(t) {
    const e = Object.values(w).flat().find(e => e.id === t);
    e && J(`${e.text}\n\n${e.source}`, ZadI18n.t("heart-hadith.483776c2fc"))
  }, window.heartRenderGharib = function() {
    const t = T("heartWordGrid");
    if (!t) return;
    const e = C(T("heartGharibSearch")?.value || ""),
      a = b.filter(t => !e || C(t.word + " " + t.meaning + " " + t.source).includes(e));
    t.innerHTML = a.length ? a.map(t => `<article class="heartWord"><h3>${t.word}</h3><p>${t.meaning}</p><small>${t.source}</small></article>`).join("") : ("<div class=\"status\">" + ZadI18n.html("heart-hadith.a939f90194") + "</div>")
  }, window.heartChooseTasbih = function(t) {
    x.some(e => e.id === t) && (A = t, $ = 0, V())
  }, window.heartTasbihAdd = function() {
    const t = G();
    t[A] = Number(t[A] || 0) + 1, _(o, t), $++;
    const e = E(r, {});
    e[L()] = Number(e[L()] || 0) + 1, _(r, e), U(), V(), Z(), 33 !== $ && 100 !== $ || Q(ZadI18n.t("heart-hadith.5d1a362f24", {v0:(k($))}))
  }, window.heartTasbihUndo = function() {
    if ($ <= 0) return;
    const t = G();
    t[A] = Math.max(0, Number(t[A] || 0) - 1), _(o, t), $--, V(), Z()
  }, window.heartTasbihResetSession = function() {
    $ = 0, V()
  }, window.hadithRenderOffline = function() {
    const t = T("hadithOfflineGrid");
    if (!t) return;
    const e = Y(T("hadithSearchInput")?.value || ""),
      a = c.filter(t => !e || Y(`${t.text} ${t.source} ${t.cat}`).includes(e));
    t.innerHTML = a.length ? a.map(t => ("<article class=\"hadithCard\"><span class=\"hadithCat\">" + (ZadI18n.ui(t.cat)) + "</span><div class=\"hadithText\">«" + ZadI18n.source(t.text) + "»</div><div class=\"hadithMeta\">" + ZadI18n.source(t.source) + "</div><div class=\"hadithCardActions\"><button class=\"secondary\" data-ui-click=\"hadithCopy\" data-ui-arg=\"" + (t.id) + "\">" + ZadI18n.html("heart-hadith.29a0e2739a") + "</button><button data-ui-click=\"hadithVerify\" data-ui-arg=\"" + (t.id) + "\">" + ZadI18n.html("heart-hadith.6bfb448a7d") + "</button></div></article>")).join("") : ("<div class=\"status\">" + ZadI18n.html("heart-hadith.2145783500") + "</div>")
  }, window.hadithCopy = function(t) {
    const e = c.find(e => e.id === t);
    e && J(ZadI18n.t("heart-hadith.35feffd33d", {v0:(e.text),v1:(e.source)}), ZadI18n.t("heart-hadith.241ea21f89"))
  }, window.hadithVerify = function(t) {
    const e = c.find(e => e.id === t);
    if (!e) return;
    const a = e.text.split(" ").slice(0, 8).join(" ");
    window.open(`https://dorar.net/hadith/search?q=${encodeURIComponent(a)}&st=w`, "_blank", "noopener,noreferrer")
  }, window.hadithQuickSearch = function(t) {
    const e = T("hadithSearchInput");
    e && (e.value = t), hadithRenderOffline(), hadithSearchOfficial()
  }, window.hadithClearSearch = function() {
    const t = T("hadithSearchInput");
    t && (t.value = ""), hadithRenderOffline(), T("hadithOfficialResults") && (T("hadithOfficialResults").innerHTML = ""), T("hadithApiStatus") && (T("hadithApiStatus").textContent = ZadI18n.t("heart-hadith.1a1eb36cfb"))
  };
  let q, K = null;

  function U() {
    const t = E(a, []);
    t.includes(L()) || (t.push(L()), _(a, t.slice(-180))), F()
  }

  function F() {
    const t = new Set(E(a, []));
    let e = 0;
    const n = new Date;
    for (n.setHours(0, 0, 0, 0); t.has(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`);) e++, n.setDate(n.getDate() - 1);
    T("heartStreak") && (T("heartStreak").textContent = `🔥 ${k(Math.max(e,1))} ${1===e?ZadI18n.t("heart-hadith.eb07f635d8"):ZadI18n.t("heart-hadith.78cb02e510")}`)
  }

  function Z() {
    const t = !!E(e, {})[L()],
      a = B(),
      n = [t, Object.values(a).some(t => Number(t) > 0), Number(E(r, {})[L()] || 0) > 0],
      o = n.filter(Boolean).length,
      i = Math.round(o / n.length * 100);
    T("heartDayProgress") && (T("heartDayProgress").style.width = i + "%"), T("heartDayProgressText") && (T("heartDayProgressText").textContent = 3 === o ? ZadI18n.t("heart-hadith.44a6a7d450") : ZadI18n.t("heart-hadith.e343129eb8", {v0:(k(o)),v1:(k(3))})), F()
  }

  function J(t, e) {
    navigator.clipboard?.writeText ? navigator.clipboard.writeText(t).then(() => Q(e)).catch(() => prompt(ZadI18n.t("heart-hadith.f9da1cdd07"), t)) : prompt(ZadI18n.t("heart-hadith.f9da1cdd07"), t)
  }

  function Q(t) {
    let e = T("heartToast");
    e || (e = document.createElement("div"), e.id = "heartToast", e.className = "heartToast", document.body.appendChild(e)), e.textContent = t, e.classList.add("show"), clearTimeout(q), q = setTimeout(() => e.classList.remove("show"), 2200)
  }

  function X() {
    window.ZadGreeting?.show(false);
  }
  window.zadHadithApiCallback = function(t) {
    clearTimeout(null), K && (K.remove(), K = null);
    const e = "string" == typeof t?.ahadith?.result ? t.ahadith.result : Array.isArray(t?.ahadith) ? t.ahadith.map(t => t.th || t.result || "").join("") : String(t?.ahadith || ""),
      a = T("hadithOfficialResults");
    a && (a.innerHTML = e ? function(t) {
      const e = String(t || "").slice(0, 1e5),
        a = (new DOMParser).parseFromString("<div>" + e + "</div>", "text/html").body.firstElementChild;
      if (!a) return "";
      const n = new Set(["A", "ARTICLE", "B", "BLOCKQUOTE", "BR", "DIV", "EM", "H1", "H2", "H3", "H4", "HR", "I", "LI", "OL", "P", "SMALL", "SPAN", "STRONG", "TABLE", "TBODY", "TD", "TH", "THEAD", "TR", "U", "UL"]);
      return a.querySelectorAll("*").forEach(function(t) {
        if (n.has(t.tagName)) {
          if ([...t.attributes].forEach(function(e) {
              const a = e.name.toLowerCase();
              "class" === a || "title" === a || "dir" === a || "lang" === a || "A" === t.tagName && "href" === a || t.removeAttribute(e.name)
            }), "A" === t.tagName) {
            const e = (t.getAttribute("href") || "").trim();
            try {
              const a = new URL(e, "https://dorar.net");
              "https:" !== a.protocol || "dorar.net" !== a.hostname && !a.hostname.endsWith(".dorar.net") ? t.removeAttribute("href") : t.setAttribute("href", a.href)
            } catch (e) {
              t.removeAttribute("href")
            }
            t.target = "_blank", t.rel = "noopener noreferrer"
          }
        } else t.replaceWith(...t.childNodes)
      }), a.innerHTML
    }(e) : ("<div class=\"status\">" + ZadI18n.html("heart-hadith.ce928cee95") + "</div>")), T("hadithApiStatus") && (T("hadithApiStatus").textContent = ZadI18n.t("heart-hadith.f46c917816"))
  }, window.hadithSearchOfficial = function() {
    const t = (T("hadithSearchInput")?.value || "").trim().slice(0, 120);
    if (!t) return void Q(ZadI18n.t("heart-hadith.f6821e30ed"));
    const e = "https://dorar.net/hadith/search?q=" + encodeURIComponent(t) + "&st=w",
      a = window.open(e, "_blank", "noopener,noreferrer");
    T("hadithApiStatus") && (T("hadithApiStatus").textContent = a ? ZadI18n.t("heart-hadith.b483d046e6") : ZadI18n.t("heart-hadith.b15def4687"))
  };
  document.addEventListener('zad:language',()=>{if(tt){const hour=new Date().getHours();T('heartGreeting').textContent=ZadI18n.t(hour<12?'heart-hadith.4fafe7c113':hour<18?'heart-hadith.e2885dbd76':'heart-hadith.d33e62045d');O();R();j();heartRenderGharib();V();Z();}if(et)hadithRenderOffline();});
  let tt = !1,
    et = !1;

  function at() {
    const t = () => setTimeout(X, 180);
    "requestIdleCallback" in window ? requestIdleCallback(t, {
      timeout: 900
    }) : setTimeout(t, 500)
  }
  window.zadEnsureHeartInit = function() {
    tt || (tt = !0, function() {
      const t = (new Date).getHours(),
        e = t < 12 ? ZadI18n.t("heart-hadith.4fafe7c113") : t < 18 ? ZadI18n.t("heart-hadith.e2885dbd76") : ZadI18n.t("heart-hadith.d33e62045d");
      T("heartGreeting") && (T("heartGreeting").textContent = e)
    }(), O(), R(), j(), heartRenderGharib(), V(), U(), Z())
  }, window.zadEnsureHadithInit = function() {
    et || (et = !0, hadithRenderOffline())
  }, "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", at, {
    once: !0
  }) : at()
}()


;
! function() {
  "use strict";
  const t = {
      worried: {
        get label() { return ZadI18n.t("heart-hadith.19c155bfe2"); },
        icon: "",
        verses: [{
          title: "الله حسبك",
          text: "وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
          source: "الطلاق: ٣"
        }, {
          title: "مع العسر يسر",
          text: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
          source: "الشرح: ٥–٦"
        }, {
          title: "طمأنينة الذكر",
          text: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
          source: "الرعد: ٢٨"
        }, {
          title: "في وسعك العبور",
          text: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
          source: "البقرة: ٢٨٦"
        }, {
          title: "ربك قريب",
          text: "فَإِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ",
          source: "البقرة: ١٨٦"
        }, {
          title: "استعن بالصبر والصلاة",
          text: "اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
          source: "البقرة: ١٥٣"
        }, {
          title: "ما كُتب لك",
          text: "قُلْ لَنْ يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا",
          source: "التوبة: ٥١"
        }, {
          title: "بعد العسر يسر",
          text: "سَيَجْعَلُ اللَّهُ بَعْدَ عُسْرٍ يُسْرًا",
          source: "الطلاق: ٧"
        }, {
          title: "لا تحزن",
          text: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا",
          source: "التوبة: ٤٠"
        }, {
          title: "فوّض أمرك",
          text: "وَأُفَوِّضُ أَمْرِي إِلَى اللَّهِ إِنَّ اللَّهَ بَصِيرٌ بِالْعِبَادِ",
          source: "غافر: ٤٤"
        }],
        hadiths: [{
          text: "ما يصيب المسلم من نصب ولا وصب ولا هم ولا حزن ولا أذى ولا غم، حتى الشوكة يشاكها، إلا كفّر الله بها من خطاياه.",
          source: "متفق عليه"
        }, {
          text: "عجبًا لأمر المؤمن، إن أمره كله له خير؛ إن أصابته سراء شكر فكان خيرًا له، وإن أصابته ضراء صبر فكان خيرًا له.",
          source: "رواه مسلم"
        }, {
          text: "احرص على ما ينفعك، واستعن بالله ولا تعجز.",
          source: "رواه مسلم"
        }, {
          text: "من نفّس عن مؤمن كربة من كرب الدنيا نفّس الله عنه كربة من كرب يوم القيامة.",
          source: "رواه مسلم"
        }, {
          text: "أنا عند ظن عبدي بي، وأنا معه إذا ذكرني.",
          source: "متفق عليه"
        }, {
          text: "إن عظم الجزاء مع عظم البلاء، وإن الله إذا أحب قومًا ابتلاهم.",
          source: "رواه الترمذي وحسنه"
        }],
        duas: [{
          text: "لا إله إلا الله العظيم الحليم، لا إله إلا الله رب العرش العظيم، لا إله إلا الله رب السماوات ورب الأرض ورب العرش الكريم.",
          source: "دعاء الكرب — متفق عليه"
        }, {
          text: "اللهم إني أعوذ بك من الهم والحزن، والعجز والكسل، والجبن والبخل، وضلع الدين وغلبة الرجال.",
          source: "رواه البخاري"
        }, {
          text: "يا حي يا قيوم، برحمتك أستغيث، أصلح لي شأني كله، ولا تكلني إلى نفسي طرفة عين.",
          source: "دعاء مأثور"
        }, {
          text: "حسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم.",
          source: "من القرآن — التوبة: ١٢٩"
        }, {
          text: "رب إني مسني الضر وأنت أرحم الراحمين.",
          source: "من القرآن — الأنبياء: ٨٣"
        }, {
          text: "لا إله إلا أنت سبحانك إني كنت من الظالمين.",
          source: "دعاء ذي النون — الأنبياء: ٨٧"
        }],
        actions: ["heart-remedies.b0c08dbaf1", "heart-remedies.0e31476886", "heart-remedies.f8b2da4382", "heart-remedies.560ac317fb", "heart-remedies.0796da835a", "heart-remedies.4c0a294fee", "heart-remedies.31a5da2c03", "heart-remedies.f20e39ed47", "heart-remedies.793a3ba3cf", "heart-remedies.8e0d0f3fe3", "heart-remedies.1707285e82", "heart-remedies.3d79bd71f9"]
      },
      afraid: {
        get label() { return ZadI18n.t("heart-hadith.07267e2345"); },
        icon: "",
        verses: [{
          title: "حسبنا الله",
          text: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
          source: "آل عمران: ١٧٣"
        }, {
          title: "الله معنا",
          text: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا",
          source: "التوبة: ٤٠"
        }, {
          title: "لن يصيبنا إلا ما كُتب",
          text: "قُلْ لَنْ يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا",
          source: "التوبة: ٥١"
        }, {
          title: "كفاية المتوكل",
          text: "وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
          source: "الطلاق: ٣"
        }, {
          title: "ربي سيهدين",
          text: "كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ",
          source: "الشعراء: ٦٢"
        }, {
          title: "خير حافظًا",
          text: "فَاللَّهُ خَيْرٌ حَافِظًا وَهُوَ أَرْحَمُ الرَّاحِمِينَ",
          source: "يوسف: ٦٤"
        }, {
          title: "مخرج من الضيق",
          text: "وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا",
          source: "الطلاق: ٢"
        }, {
          title: "الله كافٍ عبده",
          text: "أَلَيْسَ اللَّهُ بِكَافٍ عَبْدَهُ",
          source: "الزمر: ٣٦"
        }, {
          title: "أسمع وأرى",
          text: "لَا تَخَافَا إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَى",
          source: "طه: ٤٦"
        }, {
          title: "عليك توكلنا",
          text: "رَبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ الْمَصِيرُ",
          source: "الممتحنة: ٤"
        }],
        hadiths: [{
          text: "احفظ الله يحفظك، احفظ الله تجده تجاهك.",
          source: "رواه الترمذي وقال: حسن صحيح"
        }, {
          text: "لو أنكم تتوكلون على الله حق توكله لرزقكم كما يرزق الطير؛ تغدو خماصًا وتروح بطانًا.",
          source: "رواه الترمذي وحسنه"
        }, {
          text: "من قال: بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم ثلاث مرات، لم يضره شيء.",
          source: "رواه أبو داود والترمذي وصححه"
        }, {
          text: "المؤمن القوي خير وأحب إلى الله من المؤمن الضعيف، وفي كل خير؛ احرص على ما ينفعك، واستعن بالله ولا تعجز.",
          source: "رواه مسلم"
        }, {
          text: "لا طيرة، وخيرها الفأل.",
          source: "متفق عليه"
        }, {
          text: "من نزل منزلًا فقال: أعوذ بكلمات الله التامات من شر ما خلق، لم يضره شيء حتى يرتحل من منزله ذلك.",
          source: "رواه مسلم"
        }],
        duas: [{
          text: "اللهم إني أسألك العفو والعافية في الدنيا والآخرة.",
          source: "رواه أبو داود وابن ماجه"
        }, {
          text: "اللهم استر عوراتي، وآمن روعاتي، واحفظني من بين يدي ومن خلفي وعن يميني وعن شمالي ومن فوقي.",
          source: "من دعاء النبي ﷺ — رواه أبو داود"
        }, {
          text: "حسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم.",
          source: "من القرآن — التوبة: ١٢٩"
        }, {
          text: "أعوذ بكلمات الله التامات من شر ما خلق.",
          source: "رواه مسلم"
        }, {
          text: "حسبنا الله ونعم الوكيل.",
          source: "من القرآن — آل عمران: ١٧٣"
        }, {
          text: "ربنا عليك توكلنا وإليك أنبنا وإليك المصير.",
          source: "من القرآن — الممتحنة: ٤"
        }],
        actions: ["heart-remedies.c0340ae201", "heart-remedies.752e8968f0", "heart-remedies.a38f2d8bfc", "heart-remedies.0ce07dc173", "heart-remedies.a79bc0b6ba", "heart-remedies.52b4b7e4ea", "heart-remedies.270895712e", "heart-remedies.70549afeb7", "heart-remedies.3dc723d0cb", "heart-remedies.3aafec0c17", "heart-remedies.0d42c07310", "heart-remedies.6c321f8c9b"]
      },
      guilty: {
        get label() { return ZadI18n.t("heart-hadith.a1cadecdfa"); },
        icon: "",
        verses: [{
          title: "لا تقنط",
          text: "لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا",
          source: "الزمر: ٥٣"
        }, {
          title: "يقبل التوبة",
          text: "وَهُوَ الَّذِي يَقْبَلُ التَّوْبَةَ عَنْ عِبَادِهِ وَيَعْفُو عَنِ السَّيِّئَاتِ",
          source: "الشورى: ٢٥"
        }, {
          title: "الحسنات تمحو",
          text: "إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ",
          source: "هود: ١١٤"
        }, {
          title: "استغفر تجد غفورًا",
          text: "وَمَنْ يَعْمَلْ سُوءًا أَوْ يَظْلِمْ نَفْسَهُ ثُمَّ يَسْتَغْفِرِ اللَّهَ يَجِدِ اللَّهَ غَفُورًا رَحِيمًا",
          source: "النساء: ١١٠"
        }, {
          title: "بدّل السيئات حسنات",
          text: "إِلَّا مَنْ تَابَ وَآمَنَ وَعَمِلَ عَمَلًا صَالِحًا فَأُولَئِكَ يُبَدِّلُ اللَّهُ سَيِّئَاتِهِمْ حَسَنَاتٍ",
          source: "الفرقان: ٧٠"
        }, {
          title: "الله يحب التوابين",
          text: "إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ",
          source: "البقرة: ٢٢٢"
        }, {
          title: "توبوا جميعًا",
          text: "وَتُوبُوا إِلَى اللَّهِ جَمِيعًا أَيُّهَ الْمُؤْمِنُونَ لَعَلَّكُمْ تُفْلِحُونَ",
          source: "النور: ٣١"
        }, {
          title: "توبة نصوح",
          text: "يَا أَيُّهَا الَّذِينَ آمَنُوا تُوبُوا إِلَى اللَّهِ تَوْبَةً نَصُوحًا",
          source: "التحريم: ٨"
        }, {
          title: "ظلمنا أنفسنا",
          text: "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
          source: "الأعراف: ٢٣"
        }, {
          title: "تاب عليه",
          text: "فَتَلَقَّى آدَمُ مِنْ رَبِّهِ كَلِمَاتٍ فَتَابَ عَلَيْهِ",
          source: "البقرة: ٣٧"
        }],
        hadiths: [{
          text: "لله أشد فرحًا بتوبة عبده حين يتوب إليه من أحدكم كان على راحلته بأرض فلاة ثم وجدها بعد أن أضلها.",
          source: "متفق عليه"
        }, {
          text: "كل بني آدم خطّاء، وخير الخطّائين التوابون.",
          source: "رواه الترمذي وابن ماجه وحسنه أهل العلم"
        }, {
          text: "التائب من الذنب كمن لا ذنب له.",
          source: "رواه ابن ماجه وحسنه أهل العلم"
        }, {
          text: "اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن.",
          source: "رواه الترمذي وحسنه"
        }, {
          text: "يا ابن آدم، إنك ما دعوتني ورجوتني غفرت لك على ما كان منك ولا أبالي.",
          source: "رواه الترمذي وحسنه"
        }, {
          text: "من كانت له مظلمة لأخيه من عرضه أو شيء فليتحلله منه اليوم قبل ألا يكون دينار ولا درهم.",
          source: "رواه البخاري"
        }],
        duas: [{
          text: "اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك... فاغفر لي؛ فإنه لا يغفر الذنوب إلا أنت.",
          source: "سيد الاستغفار — رواه البخاري"
        }, {
          text: "رب اغفر لي وتب علي، إنك أنت التواب الرحيم.",
          source: "رواه أبو داود والترمذي"
        }, {
          text: "ربنا ظلمنا أنفسنا، وإن لم تغفر لنا وترحمنا لنكونن من الخاسرين.",
          source: "من القرآن — الأعراف: ٢٣"
        }, {
          text: "لا إله إلا أنت سبحانك إني كنت من الظالمين.",
          source: "من القرآن — الأنبياء: ٨٧"
        }, {
          text: "اللهم اغفر لي خطيئتي وجهلي وإسرافي في أمري وما أنت أعلم به مني.",
          source: "متفق عليه"
        }, {
          text: "اللهم إنك عفو تحب العفو فاعف عني.",
          source: "رواه الترمذي"
        }],
        actions: ["heart-remedies.866b84f100", "heart-remedies.8c86bf25a8", "heart-remedies.b2db105531", "heart-remedies.4678b9242d", "heart-remedies.9cbd8a28d6", "heart-remedies.d7902aefe1", "heart-remedies.f5da96e877", "heart-remedies.d6d902c0ec", "heart-remedies.02c46a2218", "heart-remedies.4f260c3b3b", "heart-remedies.fba6eb3866", "heart-remedies.efc36777b2"]
      },
      weak: {
        get label() { return ZadI18n.t("heart-hadith.a88be6bfd5"); },
        icon: "",
        verses: [{
          title: "اخشع قلبك",
          text: "أَلَمْ يَأْنِ لِلَّذِينَ آمَنُوا أَنْ تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ اللَّهِ",
          source: "الحديد: ١٦"
        }, {
          title: "ما استطعتم",
          text: "فَاتَّقُوا اللَّهَ مَا اسْتَطَعْتُمْ",
          source: "التغابن: ١٦"
        }, {
          title: "جاهد تُهدَ",
          text: "وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا",
          source: "العنكبوت: ٦٩"
        }, {
          title: "استقم",
          text: "فَاسْتَقِمْ كَمَا أُمِرْتَ",
          source: "هود: ١١٢"
        }, {
          title: "أشد حبًا لله",
          text: "وَالَّذِينَ آمَنُوا أَشَدُّ حُبًّا لِلَّهِ",
          source: "البقرة: ١٦٥"
        }, {
          title: "اذكروني",
          text: "فَاذْكُرُونِي أَذْكُرْكُمْ",
          source: "البقرة: ١٥٢"
        }, {
          title: "أقم الصلاة لذكري",
          text: "وَأَقِمِ الصَّلَاةَ لِذِكْرِي",
          source: "طه: ١٤"
        }, {
          title: "ما تيسر من القرآن",
          text: "فَاقْرَؤُوا مَا تَيَسَّرَ مِنَ الْقُرْآنِ",
          source: "المزمل: ٢٠"
        }, {
          title: "الصلاة موقوتة",
          text: "إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا",
          source: "النساء: ١٠٣"
        }, {
          title: "اعبد حتى اليقين",
          text: "وَاعْبُدْ رَبَّكَ حَتَّى يَأْتِيَكَ الْيَقِينُ",
          source: "الحجر: ٩٩"
        }],
        hadiths: [{
          text: "أحب الأعمال إلى الله أدومها وإن قل.",
          source: "متفق عليه"
        }, {
          text: "إن الدين يسر، ولن يشاد الدين أحد إلا غلبه؛ فسددوا وقاربوا وأبشروا.",
          source: "رواه البخاري"
        }, {
          text: "سددوا وقاربوا، واعلموا أنه لن ينجو أحد منكم بعمله.",
          source: "متفق عليه"
        }, {
          text: "المؤمن القوي خير وأحب إلى الله من المؤمن الضعيف، وفي كل خير.",
          source: "رواه مسلم"
        }, {
          text: "عليكم من الأعمال ما تطيقون، فإن الله لا يمل حتى تملوا.",
          source: "متفق عليه"
        }, {
          text: "بادروا بالأعمال فتناً كقطع الليل المظلم.",
          source: "رواه مسلم"
        }],
        duas: [{
          text: "يا مقلب القلوب، ثبت قلبي على دينك.",
          source: "رواه الترمذي"
        }, {
          text: "اللهم أعني على ذكرك وشكرك وحسن عبادتك.",
          source: "رواه أبو داود والنسائي"
        }, {
          text: "اللهم مصرف القلوب، صرف قلبي على طاعتك.",
          source: "رواه مسلم"
        }, {
          text: "ربنا لا تزغ قلوبنا بعد إذ هديتنا وهب لنا من لدنك رحمة.",
          source: "من القرآن — آل عمران: ٨"
        }, {
          text: "رب اشرح لي صدري ويسر لي أمري.",
          source: "من القرآن — طه: ٢٥–٢٦"
        }, {
          text: "لا حول ولا قوة إلا بالله.",
          source: "ذكر عظيم — متفق عليه"
        }],
        actions: ["heart-remedies.644a0513b5", "heart-remedies.fcd267263b", "heart-remedies.7e1510d02c", "heart-remedies.a25a1c9f9d", "heart-remedies.873a32a3d1", "heart-remedies.5961984680", "heart-remedies.6d64efd0d5", "heart-remedies.e02f2a65e0", "heart-remedies.dca762d603", "heart-remedies.c27b90e907", "heart-remedies.78af7e2229", "heart-remedies.ac0ae565d9"]
      },
      angry: {
        get label() { return ZadI18n.t("heart-hadith.40591428db"); },
        icon: "",
        verses: [{
          title: "اكظم غيظك",
          text: "وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ",
          source: "آل عمران: ١٣٤"
        }, {
          title: "ادفع بالأحسن",
          text: "ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ",
          source: "فصلت: ٣٤"
        }, {
          title: "خذ العفو",
          text: "خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ",
          source: "الأعراف: ١٩٩"
        }, {
          title: "الصبر والغفران",
          text: "وَلَمَنْ صَبَرَ وَغَفَرَ إِنَّ ذَلِكَ لَمِنْ عَزْمِ الْأُمُورِ",
          source: "الشورى: ٤٣"
        }, {
          title: "يغفرون عند الغضب",
          text: "وَإِذَا مَا غَضِبُوا هُمْ يَغْفِرُونَ",
          source: "الشورى: ٣٧"
        }, {
          title: "الحسنة أقوى",
          text: "وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ",
          source: "فصلت: ٣٤"
        }, {
          title: "العفو والإصلاح",
          text: "فَمَنْ عَفَا وَأَصْلَحَ فَأَجْرُهُ عَلَى اللَّهِ",
          source: "الشورى: ٤٠"
        }, {
          title: "قول حسن",
          text: "وَقُولُوا لِلنَّاسِ حُسْنًا",
          source: "البقرة: ٨٣"
        }, {
          title: "الكلمة الأحسن",
          text: "وَقُلْ لِعِبَادِي يَقُولُوا الَّتِي هِيَ أَحْسَنُ",
          source: "الإسراء: ٥٣"
        }, {
          title: "العفو أقرب للتقوى",
          text: "وَأَنْ تَعْفُوا أَقْرَبُ لِلتَّقْوَى",
          source: "البقرة: ٢٣٧"
        }],
        hadiths: [{
          text: "قال رجل للنبي ﷺ: أوصني. قال: لا تغضب. فردد مرارًا، قال: لا تغضب.",
          source: "رواه البخاري"
        }, {
          text: "ليس الشديد بالصرعة، إنما الشديد الذي يملك نفسه عند الغضب.",
          source: "متفق عليه"
        }, {
          text: "إني لأعلم كلمة لو قالها لذهب عنه ما يجد: أعوذ بالله من الشيطان الرجيم.",
          source: "متفق عليه"
        }, {
          text: "إن الرفق لا يكون في شيء إلا زانه، ولا ينزع من شيء إلا شانه.",
          source: "رواه مسلم"
        }, {
          text: "ما زاد الله عبدًا بعفو إلا عزًا.",
          source: "رواه مسلم"
        }, {
          text: "من كظم غيظًا وهو قادر على أن ينفذه دعاه الله على رؤوس الخلائق حتى يخيره من الحور العين ما شاء.",
          source: "رواه أبو داود والترمذي وحسنه أهل العلم"
        }],
        duas: [{
          text: "أعوذ بالله من الشيطان الرجيم.",
          source: "ذكر مشروع عند الغضب"
        }, {
          text: "اللهم اهدني لأحسن الأخلاق، لا يهدي لأحسنها إلا أنت، واصرف عني سيئها.",
          source: "من دعاء النبي ﷺ — رواه مسلم"
        }, {
          text: "رب اغفر لي وارحمني واهدني.",
          source: "دعاء جامع"
        }, {
          text: "اللهم أصلح قلبي ولساني، وألهمني الرشد في قولي وفعلي.",
          source: "دعاء عام بمعنى صحيح"
        }, {
          text: "اللهم طهر قلبي من الغل، وارزقني العفو والرفق.",
          source: "دعاء عام بمعنى صحيح"
        }, {
          text: "ربنا اغفر لنا ولإخواننا الذين سبقونا بالإيمان ولا تجعل في قلوبنا غلًا للذين آمنوا.",
          source: "من القرآن — الحشر: ١٠"
        }],
        actions: ["heart-remedies.0aa23360b2", "heart-remedies.8c64cf2838", "heart-remedies.768d3bfb5e", "heart-remedies.c38a007cd8", "heart-remedies.1aae4a2456", "heart-remedies.dd7fd7ce2f", "heart-remedies.c09fa4ed97", "heart-remedies.14f8d215ba", "heart-remedies.edc5d13cde", "heart-remedies.0a8c9ed647", "heart-remedies.b3975b3275", "heart-remedies.52866f20b5"]
      },
      lonely: {
        get label() { return ZadI18n.t("heart-hadith.646071a3e1"); },
        icon: "",
        verses: [{
          title: "أقرب من حبل الوريد",
          text: "وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ",
          source: "ق: ١٦"
        }, {
          title: "إني قريب",
          text: "فَإِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ",
          source: "البقرة: ١٨٦"
        }, {
          title: "معكم أينما كنتم",
          text: "وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ",
          source: "الحديد: ٤"
        }, {
          title: "ما ودعك ربك",
          text: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَى",
          source: "الضحى: ٣"
        }, {
          title: "الله كافٍ عبده",
          text: "أَلَيْسَ اللَّهُ بِكَافٍ عَبْدَهُ",
          source: "الزمر: ٣٦"
        }, {
          title: "وليي الله",
          text: "إِنَّ وَلِيِّيَ اللَّهُ الَّذِي نَزَّلَ الْكِتَابَ وَهُوَ يَتَوَلَّى الصَّالِحِينَ",
          source: "الأعراف: ١٩٦"
        }, {
          title: "الله ولي المؤمنين",
          text: "اللَّهُ وَلِيُّ الَّذِينَ آمَنُوا",
          source: "البقرة: ٢٥٧"
        }, {
          title: "ربي سيهدين",
          text: "كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ",
          source: "الشعراء: ٦٢"
        }, {
          title: "الله معنا",
          text: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا",
          source: "التوبة: ٤٠"
        }, {
          title: "حسبك الله",
          text: "حَسْبُكَ اللَّهُ وَمَنِ اتَّبَعَكَ مِنَ الْمُؤْمِنِينَ",
          source: "الأنفال: ٦٤"
        }],
        hadiths: [{
          text: "المؤمن للمؤمن كالبنيان يشد بعضه بعضًا.",
          source: "متفق عليه"
        }, {
          text: "مثل المؤمنين في توادهم وتراحمهم وتعاطفهم مثل الجسد؛ إذا اشتكى منه عضو تداعى له سائر الجسد بالسهر والحمى.",
          source: "رواه مسلم"
        }, {
          text: "لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه.",
          source: "متفق عليه"
        }, {
          text: "المرء مع من أحب.",
          source: "متفق عليه"
        }, {
          text: "من نفّس عن مؤمن كربة من كرب الدنيا نفّس الله عنه كربة من كرب يوم القيامة.",
          source: "رواه مسلم"
        }, {
          text: "أنا عند ظن عبدي بي، وأنا معه إذا ذكرني.",
          source: "متفق عليه"
        }],
        duas: [{
          text: "اللهم رحمتك أرجو، فلا تكلني إلى نفسي طرفة عين، وأصلح لي شأني كله، لا إله إلا أنت.",
          source: "رواه أبو داود"
        }, {
          text: "يا حي يا قيوم، برحمتك أستغيث، أصلح لي شأني كله.",
          source: "دعاء مأثور"
        }, {
          text: "رب إني لما أنزلت إلي من خير فقير.",
          source: "من القرآن — القصص: ٢٤"
        }, {
          text: "حسبي الله لا إله إلا هو، عليه توكلت وهو رب العرش العظيم.",
          source: "من القرآن — التوبة: ١٢٩"
        }, {
          text: "لا إله إلا أنت سبحانك إني كنت من الظالمين.",
          source: "من القرآن — الأنبياء: ٨٧"
        }, {
          text: "ربنا أفرغ علينا صبرًا وثبت أقدامنا.",
          source: "من القرآن — البقرة: ٢٥٠"
        }],
        actions: ["heart-remedies.d19ff74d8e", "heart-remedies.29ec30040e", "heart-remedies.13570e4fcc", "heart-remedies.c792e5cfdb", "heart-remedies.2b28d8ff43", "heart-remedies.a2f812c85b", "heart-remedies.254eecede8", "heart-remedies.b725b93e75", "heart-remedies.4e189ca2b9", "heart-remedies.654b6728de", "heart-remedies.08e3541e6a", "heart-remedies.0ef1338406"]
      },
      steady: {
        get label() { return ZadI18n.t("heart-hadith.78d9f97f58"); },
        icon: "",
        verses: [{
          title: "لا تزغ قلوبنا",
          text: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا",
          source: "آل عمران: ٨"
        }, {
          title: "استقم",
          text: "فَاسْتَقِمْ كَمَا أُمِرْتَ",
          source: "هود: ١١٢"
        }, {
          title: "استقاموا",
          text: "إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا",
          source: "فصلت: ٣٠"
        }, {
          title: "يثبت الله",
          text: "يُثَبِّتُ اللَّهُ الَّذِينَ آمَنُوا بِالْقَوْلِ الثَّابِتِ",
          source: "إبراهيم: ٢٧"
        }, {
          title: "زادهم هدى",
          text: "وَالَّذِينَ اهْتَدَوْا زَادَهُمْ هُدًى وَآتَاهُمْ تَقْوَاهُمْ",
          source: "محمد: ١٧"
        }, {
          title: "جاهد تُهدَ",
          text: "وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا",
          source: "العنكبوت: ٦٩"
        }, {
          title: "اصبروا ورابطوا",
          text: "يَا أَيُّهَا الَّذِينَ آمَنُوا اصْبِرُوا وَصَابِرُوا وَرَابِطُوا",
          source: "آل عمران: ٢٠٠"
        }, {
          title: "حتى يأتيك اليقين",
          text: "وَاعْبُدْ رَبَّكَ حَتَّى يَأْتِيَكَ الْيَقِينُ",
          source: "الحجر: ٩٩"
        }, {
          title: "اذكروني",
          text: "فَاذْكُرُونِي أَذْكُرْكُمْ",
          source: "البقرة: ١٥٢"
        }, {
          title: "الصلاة موقوتة",
          text: "إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا",
          source: "النساء: ١٠٣"
        }],
        hadiths: [{
          text: "قل: آمنت بالله، ثم استقم.",
          source: "رواه مسلم"
        }, {
          text: "أحب الأعمال إلى الله أدومها وإن قل.",
          source: "متفق عليه"
        }, {
          text: "كان رسول الله ﷺ يكثر أن يقول: يا مقلب القلوب، ثبت قلبي على دينك.",
          source: "رواه الترمذي"
        }, {
          text: "إن قلوب بني آدم كلها بين إصبعين من أصابع الرحمن كقلب واحد يصرفه حيث يشاء.",
          source: "رواه مسلم"
        }, {
          text: "بادروا بالأعمال فتناً كقطع الليل المظلم.",
          source: "رواه مسلم"
        }, {
          text: "المؤمن القوي خير وأحب إلى الله من المؤمن الضعيف، وفي كل خير.",
          source: "رواه مسلم"
        }],
        duas: [{
          text: "يا مقلب القلوب، ثبت قلبي على دينك.",
          source: "رواه الترمذي"
        }, {
          text: "اللهم مصرف القلوب، صرف قلبي على طاعتك.",
          source: "رواه مسلم"
        }, {
          text: "ربنا لا تزغ قلوبنا بعد إذ هديتنا وهب لنا من لدنك رحمة، إنك أنت الوهاب.",
          source: "من القرآن — آل عمران: ٨"
        }, {
          text: "اللهم أعني على ذكرك وشكرك وحسن عبادتك.",
          source: "رواه أبو داود والنسائي"
        }, {
          text: "ربنا أفرغ علينا صبرًا وثبت أقدامنا.",
          source: "من القرآن — البقرة: ٢٥٠"
        }, {
          text: "اهدنا الصراط المستقيم.",
          source: "من القرآن — الفاتحة: ٦"
        }],
        actions: ["heart-remedies.c79dec3ee2", "heart-remedies.2b952ce159", "heart-remedies.e87fb5056b", "heart-remedies.0f6f19f3f6", "heart-remedies.6fe3ff0ba1", "heart-remedies.6c5add7740", "heart-remedies.a5a1d2ddc7", "heart-remedies.d9125fda00", "heart-remedies.e37d47abec", "heart-remedies.0c3d7ba88a", "heart-remedies.edc9b33945", "heart-remedies.6952d2267b"]
      },
      grateful: {
        get label() { return ZadI18n.t("heart-hadith.1168258371"); },
        icon: "",
        verses: [{
          title: "لأزيدنكم",
          text: "لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
          source: "إبراهيم: ٧"
        }, {
          title: "اشكروا لي",
          text: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
          source: "البقرة: ١٥٢"
        }, {
          title: "حدث بالنعمة",
          text: "وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ",
          source: "الضحى: ١١"
        }, {
          title: "كلوا واشكروا",
          text: "كُلُوا مِنْ رِزْقِ رَبِّكُمْ وَاشْكُرُوا لَهُ",
          source: "سبأ: ١٥"
        }, {
          title: "اعملوا شكرًا",
          text: "اعْمَلُوا آلَ دَاوُودَ شُكْرًا",
          source: "سبأ: ١٣"
        }, {
          title: "قليل من عبادي الشكور",
          text: "وَقَلِيلٌ مِنْ عِبَادِيَ الشَّكُورُ",
          source: "سبأ: ١٣"
        }, {
          title: "لا تحصوها",
          text: "وَإِنْ تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا",
          source: "إبراهيم: ٣٤"
        }, {
          title: "النعمة من الله",
          text: "وَمَا بِكُمْ مِنْ نِعْمَةٍ فَمِنَ اللَّهِ",
          source: "النحل: ٥٣"
        }, {
          title: "الحمد لله",
          text: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
          source: "الفاتحة: ٢"
        }, {
          title: "كن من الشاكرين",
          text: "بَلِ اللَّهَ فَاعْبُدْ وَكُنْ مِنَ الشَّاكِرِينَ",
          source: "الزمر: ٦٦"
        }],
        hadiths: [{
          text: "كان النبي ﷺ يقوم من الليل حتى تتفطر قدماه، فقيل له في ذلك، فقال: أفلا أكون عبدًا شكورًا؟",
          source: "متفق عليه"
        }, {
          text: "من لا يشكر الناس لا يشكر الله.",
          source: "رواه أبو داود والترمذي وصححه"
        }, {
          text: "إن الله ليرضى عن العبد أن يأكل الأكلة فيحمده عليها، أو يشرب الشربة فيحمده عليها.",
          source: "رواه مسلم"
        }, {
          text: "الحمد لله تملأ الميزان.",
          source: "رواه مسلم"
        }, {
          text: "عجبًا لأمر المؤمن، إن أمره كله له خير؛ إن أصابته سراء شكر فكان خيرًا له.",
          source: "رواه مسلم"
        }, {
          text: "من صنع إليكم معروفًا فكافئوه، فإن لم تجدوا ما تكافئونه فادعوا له حتى تروا أنكم قد كافأتموه.",
          source: "رواه أبو داود والنسائي وصححه أهل العلم"
        }],
        duas: [{
          text: "اللهم أعني على ذكرك وشكرك وحسن عبادتك.",
          source: "رواه أبو داود والنسائي"
        }, {
          text: "رب أوزعني أن أشكر نعمتك التي أنعمت علي وعلى والدي وأن أعمل صالحًا ترضاه.",
          source: "من القرآن — النمل: ١٩"
        }, {
          text: "الحمد لله حمدًا كثيرًا طيبًا مباركًا فيه.",
          source: "ذكر ثابت في السنة"
        }, {
          text: "الحمد لله رب العالمين.",
          source: "من القرآن — الفاتحة: ٢"
        }, {
          text: "رب أوزعني أن أشكر نعمتك التي أنعمت علي وعلى والدي وأن أعمل صالحًا ترضاه وأصلح لي في ذريتي.",
          source: "من القرآن — الأحقاف: ١٥"
        }, {
          text: "اللهم لك الحمد على نعمك الظاهرة والباطنة، وارزقني حسن استعمالها في رضاك.",
          source: "دعاء عام بمعنى صحيح"
        }],
        actions: ["heart-remedies.b5cb17bfba", "heart-remedies.45a47038f7", "heart-remedies.e06e8cd638", "heart-remedies.cabc672588", "heart-remedies.8879a3d750", "heart-remedies.c2a68675b6", "heart-remedies.76efe53e1d", "heart-remedies.73edf9279e", "heart-remedies.715d446c37", "heart-remedies.4a9eaf5776", "heart-remedies.78c4e69b18", "heart-remedies.b862174bb5"]
      },
      prayer: {
        get label() { return ZadI18n.t("heart-remedies.a40062a9ce"); },
        icon: "",
        verses: [{
          title: "أقم الصلاة لذكري",
          text: "وَأَقِمِ الصَّلَاةَ لِذِكْرِي",
          source: "طه: ١٤"
        }, {
          title: "الصلاة موقوتة",
          text: "إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا",
          source: "النساء: ١٠٣"
        }, {
          title: "حافظوا على الصلوات",
          text: "حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَى",
          source: "البقرة: ٢٣٨"
        }, {
          title: "الخشوع في الصلاة",
          text: "قَدْ أَفْلَحَ الْمُؤْمِنُونَ ۝ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ",
          source: "المؤمنون: ١–٢"
        }, {
          title: "استعينوا بالصلاة",
          text: "وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ",
          source: "البقرة: ٤٥"
        }, {
          title: "مع الصابرين",
          text: "اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
          source: "البقرة: ١٥٣"
        }, {
          title: "أقم الصلاة لدلوك الشمس",
          text: "أَقِمِ الصَّلَاةَ لِدُلُوكِ الشَّمْسِ إِلَى غَسَقِ اللَّيْلِ وَقُرْآنَ الْفَجْرِ",
          source: "الإسراء: ٧٨"
        }, {
          title: "تنهى عن الفحشاء",
          text: "إِنَّ الصَّلَاةَ تَنْهَى عَنِ الْفَحْشَاءِ وَالْمُنْكَرِ",
          source: "العنكبوت: ٤٥"
        }, {
          title: "على صلاتهم يحافظون",
          text: "وَالَّذِينَ هُمْ عَلَى صَلَاتِهِمْ يُحَافِظُونَ",
          source: "المعارج: ٣٤"
        }, {
          title: "لا تكن ممن أضاعها",
          text: "فَخَلَفَ مِنْ بَعْدِهِمْ خَلْفٌ أَضَاعُوا الصَّلَاةَ وَاتَّبَعُوا الشَّهَوَاتِ",
          source: "مريم: ٥٩"
        }],
        hadiths: [{
          text: "سئل النبي ﷺ: أي العمل أحب إلى الله؟ قال: الصلاة على وقتها.",
          source: "متفق عليه"
        }, {
          text: "أرأيتم لو أن نهرًا بباب أحدكم يغتسل منه كل يوم خمس مرات، هل يبقى من درنه شيء؟ ... فذلك مثل الصلوات الخمس يمحو الله بهن الخطايا.",
          source: "متفق عليه"
        }, {
          text: "بين الرجل وبين الشرك والكفر ترك الصلاة.",
          source: "رواه مسلم"
        }, {
          text: "العهد الذي بيننا وبينهم الصلاة، فمن تركها فقد كفر.",
          source: "رواه الترمذي والنسائي وابن ماجه وصححه أهل العلم"
        }, {
          text: "أقرب ما يكون العبد من ربه وهو ساجد، فأكثروا الدعاء.",
          source: "رواه مسلم"
        }, {
          text: "من صلى البردين دخل الجنة.",
          source: "متفق عليه"
        }],
        duas: [{
          text: "اللهم أعني على ذكرك وشكرك وحسن عبادتك.",
          source: "رواه أبو داود والنسائي"
        }, {
          text: "رب اجعلني مقيم الصلاة ومن ذريتي ربنا وتقبل دعاء.",
          source: "من القرآن — إبراهيم: ٤٠"
        }, {
          text: "اهدنا الصراط المستقيم.",
          source: "من القرآن — الفاتحة: ٦"
        }, {
          text: "يا مقلب القلوب، ثبت قلبي على دينك.",
          source: "رواه الترمذي"
        }, {
          text: "اللهم مصرف القلوب، صرف قلبي على طاعتك.",
          source: "رواه مسلم"
        }, {
          text: "اللهم إني أعوذ بك من قلب لا يخشع، ومن دعاء لا يسمع.",
          source: "من دعاء النبي ﷺ — رواه مسلم"
        }],
        actions: ["heart-remedies.e268b5fb85", "heart-remedies.5e524012eb", "heart-remedies.baabe0e1a2", "heart-remedies.a11ed183c6", "heart-remedies.96820236bb", "heart-remedies.f5d207e230", "heart-remedies.35606c90a5", "heart-remedies.048039dbfe", "heart-remedies.4b63cf956f", "heart-remedies.1b277e2c94", "heart-remedies.4a8fe94a09", "heart-remedies.6f1f539c59"]
      }
    },
    e = "zad_heart_remedy_index_v62",
    o = (() => {
      try {
        const t = Zad.readJSON(e, {});
        return t && "object" == typeof t ? t : {}
      } catch (t) {
        return {}
      }
    })();

  function s() {
    const t = new Date;
    return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`
  }

  function r(t) {
    let e = 2166136261;
    for (const o of String(t)) e ^= o.charCodeAt(0), e = Math.imul(e, 16777619);
    return Math.abs(e >>> 0)
  }

  function c() {
    try {
      Zad.storage.setItem(e, JSON.stringify(o))
    } catch (t) {}
  }

  function u(e) {
    const o = t[e];
    if (!o) return [];
    const s = [];
    return o.verses.forEach((t, e) => {
      o.actions.forEach((r, c) => {
        const u = o.hadiths[(3 * e + c) % o.hadiths.length],
          i = o.duas[(e + 2 * c) % o.duas.length];
        s.push({
          icon: o.icon,
          get label() { return o.label; },
          title: t.title,
          verse: t.text,
          source: t.source,
          hadith: u.text,
          hadithSource: u.source,
          dua: i.text,
          duaSource: i.source,
          action: r
        })
      })
    }), s
  }
  const i = Object.fromEntries(Object.keys(t).map(t => [t, u(t)]));

  function x(t) {
    const e = i[t] || [];
    if (!e.length) return 0;
    const u = s();
    return o[t] && o[t].day === u || (o[t] = {
      day: u,
      index: r(t + "|" + u) % e.length
    }, c()), Number(o[t].index || 0) % e.length
  }

  function n(t) {
    return (i[t] || [])[x(t)] || null
  }

  function l() {
    const e = document.getElementById("heartMoodGrid");
    e && (e.innerHTML = Object.entries(t).map(([t, e]) => `<button id="heartMood-${t}" data-ui-click="heartChooseMood" data-ui-arg="${t}">${e.icon} ${e.label}</button>`).join(""))
  }

  let selectedMood=null;
  function a(t) {
    selectedMood=t;
    const e = n(t),
      o = document.getElementById("heartRemedyResult");
    if (!e || !o) return;
    const s = window.scrollX,
      r = window.scrollY;
    document.querySelectorAll("#heartMoodGrid button").forEach(t => t.classList.remove("active")), document.getElementById("heartMood-" + t)?.classList.add("active"), o.innerHTML = ("<h3>" + (e.icon) + " " + (e.label) + "</h3><div class=\"heartActionBox\"><b>" + ZadI18n.html("heart-remedies.bb16aada9b") + "</b><div class=\"verse\" data-layout=\"s5\">" + ZadI18n.source(e.verse) + "</div><div class=\"status\" data-layout=\"s14\">" + ZadI18n.source(e.source) + "</div></div><div class=\"heartActionBox\"><b>" + ZadI18n.html("heart-remedies.a5fd899a29") + "</b><br>" + ZadI18n.source(e.hadith) + "<div class=\"status\" data-layout=\"s12\">" + ZadI18n.source(e.hadithSource) + "</div></div><div class=\"heartActionBox\"><b>" + ZadI18n.html("heart-hadith.4927cd5a6c") + "</b><br>" + ZadI18n.source(e.dua) + "<div class=\"status\" data-layout=\"s12\">" + ZadI18n.source(e.duaSource) + "</div></div><div class=\"heartActionBox\"><b>" + ZadI18n.html("heart-hadith.dd6d1d1a82") + "</b><br>" + (ZadI18n.ui(e.action)) + "</div><div class=\"row\" data-layout=\"s13\"><button data-ui-click=\"heartAnotherRemedy\" data-ui-arg=\"" + (t) + "\">" + ZadI18n.html("heart-hadith.45ce0ac48f") + "</button><button class=\"secondary\" data-ui-click=\"heartCopyRemedy\" data-ui-arg=\"" + (t) + "\">" + ZadI18n.html("heart-hadith.8ce4f331de") + "</button></div>"), requestAnimationFrame(() => window.scrollTo({
      left: s,
      top: r,
      behavior: "auto"
    }))
  }

  function d(t) {
    const e = document.createElement("textarea");
    e.value = t, e.style.position = "fixed", e.style.opacity = "0", document.body.appendChild(e), e.select();
    try {
      document.execCommand("copy")
    } catch (t) {}
    e.remove()
  }
  window.heartChooseMood = function(t) {
    i[t] && a(t)
  }, window.heartAnotherRemedy = function(t) {
    (i[t] || []).length && (function(t, e) {
      const r = i[t] || [];
      r.length && (o[t] = {
        day: s(),
        index: (e % r.length + r.length) % r.length
      }, c())
    }(t, x(t) + 37), a(t))
  }, window.heartCopyRemedy = function(t) {
    const e = n(t);
    if (!e) return;
    const o = ZadI18n.t("heart-remedies.484470932d", {v0:(e.label),v1:(e.verse),v2:(e.source),v3:(e.hadith),v4:(e.hadithSource),v5:(e.dua),v6:(e.duaSource),v7:(ZadI18n.ui(e.action))});
    navigator.clipboard?.writeText ? navigator.clipboard.writeText(o).then(() => {
      "function" == typeof window.showHeartToast && window.showHeartToast(ZadI18n.t("heart-hadith.e348fc3738"))
    }).catch(() => d(o)) : d(o)
  };
  document.addEventListener('zad:language',()=>{l();if(selectedMood)a(selectedMood);});
  const h = window.heartShowPage;

  function m() {
    l(), document.documentElement.setAttribute("data-heart-remedy-count", "120"), document.documentElement.setAttribute("data-heart-remedy-categories", "9")
  }
  "function" == typeof h && (window.heartShowPage = function(t) {
    const e = h.apply(this, arguments);
    return "remedy" === t && requestAnimationFrame(l), e
  }), "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", m, {
    once: !0
  }) : m()
}()


;
! function() {
  "use strict";
  const t = t => document.getElementById(t),
    e = () => document.querySelector(".wrap"),
    n = "zad_points_v1",
    o = "zad_points_ledger_v1";

  function r() {
    const t = new Date,
      e = t => String(t).padStart(2, "0");
    return `${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}`
  }

  function i(t) {
    try {
      return Math.max(0, Number(Zad.storage.getItem(t) || 0) || 0)
    } catch (t) {
      return 0
    }
  }

  function a(t) {
    try {
      return ZadI18n.number(t)
    } catch (e) {
      return String(t)
    }
  }

  function d() {
    const e = i(n),
      o = Math.floor(e / 100) + 1;
    t("zadPointsValue") && (t("zadPointsValue").textContent = a(e)), t("zadPointsLevel") && (t("zadPointsLevel").textContent = ZadI18n.t("account-sync.4a756ec14d", {v0:(a(o))}))
  }

  function c(t) {
    "wird" === t ? window.zadEnsureWirdInit?.() : "zad" === t ? window.zadEnsureZadInit?.() : "heart" === t ? window.zadEnsureHeartInit?.() : "hadith" === t && window.zadEnsureHadithInit?.()
  }
  window.zadGetPoints = function() {
    return i(n)
  }, window.zadAddPoints = function(t, e) {
    if (!(t = Math.max(0, Number(t) || 0))) return !1;
    const r = function() {
      try {
        return Zad.readJSON(o, {}) || {}
      } catch (t) {
        return {}
      }
    }();
    if (e && r[e]) return !1;
    const a = i(n) + t;
    try {
      Zad.storage.setItem(n, String(a)), e && (r[e] = {
        points: t,
        at: (new Date).toISOString()
      }, Zad.storage.setItem(o, JSON.stringify(r)))
    } catch (t) {}
    return d(), !0
  }, window.showZadMainHub = function() {
    window.globalCloseSettings?.();
    const n = e();
    if (!n) return;
    n.classList.add("zadHubActive");
    const o = t("globalHomeToggle");
    o && (o.classList.add("active"), o.setAttribute("aria-current", "page")), Object.values({
      wird: t("wirdModule"),
      zad: t("zadModule"),
      heart: t("heartModule"),
      hadith: t("hadithModule")
    }).forEach(t => t?.classList.add("hidden"));
    const r = document.querySelector("nav.tabs");
    r && r.classList.add("hidden"), d(), window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto"
    })
  }, window.enterZadSection = function(n) {
    ["wird", "zad", "heart", "hadith"].includes(n) || (n = "wird"), c(n);
    const o = e();
    o && o.classList.remove("zadHubActive");
    const r = t("globalHomeToggle");
    r && (r.classList.remove("active"), r.removeAttribute("aria-current")), "function" == typeof window.switchMainApp && window.switchMainApp(n, !1), window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto"
    })
  };
  const s = window.switchMainApp;
  "function" == typeof s && (window.switchMainApp = function(n, o = !0) {
    c(n);
    const r = e();
    r && r.classList.remove("zadHubActive");
    const i = t("globalHomeToggle");
    return i && (i.classList.remove("active"), i.removeAttribute("aria-current")), s.apply(this, arguments)
  });
  const u = window.markDone,
    l = "zad_wird_daily_choice_v2";

  function w() {
    return `${String(window.__zadActiveUserId||"local")}:${r()}`
  }

  function g(e, n = !0) {
    const o = 2 === Number(e) ? 2 : 1 === Number(e) ? 1 : 0,
      r = t("zadWirdChoiceOne"),
      i = t("zadWirdChoiceTwo"),
      a = t("zadWirdChoiceStatus");
    if (r && (r.classList.toggle("zadWirdChoiceSelected", 1 === o), r.disabled = o > 0, r.setAttribute("aria-pressed", String(1 === o)), r.innerHTML = 1 === o ? ("" + ZadI18n.html("progress.e1a6387bc4") + " <strong>+" + ZadI18n.number(10) + "</strong>") : ("" + ZadI18n.html("progress.fc74b4526e") + " <strong>+" + ZadI18n.number(10) + "</strong>")), i && (i.classList.toggle("zadWirdChoiceSelected", 2 === o), i.disabled = o > 0, i.setAttribute("aria-pressed", String(2 === o)), i.innerHTML = 2 === o ? ("" + ZadI18n.html("progress.523ccfa527") + " <strong>+" + ZadI18n.number(20) + "</strong>") : ("" + ZadI18n.html("progress.83786764c4") + " <strong>+" + ZadI18n.number(20) + "</strong>")), a && (a.textContent = 1 === o ? ZadI18n.t("progress.22b5b9b9a8") : 2 === o ? ZadI18n.t("progress.ca1eec3854") : ZadI18n.t("progress.15fd0e89d1")), n) try {
      const t = Zad.readJSON(l, {}) || {},
        e = w();
      o ? t[e] = o : delete t[e], Zad.storage.setItem(l, JSON.stringify(t))
    } catch (t) {}
    return o
  }
  window.zadSetWirdChoiceFromServer = function(t) {
    return g(t, !0)
  }, "function" == typeof u && (window.markDone = function() {
    return u.apply(this, arguments)
  }), window.zadCompleteWirdForPoints = async function(t) {
    const e = 2 === Number(t) ? 2 : 1,
      n = window.zadClaimWirdChoiceServer,
      o = document.getElementById("zadWirdChoiceOne"),
      r = document.getElementById("zadWirdChoiceTwo"),
      i = document.getElementById("zadWirdChoiceStatus");
    if ("function" != typeof n) return i && (i.textContent = ZadI18n.t("progress.acb0c8e851")), !1;
    o && (o.disabled = !0), r && (r.disabled = !0), i && (i.textContent = ZadI18n.t("progress.f067b6fd66"));
    try {
      const t = Number(await n(e)),
        o = 2 === t ? 2 : 1 === t ? 1 : 0;
      if (!o) throw new Error("wird_choice_not_confirmed");
      return g(o), o === e && "function" == typeof u && u.call(window), o === e
    } catch (t) {
      return g(0), i && (i.textContent = ZadI18n.t("progress.324acf2aef")), !1
    }
  };
  const h = "zad_azkar_points_done_v1";
  window.zadWasAzkarClaimed = function(t) {
    try {
      return !0 === Zad.readJSON(h, {})?.[`${String(t)}:${r()}`]
    } catch (t) {
      return !1
    }
  }, window.zadClaimAzkarPoints = function(t, e) {
    if ("morning" !== t && "evening" !== t) return !1;
    const n = `azkar-${t}:${r()}`,
      o = window.zadAddPoints?.(10, n);
    if (o) {
      try {
        const e = Zad.readJSON(h, {}) || {};
        e[`${t}:${r()}`] = !0, Zad.storage.setItem(h, JSON.stringify(e))
      } catch (t) {}
      e && (e.innerHTML = ("" + ZadI18n.html("progress.31ba5e00fd",{v0:("morning"===t?ZadI18n.t("heart-hadith.e40f0fc849"):ZadI18n.t("heart-hadith.0e2e265a8e"))}) + " <strong>+" + ZadI18n.number(10) + "</strong>"))
    }
    return !!o
  };
  document.addEventListener('zad:language',f);
  const m = window.heartCompleteDaily;

  function f() {
    d(), g(function() {
      try {
        const t = Zad.readJSON(l, {}) || {};
        return 2 === Number(t[w()]) ? 2 : 1 === Number(t[w()]) ? 1 : 0
      } catch (t) {
        return 0
      }
    }(), !1)
  }
  "function" == typeof m && (window.heartCompleteDaily = function() {
    const t = m.apply(this, arguments);
    return window.zadAddPoints?.(10, `heart-daily:${r()}`), t
  }), "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", f, {
    once: !0
  }) : f()
}()


;
! function() {
  "use strict";
  const t = t => document.getElementById(t),
    e = "zad_points_visit_days_v1";

  function n(t) {
    try {
      return ZadI18n.number(t)
    } catch (e) {
      return String(t)
    }
  }

  function a(t = new Date) {
    const e = t => String(t).padStart(2, "0");
    return `${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}`
  }

  function o() {
    const t = function(t, e) {
      try {
        return JSON.parse(Zad.storage.getItem(t) || "") || e
      } catch (t) {
        return e
      }
    }(e, []);
    return Array.isArray(t) ? Array.from(new Set(t)).sort() : []
  }

  function d() {
    const t = new Set(o());
    let e = 0,
      n = new Date;
    for (n.setHours(0, 0, 0, 0), t.has(a(n)) || n.setDate(n.getDate() - 1); t.has(a(n));) e++, n.setDate(n.getDate() - 1);
    return e
  }
  const i = [{
    min: 0,
    key: "seed",
    get title() { return ZadI18n.t("progress-display.cadd59f989"); },
    icon: "",
    get reward() { return ZadI18n.t("progress-display.b36b8f7239"); },
    rewardIcon: "",
    get rewardText() { return ZadI18n.t("progress-display.bd3d46f080"); }
  }, {
    min: 100,
    key: "leaf",
    get title() { return ZadI18n.t("progress-display.3a7baec449"); },
    icon: "",
    get reward() { return ZadI18n.t("progress-display.ce278c5982"); },
    rewardIcon: "",
    get rewardText() { return ZadI18n.t("progress-display.5366f56c37"); }
  }, {
    min: 300,
    key: "himma",
    get title() { return ZadI18n.t("progress-display.ccabe795d2"); },
    icon: "",
    get reward() { return ZadI18n.t("progress-display.3237579923"); },
    rewardIcon: "",
    get rewardText() { return ZadI18n.t("progress-display.6119e2e03a"); }
  }, {
    min: 700,
    key: "compass",
    get title() { return ZadI18n.t("progress-display.32bf739245"); },
    icon: "",
    get reward() { return ZadI18n.t("progress-display.0a4d628aec"); },
    rewardIcon: "",
    get rewardText() { return ZadI18n.t("progress-display.b895f12207"); }
  }, {
    min: 1500,
    key: "companion",
    get title() { return ZadI18n.t("progress-display.8f62bd8afc"); },
    icon: "",
    get reward() { return ZadI18n.t("progress-display.e2eccb5b91"); },
    rewardIcon: "",
    get rewardText() { return ZadI18n.t("progress-display.db3ce43929"); }
  }, {
    min: 3e3,
    key: "carrier",
    get title() { return ZadI18n.t("progress-display.402c28a4d5"); },
    icon: "",
    get reward() { return ZadI18n.t("progress-display.8fe6e850f5"); },
    rewardIcon: "",
    get rewardText() { return ZadI18n.t("progress-display.f77ccf86f2"); }
  }, {
    min: 5e3,
    key: "star",
    get title() { return ZadI18n.t("progress-display.23fe1e92cf"); },
    icon: "",
    get reward() { return ZadI18n.t("progress-display.423494efdf"); },
    rewardIcon: "",
    get rewardText() { return ZadI18n.t("progress-display.09e6a7ea20"); }
  }];

  function r() {
    const e = Math.max(0, Number(Zad.storage.getItem("zad_points_v1") || 0) || 0),
      a = Math.floor(e / 100) + 1,
      o = e % 100,
      r = d(),
      s = function(t) {
        let e = i[0];
        for (const n of i) {
          if (!(t >= n.min)) break;
          e = n
        }
        return e
      }(e),
      c = function(t, e) {
        let n = i.filter(e => e.min > 0 && t >= e.min).length;
        return e >= 7 && n++, e >= 30 && n++, n
      }(e, r);
    ["zadPointsValue", "zadPointsChipValue", "zadPointsPanelValue"].forEach(a => {
      t(a) && (t(a).textContent = n(e))
    }), t("zadPointsLevel") && (t("zadPointsLevel").textContent = ZadI18n.t("account-sync.4a756ec14d", {v0:(n(a))})), t("zadPointsLevelLabel") && (t("zadPointsLevelLabel").innerHTML = ("<span class=\"zadLevelWord\">" + ZadI18n.html("progress-display.961a0a03b9") + "</span><b class=\"zadLevelNumber\">" + (n(a)) + "</b>")), t("zadPointsProgressText") && (t("zadPointsProgressText").textContent = `${n(o)} / ١٠٠`), t("zadPointsProgressBar") && (t("zadPointsProgressBar").style.width = `${o}%`), t("zadPointsStreak") && (t("zadPointsStreak").textContent = n(r)), t("zadPointsBadges") && (t("zadPointsBadges").textContent = n(c)), t("zadPointsRankTitle") && (t("zadPointsRankTitle").textContent = s.title), t("zadPointsRankIcon") && (t("zadPointsRankIcon").textContent = s.icon), document.body.dataset.zadRank = s.key, t("zadRankRewardIcon") && (t("zadRankRewardIcon").textContent = s.rewardIcon || s.icon), t("zadRankRewardTitle") && (t("zadRankRewardTitle").textContent = s.reward), t("zadRankRewardText") && (t("zadRankRewardText").textContent = s.rewardText);
    const l = t("zadPointsPanel");
    l && !l.classList.contains("hidden") && function(e, a) {
      const o = t("zadRankRoad");
      if (!o) return;
      o.innerHTML = i.map(t => {
        const o = e >= t.min,
          d = t.key === a.key,
          i = d ? ZadI18n.t("progress-display.e59778e701") : o ? ZadI18n.t("progress-display.46ea59915e") : ZadI18n.t("account-sync.801445e790", {v0:(n(t.min))});
        return `<div class="zadRankStep ${o?"unlocked":""} ${d?"current":""}"><span class="zadRankStepIcon">${t.icon}</span><div class="zadRankStepCopy"><strong>${t.title}</strong><small>${t.reward} — ${t.rewardText}</small></div><span class="zadRankStepState">${i}</span></div>`
      }).join("");
      const d = i.findIndex(t => t.key === a.key);
      t("zadRankRoadCounter") && (t("zadRankRoadCounter").textContent = `${n(d+1)} / ${n(i.length)}`)
    }(e, s);
    const z = i.find(t => t.min > e);
    t("zadPointsNextText") && (t("zadPointsNextText").textContent = z ? ZadI18n.t("progress-display.bd4d06027a", {v0:(n(z.min-e)),v1:(z.title),v2:(z.reward)}) : ZadI18n.t("progress-display.989a415601"))
  }
  window.zadRefreshPoints = r, window.zadTogglePointsPanel = function(e) {
    e && e.stopPropagation();
    const n = t("zadPointsPanel"),
      a = t("zadPointsChip"),
      o = function() {
        let e = t("zadPointsBackdrop");
        return e || (e = document.createElement("div"), e.id = "zadPointsBackdrop", e.className = "zadPointsBackdrop hidden", e.addEventListener("click", () => window.zadClosePointsPanel?.()), document.body.appendChild(e)), e
      }();
    if (!n || !a) return;
    const d = n.classList.contains("hidden");
    n.classList.toggle("hidden", !d), o.classList.toggle("hidden", !d), document.body.classList.toggle("zadPointsOpen", d), a.setAttribute("aria-expanded", String(d)), r()
  }, window.zadClosePointsPanel = function() {
    const e = t("zadPointsPanel"),
      n = t("zadPointsChip"),
      a = t("zadPointsBackdrop");
    e?.classList.add("hidden"), a?.classList.add("hidden"), document.body.classList.remove("zadPointsOpen"), n?.setAttribute("aria-expanded", "false")
  }, document.addEventListener("click", t => {
    t.target.closest("#zadPointsPanel") || t.target.closest("#zadPointsChip") || window.zadClosePointsPanel?.()
  });
  document.addEventListener('zad:language',r);
  const s = window.zadAddPoints;

  function c() {
    ! function() {
      const t = a(),
        n = o();
      n.includes(t) || (n.push(t), n.sort(), function(t, e) {
        try {
          Zad.storage.setItem(t, JSON.stringify(e))
        } catch (t) {}
      }(e, n.slice(-400))), r()
    }()
  }
  window.zadAddPoints = function(t, e) {
    const n = "function" == typeof s && s.apply(this, arguments);
    return n && r(), n
  }, "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", c, {
    once: !0
  }) : c()
}()


;
! function() {
  "use strict";
  let t = null;
  const e = t => document.getElementById(t);

  function n(t = "", n = "") {
    const a = e("zadAuthMessage");
    a && (a.textContent = t, a.className = "zadAuthMessage" + (n ? " " + n : ""))
  }

  function a(t, n = !1) {
    const a = e("zadAuthStatus");
    a && (a.querySelector("span").textContent = t, a.classList.toggle("ready", n))
  }

  function s(t) {
    const n = e("zadMyPanelToggle"),
      a = e("zadAuthGuest"),
      s = e("zadAuthLogged");
    t ? (n?.classList.add("online"), a?.classList.add("hidden"), s?.classList.add("show"), e("zadAuthUserName") && (e("zadAuthUserName").textContent = t.user_metadata?.username || t.user_metadata?.display_name || ZadI18n.t("access.58fffe6bec"))) : (n?.classList.remove("online"), a?.classList.remove("hidden"), s?.classList.remove("show"), e("zadAuthUserName") && (e("zadAuthUserName").textContent = "—"))
  }
  async function o() {
    try {
      if (!window.supabase || "function" != typeof window.supabase.createClient) return void a(ZadI18n.t("account.5e33f9a8c9"), !1);
      t = window.supabase.createClient("https://bzrhrvgddtnhctcdlgmy.supabase.co", "sb_publishable_HzCPiZYRuFb3hm_duGCHVA_J020y2YL", {
        global: {
          fetch: Zad.fetch
        },
        auth: {
          storage: Zad.storage,
          persistSession: !0,
          autoRefreshToken: !0,
          detectSessionInUrl: !0
        }
      }), window.zadSupabase = t;
      const {
        data: e,
        error: n
      } = await t.auth.getSession();
      if (n) throw n;
      s(e?.session?.user || null), a(ZadI18n.t("account-panel.bc812898d7"), !0), t.auth.onAuthStateChange(function(t, e) {
        s(e?.user || null)
      })
    } catch (t) {
      console.error("Zad Supabase init error:", t), a(ZadI18n.t("account.7e1cb851f3"), !1)
    }
  }
  window.zadOpenAuth = function() {
    const t = e("zadAuthOverlay");
    t && (t.classList.add("open"), t.setAttribute("aria-hidden", "false"), document.documentElement.style.overflow = "hidden", n(""))
  }, window.zadCloseAuth = function() {
    const t = e("zadAuthOverlay");
    t && (t.classList.remove("open"), t.setAttribute("aria-hidden", "true"), document.documentElement.style.overflow = "")
  }, window.zadAuthSignIn = function() {
    return window.zadAuthSubmit?.()
  }, window.zadAuthSignUp = function() {
    window.zadSetAuthMode?.("signup", !1)
  }, window.zadAuthSignOut = async function() {
    if (!t) return;
    n(ZadI18n.t("account-panel.36cedaea09"));
    const {
      error: e
    } = await t.auth.signOut({
      scope: "local"
    });
    if (e) return n(Zad.errorText(e), "bad");
    s(null), n(ZadI18n.t("account-panel.95e69d3acc"), "ok")
  }, document.addEventListener("keydown", function(t) {
    "Escape" === t.key && e("zadAuthOverlay")?.classList.contains("open") && window.zadCloseAuth()
  }), "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", o, {
    once: !0
  }) : o()
}()


;
! function() {
  "use strict";
  const t = t => document.getElementById(t),
    e = t => {
      try {
        return ZadI18n.number(t)
      } catch (e) {
        return String(t)
      }
    };

  function a(e) {
    try {
      window.zadClosePointsPanel?.()
    } catch (t) {}
    try {
      window.globalCloseSettings?.()
    } catch (t) {}
    try {
      window.zadCloseAuth?.()
    } catch (t) {}
    for (const a of ["zadLeaderboardOverlay", "zadStatsOverlay"]) a !== e && (t(a)?.classList.remove("open"), t(a)?.setAttribute("aria-hidden", "true"));
    const a = t(e);
    a && (a.classList.add("open"), a.setAttribute("aria-hidden", "false"), a.scrollTop = 0, document.documentElement.style.overflow = "hidden")
  }

  function n(e) {
    const a = t(e);
    a && (a.classList.remove("open"), a.setAttribute("aria-hidden", "true"), document.documentElement.style.overflow = "")
  }
  window.zadOpenLeaderboard = () => a("zadLeaderboardOverlay"), window.zadCloseLeaderboard = () => n("zadLeaderboardOverlay"), window.zadOpenStats = () => {
    (function() {
      const a = Math.max(0, Number(Zad.storage.getItem("zad_points_v1") || 0) || 0),
        n = Math.floor(a / 100) + 1,
        o = function() {
          let t = [];
          try {
            t = Zad.readJSON("zad_points_visit_days_v1", []) || []
          } catch (t) {}
          const e = new Set(Array.isArray(t) ? t : []),
            a = t => `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`;
          let n = 0,
            o = new Date;
          for (o.setHours(0, 0, 0, 0), e.has(a(o)) || o.setDate(o.getDate() - 1); e.has(a(o));) n++, o.setDate(o.getDate() - 1);
          return n
        }(),
        d = function(t, e) {
          let a = 0;
          return t >= 100 && a++, t >= 300 && a++, t >= 700 && a++, t >= 1500 && a++, t >= 3e3 && a++, t >= 5e3 && a++, e >= 7 && a++, e >= 30 && a++, a
        }(a, o);
      t("zadStatsPoints") && (t("zadStatsPoints").textContent = e(a)), t("zadStatsLevel") && (t("zadStatsLevel").textContent = e(n)), t("zadStatsStreak") && (t("zadStatsStreak").textContent = e(o) + ZadI18n.t("account-panel.a5d6bac583")), t("zadStatsBadges") && (t("zadStatsBadges").textContent = e(d))
    })(), a("zadStatsOverlay")
  }, window.zadCloseStats = () => n("zadStatsOverlay"), document.addEventListener("keydown", e => {
    "Escape" === e.key && (t("zadLeaderboardOverlay")?.classList.contains("open") && window.zadCloseLeaderboard(), t("zadStatsOverlay")?.classList.contains("open") && window.zadCloseStats())
  })
}()


;
! function() {
  "use strict";
  const e = e => document.getElementById(e);
  let t = null,
    a = null,
    n = "home";

  function d(e) {
    try {
      return ZadI18n.number(e)
    } catch (t) {
      return String(e)
    }
  }

  function o() {
    const t = Math.max(0, Number(Zad.storage.getItem("zad_points_v1") || 0) || 0),
      a = Math.floor(t / 100) + 1,
      n = function() {
        let e = [];
        try {
          e = Zad.readJSON("zad_points_visit_days_v1", []) || []
        } catch (e) {}
        const t = new Set(Array.isArray(e) ? e : []),
          a = e => `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`;
        let n = 0,
          d = new Date;
        for (d.setHours(0, 0, 0, 0), t.has(a(d)) || d.setDate(d.getDate() - 1); t.has(a(d));) n++, d.setDate(d.getDate() - 1);
        return n
      }(),
      o = function(e, t) {
        let a = 0;
        return e >= 100 && a++, e >= 300 && a++, e >= 700 && a++, e >= 1500 && a++, e >= 3e3 && a++, e >= 5e3 && a++, t >= 7 && a++, t >= 30 && a++, a
      }(t, n);
    e("zadPanelStatsPoints") && (e("zadPanelStatsPoints").textContent = d(t)), e("zadPanelStatsLevel") && (e("zadPanelStatsLevel").textContent = d(a)), e("zadPanelStatsStreak") && (e("zadPanelStatsStreak").textContent = d(n) + ZadI18n.t("account-panel.a5d6bac583")), e("zadPanelStatsBadges") && (e("zadPanelStatsBadges").textContent = d(o))
  }

  function l(t = "", a = "") {
    const n = e("zadPanelAuthMessage");
    n && (n.textContent = t, n.className = "zadPanelAuthMessage" + (a ? " " + a : ""))
  }

  let lastConnectionStatus=null;
  function s(t, a = !1) {
    lastConnectionStatus={key:Object.keys(ZadI18nCatalog).find(k=>ZadI18nCatalog[k][ZadI18n.locale]===t),ready:a};
    const n = e("zadPanelAuthStatus");
    n && (n.querySelector("span").textContent = t, n.classList.toggle("ready", a))
  }

  function i() {
    e("zadPanelLoggedChoice")?.classList.remove("hidden"), e("zadPanelAccountSettingsScreen")?.classList.add("hidden"), "auth" === n && (e("zadMyPanelHeadSmall") && (e("zadMyPanelHeadSmall").textContent = ZadI18n.t("settings.66dcee1f46")), e("zadMyPanelHeadTitle") && (e("zadMyPanelHeadTitle").textContent = ZadI18n.t("account-panel.3f3089b756")))
  }

  function c(t) {
    const n = e("zadMyPanelToggle"),
      d = Boolean(a);
    a = t || null, t ? (n?.classList.add("online"), e("zadPanelGuest")?.classList.add("hidden"), e("zadPanelLogged")?.classList.remove("hidden"), d || i(), e("zadPanelUserName") && (e("zadPanelUserName").textContent = t.user_metadata?.username || t.user_metadata?.display_name || ZadI18n.t("access.58fffe6bec"))) : (n?.classList.remove("online"), e("zadPanelGuest")?.classList.remove("hidden"), e("zadPanelLogged")?.classList.add("hidden"), e("zadPanelAccountSettingsScreen")?.classList.add("hidden"), window.zadShowAuthScreen?.("choice", !0), e("zadPanelUserName") && (e("zadPanelUserName").textContent = "—"))
  }
  document.addEventListener('zad:language',()=>{if(lastConnectionStatus?.key)s(ZadI18n.t(lastConnectionStatus.key),lastConnectionStatus.ready);if(e('zadMyPanelOverlay')?.classList.contains('open'))window.zadMyPanelShow(n);});
  async function r() {
    try {
      if (t = window.zadSupabase || null, !t || !t.auth) return void s(ZadI18n.t("account-panel.7336ac1ffd"), !1);
      const {
        data: e,
        error: a
      } = await t.auth.getSession();
      if (a) throw a;
      c(e?.session?.user || null), s(ZadI18n.t("account-panel.bc812898d7"), !0), t.auth.onAuthStateChange(function(e, t) {
        c(t?.user || null)
      })
    } catch (e) {
      console.error("panel auth init error", e), s(ZadI18n.t("account-panel.87d66a6fbc"), !1)
    }
  }
  window.zadToggleMyPanel = function(t) {
    t?.stopPropagation?.();
    const a = e("zadMyPanelOverlay");
    a && (a.classList.add("open"), a.setAttribute("aria-hidden", "false"), document.documentElement.style.overflow = "hidden", window.zadMyPanelShow("home"))
  }, window.zadCloseMyPanelPage = function() {
    const t = e("zadMyPanelOverlay");
    t && (t.classList.remove("open"), t.setAttribute("aria-hidden", "true"), document.documentElement.style.overflow = "", window.zadMyPanelShow("home"))
  }, window.zadMyPanelShow = function(t) {
    const d = {
        home: e("zadMyPanelViewHome"),
        auth: e("zadMyPanelViewAuth"),
        leaderboard: e("zadMyPanelViewLeaderboard"),
        stats: e("zadMyPanelViewStats")
      },
      l = Object.prototype.hasOwnProperty.call(d, t) ? t : "home";
    n = l, Object.values(d).forEach(e => e?.classList.add("hidden"));
    const s = {
      home: [ZadI18n.t("account-panel.4d582e9ec6"), ZadI18n.t("account-panel.b7a28bfccf")],
      auth: [ZadI18n.t("settings.66dcee1f46"), ZadI18n.t("account-panel.3f3089b756")],
      leaderboard: [ZadI18n.t("account-panel.420ad59fd5"), ZadI18n.t("account-panel.96ba5e8c4c")],
      stats: [ZadI18n.t("account-panel.628efd7434"), ZadI18n.t("account-panel.b618dd87ad")]
    };
    d[l]?.classList.remove("hidden"), e("zadMyPanelHeadSmall").textContent = s[l][0], e("zadMyPanelHeadTitle").textContent = s[l][1], e("zadMyPanelBackBtn").classList.toggle("hidden", "home" === l), "auth" === l && (window.zadShowAuthScreen?.("choice", !0), a && i()), "stats" === l && o()
  }, window.zadMyPanelGoBack = function() {
    if ("auth" === n) {
      const t = e("zadPanelAccountSettingsScreen");
      if (t && !t.classList.contains("hidden")) return i(), void l("");
      const n = e("zadPanelAuthChoice");
      if (!a && n?.classList.contains("hidden")) return window.zadShowAuthScreen?.("choice", !0), l(""), e("zadMyPanelHeadSmall") && (e("zadMyPanelHeadSmall").textContent = ZadI18n.t("settings.66dcee1f46")), void(e("zadMyPanelHeadTitle") && (e("zadMyPanelHeadTitle").textContent = ZadI18n.t("account-panel.3f3089b756")))
    }
    window.zadMyPanelShow("home")
  }, window.zadOpenPanelAccountSettings = function() {
    a ? (e("zadPanelLoggedChoice")?.classList.add("hidden"), e("zadPanelAccountSettingsScreen")?.classList.remove("hidden"), e("zadMyPanelHeadSmall") && (e("zadMyPanelHeadSmall").textContent = ZadI18n.t("settings.66dcee1f46")), e("zadMyPanelHeadTitle") && (e("zadMyPanelHeadTitle").textContent = ZadI18n.t("account-panel.2fc160909f")), e("zadMyPanelBackBtn")?.classList.remove("hidden"), l("")) : l(ZadI18n.t("account-panel.1085a43fd2"), "bad")
  }, window.zadPanelSignIn = function() {
    return window.zadPanelAuthSubmit?.()
  }, window.zadPanelSignUp = function() {
    window.zadSetAuthMode?.("signup", !0)
  }, window.zadPanelSignOut = async function() {
    if (!t || !t.auth) return;
    l(ZadI18n.t("account-panel.36cedaea09"));
    const {
      error: e
    } = await t.auth.signOut({
      scope: "local"
    });
    if (e) return l(Zad.errorText(e), "bad");
    c(null), l(ZadI18n.t("account-panel.95e69d3acc"), "ok")
  }, document.addEventListener("keydown", function(t) {
    "Escape" === t.key && e("zadMyPanelOverlay")?.classList.contains("open") && window.zadCloseMyPanelPage()
  }), "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", r, {
    once: !0
  }) : r()
}()


;
! function() {
  "use strict";
  const t = t => document.getElementById(t),
    e = "zad_points_v1",
    n = "function" == typeof window.zadAddPoints ? window.zadAddPoints.bind(window) : null,
    a = "function" == typeof window.zadRefreshPoints ? window.zadRefreshPoints.bind(window) : null,
    r = "function" == typeof window.zadGetPoints ? window.zadGetPoints.bind(window) : null,
    o = "function" == typeof window.zadMyPanelShow ? window.zadMyPanelShow.bind(window) : null,
    i = "function" == typeof window.zadOpenLeaderboard ? window.zadOpenLeaderboard.bind(window) : null,
    s = "function" == typeof window.zadOpenStats ? window.zadOpenStats.bind(window) : null,
    d = "function" == typeof window.showZadMainHub ? window.showZadMainHub.bind(window) : null;
  let c = null,
    l = null,
    u = "",
    m = !1,
    _ = null,
    w = [],
    f = Promise.resolve(),
    y = [],
    h = "points",
    p = !1,
    z = "",
    S = null;
  const v = t => {
      try {
        return ZadI18n.number(t)
      } catch (e) {
        return String(t)
      }
    },
    b = t => Math.max(0, Number(t) || 0);

  function g(t, e) {
    const n = String(e || "");
    return n.startsWith("wird-done:") ? n.endsWith(":2") ? "daily_wird_2" : "daily_wird_1" : n.startsWith("heart-daily:") ? "daily_zad" : n.startsWith("azkar-morning:") ? "daily_azkar_morning" : n.startsWith("azkar-evening:") ? "daily_azkar_evening" : ""
  }

  function P(t, e = 12e3) {
    return Promise.race([t, new Promise((t, n) => setTimeout(() => n(new Error("request_timeout")), e))])
  }

  function L(t) {
    return {
      total_points: b(t?.total_points),
      level: Math.max(1, Number(t?.level) || 1),
      current_streak: b(t?.current_streak),
      lifetime_points: b(t?.lifetime_points),
      best_streak: b(t?.best_streak),
      season_activity: b(t?.season_activity),
      season_number: Math.max(1, Number(t?.season_number) || 1),
      season_starts_on: String(t?.season_starts_on || t?.starts_on || ""),
      season_ends_on: String(t?.season_ends_on || t?.ends_on || "")
    }
  }

  function C(t) {
    const e = String(t || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    return e ? new Date(Number(e[1]), Number(e[2]) - 1, Number(e[3]), 12, 0, 0, 0) : null
  }

  function E() {
    O().forEach(t => {
      if (t.querySelector(".zadSeasonBanner")) return;
      const e = document.createElement("div");
      e.className = "zadSeasonBanner", e.innerHTML = ("<div><small>" + ZadI18n.html("account-sync.34979d28c3") + "</small><strong>" + ZadI18n.html("account-sync.a5ec04652a") + "</strong></div><span>" + ZadI18n.html("account-sync.a3e7d85b06") + "</span>");
      const n = t.querySelector(".zadLeaderboardTabs");
      n?.parentNode ? n.parentNode.insertBefore(e, n) : t.prepend(e)
    });
    const e = t("zadPointsPanel");
    if (e && !e.querySelector(".zadSeasonMini")) {
      const t = document.createElement("div");
      t.className = "zadSeasonMini", t.innerHTML = ("<b>" + ZadI18n.html("account-sync.34979d28c3") + "</b><span>" + ZadI18n.html("account-sync.f2ea1311fb") + "</span>");
      const n = e.querySelector(".zadPointsPanelHead");
      n ? n.insertAdjacentElement("afterend", t) : e.prepend(t)
    }
  }

  function k(t) {
    if (!t) return;
    S = {
      season_number: Math.max(1, Number(t.season_number) || 1),
      season_starts_on: String(t.season_starts_on || t.starts_on || ""),
      season_ends_on: String(t.season_ends_on || t.ends_on || "")
    }, E();
    const e = function(t) {
        const e = C(t);
        if (!e) return "—";
        try {
          return new Intl.DateTimeFormat(ZadI18n.locale, {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
          }).format(e)
        } catch (e) {
          return String(t || "—")
        }
      }(S.season_ends_on),
      n = function(t) {
        const e = C(t?.season_ends_on || t?.ends_on);
        if (!e) return 0;
        const n = new Date,
          a = new Date(n.getFullYear(), n.getMonth(), n.getDate(), 12, 0, 0, 0);
        return Math.max(0, Math.ceil((e - a) / 864e5))
      }(S);
    document.querySelectorAll(".zadSeasonBanner").forEach(t => {
      const a = t.querySelector("small"),
        r = t.querySelector("strong"),
        o = t.querySelector("span");
      a && (a.textContent = ZadI18n.t("account-sync.31ce8a451b", {v0:(v(S.season_number))})), r && (r.textContent = ZadI18n.t("account-sync.b82cbce1ff", {v0:(e)})), o && (o.textContent = 0 === n ? ZadI18n.t("account-sync.5059e32976") : ZadI18n.t("account-sync.37aaeb4f01", {v0:(v(n))}))
    }), document.querySelectorAll(".zadSeasonMini").forEach(t => {
      const n = t.querySelector("b"),
        a = t.querySelector("span");
      n && (n.textContent = ZadI18n.t("account-sync.31ce8a451b", {v0:(v(S.season_number))})), a && (a.textContent = ZadI18n.t("account-sync.c93c449f76", {v0:(e)}))
    })
  }

  function M(e, n) {
    const a = t(e);
    a && (a.textContent = n)
  }

  function N() {
    if (!l || !_) return;
    const n = _.total_points,
      r = _.level,
      o = _.current_streak,
      i = _.lifetime_points,
      s = ((t, e) => {
        let n = 0;
        return [100, 300, 700, 1500, 3e3, 5e3].forEach(e => {
          t >= e && n++
        }), e >= 7 && n++, e >= 30 && n++, n
      })(i, _.best_streak);
    if (a) {
      let t = null,
        n = !1;
      try {
        t = Zad.storage.getItem(e), n = null !== t, Zad.storage.setItem(e, String(i)), a()
      } catch (t) {} finally {
        try {
          n ? Zad.storage.setItem(e, t) : Zad.storage.removeItem(e)
        } catch (t) {}
      }
    } ["zadPointsValue", "zadPointsChipValue", "zadPointsPanelValue", "zadStatsPoints", "zadPanelStatsPoints"].forEach(t => M(t, v(n))), M("zadPointsLevel", ZadI18n.t("account-sync.4a756ec14d", {v0:(v(r))})), M("zadStatsLevel", v(r)), M("zadPanelStatsLevel", v(r));
    const d = n % 100,
      c = t("zadPointsLevelLabel");
    if (c) {
      c.replaceChildren();
      const t = document.createElement("span");
      t.className = "zadLevelWord", t.textContent = ZadI18n.t("account-sync.de249f953b");
      const e = document.createElement("b");
      e.className = "zadLevelNumber", e.textContent = v(r), c.append(t, e)
    }
    M("zadPointsProgressText", `${v(d)} / ${v(100)}`), t("zadPointsProgressBar") && (t("zadPointsProgressBar").style.width = `${d}%`), M("zadPointsStreak", v(o)), M("zadStatsStreak", ZadI18n.t("account-sync.38356da9c1", {v0:(v(o))})), M("zadPanelStatsStreak", ZadI18n.t("account-sync.38356da9c1", {v0:(v(o))})), M("zadPointsBadges", v(s)), M("zadStatsBadges", v(s)), M("zadPanelStatsBadges", v(s)), k(_), document.documentElement.dataset.zadPointsSource = "account"
  }

  function x() {
    _ = null, delete document.documentElement.dataset.zadPointsSource;
    try {
      a?.()
    } catch (t) {}
  }
  async function $() {
    if (!c || !l) return null;
    const t = l.id,
      {
        data: e,
        error: n
      } = await P(c.rpc("zad_get_my_season_stats"));
    if (n) throw n;
    if (!l || l.id !== t) return null;
    const a = Array.isArray(e) ? e[0] : e;
    return _ = L(a || {}), N(), _
  }
  async function q() {
    if (!c || !l) return 0;
    const {
      data: t,
      error: e
    } = await P(c.rpc("zad_get_today_wird_choice"));
    if (e) throw e;
    const n = Array.isArray(t) ? t[0] : t,
      a = Number(n && "object" == typeof n ? n.choice_amount ?? n.zad_get_today_wird_choice ?? 0 : n || 0),
      r = 2 === a ? 2 : 1 === a ? 1 : 0;
    return window.zadSetWirdChoiceFromServer?.(r), r
  }

  function A(t) {
    if (!t || "server_bonus" === t) return f;
    const e = l?.id || "";
    return f = f.then(async () => {
      if (!c || !l || l.id !== e) return;
      const {
        data: n,
        error: a
      } = await P(c.rpc("zad_claim_event", {
        p_event_type: t
      }));
      if (a) throw a;
      if (!l || l.id !== e) return;
      const r = Array.isArray(n) ? n[0] : n;
      r ? (_ = L(r), N()) : await $(), t.startsWith("daily_wird") && await q(), Z() && W(!0)
    }).catch(t => {
      console.error("Zad secure points error:", t), $().catch(() => {}), q().catch(() => {})
    }), f
  }

  function B() {
    w.splice(0).forEach(t => {
      try {
        n?.(...t)
      } catch (t) {}
    }), x()
  }

  function O() {
    return [t("zadMyPanelViewLeaderboard"), t("zadLeaderboardOverlay")].filter(Boolean)
  }

  function T(t) {
    const e = t.querySelector(".zadLeaderboardTabs");
    e && !e.classList.contains("zadLiveTabs") && (e.classList.add("zadLiveTabs"), e.replaceChildren(), [
      ["points", ZadI18n.t("account-sync.88cb104fda")],
      ["streak", ZadI18n.t("account-sync.84dfdfff5d")],
      ["activity", ZadI18n.t("account-sync.511d73730f")]
    ].forEach(([t, n]) => {
      const a = document.createElement("button");
      a.type = "button", a.dataset.boardMode = t, a.textContent = n, a.addEventListener("click", () => {
        h = t, H()
      }), e.appendChild(a)
    }));
    const n = t.querySelector(".zadComingCard");
    n && n.classList.add("zadLiveLeaderboardHost"), E(), S && k(S)
  }

  function H() {
    O().forEach(t => {
      T(t), t.querySelectorAll("[data-board-mode]").forEach(t => {
          t.classList.toggle("active", t.dataset.boardMode === h)
        }),
        function(t) {
          if (!t) return;
          if (t.replaceChildren(), p) {
            const e = document.createElement("div");
            return e.className = "zadLiveBoardStatus", e.textContent = ZadI18n.t("account-sync.82c001950e"), void t.appendChild(e)
          }
          if (z) {
            const e = document.createElement("div");
            return e.className = "zadLiveBoardStatus", e.textContent = ZadI18n.t("account-sync.1129d3ba46"), void t.appendChild(e)
          }
          const e = function() {
            const t = y.slice();
            return "streak" === h ? t.sort((t, e) => e.current_streak - t.current_streak || e.total_points - t.total_points) : "activity" === h ? t.sort((t, e) => e.season_activity - t.season_activity || e.total_points - t.total_points || e.current_streak - t.current_streak) : t.sort((t, e) => e.total_points - t.total_points || e.current_streak - t.current_streak), t
          }();
          if (!e.length) {
            const e = document.createElement("div");
            return e.className = "zadLiveBoardStatus", e.textContent = ZadI18n.t("account-sync.ea9006c52a"), void t.appendChild(e)
          }
          const n = document.createElement("div");
          n.className = "zadLiveBoardList", e.forEach((t, e) => {
            const a = document.createElement("div");
            a.className = "zadLiveBoardRow", l && t.display_name && (l.user_metadata?.display_name || "").trim() === t.display_name.trim() && a.classList.add("isMe");
            const r = document.createElement("div");
            r.className = "zadLiveBoardRank", r.textContent = v(e + 1);
            const o = document.createElement("div");
            o.className = "zadLiveBoardPerson";
            const i = document.createElement("strong");
            i.textContent = t.display_name || ZadI18n.t("access.58fffe6bec");
            const s = document.createElement("small");
            s.textContent = ZadI18n.t("account-sync.e38a7755d4", {v0:(v(t.level)),v1:(v(t.current_streak))}), o.append(i, s);
            const d = document.createElement("div");
            d.className = "zadLiveBoardPoints", d.textContent = "streak" === h ? ZadI18n.t("account-sync.38356da9c1", {v0:(v(t.current_streak))}) : "activity" === h ? ZadI18n.t("account-sync.0e996bcf84", {v0:(v(t.season_activity))}) : ZadI18n.t("account-sync.801445e790", {v0:(v(t.total_points))}), a.append(r, o, d), n.appendChild(a)
          }), t.appendChild(n)
        }(t.querySelector(".zadComingCard"))
    })
  }
  async function W(t = !1) {
    if (c && !p)
      if (!y.length || t) {
        p = !0, z = "", H();
        try {
          const {
            data: t,
            error: e
          } = await P(c.rpc("zad_get_leaderboard", {
            p_limit: 100
          }));
          if (e) throw e;
          y = (Array.isArray(t) ? t : []).map(t => ({
            display_name: String(t?.display_name || ZadI18n.t("access.58fffe6bec")).slice(0, 80),
            total_points: b(t?.total_points),
            level: Math.max(1, Number(t?.level) || 1),
            current_streak: b(t?.current_streak),
            season_activity: b(t?.season_activity),
            lifetime_points: b(t?.lifetime_points),
            season_number: Math.max(1, Number(t?.season_number) || 1)
          }))
        } catch (t) {
          y = [], z = "load failed"
        } finally {
          p = !1, H()
        }
      } else H()
  }

  function Z() {
    return Boolean(!t("zadMyPanelViewLeaderboard")?.classList.contains("hidden") || t("zadLeaderboardOverlay")?.classList.contains("open"))
  }
  async function D(t) {
    const e = t || null,
      n = e?.id || "",
      a = n !== u;
    if (l = e, u = n, m = !0, window.__zadActiveUserId = n, a && window.zadSetWirdChoiceFromServer?.(0), !l) return w.length ? B() : x(), void(Z() && W(!0));
    const r = function() {
      const t = new Set;
      return w.splice(0).forEach(([e, n]) => {
        const a = g(0, n);
        a && "server_bonus" !== a && t.add(a)
      }), t
    }();
    (function() {
      const t = function() {
          try {
            return Zad.readJSON("zad_points_ledger_v1", {}) || {}
          } catch (t) {
            return {}
          }
        }(),
        e = function() {
          const t = new Date,
            e = t => String(t).padStart(2, "0");
          return `${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}`
        }(),
        n = [],
        a = t[`wird-done:${e}:1`],
        r = t[`wird-done:${e}:2`],
        o = t[`wird-done:${e}`];
      return r && n.push("daily_wird_2"), a && n.push("daily_wird_1"), !a && !r && o && n.push(Number(o?.points) >= 20 ? "daily_wird_2" : "daily_wird_1"), t[`heart-daily:${e}`] && n.push("daily_zad"), t[`azkar-morning:${e}`] && n.push("daily_azkar_morning"), t[`azkar-evening:${e}`] && n.push("daily_azkar_evening"), n
    })().forEach(t => r.add(t)), r.forEach(t => A(t)), await f, !a && _ || await $(), await q().catch(() => 0), Z() && W(!0)
  }
  async function I() {
    if (!c) return null;
    const {
      data: t,
      error: e
    } = await P(c.rpc("zad_get_current_season"));
    if (e) throw e;
    const n = Array.isArray(t) ? t[0] : t;
    return n && k(n), n || null
  }
  function updateCopy(){
        const t = document.querySelector(".zadAuthNote");
        t && (t.textContent = ZadI18n.t("account-sync.56836c41d1"));
        const e = document.querySelector("#zadStatsOverlay .zadUtilityHero p");
        e && (e.textContent = ZadI18n.t("account-sync.a9387c53ff"));
        const n = document.querySelector("#zadMyPanelViewStats .zadMyPanelHero p");
        n && (n.textContent = ZadI18n.t("account-sync.31425dbc5f"));
        const a = document.querySelector("#zadMyPanelViewStats .zadMyPanelHero strong");
        a && (a.textContent = ZadI18n.t("account-sync.82bbf37999"));
        const r = document.querySelector("#zadLeaderboardOverlay .zadUtilityHero p");
        r && (r.textContent = ZadI18n.t("account-sync.5fde933c72"))

  }
  document.addEventListener('zad:language',()=>{
    updateCopy();
    const keys={points:'account-sync.88cb104fda',streak:'account-sync.84dfdfff5d',activity:'account-sync.511d73730f'};
    O().forEach(root=>root.querySelectorAll('[data-board-mode]').forEach(btn=>btn.textContent=ZadI18n.t(keys[btn.dataset.boardMode])));
    if(S)k(S);if(l&&_)N();
  });
  async function V() {
    if (updateCopy(), E(), O().forEach(T), H(), c = await async function() {
        for (let t = 0; t < 50; t++) {
          if (window.zadSupabase?.auth) return window.zadSupabase;
          await new Promise(t => setTimeout(t, 100))
        }
        return null
      }(), !c) return m = !0, void B();
    try {
      await I().catch(() => {
        document.querySelectorAll(".zadSeasonBanner strong").forEach(e => e.textContent = ZadI18n.t("account-sync.b0af552f04"));
      });
      const {
        data: t,
        error: e
      } = await c.auth.getSession();
      if (e) throw e;
      await D(t?.session?.user || null), c.auth.onAuthStateChange(function(t, e) {
        setTimeout(() => D(e?.user || null).catch(t => {
          console.error("Zad session sync error:", t)
        }), 0)
      })
    } catch (t) {
      m = !0, B()
    }
    window.addEventListener("focus", () => {
      I().catch(() => {}), l && $().catch(() => {}), Z() && W(!0)
    }), document.addEventListener("visibilitychange", () => {
      "visible" === document.visibilityState && (I().catch(() => {}), l && $().catch(() => {}), Z() && W(!0))
    })
  }
  window.zadClaimWirdChoiceServer = async function(t) {
    const e = 2 === Number(t) ? 2 : 1;
    for (let t = 0; t < 40 && (!c || !l); t++) await new Promise(t => setTimeout(t, 100));
    if (!c || !l) throw new Error("not_authenticated");
    return await A(2 === e ? "daily_wird_2" : "daily_wird_1"), q()
  }, window.zadAddPoints = function(t, e) {
    if (!m) return w.push([t, e]), !0;
    if (!l) return !!n && n(t, e);
    const a = g(0, e);
    return !!a && (A(a), !0)
  }, window.zadGetPoints = function() {
    return l && _ ? _.total_points : r ? r() : 0
  }, window.zadRefreshPoints = function() {
    if (l && _) N();
    else try {
      a?.()
    } catch (t) {}
  }, o && (window.zadMyPanelShow = function(t) {
    const e = o(t);
    return "stats" === t && (l ? $().catch(t => console.error("Zad stats error:", t)) : x()), "leaderboard" === t && W(!0), e
  }), i && (window.zadOpenLeaderboard = function() {
    const t = i();
    return W(!0), t
  }), s && (window.zadOpenStats = function() {
    const t = s();
    return l && $().catch(t => console.error("Zad stats error:", t)), t
  }), d && (window.showZadMainHub = function() {
    const t = d(...arguments);
    return l && _ && N(), t
  }), "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", V, {
    once: !0
  }) : V()
}()


;
! function() {
  "use strict";
  const e = "zad_auth_guard_v2",
    t = 6e5;
  let n = !1;

  function a(e) {
    return document.getElementById(e)
  }

  function r(e) {
    return String(e || "").normalize("NFKC").replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, 24)
  }

  function s(e) {
    const t = r(e);
    return t.length < 3 ? ZadI18n.t("account-security.879cb11f52") : t.length > 24 ? ZadI18n.t("account-security.a437909481") : /^[\p{L}\p{N}_-]+$/u.test(t) ? "" : ZadI18n.t("account-security.1787169396")
  }
  async function o(e) {
    if (!window.crypto?.subtle || "function" != typeof TextEncoder) throw new Error("secure_browser_required");
    const t = r(e).toLowerCase(),
      n = (new TextEncoder).encode("zad-alrouh:v1:" + t),
      a = await window.crypto.subtle.digest("SHA-256", n);
    return "u_" + Array.from(new Uint8Array(a), function(e) {
      return e.toString(16).padStart(2, "0")
    }).join("") + "@users.zad-alrouh.invalid"
  }

  function i(e) {
    const t = String(e || "");
    return t.length < 12 ? ZadI18n.t("account-security.816122c2c5") : t.length > 128 ? ZadI18n.t("account-security.d3197dd541") : /[\p{L}]/u.test(t) && /[0-9٠-٩]/.test(t) ? "" : ZadI18n.t("account-security.e2974482ff")
  }

  function u(e, t) {
    const n = function(e) {
      const t = String(e || "");
      if (!t) return {
        level: "",
        get label() { return ZadI18n.t("account-security.1ec4331730"); }
      };
      let n = 0;
      return t.length >= 12 && n++, t.length >= 16 && n++, /[\p{L}]/u.test(t) && n++, /[0-9٠-٩]/.test(t) && n++, /[^\p{L}\p{N}\s]/u.test(t) && n++, n >= 5 ? {
        level: "strong",
        get label() { return ZadI18n.t("account-security.9ffc6bc719"); }
      } : n >= 3 && !i(t) ? {
        level: "medium",
        get label() { return ZadI18n.t("account-security.722d16529f"); }
      } : {
        level: "weak",
        get label() { return ZadI18n.t("account-security.f1ce06689b"); }
      }
    }(e.value);
    t.dataset.level = n.level;
    const a = t.querySelector("b");
    a && (a.textContent = n.label)
  }

  function d(e) {
    const t = String(e?.code || "").toLowerCase(),
      n = String(e?.message || "").toLowerCase();
    return t.includes("invalid_credentials") || n.includes("invalid login")
  }

  function c(e) {
    const t = String(e?.code || "").toLowerCase(),
      n = String(e?.message || "").toLowerCase();
    return n.includes("secure_browser_required") ? ZadI18n.t("account-security.3318b3a1f8") : n.includes("username_taken") || "23505" === t ? ZadI18n.t("account-security.c3e41ea253") : n.includes("invalid_username") ? ZadI18n.t("account-security.1787169396") : n.includes("username_account_required") ? ZadI18n.t("account-security.0068340da2") : n.includes("not_authenticated") || t.includes("not_authenticated") ? ZadI18n.t("account-security.f1d0c0e83f") : d(e) ? ZadI18n.t("account-security.f03be3e32b") : t.includes("email_not_confirmed") || n.includes("email not confirmed") ? ZadI18n.t("account-security.62a3510153") : t.includes("user_already_exists") || n.includes("already registered") ? ZadI18n.t("account-security.c3e41ea253") : t.includes("over_request_rate_limit") || n.includes("rate limit") ? ZadI18n.t("account-security.6223ca3f58") : t.includes("weak_password") || n.includes("password") ? ZadI18n.t("account-security.4556e6a9ce") : ZadI18n.t("account-security.79ce05804d")
  }

  function l() {
    try {
      const t = JSON.parse(Zad.session.getItem(e) || "{}");
      return t && "object" == typeof t ? t : {}
    } catch (e) {
      return {}
    }
  }

  function f(t) {
    try {
      Zad.session.setItem(e, JSON.stringify(t))
    } catch (e) {}
  }

  function w() {
    const e = Date.now(),
      n = l();
    return Number(n.blockUntil || 0) > e ? {
      ok: !1,
      seconds: Math.max(1, Math.ceil((n.blockUntil - e) / 1e3))
    } : ((!n.startedAt || e - n.startedAt > t) && f({
      startedAt: e,
      failures: 0
    }), {
      ok: !0
    })
  }

  function g() {
    const e = Date.now(),
      n = l();
    (!n.startedAt || e - n.startedAt > t) && (n.startedAt = e, n.failures = 0), n.failures = Number(n.failures || 0) + 1, n.failures >= 5 && (n.blockUntil = e + 6e4), f(n)
  }

  function h() {
    f({
      startedAt: Date.now(),
      failures: 0
    })
  }

  function p(e) {
    e.forEach(function(e) {
      const t = a(e);
      t && (t.value = "", t.type = "password")
    })
  }

  function m(e, t, n) {
    const r = a(e ? "zadPanelAuthMessage" : "zadAuthMessage");
    r && (r.textContent = t || "", r.className = (e ? "zadPanelAuthMessage" : "zadAuthMessage") + (n ? " " + n : ""))
  }
  const z = {
    main: "choice",
    panel: "choice"
  };

  function b(e, t) {
    const n = Boolean(t),
      r = ["choice", "login", "signup"].includes(e) ? e : "choice";
    z[n ? "panel" : "main"] = r;
    const s = n ? "zadPanelAuth" : "zadAuth";
    if (a(s + "Choice")?.classList.toggle("hidden", "choice" !== r), a(s + "LoginScreen")?.classList.toggle("hidden", "login" !== r), a(s + "SignupScreen")?.classList.toggle("hidden", "signup" !== r), m(n, ""), "choice" !== r) {
      const e = a(n ? "login" === r ? "zadPanelLoginUsername" : "zadPanelSignupUsername" : "login" === r ? "zadAuthLoginUsername" : "zadAuthSignupUsername");
      window.requestAnimationFrame(function() {
        e?.focus()
      })
    }
  }
  async function S(e) {
    const t = await e.auth.getUser();
    if (t.error || !t.data?.user) throw t.error || new Error("not_authenticated");
    return t.data.user
  }
  async function P(e, t, n) {
    if (!n) throw new Error("current_password_required");
    const a = await e.auth.signInWithPassword({
      email: t.email,
      password: n
    });
    if (a.error) throw a.error;
    return a.data?.user || t
  }
  async function y(e) {
    if (n) return;
    const t = w();
    if (!t.ok) return m(e, ZadI18n.t("account-security.125c06a8e5") + t.seconds + ZadI18n.t("account-security.a5c5b0e5ce"), "bad");
    const i = window.zadSupabase;
    if (!i?.auth) return m(e, ZadI18n.t("account-security.dc2d053e27"), "bad");
    const u = r(a(e ? "zadPanelLoginUsername" : "zadAuthLoginUsername")?.value),
      d = String(a(e ? "zadPanelLoginPassword" : "zadAuthLoginPassword")?.value || ""),
      l = s(u);
    if (l) return m(e, l, "bad");
    if (!d) return m(e, ZadI18n.t("account-security.7bc05923ed"), "bad");
    n = !0, m(e, ZadI18n.t("account-security.7477d44921"));
    try {
      const t = await async function(e, t) {
        try {
          const n = await e.rpc("zad_resolve_login_username", {
            p_username: t
          });
          if (!n.error && "string" == typeof n.data && n.data) return n.data
        } catch (e) {}
        return o(t)
      }(i, u), n = await i.auth.signInWithPassword({
        email: t,
        password: d
      });
      if (n.error) {
        const response = await Zad.fetch(Zad.config.url + '/functions/v1/zad-admin-auth', {
          method: 'POST', headers: {apikey: Zad.config.key, 'content-type': 'application/json'},
          body: JSON.stringify({action:'account_login',username:u,password:d})
        });
        const fallback = await response.json().catch(()=>({}));
        if (!response.ok || !fallback.auth_session) return g(), m(e, c(n.error), "bad");
        const restored = await i.auth.setSession(fallback.auth_session);
        if (restored.error) return g(), m(e, c(restored.error), "bad");
      }
      h(), p([e ? "zadPanelLoginPassword" : "zadAuthLoginPassword"]), m(e, ZadI18n.t("account-security.6ef0725a8e"), "ok")
    } catch (t) {
      g(), m(e, c(t), "bad")
    } finally {
      n = !1
    }
  }
  async function v(e) {
    if (n) return;
    const t = w();
    if (!t.ok) return m(e, ZadI18n.t("account-security.125c06a8e5") + t.seconds + ZadI18n.t("account-security.a5c5b0e5ce"), "bad");
    const u = window.zadSupabase;
    if (!u?.auth) return m(e, ZadI18n.t("account-security.dc2d053e27"), "bad");
    const d = r(a(e ? "zadPanelSignupUsername" : "zadAuthSignupUsername")?.value),
      l = String(a(e ? "zadPanelSignupPassword" : "zadAuthSignupPassword")?.value || ""),
      f = String(a(e ? "zadPanelSignupPasswordConfirm" : "zadAuthSignupPasswordConfirm")?.value || ""),
      z = s(d);
    if (z) return m(e, z, "bad");
    const b = i(l);
    if (b) return m(e, b, "bad");
    if (l !== f) return m(e, ZadI18n.t("account-security.817411395c"), "bad");
    n = !0, m(e, ZadI18n.t("account-security.683e9a5890"));
    try {
      const t = await async function(e, t) {
        const n = await e.rpc("zad_username_available", {
          p_username: t
        });
        if (!n.error && "boolean" == typeof n.data) return n.data;
        const a = String(n.error?.code || "").toLowerCase(),
          r = String(n.error?.message || "").toLowerCase();
        if (a.includes("pgrst202") || r.includes("zad_username_available")) return null;
        throw n.error || new Error("username_check_failed")
      }(u, d);
      if (!1 === t) return m(e, ZadI18n.t("account-security.55a2f85bac"), "bad");
      const n = await o(d),
        a = {
          data: {
            username: d,
            display_name: d
          }
        },
        r = await u.auth.signUp({
          email: n,
          password: l,
          options: a
        });
      if (r.error) return g(), m(e, c(r.error), "bad");
      h(), p([e ? "zadPanelSignupPassword" : "zadAuthSignupPassword", e ? "zadPanelSignupPasswordConfirm" : "zadAuthSignupPasswordConfirm"]), m(e, r.data?.session ? ZadI18n.t("account-security.7d8b0842f2") : ZadI18n.t("account-security.a2ad27de2b"), "ok")
    } catch (t) {
      g(), m(e, c(t), "bad")
    } finally {
      n = !1
    }
  }

  function A(e, t) {
    try {
      Object.defineProperty(window, e, {
        value: t,
        writable: !1,
        configurable: !1
      })
    } catch (n) {
      window[e] = t
    }
  }

  function _(e) {
    if (!e || 1 !== e.nodeType) return;
    const t = String(e.getAttribute("href") || "").trim();
    /^\s*(?:javascript|vbscript|data):/i.test(t) && (e.removeAttribute("href"), e.setAttribute("aria-disabled", "true")), "_blank" === e.target && (e.rel = "noopener noreferrer")
  }

  function E(el) {
    if (!el || el.nodeType !== 1) return;
    el.removeAttribute('srcdoc');
    const value = el.getAttribute('src');
    if (value) {
      try {
        const url = new URL(value, location.href);
        if (url.origin !== location.origin && !['https://www.youtube.com', 'https://www.youtube-nocookie.com'].includes(url.origin)) el.removeAttribute('src');
      } catch (_) {
        el.removeAttribute('src');
      }
    }
    el.referrerPolicy = 'strict-origin-when-cross-origin';
  }

  function L(e) {
    e?.matches?.("a") && _(e), e?.matches?.("iframe") && E(e), e?.querySelectorAll?.("a").forEach(_), e?.querySelectorAll?.("iframe").forEach(E)
  }
  A("zadAuthSignIn", function() {
    return y(!1)
  }), A("zadAuthSignUp", function() {
    return v(!1)
  }), A("zadPanelSignIn", function() {
    return y(!0)
  }), A("zadPanelSignUp", function() {
    return v(!0)
  }), A("zadShowAuthScreen", b), A("zadSetAuthMode", b), A("zadAuthSubmit", function() {
    return "signup" === z.main ? v(!1) : y(!1)
  }), A("zadPanelAuthSubmit", function() {
    return "signup" === z.panel ? v(!0) : y(!0)
  }), A("zadChangeUsername", async function(e) {
    if (n) return;
    const t = w();
    if (!t.ok) return m(e, ZadI18n.t("account-security.125c06a8e5") + t.seconds + ZadI18n.t("account-security.a5c5b0e5ce"), "bad");
    const o = window.zadSupabase;
    if (!o?.auth) return m(e, ZadI18n.t("account-security.dc2d053e27"), "bad");
    const i = e ? "zadPanel" : "zadAuth",
      u = r(a(i + "NewUsername")?.value),
      l = String(a(i + "UsernameCurrentPassword")?.value || ""),
      f = s(u);
    if (f) return m(e, f, "bad");
    if (!l) return m(e, ZadI18n.t("account-security.167f2bb9d6"), "bad");
    n = !0, m(e, ZadI18n.t("account-security.12d70c4f19"));
    try {
      const t = await S(o);
      if (r(t.user_metadata?.username).toLowerCase() === u.toLowerCase()) return m(e, ZadI18n.t("account-security.69cb35ddb2"), "bad");
      await P(o, t, l);
      const n = await o.rpc("zad_change_username", {
        p_new_username: u
      });
      if (n.error) throw n.error;
      const s = {
          ...t.user_metadata || {},
          username: u,
          display_name: u
        },
        d = await o.auth.updateUser({
          data: s
        });
      ! function(e) {
        const t = r(e) || ZadI18n.t("access.58fffe6bec"),
          n = a("zadAuthUserName"),
          s = a("zadPanelUserName");
        n && (n.textContent = t), s && (s.textContent = t)
      }(u), a(i + "NewUsername").value = "", a(i + "UsernameCurrentPassword").value = "", h(), m(e, d.error ? ZadI18n.t("account-security.65966c0bfe") : ZadI18n.t("account-security.381bcc413b"), "ok")
    } catch (t) {
      g(), String(t?.message || "").includes("current_password_required") ? m(e, ZadI18n.t("account-security.167f2bb9d6"), "bad") : d(t) ? m(e, ZadI18n.t("account-security.cf9a13df53"), "bad") : m(e, c(t), "bad")
    } finally {
      n = !1
    }
  }), A("zadChangePassword", async function(e) {
    if (n) return;
    const t = w();
    if (!t.ok) return m(e, ZadI18n.t("account-security.125c06a8e5") + t.seconds + ZadI18n.t("account-security.a5c5b0e5ce"), "bad");
    const r = window.zadSupabase;
    if (!r?.auth) return m(e, ZadI18n.t("account-security.dc2d053e27"), "bad");
    const s = e ? "zadPanel" : "zadAuth",
      o = String(a(s + "CurrentPassword")?.value || ""),
      u = String(a(s + "NewPassword")?.value || ""),
      l = String(a(s + "NewPasswordConfirm")?.value || "");
    if (!o) return m(e, ZadI18n.t("account-security.d945c2e2ad"), "bad");
    const f = i(u);
    if (f) return m(e, f, "bad");
    if (u !== l) return m(e, ZadI18n.t("account-security.aec3d25cfa"), "bad");
    if (u === o) return m(e, ZadI18n.t("account-security.1acb7bacf0"), "bad");
    n = !0, m(e, ZadI18n.t("account-security.fd94a33326"));
    try {
      const t = await S(r);
      await P(r, t, o);
      const n = await r.auth.updateUser({
        password: u
      });
      if (n.error) throw n.error;
      a(s + "CurrentPassword").value = "", a(s + "NewPassword").value = "", a(s + "NewPasswordConfirm").value = "", h(), m(e, ZadI18n.t("account-security.e26f72cdc4"), "ok")
    } catch (t) {
      g(), m(e, d(t) ? ZadI18n.t("account-security.cf9a13df53") : c(t), "bad")
    } finally {
      n = !1
    }
  }), L(document), document.querySelectorAll('input[type="password"]').forEach(function(e) {
    if (!e || "1" === e.dataset.zadPasswordReady) return;
    e.dataset.zadPasswordReady = "1";
    const t = document.createElement("div");
    t.className = "zadPasswordWrap", e.parentNode.insertBefore(t, e), t.appendChild(e);
    const n = document.createElement("button");
    n.type = "button", n.className = "zadPasswordEye", n.textContent = ZadI18n.t("account-security.00c914d2c3"), n.setAttribute("aria-label", ZadI18n.t("account-security.d794fa009d")), n.setAttribute("aria-pressed", "false"), n.addEventListener("click", function() {
      const t = "password" === e.type;
      e.type = t ? "text" : "password", n.textContent = t ? ZadI18n.t("quran-reader.80b44ac838") : ZadI18n.t("account-security.00c914d2c3"), n.setAttribute("aria-label", t ? ZadI18n.t("account-security.b53728d6c3") : ZadI18n.t("account-security.d794fa009d")), n.setAttribute("aria-pressed", t ? "true" : "false"), e.focus({
        preventScroll: !0
      })
    }), t.appendChild(n)
  }), ["zadAuthSignupPassword", "zadPanelSignupPassword", "zadPanelNewPassword"].forEach(function(e) {
    ! function(e) {
      if (!e || "1" === e.dataset.zadStrengthReady) return;
      e.dataset.zadStrengthReady = "1";
      const t = e.closest(".zadPasswordWrap");
      if (!t) return;
      const n = document.createElement("small");
      n.className = "zadPasswordStrength", n.innerHTML = ("<span class=\"zadPasswordStrengthTrack\"><i></i></span><b>" + ZadI18n.html("account-security.1ec4331730") + "</b>"), t.insertAdjacentElement("afterend", n), e.addEventListener("input", function() {
        u(e, n)
      }), u(e, n)
    }(a(e))
  }), b("choice", !1), b("choice", !0), ["zadAuthLoginUsername", "zadAuthLoginPassword"].forEach(function(e) {
    a(e)?.addEventListener("keydown", function(e) {
      "Enter" === e.key && (e.preventDefault(), window.zadAuthSignIn())
    })
  }), ["zadAuthSignupUsername", "zadAuthSignupPassword", "zadAuthSignupPasswordConfirm"].forEach(function(e) {
    a(e)?.addEventListener("keydown", function(e) {
      "Enter" === e.key && (e.preventDefault(), window.zadAuthSignUp())
    })
  }), ["zadPanelLoginUsername", "zadPanelLoginPassword"].forEach(function(e) {
    a(e)?.addEventListener("keydown", function(e) {
      "Enter" === e.key && (e.preventDefault(), window.zadPanelSignIn())
    })
  }), ["zadPanelSignupUsername", "zadPanelSignupPassword", "zadPanelSignupPasswordConfirm"].forEach(function(e) {
    a(e)?.addEventListener("keydown", function(e) {
      "Enter" === e.key && (e.preventDefault(), window.zadPanelSignUp())
    })
  }), a("zadPanelUsernameCurrentPassword")?.addEventListener("keydown", function(e) {
    "Enter" === e.key && (e.preventDefault(), window.zadChangeUsername(!0))
  }), a("zadPanelNewPasswordConfirm")?.addEventListener("keydown", function(e) {
    "Enter" === e.key && (e.preventDefault(), window.zadChangePassword(!0))
  });
  const C = new Set;
  let k = !1;

  function U(e) {
    if (!e || 1 !== e.nodeType && 9 !== e.nodeType) return;
    if (C.add(e), k) return;
    k = !0;
    const t = function() {
      k = !1, C.forEach(L), C.clear()
    };
    "function" == typeof queueMicrotask ? queueMicrotask(t) : Promise.resolve().then(t)
  }
  new MutationObserver(function(e) {
    e.forEach(function(e) {
      e.addedNodes.forEach(U)
    })
  }).observe(document.documentElement, {
    childList: !0,
    subtree: !0
  })
}()


;
/* Curated source metadata; video titles are not UI translations. */
window.ZadRouhVideos = [
  {
    "id": "ZWraKKwNfpE",
    "url": "https://youtu.be/ZWraKKwNfpE?si=vVcRPqztYJnP64JJ",
    "title": "كيف نصل إلى القلب السليم؟ | د.أحمد العربي | بودكاست بدون ورق",
    "channel": "بودكاست بدون ورق",
    "thumbnail": "https://i.ytimg.com/vi/ZWraKKwNfpE/hqdefault.jpg",
    "duration_seconds": 6043,
    "categories": [
      "heart",
      "weak"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-09-25",
    "metadata_source": "YouTube oEmbed + watch metadata"
  },
  {
    "id": "nkil1U1GxdA",
    "url": "https://youtu.be/nkil1U1GxdA?si=GFSLuIuo2vhwUha8",
    "title": "فاهم 42 | سلسلة تذوق العبادات - (4) الذكر | مع د. أحمد العربي",
    "channel": "فاهم بودكاست",
    "thumbnail": "https://i.ytimg.com/vi/nkil1U1GxdA/hqdefault.jpg",
    "duration_seconds": 6145,
    "categories": [
      "worship"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-09-25",
    "metadata_source": "YouTube oEmbed + watch metadata"
  },
  {
    "id": "f0AHyAhNulc",
    "url": "https://youtu.be/f0AHyAhNulc?si=UxpSndF0Yb1WGkZO",
    "title": "فاهم 70 | سلسلة لازم تتحرر - (5) التحرر من التشتت | مع الشيخ/ أمجد سمير",
    "channel": "فاهم بودكاست",
    "thumbnail": "https://i.ytimg.com/vi/f0AHyAhNulc/hqdefault.jpg",
    "duration_seconds": 7028,
    "categories": [
      "resolve",
      "weak"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-09-25",
    "metadata_source": "YouTube oEmbed + watch metadata"
  },
  {
    "id": "qHXCBBBXes4",
    "url": "https://youtu.be/qHXCBBBXes4?si=JRWBlpO7CHms_fPQ",
    "title": "إيه المشكلة في التوبة؟!",
    "channel": "إيه المشكلة",
    "thumbnail": "https://i.ytimg.com/vi/qHXCBBBXes4/hqdefault.jpg",
    "duration_seconds": 8578,
    "categories": [
      "repentance"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-09-25",
    "metadata_source": "YouTube oEmbed + watch metadata"
  },
  {
    "id": "63_AOCldyXo",
    "url": "https://youtu.be/63_AOCldyXo?si=M88ddq0lPrS3uTb6",
    "title": "فاهم 36 | سلسلة تذوق العبادات - (1) الصلاة | مع د. أحمد العربي",
    "channel": "فاهم بودكاست",
    "thumbnail": "https://i.ytimg.com/vi/63_AOCldyXo/hqdefault.jpg",
    "duration_seconds": 7968,
    "categories": [
      "prayer"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-09-25",
    "metadata_source": "YouTube oEmbed + watch metadata"
  },
  {
    "id": "1Koy-oS76dw",
    "url": "https://youtu.be/1Koy-oS76dw?si=NIrM9J9OieYKftdp",
    "title": "إيه المشكلة في ترك القران ؟",
    "channel": "إيه المشكلة",
    "thumbnail": "https://i.ytimg.com/vi/1Koy-oS76dw/hqdefault.jpg",
    "duration_seconds": 5229,
    "categories": [
      "quran"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-09-25",
    "metadata_source": "YouTube oEmbed + watch metadata"
  },
  {
    "id": "d13ilMz8xXc",
    "url": "https://youtu.be/d13ilMz8xXc?si=Ri3NHVFCIZZ8tp_b",
    "title": "لو حاسس انك مش راضي عن نفسك، اتفرج علي الفيديو دا!",
    "channel": "Mohamed Aboubakr",
    "thumbnail": "https://i.ytimg.com/vi/d13ilMz8xXc/hqdefault.jpg",
    "duration_seconds": 914,
    "categories": [
      "short",
      "weak",
      "resolve"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-09-25",
    "metadata_source": "YouTube oEmbed + watch metadata"
  },
  {
    "id": "1D7jEHCpN3o",
    "url": "https://youtu.be/1D7jEHCpN3o?si=sYKxAfQFDUOHOW2e",
    "title": "إزاى تبعد عن المشتتات وتنجز الي وراك؟",
    "channel": "Mohamed Aboubakr",
    "thumbnail": "https://i.ytimg.com/vi/1D7jEHCpN3o/hqdefault.jpg",
    "duration_seconds": 1120,
    "categories": [
      "short",
      "resolve"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-09-25",
    "metadata_source": "YouTube oEmbed + watch metadata"
  },
  {
    "id": "mCAvzIYamn4",
    "url": "https://youtu.be/mCAvzIYamn4?si=WFdKhMy7MgvMvfLV",
    "title": "لو مضيّع وقتك، اتفرج علي الفيديو دا !",
    "channel": "Mohamed Aboubakr",
    "thumbnail": "https://i.ytimg.com/vi/mCAvzIYamn4/hqdefault.jpg",
    "duration_seconds": 883,
    "categories": [
      "short",
      "resolve"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-09-25",
    "metadata_source": "YouTube oEmbed + watch metadata"
  },
  {
    "id": "zw5hDAbYNgY",
    "url": "https://youtu.be/zw5hDAbYNgY?si=lxaCDaIghtxaWbIb",
    "title": "الرد على أشهر 71 شبهة إلحادية ( أكبر موسوعة صوتية في الرد على شبهات الملحدين والمشككين ) د هيثم طلعت",
    "channel": "د. هيثم طلعت Dr. Haitham Talaat",
    "thumbnail": "https://i.ytimg.com/vi/zw5hDAbYNgY/hqdefault.jpg",
    "duration_seconds": 25834,
    "categories": [
      "certainty"
    ],
    "daily_eligible": false,
    "long_reference": true,
    "retrieved_at": "2026-09-25",
    "metadata_source": "YouTube oEmbed + watch metadata"
  },
  {
    "id": "7hlXvCqaps0",
    "url": "https://youtu.be/7hlXvCqaps0",
    "title": "التزكية بالقرآن | بداية قوية لدورة سوبر مسلم | شرح كتاب ( خريطة التزكية ) (01) | م علاء حامد",
    "channel": "علاء حامد — دورة سوبر مسلم (خريطة التزكية)",
    "thumbnail": "https://i.ytimg.com/vi/7hlXvCqaps0/hqdefault.jpg",
    "duration_seconds": 5049,
    "categories": [
      "heart",
      "worship"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "alaa-khareetat-tazkiya"
  },
  {
    "id": "hL8jtXLMDEo",
    "url": "https://youtu.be/hL8jtXLMDEo",
    "title": "سر الأوراد | المحاضرة دي نقطة فارقة في حياتك كلها | صدقني | كتاب خريطة التزكية (2) | م علاء حامد",
    "channel": "علاء حامد — دورة سوبر مسلم (خريطة التزكية)",
    "thumbnail": "https://i.ytimg.com/vi/hL8jtXLMDEo/hqdefault.jpg",
    "duration_seconds": 4433,
    "categories": [
      "heart",
      "worship"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "alaa-khareetat-tazkiya"
  },
  {
    "id": "fQ10vXWQc50",
    "url": "https://youtu.be/fQ10vXWQc50",
    "title": "التزكية بالسنة | درس رائع سيغير تعاملك تماماً مع الأحاديث | سوبر مسلم | خريطة التزكية (3) | علاء حامد",
    "channel": "علاء حامد — دورة سوبر مسلم (خريطة التزكية)",
    "thumbnail": "https://i.ytimg.com/vi/fQ10vXWQc50/hqdefault.jpg",
    "duration_seconds": 4848,
    "categories": [
      "heart",
      "worship"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "alaa-khareetat-tazkiya"
  },
  {
    "id": "Lr_DTd0QEX4",
    "url": "https://youtu.be/Lr_DTd0QEX4",
    "title": "التزكية بالأسماء الحسني | درس أسطوري هيغير فيك كتير | سوبر مسلم | كتاب خريطة التزكية (4) | علاء حامد",
    "channel": "علاء حامد — دورة سوبر مسلم (خريطة التزكية)",
    "thumbnail": "https://i.ytimg.com/vi/Lr_DTd0QEX4/hqdefault.jpg",
    "duration_seconds": 5378,
    "categories": [
      "heart",
      "worship"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "alaa-khareetat-tazkiya"
  },
  {
    "id": "MO-cSAjg03U",
    "url": "https://youtu.be/MO-cSAjg03U",
    "title": "التزكية بأعمال القلوب | درس محتاج دكتور مهندس | استمتعوا | خريطة التزكية (5) | سوبر مسلم | علاء حامد",
    "channel": "علاء حامد — دورة سوبر مسلم (خريطة التزكية)",
    "thumbnail": "https://i.ytimg.com/vi/MO-cSAjg03U/hqdefault.jpg",
    "duration_seconds": 4923,
    "categories": [
      "heart",
      "worship"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "alaa-khareetat-tazkiya"
  },
  {
    "id": "uw7eiB3rObM",
    "url": "https://youtu.be/uw7eiB3rObM",
    "title": "التزكية بالدار الآخرة | الدرس ده قفزة كبيرة في طريق التزكية | خريطة التزكية (6) | سوبر مسلم | علاء حامد",
    "channel": "علاء حامد — دورة سوبر مسلم (خريطة التزكية)",
    "thumbnail": "https://i.ytimg.com/vi/uw7eiB3rObM/hqdefault.jpg",
    "duration_seconds": 4380,
    "categories": [
      "heart",
      "worship"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "alaa-khareetat-tazkiya"
  },
  {
    "id": "CVtnpgO4YIo",
    "url": "https://youtu.be/CVtnpgO4YIo",
    "title": "التزكية بالأذكار و الأدعية | درس سيغير مفهومك عن الذكر والدعاء | خريطة التزكية (7) | سوبر مسلم",
    "channel": "علاء حامد — دورة سوبر مسلم (خريطة التزكية)",
    "thumbnail": "https://i.ytimg.com/vi/CVtnpgO4YIo/hqdefault.jpg",
    "duration_seconds": 4066,
    "categories": [
      "heart",
      "worship"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "alaa-khareetat-tazkiya"
  },
  {
    "id": "kC9apfG21sw",
    "url": "https://youtu.be/kC9apfG21sw",
    "title": "التزكية بالقصص والسير | أخيرا ظهرت في آخر الدرس | الدرس الأخير | خريطة التزكية (8) | سوبر مسلم",
    "channel": "علاء حامد — دورة سوبر مسلم (خريطة التزكية)",
    "thumbnail": "https://i.ytimg.com/vi/kC9apfG21sw/hqdefault.jpg",
    "duration_seconds": 4121,
    "categories": [
      "heart",
      "worship"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "alaa-khareetat-tazkiya"
  },
  {
    "id": "p5_-EiLgJdk",
    "url": "https://youtu.be/p5_-EiLgJdk",
    "title": "هل الله موجود ؟ كيف نعرف ان ربنا موجود فعلا ونطمن؟ حيران له أصحاب (1) مع أ. عمرو عبد الجليل | مدبلجة",
    "channel": "حيران له أصحاب — د. هيثم طلعت",
    "thumbnail": "https://i.ytimg.com/vi/p5_-EiLgJdk/hqdefault.jpg",
    "duration_seconds": 1372,
    "categories": [
      "certainty"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "hayran"
  },
  {
    "id": "4HTf-IsgP9I",
    "url": "https://youtu.be/4HTf-IsgP9I",
    "title": "ليه الإسلام صح؟ وكيف نتأكد ونطمئن (( أقوى دليل ))؟ حيران له أصحاب (2) مع أ. عمرو عبد الجليل",
    "channel": "حيران له أصحاب — د. هيثم طلعت",
    "thumbnail": "https://i.ytimg.com/vi/4HTf-IsgP9I/hqdefault.jpg",
    "duration_seconds": 1594,
    "categories": [
      "certainty"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "hayran"
  },
  {
    "id": "TC2Dqun0npo",
    "url": "https://youtu.be/TC2Dqun0npo",
    "title": "طالما الإسلام هو الحق الوحيد على الأرض فلماذا فيه شبهات؟ حيران له أصحاب (3) مع أ. عمرو عبد الجليل",
    "channel": "حيران له أصحاب — د. هيثم طلعت",
    "thumbnail": "https://i.ytimg.com/vi/TC2Dqun0npo/hqdefault.jpg",
    "duration_seconds": 1170,
    "categories": [
      "certainty"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "hayran"
  },
  {
    "id": "WyP5a79xQ48",
    "url": "https://youtu.be/WyP5a79xQ48",
    "title": "الوسواس القهري في الدين معذبني وأنا حاسس إني كفرت! حيران له أصحاب (4) مع أ. عمرو عبد الجليل | مدبلجة",
    "channel": "حيران له أصحاب — د. هيثم طلعت",
    "thumbnail": "https://i.ytimg.com/vi/WyP5a79xQ48/hqdefault.jpg",
    "duration_seconds": 1129,
    "categories": [
      "certainty"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "hayran"
  },
  {
    "id": "2MvaE7wnoaw",
    "url": "https://youtu.be/2MvaE7wnoaw",
    "title": "ليه ربنا خلق الشر والحروب والحاجات الوحشة وهو رحمن رحيم؟ حيران له أصحاب (5) مع أ. عمرو عبد الجليل",
    "channel": "حيران له أصحاب — د. هيثم طلعت",
    "thumbnail": "https://i.ytimg.com/vi/2MvaE7wnoaw/hqdefault.jpg",
    "duration_seconds": 879,
    "categories": [
      "certainty"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "hayran"
  },
  {
    "id": "z1Em6FG9Vhs",
    "url": "https://youtu.be/z1Em6FG9Vhs",
    "title": "هل تطور الإنسان من قرد؟ جمال نظرية التطور | حيران له أصحاب (6) مع أ. عمرو عبد الجليل ( مدبلج )",
    "channel": "حيران له أصحاب — د. هيثم طلعت",
    "thumbnail": "https://i.ytimg.com/vi/z1Em6FG9Vhs/hqdefault.jpg",
    "duration_seconds": 1164,
    "categories": [
      "certainty"
    ],
    "daily_eligible": true,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page",
    "series": "hayran"
  },
  {
    "id": "CSIry2i0nTI",
    "url": "https://youtu.be/CSIry2i0nTI",
    "title": "كيف أتخلص من طوفان الشبهات والشهوات",
    "channel": "د. هيثم طلعت",
    "thumbnail": "https://i.ytimg.com/vi/CSIry2i0nTI/hqdefault.jpg",
    "duration_seconds": 0,
    "categories": [
      "repentance",
      "resolve"
    ],
    "daily_eligible": false,
    "long_reference": false,
    "retrieved_at": "2026-12-01",
    "metadata_source": "YouTube oEmbed + playlist page"
  }
];

;
/* Curated videos have local favorites; no player loads before an explicit click. */
(() => {
  'use strict';
  // Only player labels are added here; the shared catalog remains unchanged.
  const playerLabels = {
    'play-inside': ['▶ تشغيل داخل الموقع','▶ Play on this site','▶ Lire sur ce site','▶ Putar di situs ini','▶ Sitede oynat','▶ سائٹ پر چلائیں','▶ Reproducir aquí'],
    'choose-video': ['▶ اختر مقطعًا لبدء المشاهدة','▶ Select a video to start watching','▶ Choisissez une vidéo pour commencer','▶ Pilih video untuk mulai menonton','▶ İzlemek için bir video seçin','▶ دیکھنے کے لیے ویڈیو منتخب کریں','▶ Elige un vídeo para empezar'],
    'enlarge': ['تكبير المشغل','Enlarge player','Agrandir le lecteur','Perbesar pemutar','Oynatıcıyı büyüt','پلیئر بڑا کریں','Ampliar reproductor'],
    'reduce': ['تصغير المشغل','Reduce player','Réduire le lecteur','Perkecil pemutar','Oynatıcıyı küçült','پلیئر چھوٹا کریں','Reducir reproductor'],
    'youtube-original': ['فتح على YouTube','Open on YouTube','Ouvrir sur YouTube','Buka di YouTube','YouTube’da aç','YouTube پر کھولیں','Abrir en YouTube'],
    'embed-unavailable': ['يتعذر تشغيل هذا المقطع داخل الموقع.','This video cannot be played on this site.','Cette vidéo ne peut pas être lue sur ce site.','Video ini tidak dapat diputar di situs ini.','Bu video sitede oynatılamıyor.','یہ ویڈیو سائٹ پر نہیں چل سکتی۔','Este vídeo no se puede reproducir aquí.']
  };
  for (const [key, values] of Object.entries(playerLabels)) window.ZadI18nCatalog['rouh.' + key] = Object.fromEntries(['ar','en','fr','id','tr','ur','es'].map((lang, i) => [lang, values[i]]));
  const videos=window.ZadRouhVideos, categories=['heart','worship','prayer','quran','repentance','resolve','weak','short','certainty'];
  const key='zad_rouh_saved_v1', esc=Zad.escape, t=k=>ZadI18n.t('rouh.'+k);
  let filter='all';
  function saved(){try{const x=JSON.parse(Zad.storage.getItem(key)||'[]');return Array.isArray(x)?x.filter(id=>videos.some(v=>v.id===id)):[];}catch(_){return [];}}
  function daily(date=new Date()){const pool=videos.filter(v=>v.daily_eligible);return pool[Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000)%pool.length];}
  function duration(s){return [Math.floor(s/3600),Math.floor(s%3600/60),s%60].filter((n,i)=>i||n).map((n,i)=>ZadI18n.number(n,{minimumIntegerDigits:i?2:1})).join(':');}
  function card(v,featured=false){const isSaved=saved().includes(v.id);return `<article class="rouhCard${featured?' rouhFeatured':''}" data-rouh-id="${v.id}"><button type="button" class="rouhThumb" data-rouh-play="${v.id}" aria-label="${esc(t('play-inside')+' — '+v.title)}"><img src="${v.thumbnail}" alt="" loading="lazy" width="480" height="270">${v.duration_seconds>0?`<span class="rouhDuration" dir="ltr">${duration(v.duration_seconds)}</span>`:''}</button><div class="rouhCopy">${featured?`<p class="eyebrow">${esc(t('daily'))}</p>`:''}<h3 dir="auto" data-source-content>${esc(v.title)}</h3><p class="meta" dir="auto" data-source-content>${esc(v.channel)}</p><p class="meta">${v.categories.map(c=>esc(t(c))).join(' · ')}${v.long_reference?' · '+esc(t('reference')):''}</p><div class="rouhActions"><button type="button" data-rouh-play="${v.id}">${esc(t('play-inside'))}</button><button type="button" class="secondary" data-rouh-save="${v.id}" aria-pressed="${isSaved}">${esc(t(isSaved?'unsave':'save'))}</button><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(t('youtube-original'))} ↗</a></div></div></article>`;}
  function render(){const list=videos.filter(v=>filter==='all'||(filter==='saved'?saved().includes(v.id):v.categories.includes(filter)));return `<section id="rouhView"><nav class="breadcrumb" aria-label="${esc(ZadI18n.t('document-reader.95e840d5b7'))}"><a href="#home">${esc(ZadI18n.t('quran-reader.bfcf483079'))}</a><span>/</span><span aria-current="page">${esc(ZadGatewayLabelSafe())}</span></nav><header class="page-heading"><div><h1>${esc(ZadGatewayLabelSafe())}</h1><p class="section-intro">${esc(t('description'))}</p></div><a class="text-link" href="#home">${esc(ZadI18n.t('gateways.731b070b34'))}</a></header><h2 class="rouhQuestion">${esc(t('question'))}</h2>${playerArea()}<nav class="rouhFilters" aria-label="${esc(t('question'))}">${['all',...categories,'saved'].map(c=>`<button type="button" data-rouh-filter="${c}" aria-pressed="${filter===c}">${esc(t(c))}</button>`).join('')}</nav>${filter==='all'?card(daily(),true):''}<div class="rouhGrid">${list.length?list.map(v=>card(v)).join(''):`<p class="empty-state">${esc(t('empty'))}</p>`}</div></section>`;}
  function ZadGatewayLabelSafe(){return window.ZadGatewayLabel?.('rouh')||'زاد الروح';}
  function playerArea() {
    return `<section id="rouhPlayer" class="rouhPlayer" aria-labelledby="rouhPlayerTitle"><div class="rouhPlayerHead"><strong id="rouhPlayerTitle" dir="auto" data-source-content>${esc(t('choose-video'))}</strong><div class="rouhPlayerButtons" hidden><button type="button" data-rouh-enlarge aria-pressed="false">${esc(t('enlarge'))}</button><button type="button" data-rouh-close aria-label="${esc(ZadI18n.t('settings.ca90c297b0'))}">×</button></div></div><div class="rouhPlayerScreen"><p class="rouhPlayerEmpty">${esc(t('choose-video'))}</p></div><div class="rouhPlayerFallback" hidden><p id="rouhPlayerNote" role="status">${esc(t('fallback'))}</p><a data-rouh-youtube target="_blank" rel="noopener noreferrer">${esc(t('youtube-original'))} ↗</a></div></section>`;
  }
  function refresh(focus) {
    const old = document.getElementById('rouhView');
    if (!old) return;
    // Replace only the video list. Moving a live iframe can reload its browsing
    // context, so keep the player and its ancestor in place while filtering/saving.
    const template = document.createElement('template');
    template.innerHTML = render();
    const next = template.content.querySelector('#rouhView');
    for (const selector of ['.rouhFilters', '.rouhGrid']) old.querySelector(selector)?.replaceWith(next.querySelector(selector));
    const featured = old.querySelector('.rouhFeatured'), newFeatured = next.querySelector('.rouhFeatured');
    if (featured && newFeatured) featured.replaceWith(newFeatured);
    else if (featured) featured.remove();
    else if (newFeatured) old.querySelector('.rouhGrid').before(newFeatured);
    if (focus) old.querySelector(focus)?.focus();
  }
  let activePlayer = null, apiPromise = null;
  function youtubeAPI() {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    if (apiPromise) return apiPromise;
    apiPromise = new Promise(resolve => {
      let settled = false;
      const previous = window.onYouTubeIframeAPIReady;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        resolve(window.YT?.Player ? window.YT : null);
      };
      window.onYouTubeIframeAPIReady = () => {
        try { if (typeof previous === 'function') previous(); } finally { finish(); }
      };
      const timeout = setTimeout(finish, 15000);
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.addEventListener('error', finish, {once:true});
      document.head.append(script);
    });
    return apiPromise;
  }
  function close(restoreFocus = true) {
    const player = activePlayer;
    if (!player) return;
    activePlayer = null;
    // Same lifecycle as Seerah: destroy the previous iframe browsing context.
    try { player.controller?.destroy(); } catch (_) { /* Always remove the context below. */ }
    player.iframe.remove();
    if (document.fullscreenElement === player.area) Promise.resolve(document.exitFullscreen?.()).catch(() => {});
    player.area.classList.remove('rouhPlayerExpanded');
    if (player.area.isConnected) {
      const template = document.createElement('template');
      template.innerHTML = playerArea();
      player.area.replaceWith(template.content);
    }
    if (restoreFocus && player.trigger?.isConnected) player.trigger.focus({preventScroll:true});
  }
  function play(id) {
    const video = videos.find(v => v.id === id);
    if (!video) return;
    const trigger = document.activeElement;
    close(false);
    const area = document.getElementById('rouhPlayer');
    if (!area) return;
    window.stopAllQuranAudio?.();
    document.querySelectorAll('video').forEach(v => v.pause());
    const iframe = document.createElement('iframe');
    iframe.title = video.title;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';
    iframe.setAttribute('allowfullscreen', '');
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    // Seerah's existing no-cookie origin is already permitted by the site's CSP.
    // Keep native YouTube controls, play inline on mobile, and load only on click.
    const url = new URL(`https://www.youtube-nocookie.com/embed/${video.id}`);
    url.searchParams.set('autoplay', '1');
    url.searchParams.set('playsinline', '1');
    url.searchParams.set('rel', '0');
    url.searchParams.set('controls', '1');
    url.searchParams.set('fs', '1');
    url.searchParams.set('enablejsapi', '1');
    if (/^https?:$/.test(location.protocol)) url.searchParams.set('origin', location.origin);
    iframe.src = url.href;
    area.querySelector('#rouhPlayerTitle').textContent = video.title;
    area.querySelector('[data-rouh-youtube]').href = video.url;
    area.querySelector('.rouhPlayerButtons').hidden = false;
    area.querySelector('.rouhPlayerFallback').hidden = false;
    iframe.addEventListener('error', () => {
      if (activePlayer?.iframe === iframe) area.querySelector('#rouhPlayerNote').textContent = t('embed-unavailable');
    });
    area.querySelector('.rouhPlayerScreen').replaceChildren(iframe);
    const player = {area, iframe, trigger, controller:null};
    activePlayer = player;
    // The native iframe starts independently. The official optional API reports
    // embedding restrictions; no private postMessage protocol or proxy is used.
    youtubeAPI().then(YT => {
      if (!YT || activePlayer !== player || !iframe.isConnected) return;
      try {
        player.controller = new YT.Player(iframe, {events:{
          onError: () => {
            if (activePlayer === player) area.querySelector('#rouhPlayerNote').textContent = t('embed-unavailable');
          }
        }});
      } catch (_) { /* Keep the native frame and original link if API setup fails. */ }
    });
    area.scrollIntoView({block:'start', behavior:'auto'});
    area.querySelector('[data-rouh-close]').focus({preventScroll:true});
  }
  async function enlarge() {
    const player = activePlayer;
    if (!player) return;
    const expanded = !player.area.classList.contains('rouhPlayerExpanded');
    player.area.classList.toggle('rouhPlayerExpanded', expanded);
    const button = player.area.querySelector('[data-rouh-enlarge]');
    button.setAttribute('aria-pressed', String(expanded));
    button.textContent = t(expanded ? 'reduce' : 'enlarge');
    try {
      if (expanded && player.area.requestFullscreen) await player.area.requestFullscreen();
      else if (!expanded && document.fullscreenElement === player.area) await document.exitFullscreen();
    } catch (_) { /* The enlarged in-page player remains available if fullscreen is denied. */ }
  }
  document.addEventListener('click', event => {
    if (event.target.closest('[data-rouh-close]')) close();
    else if (event.target.closest('[data-rouh-enlarge]')) enlarge();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && activePlayer) close(); });
  document.addEventListener('fullscreenchange', () => {
    if (!activePlayer || document.fullscreenElement === activePlayer.area) return;
    activePlayer.area.classList.remove('rouhPlayerExpanded');
    const button = activePlayer.area.querySelector('[data-rouh-enlarge]');
    button.setAttribute('aria-pressed', 'false');
    button.textContent = t('enlarge');
  });
  window.addEventListener('pagehide', () => close(false));
  document.addEventListener('error', event => {
    const img = event.target;
    if (!img.matches?.('#rouhView .rouhThumb img')) return;
    const button = img.closest('.rouhThumb');
    img.hidden = true;
    button.classList.add('rouhThumbnailUnavailable');
    if (!button.querySelector('.rouhThumbnailFallback')) {
      const placeholder = document.createElement('span');
      placeholder.className = 'rouhThumbnailFallback';
      placeholder.setAttribute('aria-hidden','true');
      placeholder.innerHTML = Zad.icon('play');
      button.append(placeholder);
    }
  }, true);
  document.addEventListener('click',e=>{const b=e.target.closest('[data-rouh-filter],[data-rouh-save],[data-rouh-play]');if(!b)return;if(b.dataset.rouhFilter){filter=b.dataset.rouhFilter;refresh(`[data-rouh-filter="${filter}"]`);}else if(b.dataset.rouhSave){const id=b.dataset.rouhSave,ids=new Set(saved());ids.has(id)?ids.delete(id):ids.add(id);Zad.storage.setItem(key,JSON.stringify([...ids]));refresh(`[data-rouh-save="${id}"]`);}else play(b.dataset.rouhPlay);});
  document.addEventListener('zad:route',()=>close(false));document.addEventListener('zad:language',()=>{close(false);const view=document.getElementById('rouhView');if(view)view.outerHTML=render();});
  window.ZadRouh={render,daily,saved};
})();

;
/* This pure view renders both the first HTTP response and later language changes. */
window.ZadHome = (() => {
  const names = {"enter":"gateways.2c860cedec","library":"gateways.fdf8eba0a0","iman":"gateways.249b9bc3b4","ilm":"gateways.9cfadeada3","media":"gateways.fe99b36520","rouh":"gateways.ca3dff37d8","daily":"gateways.f7c9bb7bc3","warrior":"gateways.017bfb0913","heart":"gateways.1f3b868f29","hadith":"gateways.a8cb26a080","seerah":"gateways.fb7e622386","watch":"gateways.ec9b349b68","publish":"gateways.2a6bd746b9"};
  const label = k => ZadI18n.t(names[k]);
  const esc = value => Zad.escape(value);
  const gateEmblems = {
    iman: 'M7 53V35c0-9 8-15 18-22 10 7 18 13 18 22v18 M3 54h44 M15 52V36c0-6 4-11 10-16 6 5 10 10 10 16v16 M25 9V4',
    ilm: 'M4 51h45 M6 17h8v31H6z M18 12h8v36h-8z M28 20l7-3 10 28-7 3z M9 22h2m10-4h2m-2 23h2',
    media: 'M4 22h33v26H4z M11 22v-7h32v26h-6 M18 15V8h32v26h-7 M16 29l10 6-10 6z',
    rouh: 'M5 45c9 2 16-7 24-5s13 0 21-4 M4 51c10 2 17-6 25-4s14 0 22-4 M33 29c-8 0-12-9-8-15-7 1-12 7-10 14s12 12 18 1z M42 14v7m-3.5-3.5h7'
  };
  function gatewayCard(cls, desc, tags, num) {
    const title=esc(label(cls)), action=esc(label('enter'));
    return `<article class="gateway-card ${cls}"><div class="gateway-card-top" aria-hidden="true"><span class="gateway-emblem"><svg class="icon" viewBox="0 0 56 60" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${gateEmblems[cls]}"/></svg></span><span class="gateway-number">${ZadI18n.number(Number(num),{minimumIntegerDigits:2})}</span></div><h2><a href="#${cls}">${title}</a></h2><p>${esc(ZadI18n.t(desc))}</p><div class="gateway-topics">${tags.map(k=>`<span>${esc(k.startsWith('rouh.')?ZadI18n.t(k):label(k))}</span>`).join('')}</div><a class="gateway-open" href="#${cls}" aria-label="${action} · ${title}">${action} ${Zad.icon('arrow')}</a></article>`;
  }
  function home() {
    const l=k=>esc(ZadI18n.t(k));
    return `<section class="riwaq-hero" aria-labelledby="riwaqTitle"><div class="riwaq-copy"><p class="riwaq-kicker">${l('gateways.da407e4ddd')}</p><h1 id="riwaqTitle"><span>${l('premium.head.first')}</span> <span>${l('premium.head.second')}</span></h1><p class="riwaq-blurb">${l('premium.home.description')}</p><div class="riwaq-actions"><a class="button" href="#wird">${Zad.icon('book')}${l('gateways.74c572e45c')}</a><a class="button riwaq-secondary" href="#library">${Zad.icon('library')}${esc(label('library'))}</a></div></div><div class="riwaq-art" aria-hidden="true"><span class="riwaq-stamp">ZAD EL-ISLAM</span></div></section>
    <div class="section-label"><h2>${l('gateways.cc21748c95')}</h2><span>${l('gateways.1ef1f01c0b')}</span></div>
    <div class="gateway-grid">${gatewayCard('iman','gateways.51eb3a24d8',['daily','warrior','heart'],'01')}${gatewayCard('ilm','gateways.d9f68f6e58',['hadith','library','seerah'],'02')}${gatewayCard('media','gateways.cd4d0d768f',['watch','publish'],'03')}${gatewayCard('rouh','rouh.description',['rouh.heart','rouh.worship','rouh.resolve'],'04')}</div>
    <nav class="quiet-links" aria-label="${l('edition.quick')}"><strong>${l('edition.quick')}</strong><a href="#wird-quranAudio">${Zad.icon('book')}${l('quran-reader.cbaea4a168')}</a><a href="#heart-tasbih">${Zad.icon('heart')}${l('quran-reader.ff27a05115')}</a><a href="#wird-search">${Zad.icon('search')}${l('quran-reader.d0f6edcf6d')}</a></nav>`;
  }

  return {render:home};
})();

;
(function() {
  'use strict';
  const root = document.getElementById('v21Gateway');
  const shell = document.getElementById('v21GatewayShell');
  if (!root || !shell) return;

  const LANG_KEY = 'zad_islam_language_v3';
  const LANGS = {
    ar: {
      name: 'العربية',
      dir: 'rtl',
      quran: 'ar'
    },
    en: {
      name: 'English',
      dir: 'ltr',
      quran: 'en'
    },
    fr: {
      name: 'Français',
      dir: 'ltr',
      quran: 'fr'
    },
    id: {
      name: 'Bahasa Indonesia',
      dir: 'ltr',
      quran: 'id'
    },
    tr: {
      name: 'Türkçe',
      dir: 'ltr',
      quran: 'tr'
    },
    ur: {
      name: 'اردو',
      dir: 'rtl',
      quran: 'ur'
    },
    es: {
      name: 'Español',
      dir: 'ltr',
      quran: 'es'
    }
  };
  const savedLanguage = Zad.storage.getItem(LANG_KEY);
  let lang = LANGS[savedLanguage] ? savedLanguage : 'ar';
  let currentView = 'home';
  const K = {
    brand: ZadI18n.pack("gateways.eeeabade98"),
    tagline: ZadI18n.pack("gateways.e2213f71e8"),
    basmala: ZadI18n.pack("gateways.189b463d3e"),
    choose: ZadI18n.pack("gateways.a4e4ccc0f0"),
    intro: ZadI18n.pack("gateways.c4e2f3b37f"),
    gateway: ZadI18n.pack("gateways.affee78400"),
    enter: ZadI18n.pack("gateways.2c860cedec"),
    back: ZadI18n.pack("gateways.731b070b34"),
    iman: ZadI18n.pack("gateways.249b9bc3b4"),
    ilm: ZadI18n.pack("gateways.9cfadeada3"),
    media: ZadI18n.pack("gateways.fe99b36520"),
    rouh: ZadI18n.pack("gateways.ca3dff37d8"),
    daily: ZadI18n.pack("gateways.f7c9bb7bc3"),
    warrior: ZadI18n.pack("gateways.017bfb0913"),
    heart: ZadI18n.pack("gateways.1f3b868f29"),
    hadith: ZadI18n.pack("gateways.a8cb26a080"),
    library: ZadI18n.pack("gateways.fdf8eba0a0"),
    aqidah: ZadI18n.pack("gateways.4c70ca74a0"),
    seerah: ZadI18n.pack("gateways.fb7e622386"),
    tafsir: ZadI18n.pack("gateways.47f4ac555b"),
    future: ZadI18n.pack("gateways.e4e88557d9"),
    watch: ZadI18n.pack("gateways.ec9b349b68"),
    publish: ZadI18n.pack("gateways.2a6bd746b9"),
    language: ZadI18n.pack("gateways.6520b21edd"),
    settingsLang: ZadI18n.pack("gateways.e31b73cf5d"),
    ready: ZadI18n.pack("gateways.ed8446a50d"),
    coming: ZadI18n.pack("gateways.ce2e71c3a1"),
    source: ZadI18n.pack("gateways.222f16153b")
  };

  function t(key) {
    const v = K[key];
    return v ? (v[lang] || v.en || v.ar) : key
  }

  function isRTL() {
    return LANGS[lang].dir === 'rtl'
  }

  function arrow() {
    return isRTL() ? '←' : '→'
  }

  function esc(x) {
    return String(x ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    } [c]))
  }

  function crescent() {
    return '<img src="assets/icons/crescent.svg" alt="" width="40" height="40">';
  }

  function top() {
    return '';
  }

  const home = () => ZadHome.render();

  function header(no, key, icon) {
    const parent = ['library', 'aqidah', 'seerah', 'tafsir', 'more'].includes(key) ? 'ilm' : 'home';
    return `<nav class="breadcrumb" aria-label="${ZadI18n.t("document-reader.95e840d5b7")}"><a href="#home">${ZadI18n.t("quran-reader.bfcf483079")}</a>${parent==='ilm'?`<span>/</span><a href="#ilm">${t('ilm')}</a>`:''}<span>/</span><span aria-current="page">${t(key)}</span></nav><div class="page-heading"><div class="riwaq-heading">${Zad.icon(({iman:'leaf',ilm:'library',library:'library',media:'play',seerah:'play',aqidah:'shield'})[key]||'book')}<h1>${t(key)}</h1></div><a class="text-link" href="#${parent}">${t('back')}</a></div>`;
  }

  function moduleCard(icon, title, desc, attrs = '') {
    const view = attrs.match(/data-v21-view="([^"]+)"/)?.[1],
      app = attrs.match(/data-v21-app="([^"]+)"/)?.[1];
    const route = view || app || 'home';
    return `<article class="module-card"><span class="module-icon">${Zad.icon(route==='media'||route==='seerah'?'play':route==='heart'?'heart':route==='zad'?'shield':'book')}</span><div><h3><a href="#${route}">${title}</a></h3><p>${desc}</p></div><a class="module-open" href="#${route}" aria-label="${esc(title)}">${Zad.icon('arrow')}</a></article>`;
  }

  function iman() {
    return `${header('1','iman','')}<p class="section-intro">${ZadI18n.t("gateways.ce2c630354")}</p><div class="module-grid">${moduleCard('',t('daily'),ZadI18n.t("gateways.10e8a74216"),'data-v21-app="wird"')}${moduleCard('',t('warrior'),ZadI18n.t("gateways.75dd1e8144"),'data-v21-app="zad"')}${moduleCard('',t('heart'),ZadI18n.t("gateways.de2cf7b81d"),'data-v21-app="heart"')}</div>`;
  }

  function ilm() {
    return `${header('','ilm','')}<p class="section-intro">${ZadI18n.t("gateways.a85877488a")}</p><div class="module-grid">${moduleCard('',t('hadith'),ZadI18n.t("gateways.a97250a750"),'data-v21-app="hadith"')}${moduleCard('',t('library'),ZadI18n.t("gateways.bfafdecace"),'data-v21-view="library"')}${moduleCard('',t('aqidah'),ZadI18n.t("gateways.521781d5f1"),'data-v21-view="aqidah"')}${moduleCard('',t('seerah'),ZadI18n.t("gateways.9e91de9bc3"),'data-v21-view="seerah"')}${moduleCard('',t('tafsir'),ZadI18n.t("gateways.ed65b3f68c"),'data-v21-view="tafsir"')}${moduleCard('',t('future'),ZadI18n.t("gateways.5a15992076"),'data-v21-view="more"')}</div><aside class="v21KnowledgeDisclaimer" role="note"><h3>${ZadI18n.t("gateways.4ccfe8b965")}</h3><p>${ZadI18n.t("gateways.ad2439f5e7")}</p></aside>`;
  }

  function library() {
    return `${header('','library','')}<p class="section-intro">${ZadI18n.t("gateways.e250de5d11")}</p>${ZadLibrary.render()}`;
  }
  window.zaFilterLibrary = ZadLibrary.filter;

  function aqidah() {
    const ar = lang === 'ar';
    return ("" + (header('2 / Creed','aqidah','☪️')) + "\n <div class=\"v21SectionIntro\">" + (ZadI18n.t("gateways.72300031dd")) + "</div>\n <div class=\"v21TopicGrid v21AqidahBooks\">\n   <article class=\"v21TopicCard v21AqidahBookCard\">\n     <div class=\"glyph\">☝️</div>\n     <h3>" + (ZadI18n.t("gateways.56ea67459d")) + "</h3>\n     <p>" + (ZadI18n.t("gateways.d528f49d2e")) + "</p>\n     <div class=\"v21AqidahBookActions\"><a class=\"v21AqidahPdfBtn\" href=\"reader.html?book=tawhid\" rel=\"noopener noreferrer\">" + (ZadI18n.t("gateways.3532fa93fb")) + "</a></div>\n   </article>\n   <article class=\"v21TopicCard v21AqidahBookCard\">\n     <div class=\"glyph\">📘</div>\n     <h3>" + (ZadI18n.t("gateways.535b860a94")) + "</h3>\n     <p>" + (ZadI18n.t("gateways.93d76c84a3")) + "</p>\n     <div class=\"v21AqidahBookActions\"><a class=\"v21AqidahPdfBtn\" href=\"reader.html?book=wasitiyyah\" rel=\"noopener noreferrer\">" + (ZadI18n.t("gateways.3532fa93fb")) + "</a></div>\n   </article>\n   <article class=\"v21TopicCard v21AqidahBookCard\">\n     <div class=\"glyph\">📗</div>\n     <h3>" + (ZadI18n.t("gateways.ab16e9ef1e")) + "</h3>\n     <p>" + (ZadI18n.t("gateways.d528f49d2e")) + "</p>\n     <div class=\"v21AqidahBookActions\"><a class=\"v21AqidahPdfBtn\" href=\"reader.html?book=usul\" rel=\"noopener noreferrer\">" + (ZadI18n.t("gateways.3532fa93fb")) + "</a></div>\n   </article>\n </div>\n <article class=\"v21AqidahAdvice\">\n   <div class=\"v21AqidahAdviceHead\"><h3>" + (ZadI18n.t("gateways.49d964d40f")) + "</h3></div>\n   <div class=\"v21AqidahAdviceText\" dir=\"rtl\" lang=\"ar\" data-no-ui-translate=\"true\">\n     <p>أهم كتب العقيدة وأعظمها وأنفعها القرآن العظيم؛ فهو أهم كتاب وأصدق كتاب وأعظم كتاب وأشرف كتاب، فعليك أن تعض عليه بالنواجذ وتكثر من تلاوته من أوله وآخره، فكله عقيدة وتوجيه إلى كل خير وتحذير من كل شر، فاقرأه بتدبر وعناية ورغبة في العلم واستقم على ما دل عليه قولا وعملا وعقيدة تجد فيه كل خير من أوله إلى آخره من الفاتحة إلى قُلْ أَعُوذُ بِرَبِّ النَّاسِ. تأمل ذلك الكتاب العظيم وأكثر من تلاوته وتدبر معانيه، ففيه بيان العقيدة التي رضيها الله لك ورضيها للمؤمنين.</p>\n     <p>ثم بعد ذلك عليك بكتب الحديث الشريف كالصحيحين وغيرهما، ثم كتب أهل العلم المعروفين بالعلم والفضل والعقيدة الصحيحة ككتب شيخ الإسلام ابن تيمية، ومنها [العقيدة الواسطية] و[التدمرية] و[الحموية] و[منهاج السنة] و[مجموع الفتاوى]، و[عقيدة ابن أبي زيد القيرواني] وشرح ابن أبي العز [للعقيدة الطحاوية] فهو شرح مفيد.</p>\n     <p>ومن ذلك كتب ابن القيم رحمه الله فهذه كتب طيبة ومفيدة، ومنها كتاب [فتح المجيد] للشيخ عبدالرحمن بن حسن، و[كتاب التوحيد] للشيخ الإمام محمد بن عبدالوهاب، و[كشف الشبهات]، و[ثلاثة الأصول] له أيضا، ومنها [الدرر السنية] المشتملة على فتاوى علماء نجد.</p>\n     <p>وأوصي طلبة العلم في ابتداء طلبهم أن يحفظوا كتاب الله أو ما تيسر منه، وأن يحفظوا [كتاب التوحيد]، و[كشف الشبهات]، و[ثلاثة الأصول] و[العقيدة الواسطية] فهي مختصرة في بيان التوحيد بأقسامه الثلاثة، والعقيدة السلفية، وهذه هي العقيدة التي دعا إليها الشيخ الإمام محمد بن عبدالوهاب رحمه الله وهي عقيدة السلف، وحقيقتها التمسك بالكتاب والسنة وما كان عليه سلف الأمة في العقيدة والأحكام حسبما دل عليه كتاب الله عز وجل وسنة رسوله محمد ﷺ وما درج عليه الصحابة وأتباعهم بإحسان، ويسميها بعض الناس العقيدة الوهابية ويحسب أنها عقيدة جديدة تخالف الكتاب والسنة، وليس الأمر كذلك وإنما هي العقيدة التي درج عليها سلف الأمة كما تقدم، ولكن الأعداء لقبوها بهذا اللقب تنفيرا منها ومن أهلها، وبعض الناس فعل ذلك جهلا وتقليدا لغيره.</p>\n     <p>فينبغي لطالب العلم ألا يغتر بذلك! وأن يعرف الحقيقة من كتبهم وما درجوا عليه لا من أقوال خصومهم ولا ممن يجهل عقيدتهم، نسأل الله للجميع الهداية والتوفيق.</p>\n   </div>\n   <div class=\"v21AqidahSource\">المصدر: مجموع فتاوى ومقالات الشيخ ابن باز (7/179) — <a href=\"https://binbaz.org.sa/fatwas/2025/%D8%A7%D9%87%D9%85-%D9%83%D8%AA%D8%A8-%D8%A7%D9%84%D8%B9%D9%82%D9%8A%D8%AF%D8%A9#footnote-1\" target=\"_blank\" rel=\"noopener noreferrer\">فتوى: أهم كتب العقيدة</a></div>\n </article>")
  }

  function seerah() {
    const ar = lang === 'ar';
    return `${header('2 / Seerah','seerah','🕋')}
 <div class="v21SectionIntro">${ZadI18n.t("gateways.4f48602b3f")}</div>
 <div class="v21SeerahSources">
   <article class="v21SeerahSourceCard">
     <div class="v21SeerahSourceIcon">🎙️</div>
     <div>
       <h3>${ZadI18n.t("gateways.c9f231b6c1")}</h3>
       <p>${ZadI18n.t("gateways.bc252d7a23")}</p>
       <div class="v21SeerahActions">
         <button type="button" data-seerah-playlist="PL6C03BCFE87398A78" data-seerah-title="${ZadI18n.t("gateways.c9f231b6c1")}">${ZadI18n.t("gateways.a0257180b9")}</button>
         <a href="https://youtube.com/playlist?list=PL6C03BCFE87398A78" target="_blank" rel="noopener noreferrer">${ZadI18n.t("gateways.4703a934ed")}</a>
       </div>
     </div>
   </article>
   <article class="v21SeerahSourceCard">
     <div class="v21SeerahSourceIcon">📚</div>
     <div>
       <h3>${ZadI18n.t("gateways.caf36c8088")}</h3>
       <p>${ZadI18n.t("gateways.faa5f32c2a")}</p>
       <div class="v21SeerahActions">
         <button type="button" data-seerah-playlist="PLn_8pZxJyaFCBet-FaZSxIiUc36VLhmyB" data-seerah-title="${ZadI18n.t("gateways.420354237c")}">${ZadI18n.t("gateways.a0257180b9")}</button>
         <a href="https://youtube.com/playlist?list=PLn_8pZxJyaFCBet-FaZSxIiUc36VLhmyB" target="_blank" rel="noopener noreferrer">${ZadI18n.t("gateways.4703a934ed")}</a>
       </div>
     </div>
   </article>
 </div>
 <div class="v21SeerahPlayer" id="v21SeerahPlayer">
   <div class="v21PlayerScreen">
     <div class="v21PlayerPlaceholder">▶<strong>${ZadI18n.t("gateways.25bcdd17b1")}</strong><small>${ZadI18n.t("gateways.87d3607292")}</small></div>
   </div>
 </div>`;
  }

  // Tafsir reader. Texts are the publisher's texts (quranenc.com data, copied per surah to data/tafsir/<book>/NNN.json) and are never edited.
  // Each surah file is fetched only when that surah is opened.
  const TAFSIR_BOOKS = {
    muyassar: {title: 'التفسير الميسر', credit: 'مجمع الملك فهد لطباعة المصحف الشريف (نص quranenc.com)'},
    mukhtasar: {title: 'المختصر في تفسير القرآن الكريم', credit: 'مركز تفسير للدراسات القرآنية (نص quranenc.com)'}
  };
  const tafsirState = {book: '', surah: 1};
  const tafsirCache = new Map();
  function tafsirQuranData() {
    try {
      if (typeof quran !== 'undefined' && quran && Array.isArray(quran.surahs)) return quran;
    } catch (_) {}
    try {
      const cached = JSON.parse(Zad.storage.getItem('quran_uthmani_cache_v2') || 'null');
      if (cached && Array.isArray(cached.surahs) && cached.surahs.length === 114) return cached;
    } catch (_) {}
    return null;
  }
  async function loadTafsirSurah(book, surah) {
    const key = book + ':' + surah;
    if (tafsirCache.has(key)) return tafsirCache.get(key);
    const response = await fetch(`data/tafsir/${book}/${String(surah).padStart(3, '0')}.json`, {cache: 'force-cache'});
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const list = await response.json();
    if (!Array.isArray(list) || !list.length || list.some(x => typeof x !== 'string')) throw new Error('bad data');
    tafsirCache.set(key, list);
    return list;
  }
  async function fillTafsirReader() {
    const box = document.getElementById('v21TafsirBody');
    if (!box || !tafsirState.book) return;
    const {book, surah} = tafsirState;
    box.textContent = 'جارٍ التحميل…';
    try {
      const list = await loadTafsirSurah(book, surah);
      if (tafsirState.book !== book || tafsirState.surah !== surah) return;
      let q = tafsirQuranData();
      if (!q) {
        // The app's own Quran text (same source and cache key as the reader). Without it the tafsir still shows, without the verse above it.
        try {
          const r = await Zad.fetch('https://api.alquran.cloud/v1/quran/quran-uthmani', {cache: 'force-cache'});
          const payload = r.ok ? await r.json() : null, d = payload && payload.data;
          if (d && Array.isArray(d.surahs) && d.surahs.length === 114 && d.surahs.reduce((n, x) => n + (x.ayahs || []).length, 0) === 6236) {
            q = d;
            try { Zad.storage.setItem('quran_uthmani_cache_v2', JSON.stringify(d)); } catch (_) {}
          }
        } catch (_) {}
        if (tafsirState.book !== book || tafsirState.surah !== surah) return;
      }
      const pick = document.getElementById('v21TafsirSurah');
      if (pick && q) [...pick.options].forEach((o, i) => { o.textContent = (i + 1) + '. ' + (q.surahs[i]?.name || 'سورة ' + (i + 1)); });
      const ayahs = q?.surahs?.[surah - 1]?.ayahs || [];
      const frag = document.createDocumentFragment();
      list.forEach((text, i) => {
        const item = document.createElement('article');
        item.className = 'v21TafsirAyah';
        const head = document.createElement('div');
        head.className = 'v21TafsirAyahHead';
        const no = document.createElement('span');
        no.className = 'v21TafsirAyahNo';
        no.textContent = String(i + 1);
        head.append(no);
        const quranText = ayahs.length === list.length ? ayahs[i]?.text : '';
        if (quranText) {
          const qt = document.createElement('div');
          qt.className = 'v21TafsirQuranText';
          qt.lang = 'ar';
          qt.textContent = quranText;
          head.append(qt);
        }
        const body = document.createElement('p');
        body.className = 'v21TafsirText';
        body.lang = 'ar';
        body.dir = 'rtl';
        body.textContent = text;
        item.append(head, body);
        frag.append(item);
      });
      box.replaceChildren(frag);
      box.dataset.loaded = book + ':' + surah + ':' + list.length;
    } catch (_) {
      if (tafsirState.book === book && tafsirState.surah === surah) box.textContent = 'تعذر تحميل ملف هذه السورة. جرّب مرة أخرى.';
    }
  }
  function tafsirReaderView() {
    const info = TAFSIR_BOOKS[tafsirState.book], q = tafsirQuranData();
    const options = Array.from({length: 114}, (_, i) => `<option value="${i + 1}"${i + 1 === tafsirState.surah ? ' selected' : ''}>${i + 1}. ${Zad.escape(q?.surahs?.[i]?.name || 'سورة ' + (i + 1))}</option>`).join('');
    return `${header('2 / Tafsir','tafsir','📖')}
 <section class="v21TafsirReader" dir="rtl" lang="ar">
   <div class="v21TafsirReaderBar">
     <button type="button" class="secondary" data-taf-back>← كتب التفسير</button>
     <h2>${Zad.escape(info.title)}</h2>
     <label>السورة <select id="v21TafsirSurah" data-taf-surah>${options}</select></label>
   </div>
   <p class="v21TafsirCredit">${Zad.escape(info.credit)}. نص التفسير كما هو دون تعديل، ويُحمَّل ملف السورة المختارة فقط.</p>
   <div id="v21TafsirBody" aria-live="polite"></div>
 </section>`;
  }
  function tafsir() {
    if (tafsirState.book) return tafsirReaderView();
    return `${header('2 / Tafsir','tafsir','📖')}
 <div class="v21SectionIntro">${ZadI18n.t("gateways.5ad5f8154f")}</div>
 <div class="v21TopicGrid v21TafsirBooks">
   <article class="v21TopicCard v21TafsirBookCard">
     <div class="glyph">📙</div>
     <h3>${ZadI18n.t("gateways.3c3ac0d11f")}</h3>
     <p>${ZadI18n.t("gateways.c65adcc616")}</p>
     <button type="button" class="v21TafsirPdfBtn v21TafsirReadNow" data-taf-open="muyassar">${ZadI18n.t("gateways.zadReadNow")}</button>
   </article>
   <article class="v21TopicCard v21TafsirBookCard">
     <div class="glyph">📕</div>
     <h3>${ZadI18n.t("gateways.47b4e963f6")}</h3>
     <p>${ZadI18n.t("gateways.e36909e78b")}</p>
     <button type="button" class="v21TafsirPdfBtn v21TafsirReadNow" data-taf-open="mukhtasar">${ZadI18n.t("gateways.zadReadNow")}</button>
   </article>
 </div>`;
  }

  function more() {
    return `${header('','future','')}<div class="empty-state"><h2>${t('coming')}</h2><p>${ZadI18n.t("gateways.7149130b14")}</p><a class="button secondary" href="#library">${t('library')}</a></div>`;
  }

  function media() {
    const ar = lang === 'ar';
    return `${header('','media','')}<p class="section-intro">${ZadI18n.t("gateways.4e184d3ea7")}</p><div class="v21MediaTabs" role="tablist" aria-label="${t('media')}"><button type="button" class="active" data-v21-media-tab="watch" role="tab" aria-selected="true" aria-controls="talkWatch">${t('watch')}</button><button type="button" data-v21-media-tab="publish" role="tab" aria-selected="false" aria-controls="talkPublish">${t('publish')}</button></div><div id="talkWatch" data-v21-media-pane="watch" role="tabpanel"><div class="empty-state" role="status">${ZadI18n.t("gateways.95c22c9a49")}</div></div><div id="talkPublish" class="hidden" data-v21-media-pane="publish" role="tabpanel"><div class="v21SubmitCard"><h2>${t('publish')}</h2><p class="status">${ZadI18n.t("gateways.c08f99a524")}</p><label for="v21VideoTitle">${ZadI18n.t("quran-reader.05b630f570")}</label><input id="v21VideoTitle" maxlength="140" required placeholder="${ZadI18n.t("gateways.a6037b4542")}"><label for="v21VideoFile">${ZadI18n.t("gateways.d9fcada57a")}</label><input id="v21VideoFile" type="file" accept="video/mp4,video/webm,video/quicktime,video/x-m4v" required><button type="button" data-v21-submit-video>${ZadI18n.t("quran-reader.fab2b68a6c")}</button><div class="v21SubmitStatus" id="v21SubmitStatus" role="status" aria-live="polite"></div></div></div>`;
  }

  function rouh() {
    return window.ZadRouh.render();
  }
  const views = {
    home,
    iman,
    ilm,
    library,
    aqidah,
    seerah,
    tafsir,
    more,
    media,
    rouh
  };

  function render(view, instant = false) {
    currentView = views[view] ? view : 'home';
    window.stopAllQuranAudio?.();
    document.querySelectorAll('video').forEach(v => v.pause());
    document.body.classList.remove('v21AppMode');
    delete document.body.dataset.v21Context;
    root.style.display = 'block';
    document.querySelectorAll('#wirdModule,#zadModule,#heartModule,#hadithModule').forEach(e => e.classList.add('hidden'));
    document.querySelector('nav.tabs')?.classList.add('hidden');
    if (shell.dataset.initial === 'ar' && currentView === 'home' && lang === 'ar' && shell.firstElementChild) {
      delete shell.dataset.initial;
    } else {
      delete shell.dataset.initial;
      shell.innerHTML = views[currentView]();
    }
    applyLanguage(false);
    Zad.setRouteHash(currentView);
    document.dispatchEvent(new CustomEvent('zad:route', {
      detail: {
        view: currentView
      }
    }));
    if (currentView === 'media') window.zadTalkRefresh?.();
    window.scrollTo({
      top: 0,
      behavior: 'auto'
    });
  }
  window.__v21Render = render;

  function ensureLanguagePanel() {
    let p = document.getElementById('v21LanguagePanel');
    if (p) return p;
    p = document.createElement('section');
    p.id = 'v21LanguagePanel';
    p.setAttribute('aria-hidden', 'true');
    p.innerHTML = `<div class="v21LangCard"><div class="v21LangHead"><h2><span id="v21LangTitle"></span></h2><button type="button" data-lang-close aria-label="Close">×</button></div><div class="v21LangOptions">${Object.entries(LANGS).map(([c,x])=>`<button type="button" data-v21-lang="${c}">${x.name}</button>`).join('')}</div><div class="v21LangNote" id="v21LangNote"></div></div>`;
    document.body.appendChild(p);
    p.addEventListener('click', e => {
      if (e.target === p || e.target.closest('[data-lang-close]')) closeLanguage();
      const b = e.target.closest('[data-v21-lang]');
      if (b) setLanguage(b.dataset.v21Lang)
    });
    return p;
  }

  function openLanguage() {
    const p = ensureLanguagePanel();
    p.classList.add('show');
    p.setAttribute('aria-hidden', 'false');
    refreshLanguagePanel();
    requestAnimationFrame(()=>p.querySelector('[aria-pressed="true"]')?.focus());
  }

  function closeLanguage() {
    const p = document.getElementById('v21LanguagePanel');
    if (p) {
      p.classList.remove('show');
      p.setAttribute('aria-hidden', 'true')
    }
  }

  function refreshLanguagePanel() {
    const p = ensureLanguagePanel();
    p.querySelector('#v21LangTitle').textContent = t('language');
    p.querySelector('#v21LangNote').textContent = t('settingsLang');
    p.querySelectorAll('[data-v21-lang]').forEach(b => {const selected=b.dataset.v21Lang === lang;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));b.lang=b.dataset.v21Lang;b.dir=LANGS[b.dataset.v21Lang].dir;});
    p.querySelector('[data-lang-close]').setAttribute('aria-label', ZadI18n.t("settings.ca90c297b0"));
  }

  function setLanguage(code) {
    if (!LANGS[code]) return;
    const route = window.ZadCurrentRoute || currentView;
    // Keep the actual file input and in-flight upload nodes while rebuilding localized chrome.
    const publishOpen=route==='media' && !document.getElementById('talkPublish')?.classList.contains('hidden');
    const draftNodes=route==='media'?['#v21VideoTitle','#v21VideoFile','[data-v21-submit-video]','#v21SubmitStatus','#zadTalkUploadProgress'].map(selector=>({selector,node:document.querySelector(selector)})).filter(x=>x.node):[];
    const oldLocale=ZadI18n.locale;
    const statusNode=document.getElementById('v21SubmitStatus');
    const statusKey=statusNode?Object.keys(ZadI18nCatalog).find(k=>k.startsWith('talk.')&&ZadI18nCatalog[k][oldLocale]===statusNode.textContent):null;
    lang = code;
    Zad.storage.setItem(LANG_KEY, lang);
    applyLanguage(true);
    closeLanguage();
    if (window.ZadNavigate) window.ZadNavigate(route, {
      replace: true
    });
    else render(currentView, true);
    for(const {selector,node} of draftNodes){
      const next=document.querySelector(selector);
      if(next){
        if(node.tagName==='INPUT')node.placeholder=next.placeholder;
        if(node.tagName==='BUTTON')node.textContent=next.textContent;
        next.replaceWith(node);
      }else if(node.id==='zadTalkUploadProgress')document.getElementById('v21SubmitStatus')?.before(node);
    }
    if(statusKey&&statusNode)statusNode.textContent=ZadI18n.t(statusKey);
    if(publishOpen)document.querySelector('[data-v21-media-tab="publish"]')?.click();
    window.v22OnLanguageChange?.();
    document.dispatchEvent(new CustomEvent('zad:language'));
  }

  function applyLanguage(walk = true) {
    ZadI18n.setLocale(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = LANGS[lang].dir;
    document.documentElement.dataset.v21Lang = lang;
    const code = document.getElementById('v21FloatingLangCode');
    if (code) code.textContent = lang.toUpperCase();
    const rb = document.querySelector('#v21ReturnButton span');
    if (rb) rb.textContent = ZadI18n.t("quran-reader.113ffcc460");
    const fl = document.getElementById('v21FloatingLanguage');
    if (fl) fl.setAttribute('aria-label', t('language'));
    if (walk) requestAnimationFrame(() => {
      const active = [...document.querySelectorAll('#wirdModule,#zadModule,#heartModule,#hadithModule')].find(el => !el.classList.contains('hidden'));
      if (active) ZadI18n.apply(active);
      window.v22TranslateActive?.()
    });
    refreshLanguagePanel();
  }
  window.ZadSetLanguage = setLanguage;
  window.ZadGatewayLabel = t;
  window.v21OpenLanguage = openLanguage;
  window.v21CloseLanguage = closeLanguage;

  function openExisting(app) {
    window.ZadNavigate?.(app);
  }
  window.v21ShowGateway = function() {
    document.body.classList.remove('v21AppMode');
    delete document.body.dataset.v21Context;
    root.style.display = 'block';
    try {
      document.querySelectorAll('#wirdModule,#zadModule,#heartModule,#hadithModule').forEach(x => x.classList.add('hidden'))
    } catch (e) {}
    render('home', true)
  };
  window.zadGoHome = function(e) {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    window.v21ShowGateway()
  };

  shell.addEventListener('click', e => {
    const action = e.target.closest('[data-v21-action]');
    if (action) {
      if (action.dataset.v21Action === 'language') openLanguage();
      if (action.dataset.v21Action === 'palette') {
        const p = document.getElementById('zaGatewayPalette');
        if (p) p.classList.toggle('hidden');
      }
      return
    }
    const tb = e.target.closest('[data-taf-open]');
    if (tb) { tafsirState.book = tb.dataset.tafOpen; tafsirState.surah = 1; render('tafsir'); fillTafsirReader(); return }
    if (e.target.closest('[data-taf-back]')) { tafsirState.book = ''; render('tafsir'); return }
    const v = e.target.closest('[data-v21-view]');
    if (v) {
      if (v.dataset.v21View === 'tafsir') tafsirState.book = '';
      render(v.dataset.v21View);
      return
    }
    const a = e.target.closest('[data-v21-app]');
    if (a) {
      openExisting(a.dataset.v21App);
      return
    }
    const tab = e.target.closest('[data-v21-media-tab]');
    if (tab) {
      const key = tab.dataset.v21MediaTab;
      shell.querySelectorAll('[data-v21-media-tab]').forEach(b => {
        b.classList.toggle('active', b === tab);
        b.setAttribute('aria-selected', String(b === tab));
      });
      document.querySelectorAll('video').forEach(v => v.pause());
      shell.querySelectorAll('[data-v21-media-pane]').forEach(p => p.classList.toggle('hidden', p.dataset.v21MediaPane !== key));
      return
    }

  });
  shell.addEventListener('change', e => {
    if (e.target.matches('[data-taf-surah]')) { tafsirState.surah = Number(e.target.value) || 1; fillTafsirReader() }
  });
  shell.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-v21-view]')) {
      e.preventDefault();
      render(e.target.dataset.v21View)
    }
  });

  // --- Quran reader inspired by the clean verse-by-verse workflow of Quran.com ---
  const QV = {
    arabic: true,
    translation: lang !== 'ar',
    tajweed: true,
    translationLang: lang === 'ar' ? 'en' : LANGS[lang].quran
  };
  const qvTajweedCache = new Map(),
    qvOriginalArabic = new WeakMap();

  function qvText(key) {
    const pack = {
      verseByVerse: ZadI18n.pack("gateways.aa0820116b"),
      arabic: ZadI18n.pack("gateways.d274159863"),
      translation: ZadI18n.pack("gateways.d88673aeea"),
      tajweed: ZadI18n.pack("gateways.95fe8d9773"),
      page: ZadI18n.pack("gateways.050b74cfd8"),
      juz: ZadI18n.pack("gateways.f74f9b04c7"),
      hizb: ZadI18n.pack("gateways.6a66dd52e0"),
      surah: ZadI18n.pack("gateways.c15b3a94c1"),
      loading: ZadI18n.pack("gateways.693423b7e5"),
      unavailable: ZadI18n.pack("gateways.90d22eb477")
    }
    return (pack[key] || {})[lang] || (pack[key] || {}).en || key
  }

  function qvApiLang() {
    const c = QV.translationLang;
    return ['en', 'fr', 'id', 'tr', 'ur', 'es'].includes(c) ? c : 'en'
  }

  function cleanHtmlText(html) {
    return Zad.plainHTML(html).replace(/\s+/g, ' ').trim();
  }
  async function qvTranslations(chapter, code) {
    return ZadQuranSources.translations(chapter, code);
  }
  async function qvTajweed(chapter) {
    try {
      const r = await Zad.fetch('https://api.quran.com/api/v4/quran/verses/uthmani_tajweed?chapter_number=' + Number(chapter));
      if (!r.ok) return new Map();
      const j = await r.json();
      return new Map((j.verses || []).map(v => [v.verse_key, Zad.tajweedHTML(v.text_uthmani_tajweed)]));
    } catch (_) {
      return new Map();
    }
  }

  function qvKeyForBlock(block) {
    const x = block.querySelector('[id^="audioStatus_"]') || block.querySelector('[id^="tafsirBtn_"]');
    const m = x?.id.match(/_(\d+)_(\d+)$/);
    return m ? `${Number(m[1])}:${Number(m[2])}` : null
  }

  function qvMetaForKey(key) {
    try {
      const [s, a] = key.split(':').map(Number);
      return flatAyahs.find(x => x.surahNumber === s && x.numberInSurah === a) || null
    } catch (e) {
      return null
    }
  }

  function qvUpdateMeta() {
    const first = document.querySelector('#wirdContent .ayahBlock[data-qv-key],#searchResults .ayahBlock[data-qv-key]');
    const box = document.getElementById('qvReaderMeta');
    if (!first || !box) return;
    const meta = qvMetaForKey(first.dataset.qvKey);
    if (!meta) return;
    const h = meta.hizbQuarter ? Math.ceil(meta.hizbQuarter / 4) : '';
    box.textContent = `${qvText('page')} ${meta.page||'—'}   ${qvText('juz')} ${meta.juz||'—'}   ${qvText('hizb')} ${h||'—'}`
  }

  function qvFillSurahSelect() {
    const sel = document.getElementById('qvSurahSelect');
    if (!sel || typeof quran === 'undefined' || !quran?.surahs) return;
    const cur = sel.value;
    sel.innerHTML = quran.surahs.map(s => `<option value="${s.number}">${s.number}. ${lang==='ar'?esc(s.name):esc(s.englishName||s.name)}</option>`).join('');
    if (cur) sel.value = cur
  }

  function ensureReaderControls() {
    const content = document.getElementById('wirdContent');
    if (!content || document.getElementById('qvReaderBar')) return;
    const card = content.closest('.card');
    if (!card) return;
    const bar = document.createElement('div');
    bar.id = 'qvReaderBar';
    bar.className = 'qvReaderBar';
    bar.innerHTML = ("<div class=\"qvReaderTop\"><div class=\"qvSurah\"><label for=\"qvSurahSelect\">" + (qvText('surah')) + "</label><select id=\"qvSurahSelect\"></select></div><div id=\"qvReaderMeta\" class=\"qvReaderMeta\">—</div></div><div class=\"qvReaderModes\"><button type=\"button\" class=\"active\" disabled>▤ " + (qvText('verseByVerse')) + "</button><button type=\"button\" data-qv-toggle=\"arabic\">" + ZadI18n.html("gateways.19e14982ec",{v0:(qvText('arabic'))}) + "</button><button type=\"button\" data-qv-toggle=\"translation\">A " + (qvText('translation')) + "</button><button type=\"button\" data-qv-toggle=\"tajweed\">◉ " + (qvText('tajweed')) + "</button><select id=\"qvTranslationLang\" aria-label=\"" + (qvText('translation')) + "\">" + (['en','fr','id','tr','ur','es'].map(c=>`<option value="${c}">${LANGS[c].name}</option>`).join('')) + "</select></div><div class=\"qvSource\">" + (t('source')) + "</div>");
    card.insertBefore(bar, content);
    qvFillSurahSelect();
    document.getElementById('qvTranslationLang').value = QV.translationLang;
    bar.addEventListener('click', e => {
      const b = e.target.closest('[data-qv-toggle]');
      if (!b) return;
      const k = b.dataset.qvToggle;
      QV[k] = !QV[k];
      qvSyncButtons();
      qvEnhanceAll(true)
    });
    bar.querySelector('#qvTranslationLang').addEventListener('change', e => {
      QV.translationLang = e.target.value;
      QV.translation = true;
      qvSyncButtons();
      qvEnhanceAll(true)
    });
    bar.querySelector('#qvSurahSelect').addEventListener('change', e => {
      try {
        renderSurah(Number(e.target.value));
        setTimeout(() => qvEnhanceAll(true), 0)
      } catch (err) {
        console.warn(err)
      }
    });
    qvSyncButtons()
  }

  function qvSyncButtons() {
    document.querySelectorAll('[data-qv-toggle]').forEach(b => b.classList.toggle('active', !!QV[b.dataset.qvToggle]));
    const sel = document.getElementById('qvTranslationLang');
    if (sel) sel.classList.toggle('hidden', !QV.translation)
  }
  async function qvEnhanceBlock(block, force = false) {
    const key = qvKeyForBlock(block);
    if (!key) return;
    block.dataset.qvKey = key;
    block.classList.add('qvVerse');
    const [chapter] = key.split(':').map(Number);
    const ar = block.querySelector('.ayahText');
    if (ar) {
      ar.classList.add('qvArabic');
      if (!qvOriginalArabic.has(ar)) qvOriginalArabic.set(ar, ar.innerHTML);
      ar.style.display = QV.arabic ? '' : 'none'
    }
    block.querySelectorAll('[id^="tafsirBtn_"],.tafsirBox').forEach(x => x.remove());
    let tr = block.querySelector('.qvTranslation');
    if (!tr) {
      tr = document.createElement('div');
      tr.className = 'qvTranslation';
      tr.setAttribute('dir', LANGS[QV.translationLang]?.dir || 'ltr');
      ar?.insertAdjacentElement('afterend', tr)
    }
    tr.style.display = QV.translation ? '' : 'none';
    tr.dir = LANGS[QV.translationLang]?.dir || 'ltr';
    if (QV.translation) {
      tr.textContent = qvText('loading');
      try {
        const map = await qvTranslations(chapter, qvApiLang());
        tr.textContent = map.get(key) || qvText('unavailable')
      } catch (e) {
        tr.textContent = qvText('unavailable')
      }
    }
    if (ar) {
      if (QV.tajweed) {
        try {
          const map = await qvTajweed(chapter);
          const html = map.get(key);
          if (html) ar.innerHTML = html
        } catch (e) {
          ar.innerHTML = qvOriginalArabic.get(ar)
        }
      } else ar.innerHTML = qvOriginalArabic.get(ar)
    }
  }
  let qvToken = 0;
  async function qvEnhanceAll(force = false) {
    const blocks = [...document.querySelectorAll('#searchResults .ayahBlock')];
    const token = ++qvToken;
    for (const b of blocks) {
      if (token !== qvToken) return;
      await qvEnhanceBlock(b, force)
    }
    qvSyncButtons()
  }

  function initQuranReader() {
    document.querySelector('#wirdModule #books')?.remove();
    document.querySelector('#wirdModule #tab-books')?.remove();
    document.querySelectorAll('#wirdModule [id^="tafsirBtn_"],#wirdModule .tafsirBox').forEach(x => x.remove());

    /* The newer v22 Quran reader is now the only Daily-Wird reader.
       Keep the legacy node for old calculations, but never render/show/enhance it. */
    const oldBar = document.getElementById('qvReaderBar');
    if (oldBar) oldBar.remove();
    const c = document.getElementById('wirdContent');
    if (c) {
      c.hidden = true;
      c.setAttribute('aria-hidden', 'true');
      c.style.setProperty('display', 'none', 'important');
    }

    /* Search remains functional without starting the old Daily-Wird observer. */
    const sr = document.getElementById('searchResults');
    if (sr && !sr.dataset.qvObserved) {
      sr.dataset.qvObserved = '1';
      new MutationObserver(() => requestAnimationFrame(() => qvEnhanceAll())).observe(sr, {
        childList: true,
        subtree: false
      });
    }
  }

  function qvOnInterfaceLanguageChange() {
    QV.translationLang = lang === 'ar' ? 'en' : qvApiLangFromInterface();
    QV.translation = lang !== 'ar';
    setTimeout(() => {
      initQuranReader();
      qvEnhanceAll(true)
    }, 0)
  }

  function qvApiLangFromInterface() {
    return ['en', 'fr', 'id', 'tr', 'ur', 'es'].includes(lang) ? lang : 'en'
  }
  window.v21LoadSeerahVideo = function(url, title = '') {
    const p = document.getElementById('v21SeerahPlayer');
    if (!p) return;
    const yt = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/);
    if (yt) {
      p.innerHTML = `<iframe class="v21PlayerFrame" src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="${esc(title||ZadI18n.t('gateways.fb7e622386'))}" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
    } else {
      p.innerHTML = `<video class="v21PlayerVideo" controls playsinline preload="metadata" src="${esc(Zad.mediaURL(url))}"></video>`
    }
  };
  window.v21LoadSeerahPlaylist = function(listId, title = '') {
    const p = document.getElementById('v21SeerahPlayer');
    if (!p || !/^[A-Za-z0-9_-]{10,}$/.test(String(listId))) return;

    /* Direct YouTube embed. This works when index.html is served by GitHub Pages
       because the page sends a real HTTPS Referer. No seerah-player.html needed. */
    const src = 'https://www.youtube.com/embed/videoseries' +
      '?list=' + encodeURIComponent(listId) +
      '&playsinline=1&rel=0&modestbranding=1';

    p.innerHTML = `<div class="v21InSitePlayerShell">
   <div class="v21InSitePlayerHead">
     <span class="v21InSiteLiveDot"></span>
     <strong>${esc(title||ZadI18n.t("gateways.fb7e622386"))}</strong>
     <a href="https://youtube.com/playlist?list=${encodeURIComponent(listId)}" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
   </div>
   <iframe class="v21PlayerFrame v21InSiteIframe"
     src="${src}"
     title="${esc(title||ZadI18n.t('gateways.fb7e622386'))}"
     loading="eager"
     referrerpolicy="strict-origin-when-cross-origin"
     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
     allowfullscreen></iframe>
 </div>`;
    p.scrollIntoView({
      behavior: 'auto',
      block: 'start'
    });
  };
  document.addEventListener('click', function(e) {
    const b = e.target.closest('[data-seerah-playlist]');
    if (!b) return;
    e.preventDefault();
    window.v21LoadSeerahPlaylist?.(b.dataset.seerahPlaylist, b.dataset.seerahTitle || '');
  }, true);

  // Public UI never exposes moderation. A future admin console should be a separate protected route backed by server-side/RLS authorization.
  window.v21OpenAdminReview = undefined;

  // Settings language row.
  function addSettingsLanguage() {
    const list = document.querySelector('#globalSettingsPanel .globalSettingsList');
    if (!list || list.querySelector('.v21SettingsLanguageRow')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'globalSettingsRow v21SettingsLanguageRow';
    b.innerHTML = '<span class="settingsRowIcon">🌐</span><span class="settingsRowText"><b>' + t('language') + '</b><small>Arabic · English · Français · Indonesia · Türkçe · اردو · Español</small></span><span class="settingsChevron">←</span>';
    b.addEventListener('click', () => {
      window.globalCloseSettings?.();
      openLanguage()
    });
    list.insertBefore(b, list.firstElementChild)
  }

  applyLanguage(false);
  ensureLanguagePanel();
  addSettingsLanguage();
  render('home', true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => {
    addSettingsLanguage();
    applyLanguage(true)
  }, {
    once: true
  });
  else applyLanguage(true);
})();


;
(function() {
  'use strict';
  // Reader-specific keys extend the existing catalog; no other page loads this module.
  Object.assign(window.ZadI18nCatalog, {
  "quran-reader.wird-silent": {
    "ar": "الحروف غير المنطوقة",
    "en": "Silent letters",
    "fr": "Lettres non prononcées",
    "id": "Huruf tidak dibaca",
    "tr": "Okunmayan harfler",
    "ur": "نہ پڑھے جانے والے حروف",
    "es": "Letras no pronunciadas"
  },
  "quran-reader.wird-normal-madd": {
    "ar": "المد الطبيعي (حركتان)",
    "en": "Normal madd (2)",
    "fr": "Madd naturel (2 temps)",
    "id": "Mad asli (2 harakat)",
    "tr": "Tabii med (2 hareke)",
    "ur": "مدِ طبیعی (۲ حرکات)",
    "es": "Madd natural (2 tiempos)"
  },
  "quran-reader.wird-separated-madd": {
    "ar": "المد الجائز (٢/٤/٦)",
    "en": "Permissible madd (2/4/6)",
    "fr": "Madd permis (2/4/6)",
    "id": "Mad jaiz (2/4/6)",
    "tr": "Caiz med (2/4/6)",
    "ur": "مدِ جائز (۲/۴/۶)",
    "es": "Madd permitido (2/4/6)"
  },
  "quran-reader.wird-connected-madd": {
    "ar": "المد المتصل (٤/٥)",
    "en": "Connected madd (4/5)",
    "fr": "Madd lié (4/5)",
    "id": "Mad muttasil (4/5)",
    "tr": "Muttasıl med (4/5)",
    "ur": "مدِ متصل (۴/۵)",
    "es": "Madd unido (4/5)"
  },
  "quran-reader.wird-necessary-madd": {
    "ar": "المد اللازم (٦)",
    "en": "Necessary madd (6)",
    "fr": "Madd nécessaire (6)",
    "id": "Mad lazim (6)",
    "tr": "Lazım med (6)",
    "ur": "مدِ لازم (۶)",
    "es": "Madd necesario (6)"
  },
  "quran-reader.wird-ghunnah-ikhfa": {
    "ar": "الغنة والإخفاء",
    "en": "Ghunnah / ikhfa’",
    "fr": "Ghunnah / ikhfa’",
    "id": "Gunnah / ikhfa",
    "tr": "Gunne / ihfa",
    "ur": "غنہ / اخفاء",
    "es": "Ghunnah / ikhfa"
  },
  "quran-reader.wird-qalqala": {
    "ar": "القلقلة",
    "en": "Qalqala (echo)",
    "fr": "Qalqala (écho)",
    "id": "Qalqalah",
    "tr": "Kalkale",
    "ur": "قلقلہ",
    "es": "Qalqala (eco)"
  },
  "quran-reader.wird-tafkhim": {
    "ar": "التفخيم (حروف خ ص ض غ ط ق ظ، قاعدة من التطبيق)",
    "en": "Tafkhim (letters خ ص ض غ ط ق ظ, the app's own rule)",
    "fr": "Tafkhim (lettres خ ص ض غ ط ق ظ, règle propre à l'application)",
    "id": "Tafkhim (huruf خ ص ض غ ط ق ظ, aturan dari aplikasi)",
    "tr": "Tefhim (خ ص ض غ ط ق ظ harfleri, uygulamanın kendi kuralı)",
    "ur": "تفخیم (حروف خ ص ض غ ط ق ظ، ایپ کا اپنا قاعدہ)",
    "es": "Tafkhim (letras خ ص ض غ ط ق ظ, regla propia de la app)"
  },
  "quran-reader.wird-fallback": {
    "ar": "تعذر تحميل ألوان التجويد كاملةً؛ تُعرض الآيات غير المتاحة بدون تلوين.",
    "en": "Some Tajweed colors could not be loaded. Unavailable verses remain in plain Uthmani text.",
    "fr": "Certaines couleurs de tajwid sont indisponibles. Les versets concernés restent en écriture uthmani sans couleurs.",
    "id": "Sebagian warna tajwid tidak dapat dimuat. Ayat terkait tetap ditampilkan dalam teks Usmani tanpa warna.",
    "tr": "Bazı tecvid renkleri yüklenemedi. İlgili ayetler renksiz Osmanî metinle gösteriliyor.",
    "ur": "تجوید کے بعض رنگ لوڈ نہیں ہو سکے۔ متعلقہ آیات بغیر رنگ کے رسمِ عثمانی میں دکھائی جا رہی ہیں۔",
    "es": "No se pudieron cargar algunos colores de tajwid. Los versículos afectados conservan el texto uthmani sin colores."
  },
  "quran-reader.wird-provider": {
    "ar": "وضع التجويد يعرض نص Quran.com بألوانه. قد يختلف الرسم عن النص العادي في بعض العلامات. نص المصحف الأصلي في التطبيق لم يتغير.",
    "en": "Tajweed mode shows Quran.com text with its colors. Some marks may be written differently from the plain text. The app's own Quran text is unchanged.",
    "fr": "Le mode tajwid affiche le texte de Quran.com avec ses couleurs. Certains signes peuvent différer du texte simple. Le texte coranique de l'application n'est pas modifié.",
    "id": "Mode tajwid menampilkan teks Quran.com berwarna. Beberapa tanda bisa berbeda dari teks biasa. Teks Al-Qur'an di aplikasi tidak diubah.",
    "tr": "Tecvid modu Quran.com metnini renkleriyle gösterir. Bazı işaretler düz metinden farklı yazılmış olabilir. Uygulamanın kendi Kur'an metni değişmedi.",
    "ur": "تجوید موڈ Quran.com کا متن رنگوں کے ساتھ دکھاتا ہے۔ بعض علامات سادہ متن سے مختلف ہو سکتی ہیں۔ ایپ کا اپنا قرآنی متن تبدیل نہیں ہوا۔",
    "es": "El modo tajwid muestra el texto de Quran.com con sus colores. Algunas marcas pueden diferir del texto simple. El texto coránico de la app no se modifica."
  },
  "quran-reader.wird-legend": {
    "ar": "ألوان التجويد",
    "en": "Tajweed colors",
    "fr": "Couleurs du tajwid",
    "id": "Warna tajwid",
    "tr": "Tecvid renkleri",
    "ur": "تجوید کے رنگ",
    "es": "Colores del tajwid"
  },
  "quran-reader.wird-choose-ayah": {
    "ar": "اختر رقم آية للاستماع إليها.",
    "en": "Select a verse number to listen.",
    "fr": "Sélectionnez le numéro d’un verset pour l’écouter.",
    "id": "Pilih nomor ayat untuk mendengarkan.",
    "tr": "Dinlemek için ayet numarasını seçin.",
    "ur": "سننے کے لیے آیت کا نمبر منتخب کریں۔",
    "es": "Selecciona el número de un versículo para escucharlo."
  }
});
  Object.assign(window.ZadI18nCatalog, {
  "quran-reader.wird-enabled": {
    "ar": "التجويد: مفعّل",
    "en": "Tajweed: on",
    "fr": "Tajwid : activé",
    "id": "Tajwid: aktif",
    "tr": "Tecvid: açık",
    "ur": "تجوید: فعال",
    "es": "Tajwid: activado"
  },
  "quran-reader.wird-disabled": {
    "ar": "التجويد: متوقف",
    "en": "Tajweed: off",
    "fr": "Tajwid : désactivé",
    "id": "Tajwid: nonaktif",
    "tr": "Tecvid: kapalı",
    "ur": "تجوید: غیر فعال",
    "es": "Tajwid: desactivado"
  }
});
  const LANG_KEY = 'zad_islam_language_v3';
  const L = {
    ar: {
      dir: 'rtl',
      name: 'العربية'
    },
    en: {
      dir: 'ltr',
      name: 'English'
    },
    fr: {
      dir: 'ltr',
      name: 'Français'
    },
    id: {
      dir: 'ltr',
      name: 'Bahasa Indonesia'
    },
    tr: {
      dir: 'ltr',
      name: 'Türkçe'
    },
    ur: {
      dir: 'rtl',
      name: 'اردو'
    },
    es: {
      dir: 'ltr',
      name: 'Español'
    }
  };

  function lang() {
    const c = document.documentElement.dataset.v21Lang || Zad.storage.getItem(LANG_KEY) || 'ar';
    return L[c] ? c : 'ar'
  }

  function x(pack) {
    const c = lang();
    return pack[c] || pack.en || pack.ar || ''
  }
  const T = {
    brand: ZadI18n.pack("gateways.eeeabade98"),
    gates: ZadI18n.pack("quran-reader.113ffcc460"),
    daily: ZadI18n.pack("gateways.f7c9bb7bc3"),
    dailySub: ZadI18n.pack("quran-reader.954e660826"),
    warrior: ZadI18n.pack("gateways.017bfb0913"),
    heart: ZadI18n.pack("gateways.1f3b868f29"),
    hadith: ZadI18n.pack("gateways.a8cb26a080"),
    verse: ZadI18n.pack("gateways.aa0820116b"),
    surah: ZadI18n.pack("quran-reader.65ae2b2caa"),
    page: ZadI18n.pack("quran-reader.2072502eee"),
    pageLabel: ZadI18n.pack("quran-reader.4f137908a1"),
    juzLabel: ZadI18n.pack("quran-reader.30b0b01513"),
    hizbLabel: ZadI18n.pack("quran-reader.5552407e45"),
    chooseSurah: ZadI18n.pack("gateways.c15b3a94c1"),
    translation: ZadI18n.pack("gateways.d88673aeea"),
    arabic: ZadI18n.pack("gateways.d274159863"),
    tajweed: ZadI18n.pack("gateways.95fe8d9773"),
    legend: ZadI18n.pack("quran-reader.4e32bc17d9"),
    today: ZadI18n.pack("quran-reader.68743a794b"),
    portion: ZadI18n.pack("quran-reader.6f379cbb1c"),
    of: ZadI18n.pack("quran-reader.4d7d679f7b"),
    oneHizb: ZadI18n.pack("quran-reader.654692b52e"),
    twoHizb: ZadI18n.pack("quran-reader.8a278a0047"),
    complete1: ZadI18n.pack("quran-reader.94033e08a4"),
    complete2: ZadI18n.pack("quran-reader.db583cdd3d"),
    previous: ZadI18n.pack("quran-reader.a9e9d06710"),
    next: ZadI18n.pack("quran-reader.5cf7af74fd"),
    play: ZadI18n.pack("quran-reader.74aaaefb4c"),
    loading: ZadI18n.pack("quran-reader.4350da4e67"),
    noData: ZadI18n.pack("quran-reader.dd5d605bfc"),
    mediaIntro: ZadI18n.pack("quran-reader.612c20b992"),
    watch: ZadI18n.pack("gateways.ec9b349b68"),
    how: ZadI18n.pack("gateways.2a6bd746b9"),
    approved: ZadI18n.pack("quran-reader.efa0d3f383"),
    approvedSub: ZadI18n.pack("quran-reader.527754f521"),
    title: ZadI18n.pack("quran-reader.05b630f570"),
    chooseFile: ZadI18n.pack("quran-reader.67d4210971"),
    submit: ZadI18n.pack("quran-reader.fab2b68a6c"),
    step1: ZadI18n.pack("quran-reader.88dcccd10a"),
    step2: ZadI18n.pack("quran-reader.67d4210971"),
    step3: ZadI18n.pack("quran-reader.42a2528f66"),
    step4: ZadI18n.pack("quran-reader.e7150a760e")
  };

  function crescent() {
    return Zad.icon('moon');
  }

  function esc(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    } [c]))
  }

  function digits(n) { return ZadI18n.number(n); }
  const verseNumberFormatter = new Intl.NumberFormat('ar-u-nu-arab', {useGrouping: false});

  function ensureChrome() {}

  function moduleKind() {
    if (!document.body.classList.contains('v21AppMode')) return null;
    for (const id of ['wirdModule', 'zadModule', 'heartModule', 'hadithModule']) {
      const el = document.getElementById(id);
      if (el && !el.classList.contains('hidden')) return id
    }
    return null
  }

  function ensureModuleHero() {
    const k = moduleKind();
    if (!k) return;
    const el = document.getElementById(k);
    let h = el.querySelector(':scope>.v22ModuleHero');
    if (!h) {
      h = document.createElement('header');
      h.className = 'v22ModuleHero module-heading';
      el.prepend(h);
    }
    const names = {
      wirdModule: 'daily',
      zadModule: 'warrior',
      heartModule: 'heart',
      hadithModule: 'hadith'
    };
    const html = '<p class="eyebrow">' + x(T.brand) + '</p><h1>' + x(T[names[k]]) + '</h1>';
    if (h.innerHTML !== html) h.innerHTML = html;
  }

  window.v22TranslateActive = function() {
    ensureChrome();
    ensureModuleHero();
    const k = moduleKind();
    if (k) ZadI18n.apply(document.getElementById(k));
    v22PatchStaticControls();

  };

  function v22PatchStaticControls() {
    const c = lang();
    const ids = {
      'tab-home': ZadI18n.pack("quran-reader.68743a794b"),
      'tab-quran': ZadI18n.pack("quran-reader.13a3eeca61"),
      'tab-quranAudio': ZadI18n.pack("quran-reader.8da6ada9e1"),
      'tab-search': ZadI18n.pack("quran-reader.d0f6edcf6d"),
      'tab-settings': ZadI18n.pack("quran-reader.77c1535a2f")
    };
    for (const [id, p] of Object.entries(ids)) {
      const e = document.getElementById(id);
      if (e) e.textContent = p[c] || p.en
    }
    const b = document.getElementById('tab-books');
    if (b) b.style.display = 'none';
  }

  /* ===== Quran API helpers ===== */
  const qCache = new Map();
  let tajweedDeniedUntil = 0;
  async function translations(ch, code) {
    return ZadQuranSources.translations(ch, code);
  }
  async function tajweed(ch) {
    ch = Number(ch);
    if (qCache.has(ch)) return qCache.get(ch);
    if (Date.now() < tajweedDeniedUntil) return new Map();
    const pending = (async () => {
      const map = new Map(), rejected = new Set(), visitedPages = new Set();
      const chapter = quran.surahs.find(s => Number(s.number) === ch);
      if (!chapter) return map;
      let page = 1;
      try {
        while (page) {
          if (visitedPages.has(page) || visitedPages.size >= chapter.ayahs.length) break;
          visitedPages.add(page);
          const url = new URL('https://api.quran.com/api/v4/quran/verses/uthmani_tajweed');
          url.searchParams.set('chapter_number', String(ch));
          if (page > 1) url.searchParams.set('page', String(page));
          const response = await Zad.fetch(url.href, {cache: 'force-cache'});
          if (!response.ok) {
            if (response.status === 401 || response.status === 403) tajweedDeniedUntil = Date.now() + 10 * 60 * 1000;
            break;
          }
          const json = await response.json();
          if (!Array.isArray(json.verses)) break;
          // Identity comes only from verse_key. A bad/missing record must not
          // discard unrelated verses or shift their annotations by array index.
          for (const verse of json.verses) {
            const k = verse?.verse_key;
            if (typeof k !== 'string') continue;
            const [surah, number] = k.split(':').map(Number);
            if (surah !== ch || !Number.isInteger(number) || number < 1 || number > chapter.ayahs.length || k !== `${ch}:${number}`) continue;
            if (map.has(k) || rejected.has(k)) { map.delete(k); rejected.add(k); continue; }
            if (typeof verse.text_uthmani_tajweed === 'string' && verse.text_uthmani_tajweed.trim()) map.set(k, verse.text_uthmani_tajweed);
          }
          const next = json.pagination?.next_page;
          page = Number.isInteger(next) && next > page && next <= chapter.ayahs.length ? next : 0;
        }
      } catch (_) { /* Keep any independently verified records already fetched. */ }
      return map;
    })();
    qCache.set(ch, pending);
    pending.then(map => {
      const count = quran.surahs.find(s => Number(s.number) === ch)?.ayahs.length;
      // A partial response is useful now but must not become a permanent failure cache.
      if (map.size !== count && qCache.get(ch) === pending) qCache.delete(ch);
    });
    return pending;
  }
  // Categories come from provider annotations, never from matching Quran letters.
  // API madda_permissible also covers permitted stopping lengths, not only separated madd.
  const TAJWEED_RULES = Object.freeze({
    ham_wasl: 'silent', slnt: 'silent', laam_shamsiyah: 'silent',
    idgh_w_ghn: 'silent', idgham_wo_ghunnah: 'silent', idgh_mus: 'silent', idgham_mutajanisayn: 'silent', idgham_mutaqaribayn: 'silent',
    madda_normal: 'normal-madd', madda_permissible: 'separated-madd',
    madda_obligatory: 'connected-madd', madda_obligatory_mottasel: 'connected-madd', madda_obligatory_monfasel: 'separated-madd', madda_necessary: 'necessary-madd',
    ghn: 'ghunnah-ikhfa', ghunnah: 'ghunnah-ikhfa',
    ikhf: 'ghunnah-ikhfa', ikhfa: 'ghunnah-ikhfa', ikhf_shfw: 'ghunnah-ikhfa', ikhafa: 'ghunnah-ikhfa', ikhafa_shafawi: 'ghunnah-ikhfa',
    idghm_shfw: 'ghunnah-ikhfa', idgham_shafawi: 'ghunnah-ikhfa', idgh_ghn: 'ghunnah-ikhfa', idgham_ghunnah: 'ghunnah-ikhfa',
    iqlb: 'ghunnah-ikhfa', iqlab: 'ghunnah-ikhfa',
    qlq: 'qalqala', qalqalah: 'qalqala', qalaqah: 'qalqala', tafkhim: 'tafkhim'
  });
  const ruleLabel = rule => ZadI18n.t('quran-reader.wird-' + rule);

  function annotatedOriginal(markup, ayah) {
    // Reuse the existing sanitizer, then accept text and known inline annotations only.
    const doc = new DOMParser().parseFromString(Zad.tajweedHTML(markup), 'text/html');
    const ends = [...doc.body.querySelectorAll('span.end')];
    if (ends.length > 1) return null;
    if (ends.length) {
      const end = ends[0];
      const n = [...end.textContent.trim()].map(c => '٠١٢٣٤٥٦٧٨٩'.includes(c) ? '٠١٢٣٤٥٦٧٨٩'.indexOf(c) : c).join('');
      if (n !== String(ayah.numberInSurah) || end.parentNode !== doc.body || end.nextSibling?.textContent.trim()) return null;
      // This separator belongs to the provider's ayah-number markup, not the verse.
      if (end.previousSibling?.nodeType === 3) end.previousSibling.textContent = end.previousSibling.textContent.replace(/\s+$/, '');
      end.remove();
    }
    const units = [];
    let valid = true;
    function walk(node, annotation = '') {
      if (node.nodeType === 3) {
        for (const char of node.textContent) units.push({char, annotation});
        return;
      }
      if (node.nodeType === 1 && node.tagName === 'TAJWEED') {
        const classes = [...node.classList];
        if (classes.length !== 1 || !Object.hasOwn(TAJWEED_RULES, classes[0])) { valid = false; return; }
        annotation = classes[0];
      }
      for (const child of node.childNodes) walk(child, annotation);
    }
    walk(doc.body);
    if (!valid) return null;
    const original = cleanArabic(ayah), parts = openingParts(ayah);
    const annotations = alignAnnotations(original, units);
    let bodyAnnotations = annotations;
    // Quran.com supplies ayah 1 without the unnumbered surah-opening basmalah.
    // Al Quran Cloud includes it in the same source record. Split only that exact,
    // verified prefix for presentation/alignment; keep every original character.
    if (!annotations && parts.opening) bodyAnnotations = alignAnnotations(parts.body, units);
    if (!bodyAnnotations) return null;
    const offset = annotations ? 0 : [...parts.opening].length;
    const colors = annotations || [...Array(offset).fill(''), ...bodyAnnotations];
    const fragment = document.createDocumentFragment();
    let run = null, previous = null;
    for (const [i, char] of [...original].entries()) {
      const annotation = colors[i] || '';
      if (annotation !== previous || !run) {
        if (annotation) {
          run = document.createElement('tajweed');
          run.className = annotation;
          run.dataset.tajweedRule = TAJWEED_RULES[annotation];
          run.title = ruleLabel(TAJWEED_RULES[annotation]);
        } else run = document.createTextNode('');
        fragment.append(run);
        previous = annotation;
      }
      if (run.nodeType === 3) run.data += char;
      else run.append(document.createTextNode(char));
    }
    return fragment.textContent === original ? addTafkhim(fragment) : null;
  }

  // Tajweed mode shows Quran.com's own text (user's choice). The project's Quran text is never edited;
  // this fragment is built only from the sanitized provider markup and is used for display in this mode.
  // Display-only mark fixes for Quran.com Tajweed text. Letters are never added, removed or reordered; only marks, signs and spacing characters change.
  // Each rule was checked against Quran.com's own plain Uthmani text (see docs/WORK-REPORT-2026-11-30.md, 2.7.2).
  function normalizeProviderMarks(root) {
    const chars = [];
    const nodes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const slnt = !!n.parentElement?.closest('tajweed.slnt');
      const idx = nodes.push(n) - 1;
      for (const ch of n.data) chars.push({node: idx, ch, slnt});
    }
    chars.forEach(c => { if (c.slnt && c.ch === '\u0652') c.ch = '\u06DF'; });
    // Apply a regex to the live characters; fn returns the replacement text. Extra characters are inserted next to the match, missing ones are dropped.
    function apply(re, fn) {
      let live = chars.filter(c => c.ch !== '');
      const text = live.map(c => c.ch).join('');
      const out = [];
      let m;
      re.lastIndex = 0;
      while ((m = re.exec(text))) {
        if (!m[0].length) { re.lastIndex++; continue; }
        out.push({start: m.index, len: m[0].length, repl: fn(...m)});
      }
      // map text index -> live index (all characters here are single UTF-16 units)
      for (let k = out.length - 1; k >= 0; k--) {
        const {start, len, repl} = out[k];
        for (let i = 0; i < len; i++) live[start + i].ch = i < repl.length ? repl[i] : '';
        if (repl.length > len) {
          const last = live[start + len - 1];
          const extra = repl.slice(len).split('').map(ch => ({node: last.node, ch, slnt: last.slnt}));
          const pos = chars.indexOf(last);
          chars.splice(pos + 1, 0, ...extra);
          live = chars.filter(c => c.ch !== '');
        }
      }
    }
    const TAN = {'\u064E': '\u064B', '\u064F': '\u064C', '\u0650': '\u064D'};
    apply(/[\u0672\u066E>]/g, c => c === '\u066E' ? '\u0649' : c === '\u0672' ? '\u0670' : '');
    apply(/\u0640{2,}/g, () => '\u0640');
    apply(/[\u064E\u064F\u0650](?=[\u06E2\u06ED])/g, c => TAN[c]);
    apply(/\u0627((?:[\u064B\u0651]){1,2}[\u06E2\u06ED]?)/g, (a, marks) => marks + '\u0627');
    apply(/\u0627\u0652/g, () => '\u0627\u06DF');
    apply(/((?<!\u0633\u0650)[\u0646\u0644]|(?<=\u064A)\u0631)(\u0651?\u064E\u0651?\u0627)\u06DF/g, (a, l, r) => l + r + '\u06E0');
    apply(/[\u06D6-\u06DA]((?:\u200C?[^\s\u200C\u06D6-\u06DA])+)/g, (a, rest) => rest.replace(/\u200C/g, '') + '\u200C' + a[0]);
    apply(/(?<=[^\s\u200C])[\u06D6-\u06DA]/g, s => '\u200C' + s);
    apply(/([\u0649\u0648])([\u064B-\u0654\u0656-\u065F\u0670]*)\u0655/g, (a, seat, marks) => (seat === '\u0649' ? '\u0626' : '\u0624') + marks);
    apply(/\u0625\u064D\u0650/g, () => '\u0625\u0650');
    const parts = nodes.map(() => '');
    chars.forEach(c => { parts[c.node] += c.ch; });
    nodes.forEach((n, i) => { if (n.data !== parts[i]) n.data = parts[i]; });
  }

  // Tafkhim is NOT in Quran.com's data. It is the app's own display rule, from the owner's list of heavy letters (خ ص ض غ ط ق ظ).
  // Rule: every such letter (with its own marks) that Quran.com has not already coloured with a rule of its own is coloured as tafkhim.
  // Letters already inside a Quran.com rule (for example qalqala on ق ط with sukun, or a silent letter) keep that colour. Letters and marks are never changed.
  const TAFKHIM_RE = /[\u062E\u0635\u0636\u063A\u0637\u0642\u0638][\u064B-\u065F\u0670\u06D6-\u06ED]*/gu;
  function addTafkhim(fragment) {
    const walker = document.createTreeWalker(fragment, NodeFilter.SHOW_TEXT);
    const targets = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      let p = n.parentNode, inside = false;
      while (p && p !== fragment) { if (p.nodeType === 1 && p.tagName === 'TAJWEED') { inside = true; break; } p = p.parentNode; }
      if (!inside && n.data.search(TAFKHIM_RE) >= 0) targets.push(n);
    }
    for (const node of targets) {
      const out = document.createDocumentFragment();
      let at = 0;
      for (const m of node.data.matchAll(TAFKHIM_RE)) {
        if (m.index > at) out.append(document.createTextNode(node.data.slice(at, m.index)));
        const el = document.createElement('tajweed');
        el.className = 'tafkhim';
        el.dataset.tajweedRule = 'tafkhim';
        el.dataset.ownRule = 'app';
        el.title = ruleLabel('tafkhim');
        el.textContent = m[0];
        out.append(el);
        at = m.index + m[0].length;
      }
      if (at < node.data.length) out.append(document.createTextNode(node.data.slice(at)));
      node.replaceWith(out);
    }
    return fragment;
  }

  function providerFragment(markup, ayah) {
    const doc = new DOMParser().parseFromString(Zad.tajweedHTML(markup), 'text/html');
    const ends = [...doc.body.querySelectorAll('span.end')];
    if (ends.length > 1) return null;
    if (ends.length) {
      const end = ends[0];
      const n = [...end.textContent.trim()].map(c => '٠١٢٣٤٥٦٧٨٩'.includes(c) ? '٠١٢٣٤٥٦٧٨٩'.indexOf(c) : c).join('');
      if (n !== String(ayah.numberInSurah) || end.parentNode !== doc.body || end.nextSibling?.textContent.trim()) return null;
      if (end.previousSibling?.nodeType === 3) end.previousSibling.textContent = end.previousSibling.textContent.replace(/\s+$/, '');
      end.remove();
    }
    normalizeProviderMarks(doc.body);
    const fragment = document.createDocumentFragment();
    let valid = true;
    function walk(node, target) {
      // Quran.com's Tajweed markup writes the small (dagger) alif as U+0672; every Hafs-style font draws that code point as a full letter or ring.
      // Show it as the standard small alif U+0670 (display only, provider verses only; the app's own text is untouched).
      if (node.nodeType === 3) { target.append(document.createTextNode(node.textContent.replace(/\u0672/g, '\u0670'))); return; }
      if (node.nodeType !== 1) return;
      let next = target;
      if (node.tagName === 'TAJWEED') {
        const classes = [...node.classList];
        if (classes.length !== 1 || !Object.hasOwn(TAJWEED_RULES, classes[0])) { valid = false; return; }
        next = document.createElement('tajweed');
        next.className = classes[0];
        next.dataset.tajweedRule = TAJWEED_RULES[classes[0]];
        next.title = ruleLabel(TAJWEED_RULES[classes[0]]);
        target.append(next);
      }
      for (const child of node.childNodes) walk(child, next);
    }
    for (const child of doc.body.childNodes) walk(child, fragment);
    if (!valid || !fragment.textContent.trim()) return null;
    return addTafkhim(fragment);
  }

  function canonicalUnits(units) {
    const kept = units.filter((u, i) => !(i === 0 && u.char === '\uFEFF') && u.char !== '\u0640');
    const segments = new Intl.Segmenter('ar', {granularity: 'grapheme'});
    const normalized = [];
    let at = 0;
    for (const {segment} of segments.segment(kept.map(u => u.char).join(''))) {
      const queues = new Map();
      for (const ignored of segment) {
        const unit = kept[at++];
        for (const char of unit.char.normalize('NFD')) {
          if (!queues.has(char)) queues.set(char, []);
          queues.get(char).push({...unit, char});
        }
      }
      // Canonical reordering for comparison only; displayed text is never normalized.
      for (const char of segment.normalize('NFD')) normalized.push(queues.get(char).shift());
    }
    return normalized;
  }

  function alignAnnotations(text, units) {
    const chars = [...text];
    const target = canonicalUnits(chars.map((char, index) => ({char, index})));
    const source = canonicalUnits(units);
    if (target.length !== source.length || target.some((u, i) => u.char !== source[i].char)) return null;
    const annotations = Array(chars.length).fill(''), assigned = new Set();
    for (let i = 0; i < target.length; i++) {
      const index = target[i].index, annotation = source[i].annotation;
      if (assigned.has(index) && annotations[index] !== annotation) return null;
      annotations[index] = annotation;
      assigned.add(index);
    }
    return annotations;
  }

  function openingParts(ayah) {
    const original = cleanArabic(ayah);
    if (Number(ayah.numberInSurah) !== 1 || [1, 9].includes(Number(ayah.surahNumber))) return {opening: '', body: original};
    const fatiha = String(quran.surahs.find(s => Number(s.number) === 1)?.ayahs[0]?.text || '').replace(/^\uFEFF/, '');
    if (!fatiha) return {opening: '', body: original};
    const words = fatiha.split(' ').length, bom = original.startsWith('\uFEFF') ? 1 : 0;
    // This pinned source has an opening shadda in 95:1 and 97:1. Their exact
    // source prefixes are recognized as layout boundaries, never corrected.
    const openings = [fatiha, ...[95, 97].map(number => String(quran.surahs.find(s => Number(s.number) === number)?.ayahs[0]?.text || '').replace(/^\uFEFF/, '').split(' ').slice(0, words).join(' '))];
    const opening = openings.find(text => text && original.slice(bom).startsWith(text + ' '));
    if (!opening) return {opening: '', body: original};
    const end = bom + opening.length + 1;
    return {opening: original.slice(0, end), body: original.slice(end)};
  }

  function arabicContent(ayah, fragment = null) {
    const full = document.createElement('span');
    if (fragment) full.append(fragment);
    else full.textContent = cleanArabic(ayah);
    const {opening, body} = openingParts(ayah);
    const result = document.createDocumentFragment();
    if (opening) {
      // Move the exact prefix, preserving existing annotation nodes and source bytes.
      const range = document.createRange();
      range.setStart(full, 0);
      const walker = document.createTreeWalker(full, NodeFilter.SHOW_TEXT);
      let left = opening.length, node;
      while ((node = walker.nextNode())) {
        if (left <= node.length) { range.setEnd(node, left); break; }
        left -= node.length;
      }
      const line = document.createElement('span');
      line.className = 'wird-basmala';
      line.append(range.extractContents());
      result.append(line);
    }
    const content = document.createElement('span');
    content.className = 'wird-verse-text';
    // Amiri's two U+0653 marks overlap for this verified opening. Use the already
    // bundled Noto Arabic for identical openings; no letter/mark/spacing changes.
    const baqarah = quran.surahs.find(s => Number(s.number) === 2)?.ayahs[0];
    if (baqarah && Number(ayah.numberInSurah) === 1 && body === openingParts({...baqarah, surahNumber: 2}).body) content.dataset.quranFont = 'opening';
    content.append(...full.childNodes);
    result.append(content);
    return result;
  }
  const state = {
    mode: 'verse',
    surah: 1,
    page: 1,
    translation: false,
    tajweed: Zad.storage.getItem('zad_reader_tajweed_v1') === 'true',
    arabic: true,
    translationLang: 'en',
    ready: false,
    token: 0,
    selectedKey: null,
    renderedKeys: '',
    legendOpen: false
  };

  function preferredTranslation() {
    const c = lang();
    return ['en', 'fr', 'id', 'tr', 'ur', 'es'].includes(c) ? c : 'en'
  }

  function waitData() {
    return new Promise(resolve => {
      let n = 0;
      const f = () => {
        if (window.__zadQuranState === 'error') return resolve(false);
        try {
          if (typeof flatAyahs !== 'undefined' && flatAyahs?.length && typeof quran !== 'undefined' && quran?.surahs?.length) return resolve(true)
        } catch (e) {}
        if (++n > 120) return resolve(false);
        setTimeout(f, 80)
      };
      f()
    })
  }

  function currentPortionAyahs() {
    try {
      return (portions?.[Math.max(0, (currentPortion || 1) - 1)] || [])
    } catch (e) {
      return []
    }
  }

  function surahAyahs(no) {
    try {
      const s = quran.surahs.find(v => Number(v.number) === Number(no));
      return s ? s.ayahs.map(a => ({
        ...a,
        surahNumber: s.number,
        surahName: s.name,
        englishName: s.englishName
      })) : []
    } catch (e) {
      return []
    }
  }

  function pageAyahs(no) {
    try {
      return flatAyahs.filter(a => Number(a.page) === Number(no))
    } catch (e) {
      return []
    }
  }

  function key(a) {
    return `${a.surahNumber}:${a.numberInSurah}`
  }

  function cleanArabic(ayah) {
    return String(ayah.text ?? '');
  }

  function displaySurahName(a) {
    return lang() === 'ar' || lang() === 'ur' ? (a.surahName || surahName(a.surahNumber)) : (a.englishName || a.surahName || surahName(a.surahNumber))
  }

  function rangeMeta(arr) {
    if (!arr.length) return '';
    const a = arr[0],
      b = arr[arr.length - 1];
    return `${displaySurahName(a)} ${digits(a.numberInSurah)} — ${displaySurahName(b)} ${digits(b.numberInSurah)}`
  }

  function readerAyahs() {
    if (state.mode === 'surah') return surahAyahs(state.surah);
    if (state.mode === 'page') return pageAyahs(state.page);
    return currentPortionAyahs()
  }

  function qMeta(arr) {
    const a = arr[0] || {};
    const hizb = a.hizbQuarter ? Math.ceil(Number(a.hizbQuarter) / 4) : '—';
    return {
      page: a.page || '—',
      juz: a.juz || '—',
      hizb
    }
  }

  function surahName(no) {
    try {
      const s = quran.surahs.find(v => Number(v.number) === Number(no));
      return lang() === 'ar' ? (s?.name || '') : (s?.englishName || s?.name || '')
    } catch (e) {
      return ''
    }
  }

  function makeLegend() {
    const rules = ['silent','normal-madd','separated-madd','connected-madd','necessary-madd','ghunnah-ikhfa','qalqala','tafkhim'];
    return `<div id="v22TajweedLegend" ${state.legendOpen ? '' : 'hidden'}><div class="v22LegendGrid">${rules.map(rule => `<div class="v22LegendItem"><i class="v22LegendDot" data-tajweed-rule="${rule}" aria-hidden="true"></i><span>${esc(ruleLabel(rule))}</span></div>`).join('')}</div></div>`;
  }

  function ensureReader() {
    let w = document.getElementById('v22ReaderWorkspace');
    if (w) return w;
    const home = document.getElementById('home');
    if (!home) return null;
    w = document.createElement('section');
    w.id = 'v22ReaderWorkspace';
    home.prepend(w);
    const legacy = document.getElementById('wirdContent');
    if (legacy) { legacy.replaceChildren(); legacy.hidden = true; legacy.setAttribute('aria-hidden', 'true'); legacy.inert = true; }
    w.addEventListener('click', readerClick);
    w.addEventListener('change', readerChange);
    return w
  }

  function readerControls(arr) {
    const m = qMeta(arr);
    const total = (() => {
      try {
        return portions.length || 60
      } catch (e) {
        return 60
      }
    })();
    const cp = (() => {
      try {
        return currentPortion || 1
      } catch (e) {
        return 1
      }
    })();
    const prefix = (Zad.storage.getItem(START_KEY) || localTodayISO()) + '_hizb_' + dailyHizb + '_portion_';
    const completed = Object.entries(getDoneMap()).filter(([k, v]) => k.startsWith(prefix) && v === true).length;
    const pct = Math.max(0, Math.min(100, completed / Math.max(1, total) * 100));
    const first = arr[0] || {};
    const surahTitle = first.surahName || surahName(first.surahNumber) || ZadI18n.t("document-reader.355bd9c0e1");
    const rec = getSelectedAyahReciter();
    const recOptions = renderAyahReciterOptions();
    return ("<div class=\"v22QTop\">\n   <div class=\"v22QMetaRow\">\n     <div class=\"zaQuranSurahTitle\"><small>" + ZadI18n.html("gateways.c15b3a94c1") + "</small><strong>" + (esc(surahTitle)) + "</strong></div>\n     <div class=\"v22QMeta\">\n       <span>" + (x(T.pageLabel)) + " " + (digits(m.page)) + "</span>\n       <span>" + (x(T.juzLabel)) + " " + (digits(m.juz)) + "</span>\n       <span>" + (x(T.hizbLabel)) + " " + (digits(m.hizb)) + "</span>\n     </div>\n   </div>\n   <div class=\"v22QModes zaStableQuranControls\">\n     <button type=\"button\" data-toggle=\"tajweed\" aria-pressed=\"" + state.tajweed + "\" class=\"" + (state.tajweed?'active':'') + "\">" + (ruleLabel(state.tajweed ? 'enabled' : 'disabled')) + "</button>\n     <button type=\"button\" class=\"v22Gold\" data-legend aria-controls=\"v22TajweedLegend\" aria-expanded=\"" + state.legendOpen + "\">" + (ruleLabel('legend')) + "</button>\n     <div class=\"zaReaderReciter\">\n       <label for=\"v22AyahReciter\">" + ZadI18n.html("quran-reader.19deea1081") + "</label>\n       <select id=\"v22AyahReciter\" aria-label=\"" + ZadI18n.html("quran-reader.30c636a4e4") + "\">" + (recOptions) + "</select>\n     </div>\n   </div>\n   " + (makeLegend()) + "\n   <div class=\"v22QProgress\">\n     <div class=\"v22QProgressText\">\n       <strong>" + (x(T.today)) + " — " + (x(T.portion)) + " " + (digits(cp)) + " " + (x(T.of)) + " " + (digits(total)) + "</strong>\n       <small>" + (esc(rangeMeta(currentPortionAyahs()))) + "</small>\n     </div>\n     <div class=\"v22QProgressActions\">\n       <select id=\"v22DailyAmount\" aria-label=\"" + ZadI18n.html("quran-reader.ea526c4555") + "\">\n         <option value=\"1\" " + (getDailyAmount()===1?'selected':'') + ">" + (x(T.oneHizb)) + "</option>\n         <option value=\"2\" " + (getDailyAmount()===2?'selected':'') + ">" + (x(T.twoHizb)) + "</option>\n       </select>\n       <button type=\"button\" data-portion=\"-1\">" + (x(T.previous)) + "</button>\n       <button type=\"button\" data-portion=\"1\">" + (x(T.next)) + "</button>\n     </div>\n     <p class=\"reading-progress-note\">" + (ZadI18n.t("quran-reader.aafcc5303b")) + ": " + (digits(completed)) + " / " + (digits(total)) + "</p><progress class=\"v22QTrack\" max=\"100\" value=\"" + (pct) + "\" role=\"progressbar\" aria-label=\"" + (ZadI18n.t("quran-reader.3061ffb341")) + "\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"" + (Math.round(pct)) + "\"></progress>\n   </div>\n </div>")
  }

  function getDailyAmount() {
    try {
      return Number(dailyHizb) === 2 ? 2 : 1
    } catch (e) {
      return 1
    }
  }

  function renderVerse(arr) {
    let html = '', surah = null;
    for (const a of arr) {
      if (Number(a.surahNumber) !== surah) {
        if (surah !== null) html += '</div></section>';
        surah = Number(a.surahNumber);
        html += `<section class="wird-surah" data-surah-number="${surah}" aria-labelledby="wird-surah-${surah}"><h2 class="wird-surah-heading" id="wird-surah-${surah}">${esc(displaySurahName(a))}</h2><div class="wird-mushaf-text" lang="ar" dir="rtl" data-source-content>`;
      }
      const k = key(a), content = document.createElement('span');
      content.append(arabicContent(a));
      html += `<span class="wird-ayah" data-verse-key="${k}" data-key="${k}"><span class="v22Arabic" data-ar>${content.innerHTML}</span> <button type="button" class="wird-ayah-marker" data-select-verse="${k}" aria-label="${esc(x(T.play) + ' · ' + displaySurahName(a) + ' ' + digits(a.numberInSurah))}" ${state.selectedKey === k ? 'aria-current="true"' : ''}>${verseNumberFormatter.format(a.numberInSurah)}</button></span> `;
    }
    if (surah !== null) html += '</div></section>';
    if (state.translation) html += `<div class="v22TranslationList">${arr.map(a => `<div class="v22TranslationLine" data-key="${key(a)}"><b>${esc(key(a))}</b><span data-tr dir="${L[state.translationLang]?.dir || 'ltr'}">…</span></div>`).join('')}</div>`;
    return html;
  }

  function audioControls(arr) {
    const a = arr.find(a => key(a) === state.selectedKey) || arr[0];
    state.selectedKey = key(a);
    return `<div class="wird-audio-controls" data-ui-locale="${lang()}"><span class="wird-audio-label">${esc(displaySurahName(a))} · ${digits(a.numberInSurah)}</span><button type="button" class="secondary ayahAudioBtn" id="audioBtn_${a.surahNumber}_${a.numberInSurah}" data-play="${key(a)}">${x(T.play)}</button><span class="ayahAudioStatus v22AudioState" id="audioStatus_${a.surahNumber}_${a.numberInSurah}" role="status"></span></div>`;
  }

  function selectAudio(k) {
    const a = readerAyahs().find(a => key(a) === k);
    if (!a) return;
    if (state.selectedKey !== k) {
      if (typeof stopAyahAudio === 'function') stopAyahAudio();
      state.selectedKey = k;
      document.querySelector('#v22ReaderWorkspace .wird-audio-controls').outerHTML = audioControls(readerAyahs());
    }
    document.querySelectorAll('#v22ReaderContent [data-select-verse]').forEach(el => {
      if (el.dataset.selectVerse === k) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
    });
    const button = document.querySelector('#v22ReaderWorkspace [data-play]');
    button?.click();
  }

  async function enhance(arr, token) {
    const chapters = [...new Set(arr.map(a => Number(a.surahNumber)))],
      tajMaps = new Map(),
      trMaps = new Map();
    await Promise.all(chapters.flatMap(ch => [state.tajweed ? tajweed(ch).then(m => tajMaps.set(ch, m)).catch(() => {}) : Promise.resolve(), state.translation ? translations(ch, state.translationLang).then(m => trMaps.set(ch, m)).catch(() => {}) : Promise.resolve()]));
    if (token !== state.token) return;
    const note = document.getElementById('translationSource');
    if (note) {
      const sources = [...new Set([...trMaps.values()].map(m => m?.source).filter(Boolean))];
      note.textContent = sources.length ? (ZadI18n.t("quran-reader.ec5e92d77c")) + sources.join(' · ') : state.translation ? (ZadI18n.t("quran-reader.0330ae042a")) : '';
    }
    let unavailable = false, usedProvider = false;
    for (const a of arr) {
      const k = key(a),
        h = tajMaps.get(Number(a.surahNumber))?.get(k);
      if (state.tajweed) {
        const el = document.querySelector(`#v22ReaderContent [data-verse-key="${CSS.escape(k)}"] [data-ar]`);
        const fromProvider = h ? providerFragment(h, a) : null;
        const annotated = fromProvider ? null : (h ? annotatedOriginal(h, a) : null);
        if (el && fromProvider) {
          const {opening} = openingParts(a);
          // Quran.com omits the unnumbered surah-opening basmalah; keep the app's own opening line, then the provider text.
          if (opening && !fromProvider.textContent.replace(/[\uFEFF\u0640]/g, '').startsWith('\u0628\u0650\u0633')) fromProvider.prepend(document.createTextNode(opening));
          el.replaceChildren(arabicContent(a, fromProvider)); el.dataset.textSource = 'quran.com'; usedProvider = true; }
        else if (el && annotated) el.replaceChildren(arabicContent(a, annotated));
        else unavailable = true;
      }
      if (state.translation) document.querySelectorAll(`#v22ReaderContent [data-key="${CSS.escape(k)}"] [data-tr]`).forEach(el => {
        el.textContent = trMaps.get(Number(a.surahNumber))?.get(k) || (ZadI18n.t("quran-reader.0330ae042a"));
        el.dir = L[state.translationLang]?.dir || 'ltr';
      });
    }
    const warning = document.getElementById('wirdTajweedStatus');
    if (warning) {
      warning.hidden = !state.tajweed || !(unavailable || usedProvider);
      warning.textContent = warning.hidden ? '' : (unavailable ? ruleLabel('fallback') + ' ' : '') + (usedProvider ? ruleLabel('provider') : '');
    }
  }

  async function renderReader() {
    const w = ensureReader();
    if (!w) return;
    const arr = readerAyahs();
    if (!arr.length) return;
    const keys = arr.map(key).join(',');
    const mountedAudio = w.querySelector('.wird-audio-controls');
    const keepAudio = state.renderedKeys === keys && mountedAudio?.dataset.uiLocale === lang() ? mountedAudio : null;
    if (state.renderedKeys && state.renderedKeys !== keys && typeof stopAyahAudio === 'function') stopAyahAudio();
    state.renderedKeys = keys;
    const audio = audioControls(arr);
    w.innerHTML = readerControls(arr) + `<div class="reader-view-controls"><label>${x(T.translation)}<input type="checkbox" data-reader-translation ${state.translation?'checked':''}></label><select aria-label="${x(T.translation)}" data-reader-language>${Object.entries(L).filter(([c])=>c!=='ar').map(([c,p])=>`<option value="${c}" ${state.translationLang===c?'selected':''}>${p.name}</option>`).join('')}</select><button class="secondary" data-reader-complete>${ZadI18n.t("quran-reader.04f0c01fbc")}</button></div><p class="reading-progress-note" id="translationSource" role="status"></p><p class="reading-progress-note" id="wirdTajweedStatus" role="status" hidden></p>${audio}<p class="reading-progress-note wird-audio-hint">${esc(ruleLabel('choose-ayah'))}</p><div id="v22ReaderContent">${renderVerse(arr)}</div>`;
    if (keepAudio) w.querySelector('.wird-audio-controls').replaceWith(keepAudio);
    const token = ++state.token;
    enhance(arr, token).catch(() => {});
  }

  function refreshTajweed() {
    const arr = readerAyahs();
    document.querySelector('#v22ReaderWorkspace [data-toggle="tajweed"]')?.setAttribute('aria-pressed', String(state.tajweed));
    const toggle = document.querySelector('#v22ReaderWorkspace [data-toggle="tajweed"]');
    if (toggle) { toggle.classList.toggle('active', state.tajweed); toggle.textContent = ruleLabel(state.tajweed ? 'enabled' : 'disabled'); }
    for (const a of arr) {
      const el = document.querySelector(`#v22ReaderContent [data-verse-key="${CSS.escape(key(a))}"] [data-ar]`);
      if (el) { el.replaceChildren(arabicContent(a)); delete el.dataset.textSource; }
    }
    const warning = document.getElementById('wirdTajweedStatus');
    if (warning) { warning.hidden = true; warning.textContent = ''; }
    enhance(arr, ++state.token).catch(() => {});
  }

  function readerClick(e) {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.toggle === 'tajweed') {
      state.tajweed = !state.tajweed;
      Zad.storage.setItem('zad_reader_tajweed_v1', String(state.tajweed));
      refreshTajweed();
      return
    }
    if (b.hasAttribute('data-legend')) {
      state.legendOpen = !state.legendOpen;
      document.getElementById('v22TajweedLegend').hidden = !state.legendOpen;
      b.setAttribute('aria-expanded', String(state.legendOpen));
      return
    }
    if (b.dataset.selectVerse) {
      selectAudio(b.dataset.selectVerse);
      return;
    }
    if (b.dataset.play) {
      const [surah, ayah] = b.dataset.play.split(':').map(Number);
      Promise.resolve(playAyahAudio(surah, ayah)).catch(() => {
        const status = document.getElementById(`audioStatus_${surah}_${ayah}`);
        if (status) status.textContent = ZadI18n.t("quran-reader.27aea4a582");
      });
      return;
    }
    if (b.dataset.portion) {
      try {
        changePortion(Number(b.dataset.portion));
        setTimeout(renderReader, 0)
      } catch (err) {}
      return
    }
    if (b.dataset.complete) {
      try {
        zadCompleteWirdForPoints(Number(b.dataset.complete));
        setTimeout(renderReader, 30)
      } catch (err) {}
      return
    }
  }

  function readerChange(e) {
    if (e.target.id === 'v22AyahReciter') {
      try {
        changeAyahReciter(e.target.value)
      } catch (err) {}
    } else if (e.target.id === 'v22DailyAmount') {
      try {
        changeDailyAmount(Number(e.target.value));
        setTimeout(renderReader, 0)
      } catch (err) {}
    }
  }
  window.v22InitQuranReader = async function() {
    ensureChrome();
    ensureModuleHero();
    const w = ensureReader();
    if (w && !w.children.length) w.innerHTML = `<div class="v22QLoading" role="status">${x(T.loading)}</div>`;
    const ok = await waitData();
    if (!ok) {
      if (w) w.innerHTML = `<div class="empty-state"><p>${x(T.noData)}</p><button type="button" data-quran-retry>${ZadI18n.t("quran-reader.14d5786f2e")}</button> <a class="text-link" href="reader.html?book=quran">${ZadI18n.t("quran-reader.7d6b596ceb")}</a></div>`;
      return
    }
    state.mode = 'verse';
    state.arabic = true;
    if (!state.ready) {
      const a = currentPortionAyahs()[0] || flatAyahs[0];
      if (a) {
        state.surah = Number(a.surahNumber || 1);
        state.page = Number(a.page || 1)
      }
      state.ready = true
    }
    await renderReader();
    v22PatchStaticControls()
  };
  window.v22OnLanguageChange = function() {
    state.translation = false;
    state.arabic = true;
    state.mode = 'verse';
    ensureChrome();
    ensureModuleHero();

    v22PatchStaticControls();
    if (moduleKind() === 'wirdModule') window.v22InitQuranReader();
    else window.v22TranslateActive()
  };

  /* Keep the lightweight chrome in sync with navigation without expensive subtree walking. */
  let scheduled = false;

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      ensureChrome();
      ensureModuleHero();
  
      v22PatchStaticControls();
      if (moduleKind() === 'wirdModule' && !document.getElementById('v22ReaderWorkspace')) window.v22InitQuranReader()
    })
  }
  document.addEventListener('zad:route', schedule);
  document.addEventListener('zad:language', schedule);
  document.addEventListener('click', e => {
    if (e.target.closest('#zadWirdChoiceOne,#zadWirdChoiceTwo')) setTimeout(() => moduleKind() === 'wirdModule' && window.v22InitQuranReader(), 40)
  }, true);
  ensureChrome();

  schedule();
  document.addEventListener('change', e => {
    if (e.target.matches('[data-reader-translation]')) {
      state.translation = e.target.checked;
      renderReader();
    }
    if (e.target.matches('[data-reader-language]')) {
      state.translationLang = e.target.value;
      renderReader();
    }
  });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-reader-complete]')) {
      window.markDone();
      Zad.toast(ZadI18n.t("quran-reader.3d8addc327"));
    }
  });
  document.addEventListener('zad:quran-ready', () => window.v22InitQuranReader());
  document.addEventListener('zad:wird-updated', () => {
    if (typeof quran !== 'undefined' && quran) renderReader();
  });
})();


;
(function() {
  'use strict';

  const ZT_SB = 'https://bzrhrvgddtnhctcdlgmy.supabase.co';
  const ZT_KEY = 'sb_publishable_HzCPiZYRuFb3hm_duGCHVA_J020y2YL';
  const ZT_FN = ZT_SB + '/functions/v1/';
  let ztOffset = 0;
  let ztLoading = false;
  let ztHasMore = true;
  let ztObserver = null;
  const ztRequestedId = (() => {
    try {
      return new URLSearchParams(location.search).get('zad_talk') || ''
    } catch (_) {
      return ''
    }
  })();

  function ztDeepLink(id) {
    const u = new URL(location.href);
    u.searchParams.set('zad_talk', String(id));
    u.hash = 'media';
    return u.href;
  }

  async function ztShareClip(item, button, article) {
    const id = String(item?.id || '').trim();
    if (!id) return;
    const url = ztDeepLink(id);
    const title = ztEscText(item?.title) || ZadI18n.t("talk.48988cb485");
    let completed = false;
    try {
      if (navigator.share) {
        await navigator.share({
          title,
          get text() { return ZadI18n.t("talk.f36f66cd88"); },
          url
        });
        completed = true;
      } else {
        await navigator.clipboard.writeText(url);
        completed = true;
        const old = button?.querySelector('.ztActionLabel')?.textContent || button?.textContent;
        const lab = button?.querySelector('.ztActionLabel');
        if (lab) {
          lab.textContent = ZadI18n.t("talk.b46c53fdcf");
          setTimeout(() => lab.textContent = old || ZadI18n.t("talk.ace24891ce"), 1400)
        }
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
      try {
        const ta = document.createElement('textarea');
        ta.value = url;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        completed = true;
      } catch (_) {}
    }
    if (completed) {
      try {
        const stats = await ztEdge('zad-talk-social', {
          action: 'share',
          id
        });
        const count = article?.querySelector('[data-zt-share-count]');
        if (count) count.textContent = ztFormatCount(stats.share_count || 0);
      } catch (_) {}
    }
  }
  async function ztAuthToken() {
    try {
      const sb = window.zadSupabase;
      if (!sb?.auth) return '';
      const s = await sb.auth.getSession();
      return s.data?.session?.access_token || '';
    } catch (_) {
      return ''
    }
  }

  async function ztEdge(name, body) {
    const token = await ztAuthToken();
    const headers = {
      'apikey': ZT_KEY,
      'content-type': 'application/json'
    };
    if (token) headers.authorization = 'Bearer ' + token;
    const r = await Zad.fetch(ZT_FN + name, {
      method: 'POST',
      headers,
      body: JSON.stringify(body || {})
    });
    const text = await r.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {}
    } catch (_) {}
    if (!r.ok) throw new Error(data.message || data.error || ZadI18n.t("talk.b0ac4a192e"));
    return data;
  }

  function ztEscText(v) {
    return String(v ?? '').trim()
  }

  function ztFormatCount(n) { return ZadI18n.number(n,{notation:'compact',maximumFractionDigits:1}); }

  function ztAvatarHTML(url, name = '') {
    const safe = Zad.mediaURL(url);
    return safe ? `<img src="${Zad.escape(safe)}" alt="" loading="lazy" data-fallback="${Zad.escape(String(name).slice(0,1))}">` : `<span>${Zad.escape(String(name).slice(0,1))||Zad.icon('user')}</span>`;
  }

  function ztEnsureFeed() {
    const pane = document.querySelector('[data-v21-media-pane="watch"]');
    if (!pane) return null;
    let shell = pane.querySelector('#zadTalkFeed');
    if (shell) return shell;
    pane.innerHTML = ("<div class=\"zadTalkWatchTop\"><div class=\"ztWatchTitle\"><strong>" + ZadI18n.html("gateways.fe99b36520") + "</strong><small>" + ZadI18n.html("talk.4a6331444d") + "</small></div><button type=\"button\" id=\"ztLeaderboardBtn\" class=\"ztLeaderboardBtn\">" + ZadI18n.html("talk.38bb230f93") + "</button></div><div id=\"zadTalkFeed\" class=\"zadTalkFeedShell\"></div><div id=\"zadTalkFeedState\" class=\"zadTalkFeedState\">" + ZadI18n.html("talk.36c689432d") + "</div><button type=\"button\" id=\"zadTalkMore\" class=\"zadTalkMore hidden\">" + ZadI18n.html("talk.4ec10c8064") + "</button>");
    shell = pane.querySelector('#zadTalkFeed');
    pane.querySelector('#zadTalkMore')?.addEventListener('click', () => ztLoadFeed(false));
    pane.querySelector('#ztLeaderboardBtn')?.addEventListener('click', ztOpenLeaderboard);
    ztOffset = 0;
    ztHasMore = true;
    ztEnsureCommentsSheet();
    ztEnsureLeaderboardSheet();
    ztAttachDesktopWheel(shell);
    return shell;
  }

  let ztRankRequest = null, ztRankReturn = null;

  function ztAttachDesktopWheel(shell) {
    /* Native page scrolling is intentionally retained. */ }

  function ztEnsureLeaderboardSheet() {
    let sheet = document.getElementById('zadTalkLeaderboardSheet');
    if (sheet) return sheet;
    sheet = document.createElement('section');
    sheet.id = 'zadTalkLeaderboardSheet';
    sheet.className = 'zadTalkLeaderboardSheet';
    sheet.setAttribute('role','dialog'); sheet.setAttribute('aria-modal','true'); sheet.setAttribute('aria-labelledby','ztRankTitle');
    sheet.setAttribute('aria-hidden', 'true');
    sheet.innerHTML = ("<div class=\"ztLeaderboardBackdrop\" data-zt-rank-close></div><div class=\"ztLeaderboardPanel\"><div class=\"ztLeaderboardHead\"><div><small>" + ZadI18n.html("talk.f2f2bed5a5") + "</small><strong id='ztRankTitle'>" + ZadI18n.html("talk.38bb230f93") + "</strong></div><button type=\"button\" data-zt-rank-close aria-label=\"" + ZadI18n.html("settings.ca90c297b0") + "\">✕</button></div><div class=\"ztLeaderboardNote\">" + ZadI18n.html("talk.e85632ffc2") + "</div><div class=\"ztLeaderboardList\" id=\"ztLeaderboardList\"><div class=\"ztLeaderboardState\">" + ZadI18n.html("talk.23072eab2c") + "</div></div><button type=\"button\" class=\"ztLeaderboardRefresh\" id=\"ztLeaderboardRefresh\">" + ZadI18n.html("talk.654b0d1dbe") + "</button></div>");
    document.body.appendChild(sheet);
    sheet.querySelectorAll('[data-zt-rank-close]').forEach(x => x.addEventListener('click', ztCloseLeaderboard));
    sheet.querySelector('#ztLeaderboardRefresh')?.addEventListener('click', () => ztLoadLeaderboard(true));
    return sheet;
  }

  function ztCloseLeaderboard() {
    const s = document.getElementById('zadTalkLeaderboardSheet');
    if (!s) return;
    s.classList.remove('open');
    s.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('ztLeaderboardOpen');
    if (ztRankReturn?.isConnected) ztRankReturn.focus(); ztRankReturn = null;
  }
  async function ztOpenLeaderboard() {
    const s = ztEnsureLeaderboardSheet();
    ztRankReturn = document.activeElement;
    s.classList.add('open');
    s.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('ztLeaderboardOpen');
    s.querySelector('button[data-zt-rank-close]')?.focus();
    await ztLoadLeaderboard(false);
  }

  function ztRankMedal(i) {
    return ZadI18n.number(i + 1);
  }
  async function ztLoadLeaderboard(force = false) {
    const list = document.getElementById('ztLeaderboardList');
    if (!list) return;
    if (!force && list.dataset.loaded === '1') return;
    list.innerHTML = ("<div class=\"ztLeaderboardState\">" + ZadI18n.html("talk.23072eab2c") + "</div>");
    try {
      ztRankRequest ??= ztEdge('zad-talk-leaderboard', {limit:12}).finally(() => { ztRankRequest = null; });
      const d = await ztRankRequest;
      if (!list.isConnected) return;
      const users = Array.isArray(d.users) ? d.users : [];
      list.textContent = '';
      if (!users.length) {
        list.innerHTML = ("<div class=\"ztLeaderboardState\">" + ZadI18n.html("talk.e315466444") + "</div>");
        return
      }
      users.forEach((u, i) => {
        const row = document.createElement('article');
        row.className = 'ztLeaderboardRow';
        const rank = document.createElement('div');
        rank.className = 'ztRankNo';
        rank.dataset.rank=String(i+1);
        rank.textContent = ztRankMedal(i);
        const avatar = document.createElement('div');
        avatar.className = 'ztRankAvatar';
        const display = ztEscText(u.display_name), username = ztEscText(u.username);
        avatar.innerHTML = ztAvatarHTML(u.avatar_url, display || username);
        const copy = document.createElement('div');
        copy.className = 'ztRankCopy';
        const name = document.createElement('strong');
        name.dir = 'auto';
        name.dataset.ugc = '';
        name.textContent = display || (username ? '@' + username : ZadI18n.t('social.publisher'));
        if (!display && !username) name.dataset.i18n = 'social.publisher';
        if (display && username) {
          const handle = document.createElement('bdi');
          handle.className = 'ztRankHandle'; handle.dir = 'ltr'; handle.textContent = '@' + username;
          name.append(document.createTextNode(' '), handle);
        }
        const stats = document.createElement('small');
        stats.dataset.counts=JSON.stringify([u.like_count,u.comment_count,u.share_count,u.video_count]);
        stats.textContent = ZadI18n.t("talk.9ca4c06105", {v0:(ztFormatCount(u.like_count)),v1:(ztFormatCount(u.comment_count)),v2:(ztFormatCount(u.share_count)),v3:(ztFormatCount(u.video_count))});
        copy.append(name, stats);
        const score = document.createElement('b');
        score.className = 'ztRankScore';
        score.dataset.score=String(u.score||0);
        score.innerHTML = ("" + (ztFormatCount(u.score)) + "<small>" + ZadI18n.html("talk.69ff4ac820") + "</small>");
        row.append(rank, avatar, copy, score);
        list.appendChild(row);
      });
      list.dataset.loaded = '1';
    } catch (e) {
      list.innerHTML = ("<div class=\"ztLeaderboardState\">" + ZadI18n.html("talk.f0ea9b6e15") + "</div>")
    }
  }

  let ztCommentOffset=0, ztReplyTo=null, ztCommentBusy=false, ztCommentEpoch=0, ztCommentLoading=false, ztReturnFocus=null;
  function ztEnsureCommentsSheet() {
    let sheet=document.getElementById('zadTalkCommentsSheet');if(sheet)return sheet;
    sheet=document.createElement('section');sheet.id='zadTalkCommentsSheet';sheet.className='zadTalkCommentsSheet';sheet.setAttribute('aria-hidden','true');
    sheet.innerHTML=`<div class="ztCommentsBackdrop" data-zt-comments-close></div><div class="ztCommentsPanel" role="dialog" aria-modal="true" aria-labelledby="ztCommentsTitle"><div class="ztCommentsHead"><strong id="ztCommentsTitle">${ZadI18n.html('talk.5f285a4c6a')}</strong><button type="button" data-zt-comments-close aria-label="${ZadI18n.html('settings.ca90c297b0')}">✕</button></div><div class="ztCommentsList" id="ztCommentsList"></div><button type="button" id="ztCommentsMore" class="secondary hidden" data-i18n="social.more">${ZadI18n.html('social.more')}</button><button type="button" id="ztReplyCancel" class="secondary hidden" data-i18n="social.cancel">${ZadI18n.html('social.cancel')}</button><div class="ztCommentComposer"><input id="ztCommentInput" maxlength="500" placeholder="${ZadI18n.html('talk.029d5fc7bd')}"><button type="button" id="ztCommentSend">${ZadI18n.html('talk.8b1e3b105d')}</button></div><div class="ztCommentsStatus" id="ztCommentsStatus" role="status"></div></div>`;
    document.body.append(sheet);
    sheet.querySelectorAll('[data-zt-comments-close]').forEach(b=>b.addEventListener('click',ztCloseComments));
    sheet.querySelector('#ztCommentSend').addEventListener('click',ztSubmitComment);
    sheet.querySelector('#ztCommentsMore').addEventListener('click',()=>ztLoadComments(false));
    sheet.querySelector('#ztReplyCancel').addEventListener('click',()=>ztSetReply(null));
    sheet.querySelector('#ztCommentInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();ztSubmitComment();}});
    sheet.addEventListener('keydown',e=>{if(e.key==='Escape')ztCloseComments();if(e.key==='Tab'){const nodes=[...sheet.querySelectorAll('button,input,a')].filter(n=>!n.disabled&&!n.classList.contains('hidden')&&!n.closest('[hidden]'));if(!nodes.length)return;const first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
    return sheet;
  }
  function ztSetReply(comment){ztReplyTo=comment?.id||null;const b=document.getElementById('ztReplyCancel');b?.classList.toggle('hidden',!comment);if(b)b.textContent=ZadI18n.t('social.cancel')+(comment?' — '+(comment.display_name||comment.username||''):'');if(comment)document.getElementById('ztCommentInput')?.focus();}
  function ztCloseComments(){const s=document.getElementById('zadTalkCommentsSheet');if(!s)return;ztCommentEpoch++;ztCommentLoading=false;s.classList.remove('open');s.setAttribute('aria-hidden','true');s.dataset.clipId='';ztSetReply(null);document.documentElement.classList.remove('ztCommentsOpen');ztReturnFocus?.focus();}
  function ztCommentError(e){const status=document.getElementById('ztCommentsStatus');if(status)status.textContent=Zad.errorText(e,ZadI18n.t('social.failed'));if(/login_required|unauthorized|not_authenticated/i.test(e?.message||''))window.zadOpenAuth?.();}
  function ztCommentRow(c,id){
    const row=document.createElement('article');row.className='ztCommentRow';row.dataset.commentId=String(c.id);
    const av=document.createElement('div');av.className='ztCommentAvatar';av.innerHTML=ztAvatarHTML(c.avatar_url,c.display_name||c.username);
    const body=document.createElement('div');body.className='ztCommentBody';
    const name=document.createElement('strong');name.textContent=c.display_name||c.username||ZadI18n.t('social.publisher');
    const txt=document.createElement('p');txt.dir='auto';txt.textContent=c.body||'';txt.setAttribute('data-source-content','');
    const time=document.createElement('small');time.dataset.commentTime=c.created_at||'';try{time.textContent=new Intl.DateTimeFormat(ZadI18n.locale,{dateStyle:'medium'}).format(new Date(c.created_at));}catch(_){}
    const actions=document.createElement('div');actions.className='ztCommentActions';
    const like=document.createElement('button');like.type='button';like.className='secondary';like.setAttribute('aria-pressed',String(!!c.liked));like.dataset.commentLikes=String(c.like_count||0);
    const likeText=()=>{like.textContent=ZadI18n.t('talk.27813f1a76')+' · '+ztFormatCount(like.dataset.commentLikes);};likeText();
    like.addEventListener('click',async()=>{like.disabled=true;try{const d=await ztEdge('zad-talk-social',{action:'comment_like',id,comment_id:c.id,liked:like.getAttribute('aria-pressed')!=='true'});like.dataset.commentLikes=String(d.like_count||0);like.setAttribute('aria-pressed',String(!!d.liked));likeText();}catch(e){ztCommentError(e);}finally{like.disabled=false;}});actions.append(like);
    if(!c.parent_comment_id){const reply=document.createElement('button');reply.type='button';reply.className='secondary';reply.dataset.i18n='social.reply';reply.textContent=ZadI18n.t('social.reply');reply.addEventListener('click',()=>ztSetReply(c));actions.append(reply);}
    if(c.can_delete){const del=document.createElement('button');del.type='button';del.className='secondary';del.dataset.i18n='social.delete';del.textContent=ZadI18n.t('social.delete');del.addEventListener('click',async()=>{if(!confirm(ZadI18n.t('social.confirm')))return;del.disabled=true;try{await ztEdge('zad-talk-social',{action:'comment_delete',id,comment_id:c.id});await ztLoadComments(true);const article=document.querySelector(`.zadTalkClip[data-id="${CSS.escape(id)}"]`);ztLoadSocial(article,id,true);}catch(e){ztCommentError(e);}finally{del.disabled=false;}});actions.append(del);}
    body.append(name,txt,time,actions);row.append(av,body);
    if(!c.parent_comment_id&&c.reply_count){const toggle=document.createElement('button');toggle.type='button';toggle.className='secondary';toggle.dataset.replyCount=String(c.reply_count);toggle.textContent=ZadI18n.t('social.replies',{count:ztFormatCount(c.reply_count)});toggle.setAttribute('aria-expanded','false');const replies=document.createElement('div');replies.className='ztReplies';replies.hidden=true;let offset=0,loaded=false;
      const more=document.createElement('button');more.type='button';more.className='secondary';more.dataset.i18n='social.more';more.textContent=ZadI18n.t('social.more');
      async function load(){more.disabled=true;toggle.disabled=true;try{const d=await ztEdge('zad-talk-social',{action:'comments',id,parent_comment_id:c.id,offset});(d.comments||[]).forEach(x=>replies.insertBefore(ztCommentRow(x,id),more));offset=d.next_offset;more.hidden=!d.has_more;loaded=true;}catch(e){ztCommentError(e);}finally{more.disabled=false;toggle.disabled=false;}}
      replies.append(more);more.addEventListener('click',load);toggle.addEventListener('click',async()=>{replies.hidden=!replies.hidden;toggle.setAttribute('aria-expanded',String(!replies.hidden));if(!replies.hidden&&!loaded)await load();});body.append(toggle,replies);
    }
    return row;
  }
  async function ztLoadComments(reset){const sheet=document.getElementById('zadTalkCommentsSheet'),id=sheet?.dataset.clipId;if(!id||ztCommentLoading&&!reset)return;if(reset){ztCommentEpoch++;ztCommentOffset=0;}const epoch=ztCommentEpoch;ztCommentLoading=true;const list=document.getElementById('ztCommentsList'),more=document.getElementById('ztCommentsMore');more.disabled=true;
    try{const d=await ztEdge('zad-talk-social',{action:'comments',id,offset:ztCommentOffset});if(epoch!==ztCommentEpoch||sheet.dataset.clipId!==id)return;if(reset)list.textContent='';const comments=d.comments||[];comments.forEach(c=>list.append(ztCommentRow(c,id)));if(!list.children.length)list.innerHTML=`<div class="ztCommentsEmpty">${ZadI18n.html('talk.409c7d9759')}</div>`;ztCommentOffset=d.next_offset??ztCommentOffset+comments.length;more.classList.toggle('hidden',!d.has_more);
    }catch(e){if(epoch===ztCommentEpoch)ztCommentError(e);}finally{if(epoch===ztCommentEpoch){ztCommentLoading=false;more.disabled=false;}}
  }
  async function ztOpenComments(article,id){const sheet=ztEnsureCommentsSheet();ztReturnFocus=document.activeElement;ztSetReply(null);sheet.dataset.clipId=id;sheet.classList.add('open');sheet.setAttribute('aria-hidden','false');document.documentElement.classList.add('ztCommentsOpen');document.getElementById('ztCommentsList').textContent='';document.getElementById('ztCommentsStatus').textContent='';document.getElementById('ztCommentInput').value='';document.getElementById('ztCommentInput').focus();await ztLoadComments(true);}
  async function ztSubmitComment(){const sheet=document.getElementById('zadTalkCommentsSheet'),id=sheet?.dataset.clipId,input=document.getElementById('ztCommentInput'),text=ztEscText(input?.value),epoch=ztCommentEpoch;if(!id||!text||ztCommentBusy)return;const button=document.getElementById('ztCommentSend');ztCommentBusy=true;button.disabled=true;try{const d=await ztEdge('zad-talk-social',{action:'comment',id,comment:text,...(ztReplyTo?{parent_comment_id:ztReplyTo}:{})});if(sheet.dataset.clipId!==id||epoch!==ztCommentEpoch)return;input.value='';ztSetReply(null);document.getElementById('ztCommentsStatus').textContent='';const count=document.querySelector(`.zadTalkClip[data-id="${CSS.escape(id)}"] [data-zt-comment-count]`);if(count)count.textContent=ztFormatCount(d.comment_count||0);await ztLoadComments(true);}catch(e){if(epoch===ztCommentEpoch)ztCommentError(e);}finally{ztCommentBusy=false;button.disabled=false;}}

  async function ztOpenProfile(id){if(!id)return;document.getElementById('ztPublicProfile')?.remove();const dialog=document.createElement('dialog');dialog.id='ztPublicProfile';dialog.className='ztPublicProfile';dialog.innerHTML=`<div class="ztCommentsHead"><strong>${ZadI18n.html('social.profile')}</strong><button type="button" aria-label="${ZadI18n.html('settings.ca90c297b0')}">×</button></div><div class="ztPublicIdentity"></div><h2>${ZadI18n.html('social.recent')}</h2><div class="ztPublicVideos"></div><p class="ztProfileState" role="status"></p><button type="button" class="secondary ztProfileMore">${ZadI18n.html('social.more')}</button>`;document.body.append(dialog);dialog.querySelector('.ztCommentsHead button').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>dialog.remove());dialog.showModal();let offset=0;const more=dialog.querySelector('.ztProfileMore');async function load(){more.disabled=true;try{const data=await ztEdge('zad-talk-feed',{user_id:id,offset,limit:4});if(!dialog.isConnected)return;const p=data.profile||{};dialog.querySelector('.ztPublicIdentity').innerHTML=`<div class="ztCreatorMini">${ztAvatarHTML(p.avatar_url,p.display_name||p.username)}</div><strong dir="auto">${Zad.escape(p.display_name||p.username||ZadI18n.t('social.publisher'))}</strong><small dir="ltr">${p.username?'@'+Zad.escape(p.username):''}</small>`;for(const item of data.items||[]){const a=document.createElement('a');a.href=ztDeepLink(item.id);a.textContent=item.title||ZadI18n.t('talk.48988cb485');a.className='ztPublicLink';dialog.querySelector('.ztPublicVideos').append(a);}offset=data.next_offset;more.hidden=!data.has_more;if(!offset)dialog.querySelector('.ztProfileState').textContent=ZadI18n.t('talk.6ae8a709e9');}catch(e){dialog.querySelector('.ztProfileState').textContent=ZadI18n.t('social.failed');}finally{more.disabled=false;}}more.addEventListener('click',load);await load();}
  function ztSetSocial(article, d) {
    if (!article || !d) return;
    const like = article.querySelector('[data-zt-like]');
    like?.classList.toggle('liked', !!d.liked);
    like?.setAttribute('aria-pressed', String(!!d.liked));
    const lc = article.querySelector('[data-zt-like-count]');
    if (lc) lc.textContent = ztFormatCount(d.like_count || 0);
    const cc = article.querySelector('[data-zt-comment-count]');
    if (cc) cc.textContent = ztFormatCount(d.comment_count || 0);
    const sc = article.querySelector('[data-zt-share-count]');
    if (sc) sc.textContent = ztFormatCount(d.share_count || 0);
  }
  async function ztLoadSocial(article, id, force = false) {
    if (!article || (!force && article.dataset.socialLoaded === '1')) return;
    try {
      const d = await ztEdge('zad-talk-social', {
        action: 'stats',
        id
      });
      ztSetSocial(article, d);
      article.dataset.socialLoaded = '1'
    } catch (_) {}
  }
  async function ztToggleLike(article, id) {
    const b = article?.querySelector('[data-zt-like]');
    if (b) b.disabled = true;
    try {
      const d = await ztEdge('zad-talk-social', {
        action: 'like',
        id
      });
      ztSetSocial(article, d);
      if (d.liked) {
        const heart = article.querySelector('.ztBigHeart');
        if (heart) {
          heart.classList.remove('pop');
          void heart.offsetWidth;
          heart.classList.add('pop')
        }
      }
    } catch (_) {} finally {
      if (b) b.disabled = false
    }
  }

  let ztActiveVideo=null;
  function ztAttachObserver() {
    ztObserver?.disconnect();if(!window.IntersectionObserver)return;
    const ratios=new Map(),shell=document.getElementById('zadTalkFeed');
    ztObserver=new IntersectionObserver(entries=>{
      entries.forEach(e=>ratios.set(e.target,e.isIntersecting?e.intersectionRatio:0));
      const best=[...ratios].sort((a,b)=>b[1]-a[1])[0];
      const active=best&&best[1]>=.6&&!document.hidden?best[0]:null;
      shell.querySelectorAll('video').forEach(v=>{if(v!==active)v.pause();});
      if(active&&active!==ztActiveVideo){active.preload='metadata';if(!matchMedia('(prefers-reduced-motion: reduce)').matches)active.play().catch(()=>{});}
      ztActiveVideo=active;
      if(active&&active.closest('.zadTalkClip')===shell.lastElementChild&&ztHasMore&&!ztLoading)ztLoadFeed(false);
    },{root:shell,threshold:[0,.6,.9]});
    shell.querySelectorAll('video').forEach(v=>ztObserver.observe(v));
  }

  function ztActionButton(kind, icon, label, countAttr) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ztAction ztAction' + kind;
    b.dataset['zt' + kind] = '1';
    b.setAttribute('aria-label', label);
    const i = document.createElement('span');
    i.className = 'ztActionIcon';
    i.innerHTML = Zad.icon(kind === 'Like' ? 'heart' : kind === 'Comment' ? 'message' : 'arrow');
    const c = document.createElement('b');
    c.setAttribute(countAttr, '');
    c.textContent = ZadI18n.number(0);
    const l = document.createElement('small');
    l.className = 'ztActionLabel';
    l.textContent = label;
    b.append(i, c, l);
    return b;
  }

  function ztAddClip(item) {
    const shell = document.getElementById('zadTalkFeed');
    if (!shell) return;
    const article = document.createElement('article');
    article.className = 'zadTalkClip';
    article.dataset.id = item.id || '';
    article.dataset.creatorId = item.creator_user_id || item.submitter_user_id || '';
    const video = document.createElement('video');
    const safeMedia = Zad.mediaURL(item.media_url);
    if (!safeMedia || Array.from(shell.children).some(e => e.dataset.id === String(item.id))) return;
    video.src = safeMedia;
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.loop = true;
    video.muted = true;
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('aria-label', ztEscText(item.title) || ZadI18n.t("talk.72ed64e002"));

    const shade = document.createElement('div');
    shade.className = 'ztVideoShade';
    const overlay = document.createElement('div');
    overlay.className = 'zadTalkClipOverlay';
    const creator = document.createElement('button');
    creator.type = 'button';
    creator.addEventListener('click',()=>ztOpenProfile(article.dataset.creatorId));
    creator.className = 'ztCreatorLine';
    const mini = document.createElement('div');
    mini.className = 'ztCreatorMini';
    mini.innerHTML = ztAvatarHTML(item.creator_avatar, item.creator_name || item.submitter_name || '');
    const cname = document.createElement('strong');
    cname.textContent = ztEscText(item.creator_name || item.submitter_name) || ZadI18n.t('social.publisher');
    const handle=document.createElement('small');handle.className='ztHandle';handle.dir='ltr';handle.textContent=item.creator_username?'@'+item.creator_username:'';
    const identity=document.createElement('span');identity.append(cname,handle);creator.append(mini, identity);
    const title = document.createElement('p');
    title.className = 'ztClipTitle';
    title.textContent = ztEscText(item.title) || ZadI18n.t("talk.48988cb485");
    overlay.append(creator, title);

    const rail = document.createElement('div');
    rail.className = 'ztActionRail';
    const av = document.createElement('div');
    av.className = 'ztRailAvatar';
    av.innerHTML = ztAvatarHTML(item.creator_avatar, item.creator_name || item.submitter_name || '');
    rail.appendChild(av);
    const like = ztActionButton('Like', '♥', ZadI18n.t("talk.27813f1a76"), 'data-zt-like-count');
    like.setAttribute('data-zt-like', '');
    like.setAttribute('aria-pressed', 'false');
    like.addEventListener('click', e => {
      e.stopPropagation();
      ztToggleLike(article, item.id)
    });
    const comment = ztActionButton('Comment', '💬', ZadI18n.t("talk.af9ec083a6"), 'data-zt-comment-count');
    comment.setAttribute('data-zt-comment', '');
    comment.addEventListener('click', e => {
      e.stopPropagation();
      ztOpenComments(article, item.id)
    });
    const share = ztActionButton('Share', '↗', ZadI18n.t("talk.ace24891ce"), 'data-zt-share-count');
    share.setAttribute('data-zt-share', '');
    share.addEventListener('click', e => {
      e.stopPropagation();
      ztShareClip(item, share, article)
    });
    rail.append(like, comment, share);

    const play = document.createElement('div');
    play.className = 'ztPlayHint';
    play.textContent = '▶';
    const heart = document.createElement('div');
    heart.className = 'ztBigHeart';
    heart.textContent = '♥';
    video.addEventListener('dblclick', e => {
      e.preventDefault();
      ztToggleLike(article, item.id)
    });
    article.append(video, shade, overlay, rail, play, heart);
    shell.appendChild(article);
    video.addEventListener('play', () => article.classList.add('playing'));
    video.addEventListener('pause', () => article.classList.remove('playing'));
    ztLoadSocial(article, item.id);
  }

  async function ztLoadFeed(reset, focusId = '') {
    const shell = ztEnsureFeed();
    if (!shell || ztLoading) return;
    if (reset) {
      shell.textContent = '';
      ztOffset = 0;
      ztHasMore = true;
    }
    if (!ztHasMore && !focusId) return;
    ztLoading = true;
    const state = document.getElementById('zadTalkFeedState'),
      more = document.getElementById('zadTalkMore');
    state.classList.remove('hidden');
    state.textContent = ZadI18n.t("gateways.95c22c9a49");
    more.classList.add('hidden');
    try {
      const data = await ztEdge('zad-talk-feed', focusId ? {
        id: focusId
      } : {
        offset: ztOffset,
        limit: 4
      });
      if (!shell.isConnected) return;
      const items = Array.isArray(data.items) ? data.items : [];
      items.forEach(ztAddClip);
      ztOffset = Number(data.next_offset ?? ztOffset + items.length);
      ztHasMore = !!data.has_more;
      state.classList.toggle('hidden', !!shell.children.length);
      state.textContent = focusId ? ZadI18n.t("talk.c1ad4818c0") : ZadI18n.t("talk.6ae8a709e9");
      more.textContent = ZadI18n.t("talk.4ec10c8064");
      more.classList.toggle('hidden', !ztHasMore || !!focusId);
      ztAttachObserver();
    } catch (_) {
      if (!shell.isConnected) return;
      state.textContent = ZadI18n.t("talk.6b3f52c7de");
      more.textContent = ZadI18n.t("quran-reader.14d5786f2e");
      more.classList.remove('hidden');
    } finally {
      ztLoading = false;
      if (!shell.isConnected && document.getElementById('zadTalkFeed')) ztLoadFeed(true);
    }
  }
  async function ztWaitClient() {
    for (let i = 0; i < 50; i++) {
      if (window.zadSupabase?.storage) return window.zadSupabase;
      await new Promise(r => setTimeout(r, 100));
    }
    throw new Error(ZadI18n.t("talk.803a7d6ffb"));
  }

  async function ztUpload() {
    const titleEl = document.getElementById('v21VideoTitle');
    const fileEl = document.getElementById('v21VideoFile');
    const status = document.getElementById('v21SubmitStatus');
    const btn = document.querySelector('[data-v21-submit-video]');
    const title = ztEscText(titleEl?.value);
    const file = fileEl?.files?.[0];

    function setMsg(msg, kind = '') {
      if (!status) return;
      status.textContent = msg;
      status.className = 'v21SubmitStatus' + (kind ? ' ' + kind : '');
    }

    if (title.length < 2 || title.length > 140) return setMsg(ZadI18n.t("talk.01f4f3920b"), 'bad');
    if (!file) return setMsg(ZadI18n.t("talk.9cd141a110"), 'bad');
    const allowed = ['video/mp4', 'video/webm', 'video/quicktime', 'video/x-m4v'];
    if (!allowed.includes((file.type || '').toLowerCase())) return setMsg(ZadI18n.t("talk.4ab7cc8e55"), 'bad');
    if (!file.size || file.size > 50 * 1024 * 1024) return setMsg(ZadI18n.t("talk.cc3e4285e4"), 'bad');

    if (btn?.disabled) return;
    if (btn) btn.disabled = true;
    if (!(await Zad.fileSignature(file, 'video').catch(() => false))) {
      if (btn) btn.disabled = false;
      return setMsg(ZadI18n.t("talk.d30147cfc4"), 'bad');
    }
    let progress = document.getElementById('zadTalkUploadProgress');
    if (!progress) {
      progress = document.createElement('div');
      progress.id = 'zadTalkUploadProgress';
      progress.className = 'zadTalkUploadProgress';
      progress.innerHTML = '<i></i>';
      status?.insertAdjacentElement('beforebegin', progress);
    }
    const bar = progress.querySelector('i');
    if (bar) bar.style.width = '8%';

    try {
      setMsg(ZadI18n.t("talk.b478bc9818"));
      const ticket = await ztEdge('zad-talk-create-upload', {
        title,
        submitter_name: null,
        file_name: file.name,
        mime_type: file.type,
        file_size: file.size
      });
      if (bar) bar.style.width = '25%';

      setMsg(ZadI18n.t("talk.17f4aaae14"));
      const sb = await ztWaitClient();
      const up = await sb.storage.from('zad-talk-media').uploadToSignedUrl(
        ticket.path, ticket.token, file, {
          contentType: file.type,
          upsert: false
        }
      );
      if (up.error) throw up.error;
      if (bar) bar.style.width = '82%';

      setMsg(ZadI18n.t("talk.4c4e937eb6"));
      const done = await ztEdge('zad-talk-finalize-upload', {
        id: ticket.id,
        receipt: ticket.receipt
      });
      if (!done.ok) throw new Error(ZadI18n.t("talk.3b7e7db693"));
      if (bar) bar.style.width = '100%';
      setMsg(ZadI18n.t("talk.e7048f2210"), 'ok');
      if (titleEl) titleEl.value = '';
      if (fileEl) fileEl.value = '';
      setTimeout(() => {
        if (progress) progress.remove()
      }, 1200);
    } catch (err) {
      console.error('Zad Talk upload:', err);
      setMsg(Zad.errorText(err, ZadI18n.t("talk.b37bb900f7")), 'bad');
      if (bar) bar.style.width = '0';
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function ztPatchPublish() {
    const pane = document.querySelector('[data-v21-media-pane="publish"]');
    if (!pane) return;
    const steps = pane.querySelectorAll('.v21PublishSteps>div span');
    const ar = document.documentElement.lang === 'ar';
    const texts = [ZadI18n.t("talk.65acc2e78a"), ZadI18n.t("quran-reader.67d4210971"), ZadI18n.t("talk.633ec2761e"), ZadI18n.t("talk.b5abd9ed8b")];
    steps.forEach((x, i) => {
      if (texts[i]) x.textContent = texts[i]
    });
    const card = pane.querySelector('.v21SubmitCard');
    if (card && !card.querySelector('.zadTalkNoAccountNote')) {
      const note = document.createElement('div');
      note.className = 'zadTalkNoAccountNote';
      note.style.cssText = 'margin:10px 0;padding:10px 12px;border:1px solid var(--line);border-radius:13px;background:var(--card2);color:var(--muted);font-size:12px;line-height:1.8';
      note.textContent = ZadI18n.t("talk.aefcd2ba0d");
      card.querySelector('h2')?.insertAdjacentElement('afterend', note);
    }
  }

  document.addEventListener('error', e=>{const img=e.target;if(img.matches?.('img[data-fallback]')){const fallback=document.createElement('span');fallback.textContent=img.dataset.fallback||'—';img.replaceWith(fallback);}},true);
  document.addEventListener('zad:route',()=>{ztCloseComments();ztCloseLeaderboard();document.getElementById('ztPublicProfile')?.close();});
  document.addEventListener('click', e => {
    const submit = e.target.closest?.('[data-v21-submit-video]');
    if (submit) {
      e.preventDefault();
      e.stopImmediatePropagation();
      ztUpload();
      return;
    }
    const tab = e.target.closest?.('[data-v21-media-tab]');
    if (tab) {
      setTimeout(() => {
        ztPatchPublish();
        if (tab.dataset.v21MediaTab === 'watch') ztLoadFeed(true);
      }, 0);
    }
    const mediaCard = e.target.closest?.('[data-v21-view="media"]');
    if (mediaCard) {
      setTimeout(() => {
        ztPatchPublish();
        ztLoadFeed(true)
      }, 0);
    }
  }, true);

  /* If the media page is already open when this script initializes. */
  setTimeout(() => {
    if (ztRequestedId) {
      try {
        window.__v21Render?.('media', true)
      } catch (_) {}
      setTimeout(() => {
        ztPatchPublish();
        ztLoadFeed(true, ztRequestedId);
      }, 80);
      return;
    }
    if (document.querySelector('[data-v21-media-pane="watch"]')) {
      ztPatchPublish();
      ztLoadFeed(true);
    }
  }, 200);


  let chromeLocale=ZadI18n.locale;
  document.addEventListener('zad:language',()=>{
    const labels={'.ztLeaderboardHead small':'talk.f2f2bed5a5','.ztLeaderboardHead strong':'talk.38bb230f93','.ztLeaderboardNote':'talk.e85632ffc2','#ztLeaderboardRefresh':'talk.654b0d1dbe','.ztCommentsHead strong':'talk.5f285a4c6a','#ztCommentSend':'talk.8b1e3b105d','.zadTalkNoAccountNote':'talk.aefcd2ba0d'};
    for(const [selector,key] of Object.entries(labels))document.querySelectorAll(selector).forEach(el=>el.textContent=ZadI18n.t(key));
    document.querySelectorAll('button[data-zt-rank-close],button[data-zt-comments-close]').forEach(el=>el.setAttribute('aria-label',ZadI18n.t('settings.ca90c297b0')));
    const input=document.getElementById('ztCommentInput');if(input)input.placeholder=ZadI18n.t('talk.029d5fc7bd');
    // Only dedicated system-state nodes participate; comments/names/captions never do.
    for(const el of document.querySelectorAll('.ztLeaderboardState,.ztCommentsEmpty,#ztCommentsStatus')){
      const key=Object.keys(ZadI18nCatalog).find(k=>ZadI18nCatalog[k][chromeLocale]===el.textContent);
      if(key)el.textContent=ZadI18n.t(key);
    }
    document.querySelectorAll('.ztRankNo[data-rank]').forEach(el=>el.textContent=ZadI18n.number(el.dataset.rank));
    document.querySelectorAll('.ztRankCopy small[data-counts]').forEach(el=>{const c=JSON.parse(el.dataset.counts);el.textContent=ZadI18n.t('talk.9ca4c06105',Object.fromEntries(c.map((n,i)=>['v'+i,ztFormatCount(n)])));});
    document.querySelectorAll('.ztRankScore[data-score]').forEach(el=>{el.innerHTML=ztFormatCount(el.dataset.score)+'<small>'+ZadI18n.html('talk.69ff4ac820')+'</small>';});
    document.querySelectorAll('[data-comment-time]').forEach(el=>{const date=new Date(el.dataset.commentTime);if(Number.isFinite(date.getTime()))el.textContent=new Intl.DateTimeFormat(ZadI18n.locale,{dateStyle:'medium'}).format(date);});
    document.querySelectorAll('[data-comment-likes]').forEach(el=>el.textContent=ZadI18n.t('talk.27813f1a76')+' · '+ztFormatCount(el.dataset.commentLikes));
    document.querySelectorAll('[data-reply-count]').forEach(el=>el.textContent=ZadI18n.t('social.replies',{count:ztFormatCount(el.dataset.replyCount)}));
    document.getElementById('ztPublicProfile')?.close();
    chromeLocale=ZadI18n.locale;
  });

  /* Public helper for later Android/WebView work. */
  window.zadTalkRefresh = function() {
    return ztLoadFeed(true)
  };
})();

document.addEventListener('visibilitychange', () => {
  if (document.hidden) document.querySelectorAll('video').forEach(v => { if (!v.paused) v.pause(); });
});
document.addEventListener('zad:route', () => document.querySelectorAll('video').forEach(v => v.pause()));


// Native video controls own playback. Keep the active reel from talking over another one.
(() => {
  const selector = '.zadTalkClip video';
  const pauseExcept = active => document.querySelectorAll(selector).forEach(v => { if(v !== active && !v.paused) v.pause(); });
  document.addEventListener('play', e => { if(e.target.matches?.(selector)) pauseExcept(e.target); }, true);
})();

;
(function() {
  'use strict';
  const BUCKET = 'zad-profile-avatars';

  function $(s, r = document) {
    return r.querySelector(s)
  }

  function esc(v) {
    return String(v ?? '').trim()
  }
  async function waitSb() {
    for (let i = 0; i < 60; i++) {
      if (window.zadSupabase?.auth && window.zadSupabase?.storage) return window.zadSupabase;
      await new Promise(r => setTimeout(r, 100))
    }
    return null
  }

  function avatarMarkup(url, name) {
    const safe = Zad.mediaURL(url);
    return safe ? ("<img src=\"" + (Zad.escape(safe)) + "\" alt=\"" + ZadI18n.html("profile.5501b1fc9f") + "\">") : `<span>${Zad.escape(String(name||'').slice(0,1))||Zad.icon('user')}</span>`;
  }

  function ensureCard(host, id) {
    if (!host || host.querySelector('.zadProfileCard')) return;
    const card = document.createElement('div');
    card.className = 'zadProfileCard';
    card.dataset.profileCard = id;
    card.innerHTML = ("<div class=\"zadProfileAvatar\" data-profile-avatar></div><div class=\"zadProfileCopy\"><strong>" + ZadI18n.html("profile.5c1fb85841") + "</strong><small>" + ZadI18n.html("profile.80a065c717") + "</small><div class=\"zadProfileActions\"><button type=\"button\" data-profile-pick>" + ZadI18n.html("profile.bdd2cb607f") + "</button><input type=\"file\" data-profile-file accept=\"image/jpeg,image/png,image/webp\" hidden></div><div class=\"zadProfileStatus\" data-profile-status></div></div>");
    const box = host.querySelector('.zadAuthUserBox,.zadPanelUserBox');
    if (box) box.insertAdjacentElement('afterend', card);
    else host.prepend(card);
    const pick = card.querySelector('[data-profile-pick]'),
      file = card.querySelector('[data-profile-file]');
    pick?.addEventListener('click', () => file?.click());
    file?.addEventListener('change', () => uploadAvatar(file.files?.[0], card));
  }

  function ensureUI() {
    ensureCard($('#zadAuthLogged'), 'main');
    ensureCard($('#zadPanelLoggedChoice'), 'panel')
  }

  function paint(profile, user) {
    ensureUI();
    const name = profile?.username || profile?.display_name || user?.user_metadata?.username || ZadI18n.t("access.58fffe6bec");
    const url = Zad.mediaURL(profile?.avatar_url || user?.user_metadata?.avatar_url);
    document.querySelectorAll('[data-profile-avatar]').forEach(x => x.innerHTML = avatarMarkup(url, name));
    const toggle = $('#zadMyPanelToggle');
    if (toggle) {
      toggle.classList.toggle('zadHasAvatar', !!url);
      toggle.innerHTML = url ? avatarMarkup(url, name) : Zad.icon('user');
      toggle.setAttribute('aria-label', ZadI18n.t("settings.66dcee1f46"));
    }
  }
  async function loadProfile(user) {
    ensureUI();
    if (!user) {
      paint(null, null);
      return
    }
    const sb = await waitSb();
    if (!sb) return;
    const p = await sb.from('profiles').select('username,display_name,avatar_url').eq('id', user.id).maybeSingle();
    paint(p.data || null, user)
  }
  async function uploadAvatar(file, card) {
    const status = card?.querySelector('[data-profile-status]');
    const set = (m, bad = false) => {
      if (status) {
        status.textContent = m;
        status.style.color = bad ? 'var(--color-danger)' : 'var(--muted)'
      }
    };
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) return set(ZadI18n.t("profile.8e46e26896"), true);
    if (!file.size || file.size > 5 * 1024 * 1024) return set(ZadI18n.t("profile.080c3fce7b"), true);
    if (!(await Zad.fileSignature(file, 'image').catch(() => false))) return set(ZadI18n.t("profile.a788b398b6"), true);
    const sb = await waitSb();
    if (!sb) return set(ZadI18n.t("profile.6bc4197cc5"), true);
    const s = await sb.auth.getSession();
    const user = s.data?.session?.user;
    if (!user) return set(ZadI18n.t("profile.8d700b3aab"), true);
    set(ZadI18n.t("profile.7a14527971"));
    try {
      const path = `${user.id}/avatar`;
      const up = await sb.storage.from(BUCKET).upload(path, file, {
        upsert: true,
        contentType: file.type,
        cacheControl: '3600'
      });
      if (up.error) throw up.error;
      const pub = sb.storage.from(BUCKET).getPublicUrl(path);
      const url = pub.data?.publicUrl || '';
      if (!url) throw new Error(ZadI18n.t("profile.e3b5ab81d8"));
      const p = await sb.from('profiles').update({
        avatar_url: url,
        updated_at: new Date().toISOString()
      }).eq('id', user.id);
      if (p.error) throw p.error;
      await sb.auth.updateUser({
        data: {
          ...user.user_metadata,
          avatar_url: url
        }
      }).catch(() => {});
      set(ZadI18n.t("profile.699f0ec44f"));
      await loadProfile(user);
    } catch (e) {
      set(Zad.errorText(e, ZadI18n.t("profile.14856702fe")), true)
    }
  }
  async function init() {
    ensureUI();
    const sb = await waitSb();
    if (!sb) return;
    const s = await sb.auth.getSession();
    await loadProfile(s.data?.session?.user || null);
    sb.auth.onAuthStateChange((_e, session) => setTimeout(() => loadProfile(session?.user || null), 0))
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {
    once: true
  });
  else init();
  window.zadRefreshProfileAvatar = init;
})();


;
(function() {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = v => Zad.escape(String(v ?? '').trim());
  async function sbReady() {
    for (let i = 0; i < 60; i++) {
      if (window.zadSupabase?.auth) return window.zadSupabase;
      await new Promise(r => setTimeout(r, 100))
    }
    return null
  }

  function tokenIat(token) {
    try {
      const p = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      return Number(p.iat || 0) * 1000
    } catch (_) {
      return 0
    }
  }

  function enrichCard(card, profile, user) {
    if (!card) return;
    let box = card.querySelector('.zadProfileIdentity');
    if (!box) {
      box = document.createElement('div');
      box.className = 'zadProfileIdentity';
      card.querySelector('.zadProfileCopy')?.appendChild(box)
    }
    const name = esc(profile?.display_name || profile?.username) || ZadI18n.t("access.58fffe6bec");
    const handle = esc(profile?.username || '');
    const banned = profile?.account_status === 'banned';
    box.innerHTML = `<strong dir="auto">${name}</strong>${handle?`<small dir="ltr">@${handle}</small>`:''}<span class="zadProfileBadge${banned?' bad':''}">${ZadI18n.t(banned?'access.630d2cffed':'access.8488a53a70')}</span>${profile.role==='owner'?`<span class="zadProfileBadge" data-i18n="roles.owner">${ZadI18n.t('roles.owner')}</span>`:''}${['owner','admin','moderator'].includes(profile.role)?`<a href="admin.html" data-i18n="roles.panel">${ZadI18n.t('roles.panel')}</a>`:''}`;
    const av = card.querySelector('.zadProfileAvatar'),
      file = card.querySelector('[data-profile-file]');
    if (av && file && !av.dataset.openPhoto) {
      av.dataset.openPhoto = '1';
      av.title = ZadI18n.t("access.4587134346");
      av.addEventListener('click', () => file.click())
    }
  }
  async function loadAccountState(showMessage = false) {
    const sb = await sbReady();
    if (!sb) return;
    const s = await sb.auth.getSession();
    const session = s.data?.session;
    const user = session?.user;
    if (!user) return;
    const check = await Zad.fetch(Zad.config.url + '/functions/v1/zad-access-check', {
      method: 'POST',
      headers: { apikey: Zad.config.key, authorization: 'Bearer ' + session.access_token, 'content-type': 'application/json' },
      body: '{}'
    }).catch(() => null);
    if (check && [401, 403].includes(check.status)) {
      const result = await check.json().catch(() => ({}));
      const banned = ['account_banned', 'ip_banned'].includes(result.error);
      if (showMessage) alert(ZadI18n.t(banned ? 'access.6c3ca4d526' : 'access.7f6005e5fb'));
      await sb.auth.signOut({ scope: 'local' });
      return;
    }
    if (!check?.ok) return;
    const p = await sb.from('profiles').select('username,display_name,avatar_url,account_status,ban_reason,banned_at,force_logout_at').eq('id', user.id).maybeSingle();
    if (p.error) return;
    const profile = p.data || {};
    const verified = await check.json().catch(()=>({}));
    profile.role = verified.role || 'user';
    document.querySelectorAll('.zadProfileCard').forEach(c => enrichCard(c, profile, user));
    const issued = tokenIat(session.access_token || '');
    const force = profile.force_logout_at ? new Date(profile.force_logout_at).getTime() : 0;
    if (profile.account_status === 'banned') {
      if (showMessage || !Zad.session.getItem('zad_ban_notice')) {
        Zad.session.setItem('zad_ban_notice', '1');
        alert(ZadI18n.t("access.6c3ca4d526") + (profile.ban_reason ? ZadI18n.t("access.64bc927df7") + profile.ban_reason : ''))
      }
      await sb.auth.signOut();
      return;
    }
    if (force && issued && force > issued) {
      if (showMessage || !Zad.session.getItem('zad_kick_notice')) {
        Zad.session.setItem('zad_kick_notice', '1');
        alert(ZadI18n.t("access.7f6005e5fb"))
      }
      await sb.auth.signOut();
    }
  }
  async function init() {
    const sb = await sbReady();
    if (!sb) return;
    setTimeout(() => loadAccountState(false), 250);
    sb.auth.onAuthStateChange((_e, s) => {
      if (s) {
        Zad.session.removeItem('zad_kick_notice');
        setTimeout(() => loadAccountState(true), 300)
      }
    });
    setInterval(() => {
      if (!document.hidden) loadAccountState(false)
    }, 30000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) loadAccountState(false)
    }, {
      passive: true
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {
    once: true
  });
  else init();
})();

;
/* One route controller for gateway and preserved feature modules. */
(() => {
  'use strict';
  const originalSwitch = window.switchMainApp;
  const modules = {
    wird: 'wirdModule',
    zad: 'zadModule',
    heart: 'heartModule',
    hadith: 'hadithModule'
  };
  const views = ['home', 'iman', 'ilm', 'library', 'aqidah', 'seerah', 'tafsir', 'more', 'media', 'rouh'];
  const titles = {
    ar: {
      get home() { return ZadI18n.t("quran-reader.bfcf483079"); },
      get iman() { return ZadI18n.t("gateways.249b9bc3b4"); },
      get ilm() { return ZadI18n.t("gateways.9cfadeada3"); },
      get media() { return ZadI18n.t("gateways.fe99b36520"); },
      get wird() { return ZadI18n.t("gateways.f7c9bb7bc3"); },
      get zad() { return ZadI18n.t("gateways.017bfb0913"); },
      get heart() { return ZadI18n.t("gateways.1f3b868f29"); },
      get hadith() { return ZadI18n.t("gateways.a8cb26a080"); },
      get library() { return ZadI18n.t("gateways.fdf8eba0a0"); },
      get aqidah() { return ZadI18n.t("gateways.4c70ca74a0"); },
      get seerah() { return ZadI18n.t("gateways.fb7e622386"); },
      get tafsir() { return ZadI18n.t("gateways.47f4ac555b"); },
      get rouh() { return ZadI18n.t("gateways.ca3dff37d8"); },
      get more() { return ZadI18n.t("navigation.b8db5d33a6"); }
    }
  };
  const parent = route => route.startsWith('heart') || route.startsWith('wird') || route === 'zad' ? 'iman' : route === 'hadith' || ['library', 'aqidah', 'seerah', 'tafsir', 'more'].includes(route) ? 'ilm' : 'home';

  function context(route) {
    const key = route.split('-')[0],
      labelKey = ({
        wird: 'daily',
        zad: 'warrior',
        more: 'future'
      })[key] || key;
    const localized = window.ZadGatewayLabel?.(labelKey);
    const label = localized && localized !== labelKey ? localized : titles.ar[key];
    const nav = modules[key] ? parent(route) : ['library', 'aqidah', 'seerah', 'tafsir', 'more'].includes(key) ? 'ilm' : key;
    document.querySelectorAll('.primary-nav a').forEach(a => {
      if (a.dataset.route === nav) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const bar = document.getElementById('contextBar');
    bar.classList.toggle('hidden', !modules[key]);
    document.getElementById('currentSection').textContent = label || '';
    document.title = (key === 'home' ? '' : label + ' | ') + (ZadI18n.t("gateways.eeeabade98"));
    // Keep the live points node and its label mounted when routing.
  }

  function navigate(route, options = {}) {
    route = String(route || 'home');
    const [key, sub] = route.split('-');
    if (!modules[key] && !views.includes(key)) route = 'home';
    if (route === 'home' && key !== 'home') return navigate('home', options);
    window.stopAllQuranAudio?.();
    document.querySelectorAll('video').forEach(v => v.pause());
    window.zadClosePointsPanel?.();
    window.ZadCurrentRoute = route;
    if (modules[key]) {
      document.getElementById('v21Gateway').style.display = 'none';
      document.body.classList.add('v21AppMode');
      document.body.dataset.v21Context = parent(route);
      originalSwitch(key, false);
      if (key === 'heart') window.heartShowPage(sub || 'home');
      if (key === 'wird') {
        window.showPage(['search', 'quranAudio', 'settings'].includes(sub) ? sub : 'home');
        window.v22InitQuranReader?.();
      }
      window.v22TranslateActive?.();
      Zad.setRouteHash(route, !!options.replace);
      document.dispatchEvent(new CustomEvent('zad:route', {
        detail: {
          view: route
        }
      }));
    } else {
      window.__v21Render(key, true);
    }
    context(route);
    window.ZadSettings?.translate();
    window.scrollTo({
      top: 0,
      behavior: 'auto'
    });
    if (!options.initial) {
      const heading = document.querySelector(modules[key] ? '#' + modules[key] + ' h1' : '#v21GatewayShell h1');
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({
          preventScroll: true
        });
      }
    }
  }
  window.ZadNavigate = navigate;
  window.switchMainApp = app => navigate(app);
  window.zadGoHome = e => {
    e?.preventDefault();
    navigate('home');
  };
  window.v21ShowGateway = () => navigate('home');
  window.showZadMainHub = () => navigate('home');
  window.enterZadSection = app => navigate(app);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a?.hash === '#mainContent' && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      document.getElementById('mainContent')?.focus();
      return;
    }
    if (a && a.hash !== '#mainContent' && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault();
      navigate(a.hash.slice(1));
      return;
    }
    const b = e.target.closest('[data-action]');
    if (!b) return;
    const action = b.dataset.action;
    if (action === 'back') navigate(parent(window.ZadCurrentRoute || 'home'));
    if (action === 'account') window.zadToggleMyPanel(e);
    if (action === 'language') window.v21OpenLanguage();
    if (action === 'settings') window.ZadSettings?.open();
    if (action === 'search') window.ZadSettings?.search();
    if (action === 'about') window.ZadSettings?.about();
  });
  addEventListener('hashchange', () => {
    const route = location.hash.slice(1) || 'home';
    if (route !== window.ZadCurrentRoute) navigate(route, {replace: true});
  });
  document.addEventListener('zad:route', e => {
    window.ZadCurrentRoute = e.detail.view;
    context(e.detail.view);
  });
  document.addEventListener('zad:language', () => context(window.ZadCurrentRoute || 'home'));
  // Deep links survive gateway initialization; shared videos use the dedicated query contract.
  navigate(new URLSearchParams(location.search).has('zad_talk') ? 'media' : Zad.initialRoute || 'home', {
    replace: true,
    initial: true
  });
})();


;
/* Settings and search use native dialogs; reading and account data keep their existing keys. */
window.ZadSettings = (() => {
  'use strict';
  const T = i => ZadI18n.t(["gateways.eeeabade98","quran-reader.bfcf483079","gateways.249b9bc3b4","gateways.9cfadeada3","gateways.fe99b36520","quran-reader.5fd9563e68","gateways.6520b21edd","settings.66dcee1f46","settings.41a3c0033a","settings.ba0ba5f087","settings.5bb00398b2","settings.b85dec8fda","settings.aabb4f12fa","settings.b95b2ced0e","settings.48eb16a307","settings.560ef2b686","settings.f3569af245","settings.fd52a3d1cd","settings.c530d24d73","settings.ca90c297b0","settings.94b1969e15","settings.f8d52dd9b0","gateways.f7c9bb7bc3","gateways.fdf8eba0a0","settings.b36e86980a","quran-reader.0cde29a629","quran-reader.ff27a05115","gateways.fb7e622386","settings.7a6988a2b7","settings.c85686ecb0","settings.41fa3f074a","gateways.ca3dff37d8"][i]);
  const esc = Zad.escape;

  function translate() {
    const map = {
      brand: 0,
      home: 1,
      iman: 2,
      ilm: 3,
      media: 4,
      rouh: 31,
      settings: 5,
      language: 6,
      account: 7,
      search: 8,
      about: 9,
      footerPrayer: 10,
      footer: 10
    };
    document.querySelectorAll('[data-icon]').forEach(el => {
      if (!el.firstElementChild) el.innerHTML = Zad.icon(el.dataset.icon);
    });
    document.querySelectorAll('[data-ui]').forEach(el => {
      if (map[el.dataset.ui] != null) el.textContent = T(map[el.dataset.ui]);
    });
    document.querySelectorAll('.header-actions [data-action]').forEach(el => {
      const index = map[el.dataset.action];
      if (index != null) {
        el.setAttribute('aria-label', T(index));
        el.title = T(index);
      }
    });
    document.querySelector('.skip-link').textContent = ZadI18n.t("settings.71b5f72781");
  }

  function dialog(id, title, body) {
    let d = document.getElementById(id);
    if (d) d.remove();
    d = document.createElement('dialog');
    d.id = id;
    d.setAttribute('aria-labelledby', id + 'Title');
    d.innerHTML = `<div class="dialog-head"><h2 id="${id}Title">${esc(title)}</h2><button type="button" class="icon-button" data-dialog-close aria-label="${esc(T(19))}">${Zad.icon('close')}</button></div><div class="dialog-body">${body}</div>`;
    document.body.append(d);
    const trigger = document.activeElement;
    d.addEventListener('click', e => {
      if (e.target === d || e.target.closest('[data-dialog-close]')) d.close();
    });
    d.addEventListener('close', () => trigger?.focus({
      preventScroll: true
    }), {
      once: true
    });
    d.showModal();
    return d;
  }

  function setTheme(theme) {
    const value = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = value;
    Zad.storage.setItem('zad_theme_v2', value);
    ['wird_theme_v1', 'zad_theme_v1', 'heart_theme_v1', 'hadith_theme_v1'].forEach(k => Zad.storage.setItem(k, value));
    document.querySelectorAll('[data-theme-option]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeOption === value)));
  }

  const accents=ZadAppearance.names;
  const setAccent=value=>ZadAppearance.set(value);
  function accentControls(){return '<div class="settings-group"><h3>'+ZadI18n.html('settings.accent')+'</h3><div class="accent-options">'+accents.map(v=>'<button type="button" data-accent-option="'+v+'" aria-pressed="'+((document.documentElement.dataset.accent||'emerald')===v)+'"><i class="accent-swatch" data-swatch="'+v+'" aria-hidden="true"></i><span>'+ZadI18n.html('settings.accent.'+v)+'</span></button>').join('')+'</div></div>';}
  function setSize(size) {
    const value = ['small', 'normal', 'large', 'xlarge'].includes(size) ? size : 'normal';
    document.documentElement.dataset.readerSize = value;
    Zad.storage.setItem('zadReaderSizeFinalV1', value);
    document.querySelectorAll('[data-size-option]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sizeOption === value)));
  }

  function open() {
    const d = dialog('settingsDialog', T(5), `<div class="settings-group"><h3>${T(11)}</h3><div class="segmented">${['light','dark'].map((v,i)=>`<button type="button" data-theme-option="${v}" aria-pressed="${document.documentElement.dataset.theme===v}">${Zad.icon(v==='dark'?'moon':'sun')}${T(12+i)}</button>`).join('')}</div></div>${accentControls()}<div class="settings-group"><h3>${T(14)}</h3><div class="segmented">${['small','normal','large','xlarge'].map((v,i)=>`<button type="button" data-size-option="${v}" aria-pressed="${(document.documentElement.dataset.readerSize||'normal')===v}">${T(15+i)}</button>`).join('')}</div></div><div class="settings-group"><button type="button" class="settings-link" data-settings-language>${T(6)}${Zad.icon('globe')}</button><button type="button" class="settings-link" data-settings-wird>${T(22)}${Zad.icon('book')}</button><button type="button" class="settings-link" data-settings-greeting>${T(29)}${Zad.icon('heart')}</button></div><p>${T(28)}</p>`);
    d.addEventListener('click', e => {
      const theme = e.target.closest('[data-theme-option]'),
        size = e.target.closest('[data-size-option]');
      const accent=e.target.closest('[data-accent-option]');
      if(accent)setAccent(accent.dataset.accentOption);
      if (theme) setTheme(theme.dataset.themeOption);
      if (size) setSize(size.dataset.sizeOption);
      if (e.target.closest('[data-settings-language]')) {
        d.close();
        v21OpenLanguage();
      }
      if (e.target.closest('[data-settings-wird]')) {
        d.close();
        ZadNavigate('wird-settings');
      }
      if (e.target.closest('[data-settings-greeting]')) {
        d.close();
        ZadGreeting.show(true);
      }
    });
  }

  function search() {
    const routes = [
      ['wird', 22, 'قرآن quran coran kuran'],
      ['library', 23, 'كتب books bibliothèque kitap'],
      ['hadith', 24, 'حديث سنة hadith hadis'],
      ['heart-azkar', 25, 'أذكار azkar dhikr zikir'],
      ['heart-tasbih', 26, 'مسبحة تسبيح tasbih'],
      ['seerah', 27, 'سيرة seerah sirah'],
      ['zad', null, 'زاد المحارب steadfastness رسائل'],
      ['media', 4, 'زاد توك video مقاطع'],
      ['rouh', 31, 'زاد الروح soul ruh alma âme jiwa قلب مقاطع'],
      ['aqidah', null, 'عقيدة creed aqidah']
    ];
    const d = dialog('searchDialog', T(20), `<label class="search-field">${Zad.icon('search')}<input id="globalSearchInput" type="search" placeholder="${esc(T(21))}" aria-label="${esc(T(8))}" autocomplete="off"></label><div class="global-results" id="globalSearchResults" aria-live="polite"></div>`);
    const list = d.querySelector('#globalSearchResults');

    function render() {
      const q = Zad.normalize(d.querySelector('input').value);
      const rows = routes.map(([route, i, terms]) => ({
        url: '#' + route,
        title: i != null ? T(i) : route === 'zad' ? (ZadI18n.t("gateways.017bfb0913")) : (ZadI18n.t("gateways.4c70ca74a0")),
        terms
      })).concat(ZadDocuments.map(b => ({
        url: 'reader.html?book=' + b.id,
        title: Zad.isArabic() ? b.title : b.englishTitle,
        terms: b.title + ' ' + b.englishTitle + ' ' + b.author
      }))).filter(r => !q || Zad.normalize(r.title + ' ' + r.terms).includes(q));
      list.innerHTML = rows.length ? rows.map(r => `<a href="${r.url}"><strong>${esc(r.title)}</strong></a>`).join('') : `<p class="search-no-results">${T(30)}</p>`;
    }
    d.querySelector('input').addEventListener('input', render);
    list.addEventListener('click', e => {
      if (e.target.closest('a')) d.close();
    });
    render();
    d.querySelector('input').focus();
  }

  function about() {
    dialog('aboutDialog', T(9), `<p>${ZadI18n.t("settings.eaf85ae743")}</p><p>${T(28)}</p><p>${ZadI18n.t("settings.36be01299d")}</p><p>${T(10)}</p>`);
  }
  window.globalCloseSettings = () => document.getElementById('settingsDialog')?.close();
  window.toggleTheme = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  translate();
  document.addEventListener('zad:language', () => {translate();const note=document.getElementById('greetingNote');if(note){note.querySelector('small').textContent=ZadI18n.t('settings.be657896f5');note.querySelector('button').setAttribute('aria-label',ZadI18n.t('settings.c7576888db'));}});
  return {
    open,
    search,
    about,
    translate,
    setTheme,
    setAccent,
    setSize,
    T
  };
})();
window.ZadGreeting = (() => {
  const key = 'zad_prophet_welcome_restored_v1';
  let timer;

  function show(force = false) {
    if (!force && Zad.session.getItem(key)) return;
    document.getElementById('greetingNote')?.remove();
    const note = document.createElement('aside');
    note.id = 'greetingNote';
    note.className = 'greeting-note';
    note.setAttribute('role', 'status');
    note.innerHTML = ("<button type=\"button\" aria-label=\"" + ZadI18n.html("settings.c7576888db") + "\">") + Zad.icon('close') + ("</button><small>" + ZadI18n.html("settings.be657896f5") + "</small><p lang=\"ar\" dir=\"rtl\">اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّد ﷺ</p>");
    document.body.append(note);
    Zad.session.setItem(key, '1');
    note.querySelector('button').onclick = () => note.remove();
    clearTimeout(timer);
    timer = setTimeout(() => note.remove(), 12000);
  }
  return {
    show
  };
})();
setTimeout(() => ZadGreeting.show(false), 1300);


;
/* Focus, keyboard navigation and semantics for the retained module dialogs. */
(() => {
  'use strict';
  const closers = {
    zadAuthOverlay: () => zadCloseAuth(),
    zadMyPanelOverlay: () => zadCloseMyPanelPage(),
    zadLeaderboardOverlay: () => zadCloseLeaderboard?.(),
    zadStatsOverlay: () => zadCloseStats?.(),
    v21LanguagePanel: () => v21CloseLanguage(),
    zadPointsPanel: () => zadClosePointsPanel(),
    zadHelpModal: () => closeZadHelp(),
    zadTalkCommentsSheet: () => document.querySelector('[data-zt-comments-close]')?.click(),
    zadTalkLeaderboardSheet: () => document.querySelector('[data-zt-rank-close]')?.click()
  };
  const visible = el => el.id === 'zadPointsPanel' ? !el.classList.contains('hidden') : el.classList.contains('open') || el.classList.contains('show');
  const tracked = new Map();
  let active = null,
    queued = false;
  const focusable = root => [...root.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]')].filter(el => !el.closest('[hidden],.hidden,[aria-hidden="true"]') && getComputedStyle(el).display !== 'none');

  function update() {
    queued = false;
    for (const [id, close] of Object.entries(closers)) {
      const el = document.getElementById(id);
      if (!el) continue;
      let state = tracked.get(el);
      if (!state) {
        state = {
          open: false,
          trigger: null
        };
        tracked.set(el, state);
        el.setAttribute('role', 'dialog');
        el.setAttribute('aria-modal', 'true');
        el.tabIndex = -1;
        const h = el.querySelector('h2,h3,strong');
        if (h) {
          if (!h.id) h.id = id + 'Label';
          el.setAttribute('aria-labelledby', h.id);
        } else el.setAttribute('aria-label', ZadI18n.t("accessibility.aab880ce66"));
        el.addEventListener('click', e => {
          if (e.target === el) close();
        });
      }
      const open = visible(el);
      el.setAttribute('aria-hidden', String(!open));
      if (open && !state.open) {
        state.trigger = document.activeElement;
        state.open = true;
        active = el;
        queueMicrotask(() => {
          (focusable(el)[0] || el).focus({
            preventScroll: true
          });
        });
      }
      if (!open && state.open) {
        state.open = false;
        if (active === el) active = null;
        if (state.trigger?.isConnected) state.trigger.focus({
          preventScroll: true
        });
      }
    }
    const shown = [...tracked].filter(([el, s]) => el.isConnected && s.open).map(([el]) => el);
    active = shown.at(-1) || null;
    document.querySelectorAll('.site-header,#mainContent,.site-footer,#contextBar').forEach(el => {
      el.inert = !!active;
    });
    if (active) document.documentElement.style.overflow = 'hidden';
    else if (!document.querySelector('dialog[open]')) document.documentElement.style.overflow = '';
  }
  const observer = new MutationObserver(() => {
    if (!queued) {
      queued = true;
      queueMicrotask(update);
    }
  });
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['class']
  });
  document.addEventListener('keydown', e => {
    if (!active) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closers[active.id]?.();
      return;
    }
    if (e.key === 'Tab') {
      const items = focusable(active),
        first = items[0],
        last = items.at(-1);
      if (!first) {
        e.preventDefault();
        active.focus();
        return;
      }
      if (e.shiftKey && (document.activeElement === first || !active.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !active.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  document.addEventListener('keydown', e => {
    const tab = e.target.closest?.('[role=tab]');
    if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    const tabs = [...tab.parentElement.querySelectorAll('[role=tab]')];
    let index = tabs.indexOf(tab);
    const rtl = document.dir === 'rtl';
    if (e.key === 'Home') index = 0;
    else if (e.key === 'End') index = tabs.length - 1;
    else index = (index + (e.key === 'ArrowRight' ? (rtl ? -1 : 1) : (rtl ? 1 : -1)) + tabs.length) % tabs.length;
    e.preventDefault();
    tabs[index].click();
    tabs[index].focus();
  });
  // Decorative emoji are removed only from interface nodes, never from source or user content.
  function tidyUI(scope) {
    const iconTargets = '.heartFeatureIcon,.zadBookGlyph,.v21SeerahSourceIcon,.glyph,.v21KnowledgeDisclaimerIcon,.zadComingIcon';
    scope.querySelectorAll?.(iconTargets).forEach(el => {
      el.innerHTML = Zad.icon(el.classList.contains('heartFeatureIcon') ? 'heart' : 'book');
    });
    const source = '.v22Arabic,.v22Translation,.ayahText,.qvArabic,.qvTranslation,.hadithText,.hadithMeta,.heartDhikrText,.verse,.heartDailyItem p,.heartDailyItem .heartSource,.zadSource,.zadText,#zadDailyText,.heartWord p,.heartRemedyVerse,.heartRemedyHadith,.heartRemedyDua,.ztClipTitle,.ztCreatorLine,.ztCommentBody,.zadProfileIdentity,.book-cover';
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (n.parentElement && !n.parentElement.closest('script,style,' + source) && n.parentElement.closest('button,.glyph,.v21SeerahSourceIcon,.v21PlayerPlaceholder,.zadPointsRank,.zadRankRewardIcon,.zadRankStepIcon,h1,h2,h3,.zadPointsNextText')) nodes.push(n);
    }
    for (const n of nodes) n.nodeValue = n.nodeValue.replace(/\p{Extended_Pictographic}\uFE0F?|\uFE0F/gu, '');
    scope.querySelectorAll?.('button').forEach(b => {
      if (!b.hasAttribute('type')) b.type = 'button';
      if (!b.textContent.trim() && !b.hasAttribute('aria-label')) b.setAttribute('aria-label', b.title || (ZadI18n.t("settings.ca90c297b0")));
    });
    scope.querySelectorAll?.('a[target="_blank"]').forEach(a => a.rel = 'noopener noreferrer');
  }
  tidyUI(document.body);
  // Restrict content clean-up to explicit renders, avoiding a perpetual mutation loop.
  document.addEventListener('zad:route', () => tidyUI(document.body));
  document.addEventListener('click', e => {
    if (e.target.closest('.heartTabs,.heartMoodGrid,.zadTabs,.v21MediaTabs,.v22QModes')) setTimeout(() => tidyUI(document.getElementById('mainContent')), 0);
  });
  update();
})();

