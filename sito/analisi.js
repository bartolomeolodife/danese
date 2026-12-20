// indice dell'analisi, metodo, taglio del 2017, prodotti Danese
P.stats=(L,title)=>{const q=P.qdist(L),[cx,cy]=P.cent(L),n=L.length||1;
 return `${title?`<h3 style="margin:0 0 4px;font-size:17px">${P.esc(title)}</h3>`:''}<p class="big" style="margin:0">${L.length}<span style="font-size:13px;font-weight:400;font-variation-settings:normal"> famiglie</span></p><p class="s" style="margin:4px 0 6px">${P.count(L)} caselle su 49 · baricentro (${P.f1(cx)}; ${P.f1(cy)})</p>
 <table class="qt">${['progetto','missione','euforia','informazione','asse'].map(z=>`<tr><td>${z==='asse'?'sugli assi':z}</td><td><i style="width:${q[z]/n*100}%"></i></td><td>${Math.round(q[z]/n*100)}%</td></tr>`).join('')}</table>`};

// ---------- indice ----------
P.ANA=[['metodo','Il metodo','Come si misura il valore di un oggetto: da Greimas a Semprini.'],['taglio','Il taglio del 2017','Gilad toglie metà del catalogo: perché, e che cosa cambia?'],['prodotti','Prodotti Danese','Dove stanno i 180 prodotti sulla mappa dei valori.'],['economia','Economia Danese','Prezzi, rete di vendita, SWOT.'],['vision','Vision e mission','Che cosa non va nel manifesto, e come l’abbiamo riscritto.'],['competitor','Competitor','Otto marchi a confronto con Danese.'],['mercato','Mercato','Come va il mercato del design per la casa.']];
P.sec('analisi',{label:'Analisi',
 mount(el){el.innerHTML=`<div class="wrap">${P.hd('2 · Analisi','Che cosa abbiamo scoperto','Prima il metodo e la domanda da cui siamo partiti, poi le analisi. Si leggono in fila, oppure si sceglie da qui.')}<div class="idx">${P.ANA.map(([k,t,d],j)=>`<a class="tile${j===2||j===5?' wide':''}" href="#/analisi/${k}"><span class="n">2.${j+1}</span><h2>${t}</h2><p>${d}</p><div class="pv" data-pv="${k}"></div></a>`).join('')}</div></div>${P.next('conclusioni/constatazioni','Fase 2: le constatazioni','finita l’analisi:')}`;
  const pv=k=>el.querySelector(`[data-pv="${k}"]`),D=P.D,T=P.B.find(b=>b.id==='danese_fc').items;
  pv('metodo').innerHTML=`<svg viewBox="0 0 300 120" width="100%">${[0,1,2].map(k=>`<g transform="translate(${10+k*100},${18+(k%2)*14})"><rect width="76" height="76" fill="none" stroke="#000"/>${k<2?'<line x1="0" y1="0" x2="76" y2="76" stroke="#bbb"/><line x1="76" y1="0" x2="0" y2="76" stroke="#bbb"/>':'<line x1="38" y1="0" x2="38" y2="76" stroke="#000"/><line x1="0" y1="38" x2="76" y2="38" stroke="#000"/>'}</g>`).join('')}</svg>`;
  pv('taglio').innerHTML=`<div style="display:flex;gap:6px;width:100%">${[[...D.filter(i=>!(i.g.epoca||[]).includes('Dal 2017')),...T],D].map((L,k)=>`<div style="flex:1">${P.mini(L,{size:120,pad:6,col:k?'#000':'#9a9a9a'})}<p class="s" style="text-align:center;margin:0">${k?'oggi':'prima'}</p></div>`).join('')}</div>`;
  pv('prodotti').innerHTML=`<div style="display:flex;gap:2px;flex-wrap:wrap;justify-content:center">${D.filter(i=>P.IX[i.n]).slice(0,36).map(i=>`<img src="${P.tb(i.n)}" alt="" style="width:34px;height:34px;object-fit:contain">`).join('')}</div>`;
  P.get('prezzi.json').then(PZ=>{const d=document.createElement('div');d.style.width='100%';pv('economia').append(d);const PR=PZ.prodotti.filter(p=>p.prezzo>0).map(p=>({n:p.famiglia,prezzo:p.prezzo,cat:p.categoria}));
   P.wheel(d,[P.ring('tutto','#1b1b1b',PR),...P.CATORD.map(c=>P.ring(c,P.catCol(c),PR.filter(p=>p.cat===c)))],{small:1,nolab:1,c1:''})});
  pv('vision').innerHTML='<p style="font-size:15px;line-height:20px;font-weight:700;margin:0"><s style="color:#aaa">dà valore allo spazio</s><br><span style="color:var(--utopica)">edita oggetti d’uso quotidiano</span></p>';
  P.get('competitor_prezzi.json').then(CP=>{pv('competitor').innerHTML=`<div style="display:flex;gap:4px;width:100%">${CP.aziende.slice(0,4).map(a=>`<div style="flex:1">${P.mini(a.items.map(i=>({v:i.voti})),{size:110,pad:6,col:a.col})}</div>`).join('')}</div>`});
  pv('mercato').innerHTML='<svg viewBox="0 0 200 100" width="100%"><rect x="20" y="10" width="160" height="22" fill="#1f8a5b"/><rect x="20" y="39" width="70" height="22" fill="#e0442a"/><rect x="20" y="68" width="190" height="22" fill="#1f8a5b"/><text x="96" y="55" font-size="11" font-family="Archivo">Danese</text></svg>';
 }});

