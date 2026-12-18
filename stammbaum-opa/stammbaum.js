/* Interaktiver Stammbaum – gemeinsamer Baustein für beide Stundenentwürfe
   Stammbaum.mount(element, config)   interaktiver Stammbaum
   Stammbaum.key(element)             Symbolkarte
   Stammbaum.grid(element, gens)      leere Zeichenfläche                  */
(function(){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function shape(p){
  const {x,y}=p;
  const s=p.f?`<circle cx="${x}" cy="${y}" r="22"/>`:`<rect x="${x-22}" y="${y-22}" width="44" height="44"/>`;
  const h=p.f?`<path class="half" d="M${x} ${y-22}A22 22 0 0 1 ${x} ${y+22}Z"/>`:`<rect class="half" x="${x}" y="${y-22}" width="22" height="44"/>`;
  return s+(p.car?h:'');
}

function person(p){
  const cls=['p',p.blood&&'blood',p.me&&'me',p.aff&&'aff',p.car&&'car'].filter(Boolean).join(' ');
  return `<g class="${cls}" data-s="${p.s}" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(p.t)}">`+
    shape(p)+
    (p.dead?`<path class="ln" d="M${p.x-30} ${p.y+30}L${p.x+30} ${p.y-30}"/>`:'')+
    (p.q?`<text x="${p.x}" y="${p.y+6}">?</text>`:'')+
    `<text x="${p.x}" y="${p.y+44}">${esc(p.n)}</text>`+
    (p.g?`<text class="gt" x="${p.x}" y="${p.y-30}">${esc(p.g)}</text>`:'')+
    (p.pr?`<text class="pr" x="${p.x+26}" y="${p.y-26}">${esc(p.pr)}</text>`:'')+
  `</g>`;
}

function mount(root,cfg){
  root.innerHTML=`<div class="sb"><div class="sb-tree"><svg viewBox="${cfg.vb}" role="img" aria-label="${esc(cfg.label)}"></svg></div>
  <div class="sb-side"><div class="sb-step" aria-live="polite"><b></b><h3></h3><p></p></div>
  <div class="sb-ctl"><button data-a="-1">Zurück</button><button data-a="1">Weiter</button></div>
  <div class="sb-modes">${cfg.modes.map(m=>`<button data-m="${m.id}" aria-pressed="false">${esc(m.label)}</button>`).join('')}</div>
  <div class="sb-info"><h4>Person antippen</h4><p>Ein Klick auf ein Symbol zeigt, was der Song über die Person behauptet und was biologisch stimmt.</p></div>
  <p class="sb-hint">${cfg.hint}</p></div></div>`;
  const svg=root.querySelector('svg'),info=root.querySelector('.sb-info');
  svg.innerHTML=cfg.gens.map(g=>`<text class="gen" x="8" y="${g[1]+8}">${g[0]}</text>`).join('')+
    cfg.lines.map(l=>`<path class="ln ${l.c||''}" data-s="${l.s}" d="${l.d}"/>`).join('')+
    (cfg.extra||'')+
    cfg.persons.map(person).join('');
  const on=new Set();let step=0;
  function draw(){
    const st=cfg.steps[step];
    svg.querySelectorAll('[data-s]').forEach(e=>e.classList.toggle('off',+e.dataset.s>st.lv));
    cfg.modes.forEach(m=>svg.classList.toggle('m-'+m.id,on.has(m.id)));
    root.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',on.has(b.dataset.m)));
    root.querySelector('.sb-step b').textContent=`Schritt ${step+1} von ${cfg.steps.length} · ${st.k}`;
    root.querySelector('.sb-step h3').textContent=st.t;
    root.querySelector('.sb-step p').textContent=st.x;
    root.querySelector('[data-a="-1"]').disabled=step===0;
    root.querySelector('[data-a="1"]').disabled=step===cfg.steps.length-1;
  }
  function go(d){step=Math.max(0,Math.min(cfg.steps.length-1,step+d));const o=cfg.steps[step].on;if(o){on.clear();o.forEach(m=>on.add(m))}draw()}
  function pick(id){
    const p=cfg.persons.find(q=>q.id===id);
    svg.querySelectorAll('.p').forEach(g=>g.classList.toggle('sel',g.dataset.id===id));
    info.innerHTML='';
    const h=document.createElement('h4');h.textContent=p.t;info.append(h);
    [['',p.c],['Biologisch: ',p.r],['Genetik: ',(on.has('bf')||on.has('gt')||on.has('pr'))&&p.a]].forEach(([l,t])=>{
      if(!t)return;const e=document.createElement('p');if(l){const s=document.createElement('strong');s.textContent=l;e.append(s)}e.append(t);info.append(e)});
  }
  root.addEventListener('click',e=>{
    const a=e.target.closest('[data-a]');if(a)go(+a.dataset.a);
    const m=e.target.closest('[data-m]');if(m){on.has(m.dataset.m)?on.delete(m.dataset.m):on.add(m.dataset.m);draw()}
    const g=e.target.closest('.p');if(g)pick(g.dataset.id);
  });
  svg.addEventListener('keydown',e=>{const g=e.target.closest('.p');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(g.dataset.id)}});
  root.addEventListener('keydown',e=>{if(e.target.closest('.p'))return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
  root.tabIndex=-1;
  draw();
}

const KEY=[
 ['Mann','<rect x="38" y="14" width="44" height="44"/>'],
 ['Frau','<circle cx="60" cy="36" r="22"/>'],
 ['Verstorben','<rect x="38" y="14" width="44" height="44"/><path class="ln" d="M30 66L90 6"/>'],
 ['Ehe / Partnerschaft','<rect x="8" y="14" width="40" height="40"/><circle cx="96" cy="34" r="20"/><path class="ln" d="M48 34H76"/>'],
 ['Verwandtenehe','<rect x="8" y="14" width="40" height="40"/><circle cx="96" cy="34" r="20"/><path class="ln" d="M48 30H76M48 38H76"/>'],
 ['Kinder (Geschwister)','<path class="ln" d="M60 4V20M24 20H96M24 20V34M60 20V34M96 20V34"/><rect x="10" y="34" width="28" height="28"/><circle cx="60" cy="48" r="14"/><rect x="82" y="34" width="28" height="28"/>'],
 ['Zweieiige Zwillinge','<path class="ln" d="M60 4V16L32 38M60 16L88 38"/><rect x="18" y="38" width="28" height="28"/><circle cx="88" cy="52" r="14"/>'],
 ['Eineiige Zwillinge','<path class="ln" d="M60 4V16L32 38M60 16L88 38M45 27H75"/><rect x="18" y="38" width="28" height="28"/><rect x="74" y="38" width="28" height="28"/>'],
 ['Merkmalsträger (erkrankt)','<rect x="38" y="14" width="44" height="44" style="fill:var(--ink)"/>'],
 ['Heterozygot (Überträger)','<circle cx="60" cy="36" r="22"/><path d="M60 14A22 22 0 0 1 60 58Z" style="fill:var(--ink)"/>'],
 ['Proband (Ausgangsperson)','<rect x="52" y="10" width="44" height="44"/><path class="ln pf" d="M18 70L46 46M46 46h-12M46 46v12"/>'],
 ['Unbekannt / nicht erwähnt','<circle cx="60" cy="36" r="22"/><text x="60" y="42">?</text>']
];
function key(el){
  el.classList.add('sym');
  el.innerHTML=KEY.map(([n,s])=>`<figure><svg viewBox="0 0 120 74" aria-hidden="true">${s}</svg><figcaption>${n}</figcaption></figure>`).join('');
}
function grid(el,gens){
  const h=gens.length*120+20;
  el.classList.add('grid');
  el.innerHTML=`<svg viewBox="0 0 880 ${h}" aria-label="Leere Zeichenfläche">${gens.map((g,i)=>`<text class="gen" x="8" y="${78+i*120}">${g}</text><line x1="50" x2="870" y1="${70+i*120}" y2="${70+i*120}"/>`).join('')}</svg>`;
}
window.Stammbaum={mount,key,grid};
})();
