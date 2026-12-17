// 17/12/2026 (Barto): ritocchi fatti direttamente sul sito.
// Con ?modifica nell'indirizzo compare la barra per spostare, ridimensionare, ruotare, riscrivere, nascondere
// qualsiasi elemento della pagina e per aggiungere testi, filetti (anche ruotati), riquadri e immagini.
// La bozza resta nel browser; «copia per Claude» dà il JSON che va salvato così com'è in sito/ritocchi.json,
// che il sito applica a tutti. Misure in vw (orizzontali, corpi) e vh (verticali), quindi uguali su ogni schermo.
// Solo sul computer (oltre 860 px); sul telefono il sito resta com'è.
(()=>{
const Q=new URLSearchParams(location.search),EDIT=Q.has('modifica'),LS='ritocchi-bozza';
let BASE={},DRAFT=null;
const R=()=>EDIT&&DRAFT?DRAFT:BASE;
const page=()=>(P.parse().join('/')||'copertina');
const view=()=>document.querySelector('#view>.view');
const desk=()=>innerWidth>860;
const vw=px=>+(px/innerWidth*100).toFixed(3),vh=px=>+(px/innerHeight*100).toFixed(3);
const pathOf=el=>{const v=view(),p=[];while(el&&el!==v){const par=el.parentElement;if(!par)return null;p.unshift(`${el.tagName.toLowerCase()}:nth-child(${[...par.children].indexOf(el)+1})`);el=par}return el===v?p.join('>'):null};
const find=s=>{try{return view().querySelector(':scope>'+s)}catch(e){return null}};
const pg=()=>{const r=R(),k=page();return r[k]||(r[k]={mod:{},add:[]})};
// applica
function styleMod(el,m){el.style.translate=(m.dx||m.dy)?`${m.dx||0}vw ${m.dy||0}vh`:'';el.style.rotate=m.rot?m.rot+'deg':'';
 if(m.w!=null){el.style.width=m.w+'vw';el.style.maxWidth='none'}if(m.h!=null){el.style.height=m.h+'vh';el.style.maxHeight='none'}
 if(m.fs!=null)el.style.fontSize=m.fs+'vw';if(m.lh!=null)el.style.lineHeight=m.lh;if(m.fw!=null)el.style.fontWeight=m.fw;if(m.al)el.style.textAlign=m.al;if(m.col)el.style.color=m.col;
 if(m.html!=null&&el.dataset.rtHtml!==m.html){el.innerHTML=m.html;el.dataset.rtHtml=m.html}
 el.style.display=m.hide?'none':(el.dataset.rtd||'');el.dataset.rt='1'}
function addEl(a){const d=document.createElement('div');d.className='rta rta-'+a.t;d.dataset.add=a.id;
 Object.assign(d.style,{left:a.x+'vw',top:a.y+'vh',width:a.w+'vw',rotate:(a.rot||0)+'deg'});
 if(a.t==='rule'){d.style.height=(a.th||.5)+'px';d.style.background=a.col||'#000'}
 else if(a.t==='box'){d.style.height=a.h+'vh';d.style.border=`${a.th||1}px solid ${a.col||'#000'}`}
 else if(a.t==='img'){d.innerHTML=`<img src="${a.src}" alt="">`}
 else{d.innerHTML=a.html||'';d.style.fontSize=a.fs+'vw';d.style.fontWeight=a.fw||400;d.style.textAlign=a.al||'left';d.style.lineHeight=a.lh||1.2;d.style.color=a.col||'#000';if(a.up)d.style.textTransform='uppercase'}
 return d}
let applying=false;
function apply(){const v=view();if(!v||applying)return;applying=true;
 v.querySelectorAll('.rtl').forEach(x=>x.remove());
 if(desk()){const p=(R()[page()])||{mod:{},add:[]};
  for(const s in p.mod){const el=find(s);if(el)styleMod(el,p.mod[s])}
  if(p.add&&p.add.length){const L=document.createElement('div');L.className='rtl';p.add.forEach(a=>L.append(addEl(a)));v.append(L);v.style.position='relative'}}
 applying=false;if(EDIT)ui.sync()}
// riapplica mentre la pagina finisce di disegnarsi (dati che arrivano dopo)
let mo=null,t0=0;
function watch(){const root=document.getElementById('view');if(!root)return;if(mo)mo.disconnect();t0=Date.now();let tm=0;
 mo=new MutationObserver(()=>{if(applying)return;clearTimeout(tm);tm=setTimeout(apply,60);if(Date.now()-t0>6000&&!EDIT){mo.disconnect()}});
 mo.observe(root,{childList:true,subtree:true});apply()}
addEventListener('hashchange',()=>setTimeout(watch,0));
addEventListener('resize',()=>apply());
fetch('sito/ritocchi.json?v='+Date.now().toString(36).slice(0,5)).then(r=>r.ok?r.json():{}).catch(()=>({})).then(j=>{BASE=j||{};
 if(EDIT){try{DRAFT=JSON.parse(localStorage.getItem(LS)||'null')}catch(e){}if(!DRAFT)DRAFT=JSON.parse(JSON.stringify(BASE));ui.init()}
 watch()});

// ---------- modalità modifica ----------
const ui={sel:null,selAdd:null,on:true,undo:[],
 save(){try{localStorage.setItem(LS,JSON.stringify(DRAFT))}catch(e){}},
 snap(){this.undo.push(JSON.stringify(DRAFT));if(this.undo.length>80)this.undo.shift()},
 init(){document.documentElement.classList.add('rt-edit');
  const css=document.createElement('style');css.textContent=`
  .rtbar{position:fixed;left:0;right:0;bottom:0;z-index:400;background:#fff;border-top:1px solid #000;display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:6px 8px;font:500 12px/1 Jost,Helvetica,sans-serif}
  .rtbar button,.rtbar select,.rtbar input,.rtbar label{height:28px;border:1px solid #000;background:#fff;padding:0 8px;font:inherit;cursor:pointer;display:inline-flex;align-items:center}
  .rtbar input[type=file]{display:none}.rtbar input[type=number]{width:62px;padding:0 4px;cursor:text}.rtbar input[type=color]{width:34px;padding:0 2px}
  .rtbar button:hover{background:#000;color:#fff}.rtbar .on{background:#000;color:#fff}.rtbar i{font-style:normal;color:#666;margin:0 2px 0 6px}.rtbar .sp{width:1px;height:22px;background:#000;margin:0 4px}
  .rtbar b{font-weight:700;text-transform:uppercase;margin-right:6px}
  html.rt-edit body{padding-bottom:84px}
  .rtbox{position:fixed;z-index:390;border:1px dashed #2747c4;pointer-events:none}
  .rtbox .rh{position:absolute;width:12px;height:12px;background:#2747c4;pointer-events:auto}
  .rtbox .rs{right:-7px;bottom:-7px;cursor:nwse-resize}.rtbox .rw{right:-7px;top:50%;margin-top:-6px;cursor:ew-resize}.rtbox .rv{left:50%;bottom:-7px;margin-left:-6px;cursor:ns-resize}
  .rtbox .rr{left:50%;top:-30px;margin-left:-7px;width:14px;height:14px;border-radius:50%;cursor:grab}
  .rtbox .rm{left:0;top:0;right:0;bottom:0;width:auto;height:auto;background:transparent;cursor:move}
  .rthov{outline:1px solid rgba(39,71,196,.5)!important}
  .rtl{position:absolute;inset:0;pointer-events:none;z-index:5}.rta{position:absolute;pointer-events:auto;transform-origin:50% 50%}.rta img{width:100%;display:block}
  html.rt-edit .rta:empty.rta-text{min-height:1em;outline:1px dotted #999}
  .rttoast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#000;color:#fff;padding:10px 16px;z-index:410;font:500 13px Jost,sans-serif}
  .rtta{position:fixed;inset:10vh 10vw;z-index:420;background:#fff;border:1px solid #000;padding:16px;display:flex;flex-direction:column;gap:8px}.rtta textarea{flex:1;font:12px monospace}`;
  document.head.append(css);
  const b=document.createElement('div');b.className='rtbar';b.innerHTML=`<b>modifica</b>
   <button data-a="on" class="on" title="spento: puoi cliccare e navigare il sito">seleziona</button><button data-a="up" title="seleziona il contenitore">↑ contenitore</button>
   <span class="sp"></span><button data-a="+text">+ testo</button><button data-a="+rule">+ filetto</button><button data-a="+vrule">+ filetto verticale</button><button data-a="+box">+ riquadro</button><label>+ immagine<input type="file" accept="image/*" hidden data-a="+img"></label>
   <span class="sp"></span><i>x</i><input type="number" data-f="x" step=".1" title="spostamento orizzontale, % della larghezza"><i>y</i><input type="number" data-f="y" step=".1" title="spostamento verticale, % dell'altezza"><i>larg.</i><input type="number" data-f="w" step=".1" title="larghezza, % della finestra"><i>alt.</i><input type="number" data-f="h" step=".1" title="altezza, % della finestra"><i>rot.</i><input type="number" data-f="rot" step="1" title="rotazione in gradi">
   <i>corpo</i><input type="number" data-f="fs" step="1" title="corpo in px su questo schermo"><i>interl.</i><input type="number" data-f="lh" step=".05"><select data-f="fw"><option value="">peso</option><option>400</option><option>500</option><option>600</option><option>700</option></select>
   <select data-f="al"><option value="">allin.</option><option value="left">sinistra</option><option value="center">centro</option><option value="right">destra</option></select><i>spess.</i><input type="number" data-f="th" step=".25" min=".25" title="spessore di filetti e riquadri in px"><input type="color" data-f="col" title="colore">
   <span class="sp"></span><button data-a="hide">nascondi</button><button data-a="dup">duplica</button><button data-a="del">elimina / ripristina</button><button data-a="undo">annulla</button>
   <span class="sp"></span><button data-a="copy">copia per Claude</button><button data-a="clear" title="cancella la bozza di questo browser">cancella bozza</button>`;
  document.body.append(b);this.bar=b;
  const box=document.createElement('div');box.className='rtbox';box.hidden=true;box.innerHTML='<span class="rh rm"></span><span class="rh rs" data-h="s"></span><span class="rh rw" data-h="w"></span><span class="rh rv" data-h="v"></span><span class="rh rr" data-h="r"></span>';document.body.append(box);this.box=box;
  b.addEventListener('click',e=>{const x=e.target.closest('[data-a]');if(x&&x.tagName!=='INPUT')this.act(x.dataset.a,x)});
  b.querySelector('input[type=file]').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>this.addNew('img',{src:r.result});r.readAsDataURL(f);e.target.value=''};
  b.querySelectorAll('[data-f]').forEach(inp=>inp.addEventListener('change',()=>this.field(inp.dataset.f,inp.value)));
  // selezione: intercetta i clic sulla pagina quando «seleziona» è acceso
  document.addEventListener('click',e=>{if(!this.on||e.target.closest('.rtbar,.rtbox,.rtta,.top,.mnu'))return;const v=view();if(!v||!v.contains(e.target))return;
   if(e.target.isContentEditable)return;e.preventDefault();e.stopPropagation();this.pick(e.target)},true);
  ['pointerdown','mousedown'].forEach(t=>document.addEventListener(t,e=>{if(!this.on||e.target.closest('.rtbar,.rtbox,.rtta,.top,.mnu'))return;const v=view();if(v&&v.contains(e.target)&&!e.target.isContentEditable)e.stopPropagation()},true));
  document.addEventListener('mouseover',e=>{document.querySelectorAll('.rthov').forEach(x=>x.classList.remove('rthov'));if(!this.on)return;const v=view();if(v&&v.contains(e.target)&&e.target!==v)e.target.classList.add('rthov')});
  document.addEventListener('dblclick',e=>{if(!this.on)return;const v=view();if(!v||!v.contains(e.target))return;e.preventDefault();this.editText(this.cur()||e.target)},true);
  box.addEventListener('pointerdown',e=>this.drag(e));
  addEventListener('scroll',()=>this.sync(),true);
  addEventListener('keydown',e=>{if(!this.on||document.activeElement&&(document.activeElement.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)))return;
   const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
   if(k&&this.cur()){e.preventDefault();const s=e.shiftKey?10:1;this.snap();this.move(k[0]*s,k[1]*s);return}
   if((e.key==='Delete'||e.key==='Backspace')&&this.cur()){e.preventDefault();this.act('del')}
   if(e.key==='z'&&(e.metaKey||e.ctrlKey)){e.preventDefault();this.act('undo')}
   if(e.key==='Escape'){this.sel=this.selAdd=null;this.sync()}});
 },
 cur(){if(this.selAdd)return view()&&view().querySelector(`[data-add="${this.selAdd}"]`);if(this.sel)return find(this.sel);return null},
 rec(){const p=pg();if(this.selAdd)return p.add.find(a=>a.id===this.selAdd);if(this.sel)return p.mod[this.sel]||(p.mod[this.sel]={});return null},
 pick(el){const a=el.closest('.rta');if(a){this.selAdd=a.dataset.add;this.sel=null}else{const s=pathOf(el);if(!s)return;this.sel=s;this.selAdd=null}this.sync()},
 sync(){if(!this.box)return;const el=this.cur();if(!el||!desk()){this.box.hidden=true;return}const r=el.getBoundingClientRect();
  Object.assign(this.box.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});this.box.hidden=false;
  const m=this.rec()||{},cs=getComputedStyle(el),f=n=>this.bar.querySelector(`[data-f="${n}"]`);
  if(this.selAdd){f('x').value=m.x;f('y').value=m.y}else{f('x').value=m.dx||0;f('y').value=m.dy||0}
  f('w').value=m.w!=null?m.w:vw(el.offsetWidth);f('h').value=m.h!=null?m.h:vh(el.offsetHeight);f('rot').value=m.rot||0;
  f('fs').value=Math.round(parseFloat(cs.fontSize));f('lh').value=m.lh||'';f('fw').value=m.fw||'';f('al').value=m.al||'';f('th').value=m.th||'';
  try{const c=cs.color.match(/\d+/g).slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join('');f('col').value='#'+c}catch(e){}},
 done(){this.save();apply();this.sync()},
 move(dx,dy){const m=this.rec();if(!m)return;if(this.selAdd){m.x=+(m.x+vw(dx)).toFixed(3);m.y=+(m.y+vh(dy)).toFixed(3)}else{m.dx=+((m.dx||0)+vw(dx)).toFixed(3);m.dy=+((m.dy||0)+vh(dy)).toFixed(3)}this.done()},
 field(f,v){const m=this.rec();if(!m)return;this.snap();const n=v===''?null:+v;
  if(f==='x'){this.selAdd?m.x=n:m.dx=n}else if(f==='y'){this.selAdd?m.y=n:m.dy=n}
  else if(f==='fs'){m.fs=n==null?null:vw(n)}else if(f==='fw'||f==='al'||f==='col'){m[f]=v||undefined}else m[f]=n;
  for(const k in m)if(m[k]==null)delete m[k];this.done()},
 addNew(t,extra={}){this.snap();const p=pg(),sy=scrollY,id=Math.random().toString(36).slice(2,8);
  const base={id,t,x:30,y:vh(sy)+30,w:30,rot:0};
  const a=Object.assign(base,{text:{t:'text',w:30,fs:vw(18),fw:400,html:'Nuovo testo: doppio clic per scrivere'},rule:{t:'rule',w:40,th:.5},vrule:{t:'rule',w:40,th:.5,rot:90},box:{t:'box',w:20,h:30,th:1},img:{t:'img',w:25}}[t],extra);
  p.add.push(a);this.selAdd=id;this.sel=null;this.done()},
 editText(el){if(!el)return;const isAdd=el.classList.contains('rta');this.on=false;this.bar.querySelector('[data-a="on"]').classList.remove('on');
  el.contentEditable='true';el.focus();const fin=()=>{el.contentEditable='false';el.removeEventListener('blur',fin);this.snap();const m=isAdd?pg().add.find(a=>a.id===el.dataset.add):(pg().mod[pathOf(el)]||(pg().mod[pathOf(el)]={}));if(m){m.html=el.innerHTML;delete el.dataset.rtHtml}this.on=true;this.bar.querySelector('[data-a="on"]').classList.add('on');this.done()};el.addEventListener('blur',fin)},
 drag(e){const h=e.target.dataset.h,el=this.cur();if(!el)return;e.preventDefault();this.snap();const m=this.rec(),sx=e.clientX,sy=e.clientY,r=el.getBoundingClientRect();
  const o={dx:m.dx||0,dy:m.dy||0,x:m.x,y:m.y,w:m.w!=null?m.w:vw(r.width),h:m.h!=null?m.h:vh(r.height),rot:m.rot||0};
  const cx=r.left+r.width/2,cy=r.top+r.height/2,a0=Math.atan2(sy-cy,sx-cx);
  const mv=ev=>{const dx=ev.clientX-sx,dy=ev.clientY-sy;
   if(!h){if(this.selAdd){m.x=+(o.x+vw(dx)).toFixed(3);m.y=+(o.y+vh(dy)).toFixed(3)}else{m.dx=+(o.dx+vw(dx)).toFixed(3);m.dy=+(o.dy+vh(dy)).toFixed(3)}}
   else if(h==='r'){let d=o.rot+(Math.atan2(ev.clientY-cy,ev.clientX-cx)-a0)*180/Math.PI;if(!ev.altKey){const s=Math.round(d/15)*15;if(Math.abs(s-d)<4)d=s}m.rot=+d.toFixed(1)}
   else{if(h==='s'||h==='w')m.w=+Math.max(.5,o.w+vw(dx)).toFixed(3);if((h==='s'||h==='v')&&!(this.selAdd&&pg().add.find(a=>a.id===this.selAdd).t!=='box'))m.h=+Math.max(.2,o.h+vh(dy)).toFixed(3)}
   apply()};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);this.done()};addEventListener('pointermove',mv);addEventListener('pointerup',up)},
 act(a,btn){const p=pg();
  if(a==='on'){this.on=!this.on;btn.classList.toggle('on',this.on);if(!this.on){this.sel=this.selAdd=null;this.sync()}return}
  if(a==='up'){const el=this.cur();if(el&&el.parentElement&&el.parentElement!==view())this.pick(el.parentElement);return}
  if(a[0]==='+'){if(a!=='+img')this.addNew(a.slice(1)==='vrule'?'vrule':a.slice(1));return}
  if(a==='undo'){const s=this.undo.pop();if(s){DRAFT=JSON.parse(s);this.done()}return}
  if(a==='hide'){const m=this.rec();if(!m)return;this.snap();if(this.selAdd){p.add=p.add.filter(x=>x.id!==this.selAdd);this.selAdd=null}else{m.hide=!m.hide}this.done();return}
  if(a==='dup'){if(!this.selAdd)return;const s=p.add.find(x=>x.id===this.selAdd);this.snap();const c=Object.assign({},s,{id:Math.random().toString(36).slice(2,8),x:s.x+1,y:s.y+1});p.add.push(c);this.selAdd=c.id;this.done();return}
  if(a==='del'){this.snap();if(this.selAdd){p.add=p.add.filter(x=>x.id!==this.selAdd);this.selAdd=null}else if(this.sel){const el=find(this.sel);delete p.mod[this.sel];if(el){el.removeAttribute('style');delete el.dataset.rtHtml}location.reload()}this.done();return}
  if(a==='clear'){if(confirm('Cancellare tutte le modifiche non ancora mandate a Claude?')){localStorage.removeItem(LS);location.reload()}return}
  if(a==='copy'){for(const k in DRAFT){const q=DRAFT[k];if(q&&!Object.keys(q.mod||{}).length&&!(q.add||[]).length)delete DRAFT[k]}
   const out=JSON.stringify(DRAFT);const done=()=>this.toast('copiato: incollalo in chat a Claude');
   (navigator.clipboard?navigator.clipboard.writeText(out):Promise.reject()).then(done,()=>{const d=document.createElement('div');d.className='rtta';d.innerHTML='<b>copia tutto il testo qui sotto e incollalo in chat</b><textarea></textarea><button>chiudi</button>';d.querySelector('textarea').value=out;d.querySelector('button').onclick=()=>d.remove();document.body.append(d);d.querySelector('textarea').select()})}},
 toast(t){const d=document.createElement('div');d.className='rttoast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2400)}};
P.ritocchi={apply,watch};
})();