// ---------- metodo ----------
P.FOUR=[['missione','utopica + critica','Bambù','Vasi nati da una ricerca sulla produzione industriale e sul lavoro umano: un tema di senso, con mezzi essenziali.'],['progetto','utopica + ludica','16 Animali','Sedici sagome da un’unica tavola con un solo taglio: gioco, progetto didattico, economia di materiale.'],['informazione','pratica + critica','Ponza','Un foglio di alluminio piegato in un tubo quadro, removibile per svuotarlo: un attrezzo risolto con il minimo.'],['euforia','pratica + ludica','Ovio','Bicchieri e brocca per la tavola di ogni giorno, dove la forma è il motivo della scelta.']];
P.sqsvg=(a,b,c,d,col)=>{const F='font-family="Archivo,Helvetica,sans-serif"',T=(x,y,t,cl)=>`<text x="${x}" y="${y}" ${F} font-size="30" font-weight="700" text-anchor="middle" fill="${cl||'#000'}">${t}</text>`,R=(x,y,t)=>`<text x="${x}" y="${y}" ${F} font-size="19" fill="#777" text-anchor="middle">${t}</text>`;
 return `<svg viewBox="0 0 600 600"><rect width="600" height="600" fill="#fff"/><line x1="130" y1="170" x2="470" y2="170" stroke="#000" stroke-width="3"/><line x1="130" y1="430" x2="470" y2="430" stroke="#000" stroke-width="1.5" stroke-dasharray="8 6"/><line x1="130" y1="170" x2="470" y2="430" stroke="#aaa" stroke-width="2"/><line x1="470" y1="170" x2="130" y2="430" stroke="#aaa" stroke-width="2"/><line x1="130" y1="170" x2="130" y2="430" stroke="#000" stroke-width="1.5"/><line x1="470" y1="170" x2="470" y2="430" stroke="#000" stroke-width="1.5"/>${[[130,170],[470,170],[130,430],[470,430]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8"/>`).join('')}${T(130,130,a,col&&col[0])+T(470,130,b,col&&col[1])+T(130,486,c,col&&col[2])+T(470,486,d,col&&col[3])+R(300,156,'contrarietà')+R(300,295,'contraddizione')+R(300,462,'subcontrarietà')}</svg>`};
// ---------- il metodo (16/12 sera, Ale): quattro riquadri come identità, al clic il dettaglio; testi e grafiche del libro, pp. 87–90 ----------
P.sempSvg=(q=1)=>`<svg viewBox="0 0 600 600" class="semp"><line x1="300" y1="70" x2="300" y2="530" stroke="#000" stroke-width="2"/><line x1="70" y1="300" x2="530" y2="300" stroke="#000" stroke-width="2"/>
 <g font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="24" text-anchor="middle"><text x="300" y="50">UTOPICA</text><text x="300" y="568">PRATICA</text><text transform="translate(44 300) rotate(-90)">CRITICA</text><text transform="translate(556 300) rotate(90)">LUDICA</text></g>
 ${q?`<g font-family="Helvetica,Arial,sans-serif" font-size="22" fill="#000"><text x="90" y="105">missione</text><text x="510" y="105" text-anchor="end">progetto</text><text x="90" y="508">informazione</text><text x="510" y="508" text-anchor="end">euforia</text></g>`:''}</svg>`;
// aree sulla mappa di Semprini come nel libro (pp. 88–89): croce degli assi e l'area colorata; colori presi dal libro
P.ACOL={pratica:'#7b5ea7',utopica:'#1f4fa3',ludica:'#d7261e',critica:'#0e8fa8',missione:'#e8426a',progetto:'#c99700',informazione:'#e8772e',euforia:'#2e8b57'};
// croce come nel libro (pp. 88–89): assi lunghi 68, rettangoli 25,5 × 15 in fondo ai bracci per i valori, quadrati 15 × 15 negli angoli per i quadranti
P.CBOX={pratica:[21.25,53,25.5,15],utopica:[21.25,0,25.5,15],ludica:[53,21.25,15,25.5],critica:[0,21.25,15,25.5],missione:[0,0,15,15],progetto:[53,0,15,15],informazione:[0,53,15,15],euforia:[53,53,15,15]};
P.crossSvg=zs=>`<svg viewBox="-2 -2 72 72" class="xsvg"><line x1="0" y1="34" x2="68" y2="34" stroke="#000" stroke-width="1.4" vector-effect="non-scaling-stroke"/><line x1="34" y1="0" x2="34" y2="68" stroke="#000" stroke-width="1.4" vector-effect="non-scaling-stroke"/>${zs.map(z=>{const[x,y,w,h]=P.CBOX[z];return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${P.ACOL[z]}"/>`}).join('')}</svg>`;
P.DIS={pratica:62,utopica:77.1,ludica:77,critica:75,missione:69.2,progetto:68.3,informazione:21.8,euforia:68.7};
P.ABOX={pratica:[-1,-3,3,2],utopica:[-1,2,3,2],ludica:[2,-1,2,3],critica:[-3,-1,2,3],missione:[-3,2,2,2],progetto:[2,2,2,2],informazione:[-3,-3,2,2],euforia:[2,-3,2,2]};
P.areaSvg=zs=>{const u=100,X=x=>(x+3)*u,Y=y=>(4-y)*u;return `<svg viewBox="0 0 700 700" class="asvg">${zs.map(z=>{const[x,y,w,h]=P.ABOX[z];return `<rect x="${X(x)}" y="${Y(y+h-1)}" width="${w*u}" height="${h*u}" fill="${P.ACOL[z]}"/>`}).join('')}<line x1="0" y1="350" x2="700" y2="350" stroke="#000" stroke-width="5"/><line x1="350" y1="0" x2="350" y2="700" stroke="#000" stroke-width="5"/></svg>`};
P.mapCells=(L=P.D)=>{const C={};L.forEach(i=>{const k=P.xy(i.v).join(',');(C[k]=C[k]||[]).push(i)});
 return `<div class="mcell"><div class="mcg">${Array.from({length:49},(_,k)=>{const x=k%7-3,y=3-Math.floor(k/7),L=C[x+','+y];const i=L&&(L.find(i=>P.IX[i.n])||L[0]);return `<span>${i?`<img src="${P.IX[i.n]?'mappe/img/'+P.IX[i.n]:P.pic(i)}" alt="${P.esc(i.n)}" title="${P.esc(i.n)}${L.length>1?' e altri '+(L.length-1):''}">`:''}</span>`}).join('')}<i class="ax h"></i><i class="ax v"></i></div>
  <b class="al t">UTOPICA</b><b class="al b">PRATICA</b><b class="al l">CRITICA</b><b class="al r">LUDICA</b></div>`};
P.sec('ricerca/metodo',{label:'Il metodo',
 mount(el){
  const obj=(n,a)=>{const i=P.BY[n];return `<figure class="mob"><img src="${i&&P.IX[n]?'mappe/img/'+P.IX[n]:i?P.pic(i):''}" alt=""><figcaption>${P.esc(n)}, ${a}</figcaption></figure>`};
  const VAL=[['pratica','Il valore d’uso. Conta ciò che l’oggetto fa: funziona, si usa ogni giorno, risponde a un bisogno concreto.','Sicilia','Bruno Munari'],['utopica','Il valore che Floch chiama «di base». L’oggetto parla di chi siamo e di come vogliamo vivere: porta un’idea, un’identità, una memoria.','Kintsugi','Michele De Lucchi'],['ludica','Il valore del piacere, l’opposto della pratica. Conta come l’oggetto ci fa sentire: la forma, il gioco, l’ironia, il lusso, anche quando non serve a nulla.','Gondola','Ron Gilad'],['critica','Il valore della scelta ragionata, l’opposto dell’utopica. Conta come l’oggetto è pensato e fatto.','Petronio','Mario Cucinella']];
  const QUA=[['missione','Un’idea da difendere, portata con rigore. Sono oggetti che dicono come vivere e lo fanno con pochi mezzi.','Bambù','Enzo Mari'],['progetto','Un mondo da immaginare. L’idea passa attraverso il gioco e invita chi usa l’oggetto a entrarci.','16 Animali','Enzo Mari'],['informazione','Un problema risolto nel modo più intelligente: oggetti utili, essenziali, fatti per durare.','Ponza','Bruno Munari'],['euforia','Un gesto di tutti i giorni reso più piacevole: oggetti d’uso che danno anche piacere.','Ovio','Achille Castiglioni']];
  const dis=(n,o,a)=>`<figure class="mdis" data-n="${P.esc(o)}" title="apri la scheda di ${P.esc(o)}"><span><img src="sito/disegni/metodo/${n}.webp" alt="${P.esc(o)}, disegno" style="width:${(P.DIS[n]/90*100).toFixed(1)}%"></span><figcaption><b>${P.esc(o)}</b>, ${a}</figcaption></figure>`;
  const cells=L=>`<div class="mq4">${L.map(([n,t,o,a])=>`<div class="mqc"><div class="mqa">${P.crossSvg([n])}</div><h3>${n}</h3><p>${t}</p>${dis(n,o,a)}</div>`).join('')}</div>`;
  const prev4=L=>`<span class="tg4">${L.map(([n,,o])=>{const i=P.BY[o];return `<span><img src="${i&&P.IX[o]?'mappe/img/'+P.IX[o]:i?P.pic(i):''}" alt=""><b>${n}</b></span>`}).join('')}</span>`;
  const T=[
   {t:'Da Greimas a Semprini',prev:P.sempSvg(),html:`<div class="mtx"><p>Lo strumento che usiamo nasce dal lavoro di tre studiosi, ognuno dei quali costruisce su quello del precedente: <mark>Greimas fissa la struttura, Floch la riempie con i valori del consumo, Semprini la trasforma in una mappa.</mark></p></div>
    <div class="m3"><div><div class="msq">${P.sqsvg('A','B','NON B','NON A')}</div><h3>Greimas</h3><p>Negli anni Sessanta il semiologo Algirdas Julien Greimas propone il quadrato semiotico, uno schema che mostra come un concetto prende senso dalle sue opposizioni. Si parte da due contrari, A e B, come caldo e freddo. Ognuno ha poi il suo contraddittorio, che si limita a negarlo: non caldo, non freddo. Sui lati verticali, non B rimanda ad A: ciò che non è freddo tende al caldo.</p></div>
     <div><div class="msq">${P.sqsvg('PRATICA','UTOPICA','CRITICA','LUDICA')}</div><h3>Floch</h3><p>Jean-Marie Floch applica il quadrato al consumo. Analizzando la pubblicità, distingue i valori d’uso, cioè la pratica, dai valori di base, che chiama utopici: ciò che un prodotto dice di chi lo sceglie. Negando la pratica trova la ludica, il piacere fine a sé stesso; negando l’utopica trova la critica, il calcolo tra costi e benefici. Nel nostro metodo la critica comprende anche l’ingegno e l’economia di mezzi.</p></div>
     <div><div class="msq">${P.sempSvg()}</div><h3>Semprini</h3><p>Andrea Semprini trasforma gli angoli del quadrato in due assi continui, da pratica a utopica e da critica a ludica: un oggetto non è solo pratico o solo utopico, ma può esserlo di più o di meno. Gli assi dividono la mappa in quattro quadranti: missione (utopica e critica), progetto (utopica e ludica), informazione (pratica e critica) ed euforia (pratica e ludica).</p></div></div>
    <div class="mtx"><p>Da questi tre passaggi prendiamo due cose: <mark>i quattro valori di Floch, con cui valutiamo ogni oggetto, e la mappa di Semprini, su cui lo collochiamo.</mark> Il quadrato non dice se un oggetto è bello o riuscito, ma che tipo di valore propone. Per questo funziona anche con un catalogo vario come quello di Danese, dove un calendario, un vaso e un’edizione d’arte stanno nello stesso spazio.</p></div>`},
   {t:'Quattro valori',prev:P.crossSvg(['pratica','utopica','ludica','critica']),html:`<div class="mtx"><p>Secondo Jean-Marie Floch un oggetto può proporre quattro tipi di valore. <mark>Quasi ogni oggetto li ha tutti e quattro, ma in misura diversa:</mark> capire quale pesa di più dice che cosa propone quell’oggetto e, guardando l’intero catalogo, che cosa propone un’azienda.</p></div>${cells(VAL)}`},
   {t:'Quattro quadranti',prev:P.crossSvg(['missione','progetto','informazione','euforia']),html:`<div class="mtx"><p>La mappa di Andrea Semprini si legge come un piano cartesiano. L’asse verticale va dalla pratica, in basso, all’utopica, in alto; quello orizzontale dalla critica, a sinistra, alla ludica, a destra. Ogni oggetto è un punto, e la sua posizione dipende da quanto pesa ciascun valore. <mark>I due assi dividono la mappa in quattro quadranti, ognuno formato da due valori vicini.</mark></p></div>${cells(QUA)}`},
   {t:'Dalle tavole al quadrato dei valori',prev:P.mapCells(),html:`<div class="m2"><div class="mtx"><p>I 180 prodotti del catalogo Danese 2026 occupano <mark>32 delle 49 caselle</mark> del quadrato: le altre 17 sono combinazioni di valori che Danese oggi non propone.</p><p>Per arrivare a questa mappa abbiamo dato a ogni prodotto <mark>quattro voti da 0 a 3</mark>, uno per valore, guardando foto, funzione, materiali, costruzione, prezzo e descrizione della scheda; i voti sono una nostra lettura.</p><p>Dai voti viene la posizione: in orizzontale la ludica meno la critica, in verticale l’utopica meno la pratica. Ogni differenza va da −3 a +3, per questo la mappa ha sette righe e sette colonne. Nella mappa ogni casella occupata mostra un solo oggetto, anche se può contenerne molti.</p></div>${P.mapCells()}</div>`}];
  el.innerHTML=`<div class="wrap dpage">${P.hd(P.kick('ricerca/metodo'),'Il metodo','Lo strumento che usiamo nasce dal lavoro di tre studiosi: Greimas fissa la struttura, Floch la riempie con i valori del consumo, Semprini la trasforma in una mappa. Tocca un riquadro per vederlo nel dettaglio.')}${P.tiles(T,4)}</div>${P.nx('ricerca/metodo')}`;
  P.bindTiles(el,T,(t,k)=>{const d=P.panel(`<p class="s">il metodo · ${k+1} di ${T.length}</p><h2>${t.t}</h2>${t.html}`,'met');P.fitPanel(d);d.addEventListener('click',e=>{const f=e.target.closest('.mdis[data-n]');if(!f)return;const i=P.BY[f.dataset.n]||P.BY[Object.keys(P.BY).find(k=>k.toLowerCase()===f.dataset.n.toLowerCase())];if(i){e.stopPropagation();P.scheda(i)}});return d});   // 20/12 (Barto): clic su un oggetto disegnato = la sua scheda con voti e descrizione
  el.querySelector('.tgr').classList.add('ttop');P.fitTiles&&P.fitTiles(el.querySelector('.tgr'),4,1)},
 unmount(){P.closePanel()}});

// ---------- il taglio del 2017 ----------
P.sec('analisi/taglio',{label:'Il taglio del 2017',
 mount(el){const D=P.D,A=D.filter(i=>(i.g.epoca||[]).includes('Dal 2017')),K=D.filter(i=>!A.includes(i)),T=P.B.find(b=>b.id==='danese_fc').items,PRE=[...K,...T],NOW=[...K,...A];
  const ALL=[...K.map(i=>[i,'k']),...T.map(i=>[i,'t']),...A.map(i=>[i,'a'])],cat=i=>(i.g.categoria||[])[0];
  const lamp=T.filter(i=>cat(i)==='Lampade').length,low=T.filter(i=>P.xy(i.v)[1]<0).length,f=n=>P.f1(n),c0=P.cent(PRE),c3=P.cent(NOW);
  const S=[['2016 · prima',String(PRE.length),'famiglie in catalogo',`Il catalogo della fase 2010–2016 era <mark>molto esteso</mark>: le ${K.length} famiglie rimaste oggi più le ${T.length} che usciranno.`,PRE],
   ['2017 · il taglio','−'+T.length,'famiglie tolte',`Ron Gilad toglie gran parte del catalogo «senza toccare le icone». <mark>${lamp} sono lampade</mark>, che passano ad Artemide, e <mark>${low} su ${T.length}</mark> stavano nella metà bassa, quella pratica.`,K],
   ['2017–2026 · le aggiunte','+'+A.length,'famiglie nuove',`Con Gilad e poi con Iacchetti entrano oggetti <mark>più vicini al centro</mark> e <mark>più in alto</mark> di quelli tolti.`,NOW],
   ['2026 · oggi',String(NOW.length),'famiglie',`Il baricentro sale da y = ${f(c0[1])} a y = ${f(c3[1])}: <mark>meno oggetti pratici, più oggetti che raccontano</mark>.`,NOW]];
  const st=P.S('taglio',{w:'p'});
  el.innerHTML=`<section class="scr tg"><div class="pin"><div class="tgl"><p class="kick">${P.kick('analisi/taglio')} · scorri per vedere il taglio ↓</p><h1 class="tgq">Perché Gilad ha tagliato metà del catalogo?</h1>
     <div class="txt">${S.map(([t,n,u,tx],k)=>`<article data-k="${k}"><p class="tgy">${t}</p><p class="tgn">${n}<span>${u}</span></p><p>${tx}</p></article>`).join('')}</div>
     <div class="tgs" id="sd"></div></div>
    <div class="tgm"><div class="mp"></div><div class="tgw"><button class="chip" data-w="p" type="button">pallini</button><button class="chip" data-w="m" type="button">macchie</button></div><p class="s tgk" id="kg"></p></div>
    <nav class="prog" aria-label="passi">${S.map((s,k)=>`<button type="button" data-k="${k}"><span>${s[0].split(' · ')[0]}</span></button>`).join('')}</nav>${P.arrow()}</div></section>
   <div class="wrap"><p class="s" style="max-width:80ch"><span class="rl">R</span>Catalogo di prima: sito Danese 2015–2016 su web.archive.org. Citazione: Artribune, 6/4/2017 (Gilad parla dell’80% del catalogo, probabilmente contando articoli e varianti; noi contiamo famiglie). <span class="rl">L</span>Le aggiunte sommano Gilad (2017–2018) e Iacchetti (dal 2019); i voti delle famiglie tolte sono in prima versione.</p></div>
   ${P.nx('analisi/taglio')}`;
  const m=el.querySelector('.mp');m.classList.add('sq');const cells={};ALL.forEach(([i],j)=>{const k=P.xy(i.v).join(',');(cells[k]=cells[k]||[]).push(j)});
  let h='<div class="grid">';for(let y=3;y>=-3;y--)for(let x=-3;x<=3;x++)h+=`<div class="cell dc">${(cells[x+','+y]||[]).map(j=>`<span class="pt" data-j="${j}" data-s="${ALL[j][1]}"></span>`).join('')}</div>`;
  m.innerHTML=h+'</div><div class="blobs"></div>'+P.axes()+'<svg class="tga" viewBox="0 0 700 700" preserveAspectRatio="none"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e0442a"/></marker></defs><line id="al" stroke="#e0442a" stroke-width="4" marker-end="url(#ah)"/></svg><div class="cx" id="c0" style="--cc:#aaa"><i></i></div><div class="cx" id="c1"><i></i></div>';m.dataset.maxn=Math.max(...Object.values(cells).map(L=>L.length));
  const pts=P.$$('.pt',m);setTimeout(()=>P.fit(m),60);
  m.addEventListener('pointerover',e=>{const t=e.target.closest('.pt');if(t){const[i,s]=ALL[+t.dataset.j];P.tip(e,P.itemTip(i)+(s==='t'?'<br>tolta nel 2017':s==='a'?'<br>arrivata dal 2017':''))}});m.addEventListener('pointerout',P.untip);
  m.addEventListener('click',e=>{const t=e.target.closest('.pt');if(t){const[i,s]=ALL[+t.dataset.j];P.scheda(i,s==='t'?'Danese, fuori catalogo dal 2017':'Danese Milano')}});
  const pos=(c,L)=>{const[x,y]=P.cent(L);c.style.left=(x+3.5)/7*100+'%';c.style.top=(3.5-y)/7*100+'%';return[(x+3.5)*100,(3.5-y)*100]};
  const arts=P.$$('.tg .txt article',el),dots=P.$$('.tg .prog button',el);
  const go=k=>{this.k=k;arts.forEach((a,j)=>a.classList.toggle('on',j===k));dots.forEach((d,j)=>d.classList.toggle('on',j===k));el.querySelector('.arrow').style.opacity=k?0:1;
   const L=S[k][4];pts.forEach(p=>{const[i,s]=ALL[+p.dataset.j];let c='';if(s==='t')c=k===0?'':k===1?'cut':'off';if(s==='a')c=k<2?'off':k===2?'new':'';p.className='pt'+(c?' '+c:'');p.style.background=s==='t'?(k===0?'#1b1b1b':'#9a9a9a'):s==='a'?(k===2?'#2747c4':'#1b1b1b'):'#1b1b1b'});
   m.classList.toggle('mac',st.w==='m');P.$$('[data-w]',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===st.w));
   const F=[1,4,12],LN=[1,5];const BL=[[{items:PRE,col:'#1b1b1b',th:F}],[{items:T,col:'#9a9a9a',th:F},{items:K,col:'#000',line:1,th:LN}],[{items:A,col:'#2747c4',th:[1,3]},{items:K,col:'#000',line:1,th:LN}],[{items:NOW,col:'#1b1b1b',th:F},{items:PRE,col:'#9a9a9a',line:1,th:[1],dash:1}]];
   m.querySelector('.blobs').innerHTML=st.w==='m'?P.blob(BL[k],{size:600,pad:0,labels:false,lw:2,sigma:.42}):'';
   const a=pos(el.querySelector('#c0'),PRE),b=pos(el.querySelector('#c1'),L),ln=m.querySelector('#al');el.querySelector('#c0').style.opacity=k?1:0;
   Object.entries({x1:a[0],y1:a[1],x2:b[0],y2:b[1]}).forEach(([q,v])=>ln.setAttribute(q,v));ln.style.opacity=k===3?1:0;
   el.querySelector('#sd').innerHTML=P.stats(L);
   el.querySelector('#kg').innerHTML=(st.w==='m'?['nero: il catalogo, più scuro dove ci sono più famiglie','grigio: le tolte · contorno nero: le rimaste','blu: le aggiunte · contorno nero: le rimaste','nero: oggi · tratteggio grigio: prima del 2017'][k]+' · ':(k===1?'○ grigio: tolte nel 2017 · ':k===2?'● blu: arrivate dal 2017 · ':''))+'<span style="color:#e0442a">⌖</span> baricentro'+(k?' · <span style="color:#aaa">⌖</span> prima del 2017':'')};
  this.stp=P.scrub(el.querySelector('.tg'),S.length,go);
  el.querySelector('.tg .prog').onclick=e=>{const b=e.target.closest('button');if(b)this.stp.go(+b.dataset.k)};
  el.querySelector('.tg .arrow').onclick=()=>this.stp.go(1);
  el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{st.w=b.dataset.w;go(this.k)})},
 unmount(){this.stp&&this.stp.stop()}});

// ---------- prodotti Danese: una mappa sola, da guardare in modi diversi ----------
P.GRP=[['','un colore'],['categoria','categoria'],['materiale','materiale'],['designer','designer'],['epoca','epoca']];
// le nove aree come nel libro (pp. 96–122)
P.AREE=[['ludica','Gli oggetti ludici varrebbero anche se non servissero a niente: piacciono per la forma, il gioco, l’ironia. Sul quadrato stanno a destra, lungo l’asse della ludica.'],
 ['utopica','Gli oggetti utopici dicono chi siamo o come vogliamo vivere: portano un’idea, un tema, un riferimento culturale. Sul quadrato stanno in alto, lungo l’asse dell’utopica.'],
 ['pratica','Gli oggetti pratici valgono per ciò che fanno: servono e si usano ogni giorno. Sul quadrato stanno in basso, lungo l’asse della pratica.'],
 ['critica','Gli oggetti critici valgono per come sono pensati e fatti: pochi mezzi, ingegno, durata. Sul quadrato stanno a sinistra, lungo l’asse della critica.'],
 ['missione','La missione è l’incontro di utopica e critica: un’idea realizzata con pochi mezzi. Sul quadrato è l’angolo in alto a sinistra.'],
 ['progetto','Il progetto è l’incontro di utopica e ludica: un’idea raccontata con la forma e il gioco. Sul quadrato è l’angolo in alto a destra.'],
 ['informazione','L’informazione è l’incontro di pratica e critica: un oggetto utile, fatto bene, che conviene. Sul quadrato è l’angolo in basso a sinistra.'],
 ['euforia','L’euforia è l’incontro di pratica e ludica: un oggetto d’uso che dà piacere. Sul quadrato è l’angolo in basso a destra.'],
 ['centro','Al centro stanno gli oggetti in cui nessun valore prevale. Sul quadrato è l’area intorno all’incrocio degli assi.']];
P.sec('analisi/prodotti',{label:'Prodotti Danese',
 mount(el){const D=P.D,st=P.S('atlas',{view:'pallini',G:'',off:{},q:'',Z:''});if(st.view==='foto')st.view='pallini';const zo=i=>{const[x,y]=P.xy(i.v);return P.zona(x,y)};
  el.innerHTML=`<div class="wrap prod">${P.hd(P.kick('analisi/prodotti'),'Analisi semiotica','Divisi per valore, i 180 prodotti del catalogo Danese 2026 non si distribuiscono in modo uniforme: 55 stanno nell’area della pratica, uno solo in quella della critica. Per mostrarlo presentiamo il catalogo per valore, non per categoria come fanno i cataloghi, usando la mappa di Semprini: prima i quattro valori lungo gli assi, poi i quattro quadranti e infine il centro, dove stanno gli oggetti in cui nessun valore prevale. Passa sugli oggetti per vederli, cliccali per la scheda.')}
   <div class="chips zbar" data-k="Z"><span class="s">aree</span><button class="chip" type="button" data-v="">tutte</button>${P.AREE.map(([z])=>`<button class="chip" type="button" data-v="${z}">${z}</button>`).join('')}</div><p class="ztx" aria-live="polite"></p>
   <div class="atl-bar"><label class="srch"><span class="s">cerca</span><input type="search" placeholder="cucchiaio, lampada, legno, Munari…" value="${P.esc(st.q)}"></label>
    <div class="chips" data-k="view"><span class="s">vista</span>${[['pallini','pallini'],['macchie','macchie'],['bari','baricentri']].map(([k,t])=>`<button class="chip" type="button" data-v="${k}">${t}</button>`).join('')}</div>
    <div class="chips" data-k="G"><span class="s">dividi per</span>${P.GRP.map(([k,t])=>`<button class="chip" type="button" data-v="${k}">${k?t+' ▾':t}</button>`).join('')}</div></div>
   <div class="gbar" aria-live="polite"></div>
   <div class="pm2"><div class="mp"><div class="atl sq"></div></div><aside class="pv"><div class="pvi"></div><div class="st"></div></aside></div></div>${P.nx('analisi/prodotti')}`;
  const map=el.querySelector('.atl');map.innerHTML='<div class="grid">'+Array.from({length:49},()=>'<div class="cell"></div>').join('')+'</div>'+P.axes()+'<div class="its"></div><svg class="bx" viewBox="0 0 700 700" preserveAspectRatio="none"></svg>';
  const its=map.querySelector('.its');its.innerHTML=D.map((i,k)=>`<span class="it${P.IX[i.n]?'':' noimg'}" data-n="${P.esc(i.n)}" data-k="${k}">${P.IX[i.n]?`<img src="${P.tb(i.n)}" alt="" draggable="false" decoding="async">`:''}</span>`).join('');
  const nodes=P.$$('.it',its),pvi=el.querySelector('.pvi');
  const pvHint='<p class="pvh">Passa su un oggetto: qui lo vedi grande, con i suoi quattro voti.</p>';
  const show=i=>{const v=String(i.v).split('').map(Number);pvi.innerHTML=`<div class="pvp">${P.IX[i.n]?`<img src="mappe/img/${P.IX[i.n]}?v=20e" alt="">`:''}</div><h3>${P.esc(i.n)}</h3><p class="s">${P.esc([P.des(i),P.year(i),(i.g.categoria||[]).join(', ')].filter(Boolean).join(' · '))}</p><div class="vb">${P.VAL.map(([k,n,c],j)=>`<span style="color:${c};font-weight:700">${n}</span><i><s style="width:${v[j]/3*100}%;background:${c}"></s></i><b>${v[j]}</b>`).join('')}</div>`};
  pvi.innerHTML=pvHint;
  its.addEventListener('pointerover',e=>{const t=e.target.closest('[data-n]');if(t&&P.BY[t.dataset.n])show(P.BY[t.dataset.n])});
  its.addEventListener('click',e=>{const t=e.target.closest('[data-n]');if(t&&P.BY[t.dataset.n])P.scheda(P.BY[t.dataset.n])});
  const cellsOf=L=>{const c={};L.forEach(i=>{const k=P.xy(i.v).join(',');(c[k]=c[k]||[]).push(i)});return c};
  const gv=i=>st.G?((i.g[st.G])||[]):[];
  const draw=()=>{P.$$('[data-k="view"] .chip',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.view));P.$$('[data-k="G"] .chip',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.G));
   // gruppi e colori
   const vals={};D.forEach(i=>gv(i).forEach(v=>vals[v]=(vals[v]||0)+1));
   const keys=Object.keys(vals).sort((a,b)=>st.G==='categoria'?P.CATORD.indexOf(a)-P.CATORD.indexOf(b):vals[b]-vals[a]),cm={};
   keys.forEach((k,j)=>cm[k]=st.G==='categoria'?P.catCol(k):(j<11?P.PAL[j+1]||P.PAL[0]:'#bdbdbd'));
   const off=st.off[st.G]||(st.off[st.G]=new Set()),q=st.q.trim().toLowerCase();
   const match=i=>!q||(i.n+' '+P.des(i)+' '+['categoria','materiale','chi lo usa'].map(k=>(i.g[k]||[]).join(' ')).join(' ')+' '+(i.i||'')).toLowerCase().includes(q);
   const on=i=>(!st.G||gv(i).some(v=>!off.has(v)))&&match(i)&&(!st.Z||zo(i)===st.Z);
   const col=i=>{if(!st.G)return '#1b1b1b';const v=gv(i).find(v=>!off.has(v));return v?cm[v]:'#bdbdbd'};
   const vis=D.filter(on),cells=cellsOf(D),mx=Math.max(...Object.values(cells).map(L=>L.length)),kk=Math.ceil(Math.sqrt(mx*1.15)),cw=100/7,ds=cw*.86/kk;
   Object.entries(cells).forEach(([key,L])=>{const[x,y]=key.split(',').map(Number),x0=(x+3)*cw,y0=(3-y)*cw;
    if(st.view==='foto'){const S=[...L].sort((a,b)=>(P.IX[b.n]?1:0)-(P.IX[a.n]?1:0)),n=S.length,k=Math.ceil(Math.sqrt(n)),r=Math.ceil(n/k),sz=(cw*.92)/Math.max(k,r),ox=x0+(cw-k*sz)/2,oy=y0+(cw-r*sz)/2;
     S.forEach((i,j)=>{const nd=nodes[D.indexOf(i)],im=!!P.IX[i.n],w=im?sz:Math.min(sz*.32,ds*.8);Object.assign(nd.style,{left:(ox+(j%k)*sz+(sz-w)/2)+'%',top:(oy+Math.floor(j/k)*sz+(sz-w)/2)+'%',width:w+'%',height:w+'%'})})}
    else{const S=[...L].sort((a,b)=>String(col(a)).localeCompare(String(col(b)))),n=S.length,k=Math.ceil(Math.sqrt(n)),r=Math.ceil(n/k),ox=x0+(cw-k*ds)/2,oy=y0+(cw-r*ds)/2,w=ds*.78;
     S.forEach((i,j)=>{const nd=nodes[D.indexOf(i)];Object.assign(nd.style,{left:(ox+(j%k)*ds+(ds-w)/2)+'%',top:(oy+Math.floor(j/k)*ds+(ds-w)/2)+'%',width:w+'%',height:w+'%'})})}});
   nodes.forEach(nd=>{const i=D[+nd.dataset.k],o=on(i);nd.classList.toggle('dot',st.view!=='foto'||!P.IX[i.n]);nd.style.background=st.view==='foto'&&P.IX[i.n]?'transparent':col(i);nd.classList.toggle('off',!o);nd.classList.toggle('faint',(st.view==='bari'||st.view==='macchie')&&o)});
   // baricentri
   const bx=map.querySelector('.bx'),X=x=>(x+3.5)*100,Y=y=>(3.5-y)*100;
   if(st.view==='bari'){const groups=st.G?keys.filter(k=>!off.has(k)).map(k=>[k,cm[k],vis.filter(i=>gv(i).includes(k))]).filter(g=>g[2].length):[['tutto','#e0442a',vis]];
    bx.innerHTML=groups.map(([k,c,L])=>{const[x,y]=P.cent(L);return `<g stroke="${c}" stroke-width="5"><circle cx="${X(x)}" cy="${Y(y)}" r="14" fill="#fff"/><line x1="${X(x)-26}" x2="${X(x)+26}" y1="${Y(y)}" y2="${Y(y)}"/><line x1="${X(x)}" x2="${X(x)}" y1="${Y(y)-26}" y2="${Y(y)+26}"/></g>`}).join('');
    P.$$('g',bx).forEach((g,j)=>{const[k,,L]=groups[j];g.innerHTML+=`<title>${k}: ${L.length} famiglie</title>`})}
   // 19/12 (Barto): vista a macchie, dove si addensano i prodotti (per gruppo se «dividi per» è attivo)
   else if(st.view==='macchie'&&window.d3){const groups=st.G?keys.filter(k=>!off.has(k)).map(k=>({items:vis.filter(i=>gv(i).includes(k)),col:cm[k]})).filter(g=>g.items.length):[{items:vis,col:'#1b1b1b'}];
    bx.innerHTML=P.blob(groups,{size:700,pad:0,labels:false}).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'').replace(/<rect[^>]*\/>/,'').replace(/<line[^>]*\/><line[^>]*\/>$/,'')}
   else bx.innerHTML='';
   P.$$('.zbar .chip',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.Z));
   {const a=P.AREE.find(a=>a[0]===st.Z),n=D.filter(i=>zo(i)===st.Z).length,zt=el.querySelector('.ztx');
    zt.innerHTML=a?`<b>${a[0]}</b> ${a[1]} ${st.Z==='critica'?'In Danese ce n’è uno solo, Petronio di Mario Cucinella.':n?`In Danese sono ${n} su ${D.length}.`:`In Danese è vuota: nessuno dei ${D.length} prodotti ci sta.`}${st.Z==='centro'?' Putrella di Enzo Mari è l’unico che sta esattamente sull’incrocio.':''}`:'';zt.classList.toggle('on',!!a)}
   el.querySelector('.st').innerHTML=P.stats(vis,q?`«${st.q}»`:st.G?'famiglie accese':'tutto il catalogo');
   const gl=P.GRP.find(g=>g[0]===st.G)[1];
   const gb=el.querySelector('.gbar'),was=gb.dataset.g;gb.dataset.g=st.G;gb.classList.toggle('on',!!st.G);
   gb.innerHTML=st.G?`<p class="gbh"><b>${gl}</b> <span class="s">tocca per accendere o spegnere</span><a href="#" data-a="all">tutte</a><a href="#" data-a="none">nessuna</a><a href="#" data-a="x">chiudi</a></p>${keys.map(k=>`<button class="chip gch${off.has(k)?' off':''}" type="button" data-g="${P.esc(k)}"><i style="background:${cm[k]}"></i>${P.esc(k)} <span class="s">${vals[k]}</span></button>`).join('')}`:'';
   if(st.G&&was!==st.G){gb.classList.remove('in');gb.offsetWidth;gb.classList.add('in')}};
  el.querySelector('.zbar').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;st.Z=b.dataset.v;draw()});
  el.querySelector('.atl-bar').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;const k=b.parentNode.dataset.k;st[k]=b.dataset.v;if(k==='G'&&st.G&&st.view==='foto')st.view='pallini';draw()});
  el.querySelector('input[type=search]').addEventListener('input',e=>{st.q=e.target.value;draw()});
  const lgc=e=>{const off=st.off[st.G];const a=e.target.closest('[data-a]');if(a){e.preventDefault();if(a.dataset.a==='x'){st.G='';draw();return}const keys=[...new Set(P.$$('.gbar [data-g]',el).map(b=>b.dataset.g))];if(a.dataset.a==='all')off.clear();else keys.forEach(k=>off.add(k));draw();return}
   const b=e.target.closest('[data-g]');if(b){off.has(b.dataset.g)?off.delete(b.dataset.g):off.add(b.dataset.g);draw()}};
  el.querySelector('.gbar').addEventListener('click',lgc);
  draw()}});
