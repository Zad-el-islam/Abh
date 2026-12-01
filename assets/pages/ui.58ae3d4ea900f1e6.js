/* One locale, one catalog. UI is translated at its render site. Source and user text are never walked. */
window.ZadI18n = (() => {
  'use strict';
  const languages = Object.freeze({ar:{name:'العربية',dir:'rtl'},en:{name:'English',dir:'ltr'},fr:{name:'Français',dir:'ltr'},id:{name:'Bahasa Indonesia',dir:'ltr'},tr:{name:'Türkçe',dir:'ltr'},ur:{name:'اردو',dir:'rtl'},es:{name:'Español',dir:'ltr'}});
  const storageKey='zad_islam_language_v3';
  const fixedLocale=document.documentElement.dataset.interfaceLanguage;
  let locale=fixedLocale||Zad.storage.getItem(storageKey)||'ar';
  const applied=new WeakMap();
  const referenceKeys=new Map(Object.entries(ZadI18nCatalog).map(([k,v])=>[v.ar,k]));
  if(!languages[locale]) locale='ar';
  const missing=new Set();
  function t(key,params={}) {
    const row=ZadI18nCatalog[key];
    if(!row?.[locale]) missing.add(locale+':'+key);
    const value=row?.[locale]||row?.ar||'';
    return value.replace(/\{(\w+)\}/g,(whole,name)=>Object.hasOwn(params,name)?String(params[name]??''):whole);
  }
  function html(key,params={}) {return Zad.escape(t(key,params));}
  function source(value){return '<span data-source-content lang="ar" dir="rtl">'+Zad.escape(value)+'</span>';}
  function pack(key){return ZadI18nCatalog[key]||{};}
  function ui(key){return Object.hasOwn(ZadI18nCatalog,key)?t(key):referenceKeys.has(key)?t(referenceKeys.get(key)):String(key??'');}
  function apply(scope=document){
    for(const el of scope.querySelectorAll("[data-i18n-number]"))el.textContent=(el.dataset.numberPrefix||"")+number(el.dataset.i18nNumber);
    const els=[...(scope.matches?.('[data-i18n]')?[scope]:[]),...scope.querySelectorAll('[data-i18n],[data-i18n-placeholder],[data-i18n-title],[data-i18n-aria-label],[data-i18n-alt]')];
    for(const el of els){
      if(el.closest('[data-source-content]'))continue;
      if(el.dataset.i18n){const last=applied.get(el);if(last===undefined||el.textContent===last||el.textContent.replace(/\p{Extended_Pictographic}\uFE0F?|\uFE0F/gu,'').trim()===last.replace(/\p{Extended_Pictographic}\uFE0F?|\uFE0F/gu,'').trim()){el.textContent=t(el.dataset.i18n);applied.set(el,el.textContent);}}
      for(const attr of ['placeholder','title','aria-label','alt']){const key=el.getAttribute('data-i18n-'+attr);if(key)el.setAttribute(attr,t(key));}
    }
  }
  function setLocale(code){
    if(!languages[code])return false;
    locale=fixedLocale||code;if(!fixedLocale)Zad.storage.setItem(storageKey,code);
    document.documentElement.lang=locale;document.documentElement.dir=languages[locale].dir;
    document.documentElement.dataset.v21Lang=code;
    apply();return true;
  }
  const formats = new Map();
  function number(value, options={}) {
    const language=locale==='ar'?'ar-u-nu-arab':locale;
    const key=language+':'+JSON.stringify(options);
    if(!formats.has(key)) formats.set(key,new Intl.NumberFormat(language,{maximumFractionDigits:2,useGrouping:false,...options}));
    return formats.get(key).format(Number(value)||0);
  }
  setLocale(locale);
  document.addEventListener('DOMContentLoaded',()=>apply());
  document.addEventListener('zad:language',()=>{apply();document.querySelectorAll('.site-toast,.heartToast').forEach(el=>el.classList.remove('show'));});
  return {t,html,pack,ui,source,apply,setLocale,number,languages,missing,storageKey,get locale(){return locale;}};
})();

;
/* One owner for section colors. Legacy values are read once, never written again. */
window.ZadAppearance = (() => {
  'use strict';
  const names=Object.freeze(['emerald','olive','navy','burgundy','sand','teal','terracotta']);
  const storageKey='zad_scoped_palettes_v1';
  const scopes=new Set(['home','iman','ilm','library','aqidah','seerah','tafsir','more','media','rouh','wird','zad','heart','hadith','reader','admin']);
  const legacyKeys={wird:'wird_palette_v1',zad:'zad_palette_v1',heart:'heart_palette_v1',hadith:'hadith_palette_v1'};
  const legacyNames={mono:'sand',red:'burgundy',gold:'sand',purple:'burgundy',blue:'navy',rose:'burgundy',orange:'terracotta','grad-emerald-blue':'emerald','grad-purple-rose':'burgundy','grad-gold-orange':'sand','grad-blue-purple':'navy','grad-teal-blue':'teal','grad-red-purple':'burgundy','custom-gradient':'emerald'};
  const normalize=value=>names.includes(value)?value:(Object.hasOwn(legacyNames,value)?legacyNames[value]:null);
  function scopeFor(route){
    const file=location.pathname.split('/').pop().toLowerCase();
    if(file==='admin.html')return 'admin';
    if(file==='reader.html')return 'reader';
    if(file==='seerah.html')return 'seerah';
    const candidate=String(route??window.ZadCurrentRoute??Zad.initialRoute??'home').replace(/^#/,'').split('-')[0]||'home';
    return scopes.has(candidate)?candidate:'home';
  }
  let current=scopeFor();
  let saved=Zad.readJSON(storageKey,{});
  if(!saved||typeof saved!=='object'||Array.isArray(saved))saved={};
  saved=Object.fromEntries(Object.entries(saved).filter(([scope,color])=>scopes.has(scope)&&scope!=='admin'&&names.includes(color)));
  function remember(scope,value){saved[scope]=value;Zad.storage.setItem(storageKey,JSON.stringify(saved));}
  function get(scope=current){
    if(scope==='admin')return 'emerald';
    if(saved[scope])return saved[scope];
    const migrated=legacyKeys[scope]&&normalize(Zad.storage.getItem(legacyKeys[scope]));
    if(migrated){remember(scope,migrated);return migrated;}
    return normalize(Zad.storage.getItem('zad_accent_v1'))||'emerald';
  }
  function activate(scope=scopeFor()){
    current=scopes.has(scope)?scope:'home';
    const value=get(current),root=document.documentElement;
    root.removeAttribute('data-palette');
    root.dataset.colorScope=current;
    root.dataset.accent=value;
    document.querySelectorAll('[data-accent-option]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.accentOption===value)));
    return value;
  }
  function set(value,scope=current){
    const color=normalize(value);
    if(!color||!scopes.has(scope)||scope==='admin')return false;
    remember(scope,color);
    if(scope===current)activate(scope);
    return true;
  }
  document.addEventListener('zad:route',event=>activate(scopeFor(event.detail?.view)));
  activate();
  return {names,storageKey,normalize,scopeFor,get,set,activate,get scope(){return current;}};
})();
