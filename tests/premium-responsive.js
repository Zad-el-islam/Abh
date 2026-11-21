/* Browser-based release QA, loaded only from the local tests page. */
(() => {
  const btn=document.querySelector('#run'),phase=document.querySelector('#phase'),out=document.querySelector('#result'),stage=document.querySelector('#stage');
  if(!['localhost','127.0.0.1','[::1]'].includes(location.hostname)){btn.disabled=true;phase.textContent='Serve the project locally to run this test.';return;}
  const settleRoute=()=>new Promise(resolve=>setTimeout(resolve,20));
  const snapshot=s=>Object.fromEntries(Array.from({length:s.length},(_,i)=>{const k=s.key(i);return [k,s.getItem(k)];}));
  const restore=(s,values)=>{for(const k of Object.keys(snapshot(s)))if(!(k in values))s.removeItem(k);for(const [k,v]of Object.entries(values))s.setItem(k,v);};
  btn.addEventListener('click',async()=>{
    btn.disabled=true;out.textContent='';const locals=snapshot(localStorage),session=snapshot(sessionStorage);
    const widths=[360,390,430,768,1440],routes=['home','iman','ilm','library','rouh','heart','zad','hadith','wird','media'];
    const fail=[],errors=[],extra=[];let checks=0,frame;
    function verify(id,ok,detail){checks++;if(!ok)fail.push({id,detail});}
    try{
      sessionStorage.setItem('zad_prophet_welcome_restored_v1','1');
      frame=document.createElement('iframe');frame.title='Built Zad El-Islam site';frame.src='../index.html#home';
      const loaded=new Promise((resolve,reject)=>{frame.onload=resolve;frame.onerror=()=>reject(Error('Could not open built page'));});
      stage.replaceChildren(frame);await loaded;
      const w=frame.contentWindow,d=frame.contentDocument;w.addEventListener('error',e=>{if(e.message)errors.push(e.message);});
      await d.fonts.ready;if(typeof w.ZadNavigate!=='function')throw Error('App did not start');
      for(const lang of ['ar','en']){
        w.ZadSetLanguage(lang);
        for(const theme of ['light','dark']){
          w.ZadSettings.setTheme(theme);
          for(const route of routes){
            phase.textContent=lang+' · '+theme+' · '+route;w.ZadNavigate(route);await settleRoute();
            for(const width of widths){
              frame.style.width=width+'px';frame.getBoundingClientRect();d.documentElement.getBoundingClientRect();
              const h=d.documentElement, id=[lang,theme,route,width].join('/'), box=el=>el.getBoundingClientRect();
              const wrong=h.scrollWidth>h.clientWidth+1||w.innerWidth!==width||h.dataset.theme!==theme||h.dir!==(lang==='ar'?'rtl':'ltr')||w.ZadCurrentRoute!==route;
              let problem=wrong?'route/theme/direction/width; viewport='+w.innerWidth+', content='+h.scrollWidth+', client='+h.clientWidth:'';
              if(route==='home'){
                const cards=[...d.querySelectorAll('.gateway-grid .gateway-card')].map(box);
                const columns=new Set(cards.map(r=>Math.round(r.left))).size;
                if(cards.length!==4||cards.some(r=>r.width<155||r.left < -1||r.right>width+1)||columns!==(width<=680?1:2))problem+=' gateway geometry ('+columns+' columns)';
                if(d.querySelectorAll('.riwaq-hero h1').length!==1)problem+=' masthead';
              }
              verify(id,!problem,problem);
            }
          }
        }
      }
      w.ZadSetLanguage('ar');w.ZadSettings.setTheme('dark');frame.style.width='390px';w.ZadNavigate('rouh');await settleRoute();
      const ids=[...new Set([...d.querySelectorAll('.rouhGrid [data-rouh-play]')].map(b=>b.dataset.rouhPlay))];
      verify('10 curated videos',ids.length===10,String(ids.length));w.ZadNavigate('home');
      verify('Uncaught JS errors',!errors.length,errors.join('; '));extra.push('200 layouts: 5 viewport widths × 2 themes × 2 languages × 10 routes.');
    }catch(e){fail.push({id:'runner',detail:String(e)});}
    finally{
      if(frame)frame.remove();restore(localStorage,locals);restore(sessionStorage,session);btn.disabled=false;
      phase.textContent=fail.length?'Completed with failures':'Completed';out.textContent=JSON.stringify({checks,failed:fail.length,failures:fail,notes:extra},null,2);
    }
  });
})();
