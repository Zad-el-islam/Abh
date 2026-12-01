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
