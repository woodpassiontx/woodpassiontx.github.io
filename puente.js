/* PUENTE: va DENTRO de cada calculadora de Woodie. No calcula: lee sus casillas y resultados, escribe lo que manda ROTA y contesta. */
(function(){
  /* Solo trabaja si ADA ROTA la abrió por dentro; a nadie más le contesta. */
  const ROTA=['https://imacccc.tailf9b954.ts.net:10000','http://100.71.226.89:8444'];
  if(window.parent===window)return;
  const vis=e=>{for(let n=e;n&&n!==document.body;n=n.parentElement)if(getComputedStyle(n).display==='none')return false;return true};
  const limpio=s=>String(s||'').replace(/\s+/g,' ').trim();
  function rotulo(e){
    const FIJOS={totalOpeningInput:'Largo total',maxGapInput:'Espacio máximo',forceCountInput:'Cuántos balaustres',forceFirstToggle:'Fijar primer espacio',forceLastToggle:'Fijar último espacio',mMode:'Qué medidas tienes'};if(FIJOS[e.id])return FIJOS[e.id];
    const l=(e.id&&document.querySelector('label[for="'+e.id+'"]'))||e.closest('label');
    const r=e.closest('.row,.input-row,.field,.fld');let t=r&&r.querySelector('.lab,.input-label,.lbl,label');
    for(let n=e;!t&&n&&n!==document.body;n=n.parentElement){t=n.querySelector(':scope > label, :scope > span');if(!t&&n.previousElementSibling&&n.previousElementSibling.matches('label,span'))t=n.previousElementSibling}
    t=t||l;if(!t)return e.id;const c=t.cloneNode(true);c.querySelectorAll('.sub,.input-sub,small,input,select,button').forEach(x=>x.remove());return limpio(c.textContent).slice(0,34)||e.id}
  let mapa={};
  function estado(){
    mapa={};const campos=[],hechos=new Set();let k=0;
    document.querySelectorAll('input,select,button').forEach(e=>{
      if(hechos.has(e)||!vis(e)||e.type==='hidden'||e.type==='file')return;
      if(e.tagName==='BUTTON'){
        if(!e.matches('.tab,[id^=slopeMode],[id^=calcMode],[id^=distType]'))return;
        const g=[...e.parentElement.querySelectorAll(':scope > button')];g.forEach(x=>hechos.add(x));
        const activo=g.find(x=>x.matches('.on,.active,[class*="bg-accent"]'))||g[0],id='c'+k++;mapa[id]=g;
        campos.push({k:id,tipo:'botones',ops:g.map(x=>limpio(x.textContent)),val:g.indexOf(activo)});return}
      const id='c'+k++;
      if(e.type==='radio'){const g=[...document.querySelectorAll('input[name="'+e.name+'"]')];g.forEach(x=>hechos.add(x));mapa[id]=g;
        campos.push({k:id,tipo:'botones',ops:g.map(x=>limpio((x.closest('label')||x.parentElement).textContent).slice(0,26)),val:g.findIndex(x=>x.checked)});return}
      mapa[id]=e;
      if(e.tagName==='SELECT')campos.push({k:id,t:rotulo(e),tipo:'lista',ops:[...e.options].map(o=>limpio(o.text)),val:e.selectedIndex});
      else if(e.type==='checkbox')campos.push({k:id,t:rotulo(e),tipo:'si',val:e.checked});
      else campos.push({k:id,t:rotulo(e),tipo:'texto',val:e.value,ph:e.placeholder});
    });
    const res=[];
    document.querySelectorAll('.res-box,.res,.verdict,[id^=res]').forEach(r=>{
      if(!vis(r)||r.parentElement.closest('.res-box,.res,.verdict,[id^=res]'))return;
      if(r.matches('[id^=res]')&&!r.matches('.res,.res-box,.verdict')){const v=limpio(r.textContent);if(!v||r.children.length>3)return;
        const t=r.parentElement.querySelector('span,div');res.push({t:t&&t!==r?limpio(t.textContent).slice(0,40):'',v:v.slice(0,80)});return}
      const q=s=>{const x=r.querySelector(s);return x&&vis(x)?limpio(x.textContent):''};
      if(r.matches('.verdict')){const s=q('small'),todo=limpio(r.textContent);res.push({v:s?limpio(todo.replace(s,'')):todo,s:s,mal:r.classList.contains('bad')});return}
      const v=q('.rv,.res-val');if(v||limpio(r.textContent))res.push({t:q('.rt,.res-title'),v:v||limpio(r.textContent),s:q('.rs,.res-subval')})});
    ROTA.forEach(o=>parent.postMessage({woodie:1,campos,res},o));
  }
  addEventListener('message',ev=>{const m=ev.data;if(!ROTA.includes(ev.origin)||ev.source!==parent||!m||!m.woodieSet)return;const e=mapa[m.k];if(!e)return;
    if(Array.isArray(e)){const b=e[m.val];if(b)b.click()}
    else{if(e.type==='checkbox'){if(e.checked!==m.val)e.click()}else{if(e.tagName==='SELECT')e.selectedIndex=m.val;else e.value=m.val;
      e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}}
    setTimeout(estado,60)});
  if(document.readyState==='complete')setTimeout(estado,80);else addEventListener('load',()=>setTimeout(estado,80));
})();
