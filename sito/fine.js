// vision e mission, mercato (la fase 2 è in fase2.js)
P.sec('conclusioni/vision',{label:'Vision e mission',
 mount(el){const D=P.D;
  const MAN=[['m1','Sin dalla sua fondazione negli anni Cinquanta'],['m2',' Danese Milano è un’azienda che '],['m3','dà valore allo spazio'],['m4','. Lo fa con un catalogo di oggetti dirompenti.']];
  const NOTE=[['Guarda indietro','Racconta l’eredità dei fondatori.'],['Un risultato, non una direzione','Descrive un risultato, «dare valore allo spazio», ma non una direzione.'],['Manca la parola «editore»','Non usa mai la parola «editore», che secondo noi è il centro del lavoro di Danese.']];
  const VIS=[['Progettare oggetti per il quotidiano che ci aiutano a comprendere il modo in cui viviamo,','La prima metà viene dalla storia','<p>Dalla storia prende <mark>gli oggetti quotidiani che raccontano come viviamo</mark>, a cominciare da quelli di Mari e Munari.</p>'],['e proporre ogni oggetto dalla criticità alla ludicità e dall’utopicità alla praticità.','La seconda metà viene dalla mappa','<p>Dalla mappa prende l’idea di <mark>portare ogni tipo di oggetto in tutti e quattro i valori</mark>, che oggi molte categorie e quasi tutti gli autori non toccano.</p>']];
  const MIS=[['Danese Milano edita'],['oggetti d’uso quotidiano,'],['disegnati da autori diversi,'],['che rendono visibili nei gesti di ogni giorno i temi di oggi.']];
  // passi: [blocco 0 manifesto / 1 vision / 2 mission, frammento acceso o -1, titolo, testo a sinistra]
  const ST=[[0,-1,'Il manifesto di oggi','<p>Alla fine dell’analisi siamo tornati al punto di partenza: il manifesto con cui Danese si presenta oggi.</p><p class="big2">All’inizio avevamo visto che <mark>non funziona per tre ragioni</mark>.</p>'],
   [0,0,'1 · '+NOTE[0][0],`<p>${NOTE[0][1]}</p>`],
   [0,2,'2 · '+NOTE[1][0],`<p>Descrive un risultato, «dare valore allo spazio», ma <mark>non una direzione</mark>.</p>`],
   [0,1,'3 · '+NOTE[2][0],`<p>Non usa mai la parola <mark>«editore»</mark>, che secondo noi è il centro del lavoro di Danese.</p><p>Le constatazioni ci hanno dato gli elementi per proporre, al suo posto, una vision e una mission.</p>`],
   [1,-1,'La vision','<p class="big2">La vision è <mark>la direzione</mark> che un’azienda si dà per il futuro.</p><p>La nostra ha due metà.</p>'],
   ...VIS.map((f,j)=>[1,j,f[1],f[2]]),
   [2,-1,'La mission','<p>La mission dice <mark>che cosa fa l’azienda ogni giorno</mark> per seguire quella direzione.</p><p>Qui Danese torna a definirsi <mark>un editore</mark>, che sceglie autori diversi e pubblica oggetti d’uso quotidiano legati ai temi di oggi.</p>'],
   [2,-1,'Rispetto al manifesto','<p class="big2">Vision e mission <mark>guardano avanti</mark>, dicono dove andare e rimettono al centro il lavoro dell’editore.</p>']];
  const BL=[['il manifesto · danesemilano.com',MAN.map(m=>m[1])],['la nostra vision',VIS.map(v=>v[0])],['la nostra mission',MIS.map(v=>v[0])]];
  // 17/12 (Barto): a riquadri come le altre pagine: manifesto, vision, mission; il clic apre il pannello con la spiegazione
  const TX=[MAN.map(m=>m[1]).join(''),VIS.map(v=>v[0]).join(' '),MIS.map(v=>v[0]).join(' ')];
  const TL=[{t:'Il manifesto di oggi',k:0,prev:`<p class="vtp man">«${TX[0]}»</p>`},{t:'La nostra vision',k:1,prev:`<p class="vtp">${TX[1]}</p>`},{t:'La nostra mission',k:2,prev:`<p class="vtp">${TX[2]}</p>`}];
  el.innerHTML=`<div class="wrap vsw">${P.hd(P.kick('conclusioni/vision'),'Mission e vision','Il manifesto con cui Danese si presenta oggi guarda indietro, non dice dove andare e non usa mai la parola «editore». Dalle constatazioni proponiamo, al suo posto, una vision e una mission. Tocca un riquadro per il dettaglio.')}<div class="vsg"></div><p class="s mkd">Manifesto: danesemilano.com. Vision e mission sono una nostra proposta.</p></div>`;
  el.querySelector('.vsg').innerHTML=P.tiles(TL,3);const g=el.querySelector('.vsg .tgr');g.classList.add('vstg');P.fitTiles(g,3,1);
  const body=[`<p>Alla fine dell’analisi siamo tornati al punto di partenza: il manifesto con cui Danese si presenta oggi. <mark>Non funziona per tre ragioni.</mark></p><ol class="vno">${NOTE.map(([t,x])=>`<li><b>${t}</b>${x}</li>`).join('')}</ol>`,
   `<p>La vision è <mark>la direzione</mark> che un’azienda si dà per il futuro. La nostra ha due metà.</p><ol class="vno">${VIS.map(v=>`<li><b>${v[1]}</b>${v[2].replace(/<\/?p>/g,'')}</li>`).join('')}</ol>`,
   `<p>La mission dice <mark>che cosa fa l’azienda ogni giorno</mark> per seguire quella direzione.</p><p>Qui Danese torna a definirsi <mark>un editore</mark>, che sceglie autori diversi e pubblica oggetti d’uso quotidiano legati ai temi di oggi.</p><p>Rispetto al manifesto, vision e mission guardano avanti, dicono dove andare e rimettono al centro il lavoro dell’editore.</p>`];
  P.bindTiles(el.querySelector('.vsg'),TL,t=>P.panel(`<div class="ecp csp"><div class="ect"><p class="kick">mission e vision · ${t.k+1} di 3</p><h2>${t.t}</h2>${body[t.k]}</div><div class="ecv vbig"><p class="vlab">${BL[t.k][0]}</p><p class="vtx${t.k?'':' man'}">${t.k?'':'«'}${TX[t.k]}${t.k?'':'»'}</p></div></div>`,'ecopan cspan'))},
 unmount(){}});

