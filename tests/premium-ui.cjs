'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {boot}=require('./dom-harness.cjs');
const results=[];
async function test(name,fn) {
  try {await fn();results.push({name,status:'passed'});console.log('PASS',name);}
  catch(e){results.push({name,status:'failed',error:e.message});console.error('FAIL',name,e.message);}
}
(async()=>{
  const app=await boot(),{w}=app,d=w.document;
  for(const language of ['ar','en','fr','id','tr','ur','es'])await test(language+': published home, four named gateway links and both direct shortcuts',()=>{
    w.ZadSetLanguage(language);w.ZadNavigate('home');
    const title=d.getElementById('riwaqTitle');assert.equal(title.textContent.trim(),['premium.head.first','premium.head.second'].map(k=>w.ZadI18n.t(k)).join(' '));
    assert.equal(d.querySelector('.riwaq-blurb').textContent,w.ZadI18n.t('premium.home.description'));
    const cards=[...d.querySelectorAll('.gateway-grid .gateway-card')];
    assert.deepEqual(cards.map(c=>c.querySelector('.gateway-open').hash),['#iman','#ilm','#media','#rouh']);
    for(const card of cards)assert(card.querySelector('.gateway-open').getAttribute('aria-label').includes(card.querySelector('h2').textContent));
    assert.deepEqual([...d.querySelectorAll('.riwaq-actions a')].map(a=>a.hash),['#wird','#library']);
  });
  await test('Skip link moves keyboard focus into the active section without changing the route',()=>{
    w.ZadNavigate('hadith');d.querySelector('.skip-link').click();assert.equal(d.activeElement.id,'mainContent');assert.equal(w.location.hash,'#hadith');
  });
  await test('Routing keeps the live points counter attached and owned by its original button',()=>{
    const chip=d.getElementById('zadPointsChipValue');assert(chip);for(const r of ['heart','wird','library','home']){w.ZadNavigate(r);assert.equal(d.querySelector('#zadPointsChip #zadPointsChipValue'),chip);}
  });
  await test('Newly inserted native reels share one playback policy and pause when the page is hidden',()=>{
    const clip=d.createElement('div');clip.className='zadTalkClip';const a=d.createElement('video'),b=d.createElement('video');clip.append(a,b);d.body.append(clip);
    let first=0,second=0;for(const [video,stop]of [[a,()=>first++],[b,()=>second++]]){Object.defineProperty(video,'paused',{configurable:true,get:()=>false});video.pause=stop;}
    b.dispatchEvent(new w.Event('play'));assert.equal(first,1);assert.equal(second,0);
    Object.defineProperty(d,'hidden',{configurable:true,get:()=>true});d.dispatchEvent(new w.Event('visibilitychange'));assert.equal(first,2);assert.equal(second,1);clip.remove();
  });
  const r={kind:'Built page DOM/fixture interactions. No live-account or browser-layout claims.',passed:results.filter(x=>x.status==='passed').length,failed:results.filter(x=>x.status==='failed').length,results};
  fs.writeFileSync(path.join(__dirname,'premium-ui-results.json'),JSON.stringify(r,null,2)+'\n');app.dom.window.close();process.exit(r.failed?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