// ---------- mercato ----------
P.sec('analisi/mercato',{label:'Mercato',
 mount(el){const BIP='https://summit.pambianconews.com/wp-content/uploads/sites/49/2026/06/Presentazione-Bip_SITO.pdf';
  // [nome, id logo, numero grande (stringa) o [da, a] per la variazione, che cosa misura, testo, link, fonte]
  const L=[['In alto','progetti grandi, contract, fondi',1,[['Molteni','','+9%','ricavi 2025','spinti dal contract','https://en.ilsole24ore.com/art/molteni-group-design-week-debuts-bathroom-furniture-AINSoYZC','Il Sole 24 Ore'],['Fondi','','79','acquisizioni dal 2019','di aziende italiane del settore, circa metà da fondi',BIP,'Bip 2026']]],
   ['Nel mezzo','oggetti di design da 200 a 500 € in negozio',-1,[['Danese','danese','275 €','mediana dei prezzi','non pubblica conti propri: è dentro Artemide','#/analisi/economia','2.2 economia'],['Artemide','','70,7 mln','ricavi 2024','65,8 nel 2019; utile −1,3','https://topaziende.quotidiano.net/?p=156956','Top Aziende (QN)'],['Alessi','alessi',[89.6,70.8],'ricavi 2023 → 2024','da 89,6 a 70,8 milioni; utile −1,8','https://www.aziende.it/alessi-s-p-a-societa-benefit','aziende.it'],['Design House Stockholm','dhs',[75.9,65.8],'ricavi 2021 → 2025','milioni di corone; in perdita nel 2023 e 2024','https://www.allabolag.se/bokslut/design-house-stockholm-ab/stockholm/m%C3%B6bler-inredning-k%C3%B6k-och-belysningsutrustning/2K0WXIBI63IJH','allabolag.se'],['Artek','artek',[23.8,17.5],'ricavi 2021 → 2025','da 23,8 a 17,5 milioni; utile operativo +0,4','https://www.asiakastieto.fi/yritykset/fi/artek-oy-ab/01066562/taloustiedot','Asiakastieto'],['Gufram','gufram',[3.4,1.9],'ricavi 2022 → 2025','da 3,4 a 1,9 milioni; utile −0,8','https://registroaziende.it/azienda/gufram-srl-barolo','registroaziende.it'],['Flos B&B Italia','','−1,3%','ricavi a settembre 2025','733,5 milioni negli ultimi dodici mesi','https://en.ilsole24ore.com/art/flos-bb-italia-group-focus-brands-the-new-development-phase-AIrtmzaC','Il Sole 24 Ore'],['Dexelance','',[49.96,26.2],'margine operativo lordo 2025','da 49,96 a 26,2 milioni','https://www.soldionline.it/?p=768','Soldionline'],['Fornasetti','fornasetti',[2.5,6.2],'licenze 2019 → 2024','da 2,5 a 6,2 milioni; negozio 3,7 milioni','https://topaziende.quotidiano.net/?p=180672','Top Aziende (QN)'],['Vitra','vitra','—','conti non pubblici','299,6 milioni nel 2017, ultimo dato','https://de.wikipedia.org/wiki/Vitra_AG','Wikipedia']]],
   ['In basso','oggetti piccoli, poco cari, emotivi',2,[['Legami','',[245,383],'ricavi 2024 → 2025','da 245 a 383 milioni; margine operativo lordo 80','https://en.ilsole24ore.com/art/ties-invests-retail-revenues-doubled-AHN0bDgD','Il Sole 24 Ore'],['Pop Mart','','+185%','ricavi 2025','con le figure da collezione','https://www.bloomberg.com/news/articles/2026-03-25/pop-mart-posts-largely-in-line-revenue-profit-driven-by-labubu','Bloomberg'],['Seletti','seletti',[20.3,16.5],'ricavi 2021 → 2025','da 20,3 a 16,5 milioni, ma in utile ogni anno (+1,0)','https://registroaziende.it/azienda/seletti-spa-viadana','registroaziende.it'],['Qeeboo','qeeboo','—','conti non pubblici','piccola impresa da 10 a 49 dipendenti','https://atoka.io/public/it/azienda/qeeboo-milano-srl/01e04bf73481','atoka']]]];
  const pct=v=>{if(!Array.isArray(v))return[v,/^\+/.test(v)?1:/^[−-]/.test(v)?-1:0];const d=Math.round((v[1]-v[0])/v[0]*100);return[(d>0?'+':'−')+Math.abs(d)+'%',Math.sign(d)]};
  const how=['','Crescono','Faticano','Crescono molto'],HC={1:'up',2:'up','-1':'dn'};
  const card=b=>{const[n,c]=pct(b[2]),ext=b[5][0]!=='#';return `<a class="mkc${b[0]==='Danese'?' me':''}" href="${b[5]}"${ext?' target="_blank" rel="noopener"':''}><span class="mkl">${b[1]&&P.LOGO&&P.LOGO[b[1]]?P.logo(b[1],b[0]):`<span class="wm">${P.esc(b[0])}</span>`}</span><b class="${c>0?'up':c<0?'dn':''}">${n}</b><span class="mkw">${P.esc(b[3])}</span><span class="mkt">${P.esc(b[4])}</span><span class="mks"><span class="rl">R</span>${P.esc(b[6])}</span></a>`};
  const NUM=[['51 mld €','il design d’alta gamma per la casa nel mondo nel 2025, <mark>+1% soltanto</mark>','Bain-Altagamma','https://www.bain.com/insights/finding-a-new-longevity-for-luxury/'],
   ['3,1 → 3,5 mld €','luce e decorazione in Italia, dal 2025 al 2030','Bip 2026',BIP],
   ['31%','dell’arredo in Italia si compra online, <mark>era il 14% nel 2018</mark>','Bip 2026',BIP],
   ['−28,5%','export di mobili verso gli USA, gennaio 2026 su gennaio 2024','FederlegnoArredo','https://areapress.salonemilano.it/26_08_aprile_it/Nota_Economica_FederlegnoArredo_64a_edizione_Salone_del_Mobile_Milano.pdf']];
  const TXT=['Le aziende che vendono progetti grandi e contract, e i fondi che comprano aziende del settore, <mark>crescono</mark>.','È la fascia degli oggetti di design da 200 a 500 € in negozio, <mark>dove sta Danese</mark>: qui quasi tutti perdono ricavi o margini.','Gli oggetti piccoli, poco cari ed emotivi, da regalo e da collezione, <mark>crescono molto</mark>.'];
  const line=b=>{const[n,c]=pct(b[2]);return `<li><span>${P.esc(b[0])}</span><b class="${c>0?'up':c<0?'dn':''}">${n}</b></li>`};
  const SWN={S:'Forze',W:'Debolezze',O:'Opportunità',T:'Minacce'};
  // 17/12 (Barto, opzione C): tre schermate in fila. 1 il mercato in numeri, 2 chi cresce e chi no, 3 la SWOT a croce.
  const BAR=L.flatMap(r=>r[3]).filter(b=>/ricavi/.test(b[3])&&(Array.isArray(b[2])||/^[+−-]/.test(b[2]))).map(b=>{const[n,c]=pct(b[2]);return {n:b[0],t:n,v:parseFloat(n.replace('−','-').replace(',','.')),c,w:b[3],x:b[4],u:b[5],f:b[6]}}).sort((p,q)=>q.v-p.v);
  const STEPS=['Il mercato','Chi cresce e chi no','La SWOT'];
  el.innerHTML=`<div class="wrap mk3"><div class="mk3s"></div><nav class="mk3n"><span class="mk3c"></span><button type="button" class="sbtn mk3p" hidden><b><i class="dal"></i></b><span></span></button><button type="button" class="sbtn mk3f"><span></span><b><i class="dar"></i></b></button></nav></div>`;
  const box=el.querySelector('.mk3s');let cur=0,SD=null;
  // 17/12 (Barto): ogni schermata con l'identità del sito: titolo e sottotitolo come le altre pagine, sotto una griglia con filetti
  const SWN2={S:'Forze',W:'Debolezze',O:'Opportunità',T:'Minacce'},hdS=x=>(x.match(/<b>(.*?)<\/b>/)||['',''])[1].replace(/\.$/,'');
  const HD=[['Mercato e SWOT','Danese non pubblica le sue vendite: per capire come sta guardiamo il mercato intorno, in tre passi. Il primo dato è che il design d’alta gamma per la casa è fermo. Tocca un riquadro per la fonte.'],
   ['Chi cresce e chi no','Il mercato si divide in tre fasce: crescono quella alta e quella bassa, nel mezzo, dove sta Danese, quasi tutti perdono ricavi. Danese non pubblica conti propri. Tocca un marchio per il dato e la fonte.'],
   ['La SWOT','La SWOT riassume tutta l’analisi: forze e debolezze dipendono da Danese, opportunità e minacce vengono da fuori. Tocca un riquadro per leggere i cinque punti.']];
  const NT=[['Il design d’alta gamma','nel mondo'],['Luce e decorazione','in Italia'],['La vendita online','in Italia'],['L’export verso gli USA','dall’Italia']];

  const chart=()=>{const H=560,W=900,top=40,zero=H*.58,mx=Math.max(...BAR.map(b=>Math.abs(b.v))),y=v=>zero-Math.sign(v)*Math.log1p(Math.abs(v)/8)/Math.log1p(mx/8)*(v>0?zero-top:H-zero-60),gap=(W-80)/(BAR.length-1);
   let s=`<svg class="mkch" viewBox="0 0 ${W} ${H}"><line x1="0" x2="${W}" y1="${zero}" y2="${zero}" stroke="#000"/><text x="0" y="${zero-8}" class="z">0%</text>`;
   BAR.forEach((b,i)=>{const x=40+i*gap,Y=y(b.v),col=b.v>0?'var(--up)':'var(--dn)';
    s+=`<g class="mkb" data-i="${i}"><rect x="${x-gap/2}" y="0" width="${gap}" height="${H}" fill="transparent"/><line x1="${x}" x2="${x}" y1="${zero}" y2="${Y}" stroke="${col}" stroke-width="2.5"/><circle cx="${x}" cy="${Y}" r="5" fill="${col}"/><text x="${x}" y="${b.v>0?Y-12:Y+22}" text-anchor="middle" class="v" fill="${col}">${b.t}</text><text transform="translate(${x+4} ${zero+(b.v>0?14:-12)}) rotate(${b.v>0?40:-40})" class="n">${P.esc(b.n)}</text></g>`});
   return s+'</svg>'};
  const views=[
   ()=>`<div class="mk3g"></div>`,
   ()=>`<div class="mk3f2"><div class="mk3cw">${chart()}</div><div class="mk3ft"><span>ricavi: ultimo anno sul primo, dalla fonte di ogni marchio</span><span class="mkdet"></span></div></div>`,
   ()=>`<div class="mk3g"></div>`];
  const draw=()=>{const k=cur;box.innerHTML=P.hd('',HD[k][0],HD[k][1])+views[k]();el.querySelector('.mk3c').textContent=(k+1)+' / 3';
   const pv=el.querySelector('.mk3p'),fw=el.querySelector('.mk3f');pv.hidden=!k;pv.querySelector('span').textContent=k?STEPS[k-1]:'';fw.hidden=k===2;fw.querySelector('span').textContent=k<2?STEPS[k+1]:'';
   if(k===0){const T=NUM.map((n,i)=>({t:NT[i][0],prev:`<div class="mkt1"><b>${n[0]}</b><span>${n[1].replace(/<\/?mark>/g,'')}</span></div>`,n}));const g=box.querySelector('.mk3g');g.innerHTML=P.tiles(T,4);const gr=g.querySelector('.tgr');gr.classList.add('mkt4');P.fitTiles(gr,4,1);
    P.bindTiles(g,T,t=>P.panel(`<div class="txd"><h2>${P.esc(t.t)}</h2><p class="b">${t.n[0]}</p><p>${t.n[1].replace(/<\/?mark>/g,'')}.</p><p class="s"><a href="${t.n[3]}" target="_blank" rel="noopener"><span class="rl">R</span>${t.n[2]}</a></p></div>`,'txpan'))}
   if(k===1){const det=box.querySelector('.mkdet');box.querySelector('.mkch').onclick=e=>{const g=e.target.closest('.mkb');if(!g)return;const b=BAR[+g.dataset.i];P.$$('.mkb',box).forEach(x=>x.classList.toggle('on',x===g));
    det.innerHTML=`<b>${P.esc(b.n)} ${b.t}</b> · ${P.esc(b.w)}: ${P.esc(b.x)} · <a href="${b.u}" target="_blank" rel="noopener"><span class="rl">R</span>${P.esc(b.f)}</a>`}}
   if(k===2){const g=box.querySelector('.mk3g');if(!SD){g.innerHTML='';return}const{S}=SD;
    const T='SWOT'.split('').map(l=>({t:SWN2[l],l,prev:`<ol class="mkt5">${[1,2,3,4,5].map(n=>`<li><i>${l}${n}</i>${P.esc(hdS(S[l+n]||''))}</li>`).join('')}</ol>`}));
    g.innerHTML=P.tiles(T,4);const gr=g.querySelector('.tgr');gr.classList.add('mkt4','mkt4s');P.fitTiles(gr,4,1);
    const open=l=>{const pn=P.panel(`<div class="txd swd"><nav class="vtab swt">${'SWOT'.split('').map(x=>`<button type="button" data-l="${x}"${x===l?' class="on"':''}>${SWN2[x]}</button>`).join('')}<button type="button" data-l="X"${l==='X'?' class="on"':''}>Incroci</button></nav>${l==='X'?`<h2>Gli incroci</h2><ol class="swl">${SD.X.map(x=>`<li><i>${x[0]}</i><div>${x[1]}<small>da ${x[2].join(' · ')}</small></div></li>`).join('')}</ol>`:`<h2>${SWN2[l]}</h2><ol class="swl">${[1,2,3,4,5].map(n=>`<li><i>${l}${n}</i><div>${S[l+n]||''}</div></li>`).join('')}</ol>`}<p class="s">Tolti i punti basati sulle classifiche dei più venduti, non attendibili.</p></div>`,'txpan swpan');pn.querySelector('.swt').onclick=e=>{const b=e.target.closest('[data-l]');if(b)open(b.dataset.l)}};
    P.bindTiles(g,T,t=>open(t.l))}
   if(!P.reduce)box.animate([{opacity:0,transform:'translateX(24px)'},{opacity:1,transform:'none'}],{duration:350,easing:'cubic-bezier(.2,.7,.2,1)'})};
  const go=k=>{cur=Math.max(0,Math.min(2,k));draw()};
  el.querySelector('.mk3f').onclick=()=>go(cur+1);el.querySelector('.mk3p').onclick=()=>go(cur-1);
  this.kd=e=>{if(document.querySelector('.dpan')||/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)};addEventListener('keydown',this.kd);
  Promise.all([P.get('sito/swot.json'),P.get('prezzi.json'),P.get('mercato.json')]).then(([SW,PZ,M])=>{SD=P.swotData(SW,PZ,M);if(cur===2)draw()});
  draw()},
 unmount(){removeEventListener('keydown',this.kd)}});
