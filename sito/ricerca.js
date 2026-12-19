// intro, storia, tipologiche
P.intro=()=>{if(document.documentElement.classList.contains('st-g'))return P.introG();P.$$('.parts a').forEach(a=>a.classList.remove('on'));P.$('.crumbs').innerHTML='';P.$('.back').hidden=true;
 let seen=false;try{seen=sessionStorage.getItem('dn-intro')==='1'}catch(e){}
 const ov=document.createElement('div');ov.className='intro';ov.innerHTML='<img class="logo" src="danese-logo.svg" alt="Danese Milano"><div class="sq"></div><div class="ttl"><h1>Danese Milano, letta da vicino.</h1><p>Una ricerca di Bartolomeo Lodi-Fè e Alessandro dell’Aquila per Design del Prodotto 3, prof. Massimiliano Datti, ISIA Roma 2026. I 180 prodotti del catalogo, ognuno al suo posto sulla mappa dei valori.</p><span class="btn go">clicca ovunque per iniziare →</span></div><i class="load"></i>';
 document.body.append(ov);let ready=false;
 ov.addEventListener('click',()=>{if(!ready)return;try{sessionStorage.setItem('dn-intro','1')}catch(x){}ov.classList.add('out');setTimeout(()=>ov.remove(),320);P.go('ricerca/storia')});
 const off=()=>{if(P.parse().length){ov.remove();removeEventListener('hashchange',off)}};addEventListener('hashchange',off);
 P.load().then(()=>{const sq=ov.querySelector('.sq');P.photos(sq,P.D,{nobind:true});
  const imgs=P.$$('img',sq),ld=ov.querySelector('.load');let n=0;
  const wait=Promise.all(imgs.map(i=>(i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(()=>{n++;ld.style.width=(n/imgs.length*100)+'%'})));
  const show=()=>{ov.querySelector('.ttl').classList.add('on');ov.querySelector('.logo').classList.add('on');ready=true;ld.remove()};
  if(P.reduce){imgs.forEach(i=>i.style.opacity=1);wait.then(show);setTimeout(show,800);return}
  const W=innerWidth,H=innerHeight;
  imgs.forEach(i=>{const a=Math.random()*Math.PI*2,d=Math.max(W,H)*(.5+Math.random()*.35);i.style.transform=`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(${(Math.random()-.5)*50}deg) scale(.6)`});
  Promise.race([wait,new Promise(r=>setTimeout(r,3500))]).then(()=>{ld.style.opacity=0;sq.classList.add('fly');sq.getBoundingClientRect();
   imgs.forEach(i=>{const dl=Math.random()*450;i.style.transition=`transform 1.15s cubic-bezier(.16,.84,.24,1) ${dl}ms,opacity .45s ${dl}ms`;i.style.opacity=1;i.style.transform='none'});
   setTimeout(()=>{sq.classList.remove('fly');imgs.forEach(i=>{i.style.transition='';i.style.transform=''});show()},1700)});
 })};

// ---------- copertina alla maniera di Gufram (prova ?stile=g, 8/12): oggetti sospesi, «percorso / pagine» ----------
P.PAGTXT={'ricerca/danese':'Chi è Danese: un editore di oggetti, dal 1957.','ricerca/storia':'Danese dal 1957 a oggi, con quello che succedeva intorno.','ricerca/icone':'Cinque oggetti di Munari e Mari con più di cinquant’anni.','ricerca/designer':'Nove autori che hanno disegnato per Danese.','ricerca/identita':'Valori, marchio, caratteri, colori, cataloghi, mostre, sito e social.','ricerca/partenza':'Il manifesto e la domanda da cui siamo partiti.','ricerca/tipologiche':'Il catalogo 2026 in otto tavole: chi lo usa, di che cosa è fatto.','ricerca/cosa':'Perché manifesto e tavole non bastano.','ricerca/metodo':'Il quadrato dei valori, da Greimas a Semprini.','analisi':'Tutte le analisi in una pagina.','conclusioni/constatazioni':'Che cosa ci dicono le mappe: sei constatazioni.','conclusioni/vision':'Il manifesto di oggi e la nostra proposta.','fase2/scenari':'Otto scenari che stanno cambiando come viviamo.','fase2/trend':'Quattro trend per i prossimi anni.','fase2/strategie':'Per ogni categoria, dove riposizionarla e perché.'};
P.introG=()=>{P.$('.crumbs').innerHTML='';P.$('.back').hidden=true;const pt=P.$('.ptitle');if(pt)pt.textContent='analisi danese 2026';
 // 8/12 sera (Ale): gli oggetti sono sparsi nello spazio; col cursore li spingi e li butti dove vuoi, come mischiare un mazzo di carte;
 // se non tocchi niente per qualche secondo tornano al loro posto sulla mappa dei valori, uno dopo l'altro. Spazio in 3D: il mouse gira la vista, la rotella avanza.
 const ov=document.createElement('div');ov.className='gintro';
 ov.innerHTML=`<div class="g3"><div class="g3w"><div class="g3m"><div class="g3ax h"></div><div class="g3ax v"></div><span class="g3l t">utopica</span><span class="g3l b">pratica</span><span class="g3l l">critica</span><span class="g3l r">ludica</span><span class="g3q tl">missione</span><span class="g3q tr">progetto</span><span class="g3q bl">informazione</span><span class="g3q br">euforia</span></div><div class="g3o"></div></div></div>
  <div class="gctr"><img class="glogo" src="danese-logo.svg" alt="Danese Milano"><h1>letta da vicino</h1><a class="gstart" href="#/ricerca/danese">inizia il percorso</a></div>
  <div class="gtog"><a class="glib" href="libro/">consulta il libro</a></div>`;
 document.body.append(ov);document.body.classList.add('gcover');
 let raf=0;const off=()=>{if(P.parse().length){cancelAnimationFrame(raf);ov.remove();document.body.classList.remove('gcover');removeEventListener('hashchange',off)}};addEventListener('hashchange',off);
 // 9/12 (Barto): in basso, al posto di «percorso / pagine», il tasto che apre il libro sfogliabile in 3D (libro/)
 P.load().then(()=>{
  let sd=11;const R=()=>(sd=(sd*9301+49297)%233280)/233280;
  const W=innerWidth,H=innerHeight,U=Math.min(W*.1,H*.112),w=ov.querySelector('.g3w'),PER=1100;w.style.setProperty('--u',U+'px');
  const L=P.D.filter(i=>P.IX[i.n]);
  const O=L.map((i,k)=>{const[x,y]=P.xy(i.v),sz=Math.round(U*(.26+R()*.2));
   return{i,sz,h:{x:(x+(R()-.5)*.9)*U,y:-(y+(R()-.5)*.9)*U,z:(R()-.5)*.7*U},p:{x:(R()-.5)*W*1.3,y:(R()-.5)*H*1.15,z:-R()*1300},v:{x:0,y:0,z:0},home:false,t:0,ph:R()*6.3,ord:(3-y)*7+(x+3)+R()*.9}});
  ov.querySelector('.g3o').innerHTML=O.map((o,k)=>`<button type="button" class="gob" data-k="${k}" style="--w:${o.sz}px"><img src="mappe/img/${P.IX[o.i.n]}" alt="" draggable="false"><span class="glab">${P.esc(o.i.n)}<i>${P.esc(P.des(o.i))}</i></span></button>`).join('');
  const els=P.$$('.gob',ov);
  // fuori dallo schermo all'inizio, poi entrano sparsi
  O.forEach(o=>{o.p.z-=2200});
  let last=performance.now(),idleAt=last+2600,sorted=false,mx=W/2,my=H/2,mvx=0,mvy=0,down=null,moved=0;
  const cam={rx:-6,ry:0,z:0},tgt={rx:-6,ry:0,z:0};
  const wake=()=>{idleAt=performance.now()+2600;if(sorted){sorted=false;O.forEach(o=>{o.home=false;o.t=0})}};
  const proj=o=>{const a=cam.ry*Math.PI/180,b=cam.rx*Math.PI/180;let x=o.p.x*Math.cos(a)+o.p.z*Math.sin(a),z=-o.p.x*Math.sin(a)+o.p.z*Math.cos(a),y=o.p.y*Math.cos(b)-z*Math.sin(b);z=o.p.y*Math.sin(b)+z*Math.cos(b)+cam.z;const f=PER/Math.max(80,PER-z);return[W/2+x*f,H/2+y*f,f]};
  ov.addEventListener('pointermove',e=>{if(ov.classList.contains('pag'))return;mvx=e.clientX-mx;mvy=e.clientY-my;mx=e.clientX;my=e.clientY;
   tgt.ry=(mx/W-.5)*30;tgt.rx=-6-(my/H-.5)*16;
   if(Math.abs(mvx)+Math.abs(mvy)<1)return;wake();moved+=Math.abs(mvx)+Math.abs(mvy);
   // piano = puoi puntare e cliccare; veloce = sparpagli. L'oggetto sotto il cursore non scappa.
   const sp=Math.hypot(mvx,mvy),hov=e.target.closest&&e.target.closest('.gob'),hk=hov?+hov.dataset.k:-1;if(sp<7)return;
   const r=Math.max(110,U*1.3);O.forEach((o,ok)=>{if(ok===hk)return;const[sx,sy,f]=proj(o),dx=sx-mx,dy=sy-my,d=Math.hypot(dx,dy);if(d<r){const k=(1-d/r),inv=1/f;o.home=false;
    o.v.x+=(mvx*1.1+dx/(d||1)*7)*k*inv;o.v.y+=(mvy*1.1+dy/(d||1)*7)*k*inv;o.v.z+=(R()-.5)*30*k}})});
  ov.addEventListener('pointerdown',e=>{moved=0});
  // l'oggetto sotto il cursore si ferma, così si può cliccare
  let hv=-1;const g3o=ov.querySelector('.g3o');g3o.addEventListener('pointerover',e=>{const b=e.target.closest('.gob');hv=b?+b.dataset.k:-1});g3o.addEventListener('pointerout',e=>{if(!e.relatedTarget||!e.relatedTarget.closest||!e.relatedTarget.closest('.gob'))hv=-1});
  ov.addEventListener('wheel',e=>{if(ov.classList.contains('pag'))return;e.preventDefault();tgt.z=Math.max(-800,Math.min(900,tgt.z-e.deltaY*.8))},{passive:false});
  ov.querySelector('.g3o').addEventListener('click',e=>{const b=e.target.closest('.gob');if(b&&moved<12)P.open(O[+b.dataset.k].i)});
  const tick=now=>{const dt=Math.min(40,now-last)/16.67;last=now;
   if(!sorted&&now>idleAt){sorted=true;const ord=[...O].sort((a,b)=>a.ord-b.ord);ord.forEach((o,j)=>o.t=now+j*14)}
   let nh=0;
   O.forEach((o,k)=>{if(sorted&&!o.home&&now>=o.t)o.home=true;if(k===hv){o.v.x=o.v.y=o.v.z=0;if(o.home)nh++;return}
    if(o.home){nh++;o.v.x+=(o.h.x-o.p.x)*.09*dt;o.v.y+=(o.h.y-o.p.y)*.09*dt;o.v.z+=(o.h.z-o.p.z)*.09*dt;const fr=Math.pow(.72,dt);o.v.x*=fr;o.v.y*=fr;o.v.z*=fr}
    else{const fr=Math.pow(.94,dt);o.v.x*=fr;o.v.y*=fr;o.v.z*=fr;o.v.y+=Math.sin(now/1300+o.ph)*.02*dt;
     if(o.p.z<-1600)o.v.z+=(-900-o.p.z)*.01*dt;if(o.p.z>120)o.v.z-=(o.p.z-120)*.02*dt;const lim=W*.9;if(Math.abs(o.p.x)>lim)o.v.x-=Math.sign(o.p.x)*1.2*dt;if(Math.abs(o.p.y)>H*.85)o.v.y-=Math.sign(o.p.y)*1.2*dt}
    o.p.x+=o.v.x*dt;o.p.y+=o.v.y*dt;o.p.z+=o.v.z*dt;
    els[k].style.transform=`translate3d(${o.p.x.toFixed(1)}px,${o.p.y.toFixed(1)}px,${o.p.z.toFixed(1)}px) translate(-50%,-50%)`});
   const k=P.reduce?1:.05;cam.rx+=(tgt.rx-cam.rx)*k;cam.ry+=(tgt.ry-cam.ry)*k;cam.z+=(tgt.z-cam.z)*k;
   w.style.transform=`translateZ(${cam.z.toFixed(1)}px) rotateX(${cam.rx.toFixed(2)}deg) rotateY(${cam.ry.toFixed(2)}deg)`;
   ov.style.setProperty('--ord',(nh/O.length).toFixed(3));ov.style.setProperty('--zf',Math.max(0,Math.min(1,cam.z/600)).toFixed(3));
   raf=requestAnimationFrame(tick)};
  if(P.reduce){O.forEach(o=>{o.p={...o.h};o.home=true});sorted=true}
  raf=requestAnimationFrame(tick);
 })};

// ---------- storia ----------
P.PER=[
 ['1957','1969','La fondazione: arte e industria','Bruno Danese, Jacqueline Vodoz, Franco Meneguzzo · Bruno Munari, Enzo Mari','Bruno Danese e Jacqueline Vodoz fondano l’azienda a Milano con un programma insieme culturale e industriale. Munari e Mari disegnano gli oggetti che ancora oggi definiscono il marchio. Il metodo è quello dell’editore: progetto d’autore, piccola serie, mostre, grafica, libri.'],
 ['1970','1979','La sperimentazione','Angelo Mangiarotti','Il catalogo si allarga a luce, arredo, grafica d’artista, gioco, ufficio. Fiere e negozi monomarca nel mondo, molte mostre che rivendicano il legame con l’arte.'],
 ['1980','1989','La concorrenza','Achille Castiglioni','Arriva Castiglioni, ma le novità rallentano. Finisce il clima in cui Danese era nata e si moltiplicano le aziende nelle stesse categorie. Il Nord America diventa strategico.'],
 ['1990','1999','La crisi e l’archivio','Fondazione Vodoz-Danese · Carlotta de Bevilacqua','Il decennio più difficile: passaggi di proprietà, pochi prodotti nuovi. L’archivio passa alla Fondazione Vodoz-Danese. Nel 1999 Carlotta de Bevilacqua acquisisce l’azienda.'],
 ['2000','2009','Tecnologia e sostenibilità','James Irvine, Paolo Rizzatto, Yves Béhar, Marco Ferreri, Francisco Gomez Paz','Accelerazione sull’innovazione tecnologica, soprattutto nella luce, e la sostenibilità ambientale indicata come necessità. Entrano firme internazionali.'],
 ['2010','2016','La palestra dei linguaggi','Crasset, Fukasawa, Guixé, Olivares e molti progettisti italiani','Il catalogo si estende per tipologie e numero di autori: una fase poliedrica e sperimentale. Dal 2014 Danese fa parte del gruppo Artemide.'],
 ['2017','oggi','Il ritorno all’essenziale','Ron Gilad · Giulio Iacchetti dal 2019','Gilad razionalizza radicalmente il catalogo e lo concentra su una galleria di oggetti per la casa e l’ufficio, fedeli alla poesia e all’ironia delle origini.']];
// eventi nel mondo, come nella linea del tempo del libro (pp. 10–23)
P.EVT=[[['1957','Trattati di Roma: nasce la Comunità economica europea.'],['1958','Comincia il boom economico, fino al 1963.'],['1968','Contestazione studentesca, poi l’autunno caldo nelle fabbriche.'],['1969','Apollo 11: l’uomo sulla Luna, in diretta tv.']],
 [['1970','Statuto dei lavoratori.'],['1973','Crisi del petrolio: in Italia le domeniche a piedi.'],['1978','Rapimento e uccisione di Aldo Moro.']],
 [['1981','IBM lancia il personal computer.'],['1984','Apple Macintosh: il computer con finestre e mouse.'],['1986','Disastro di Černobyl’.'],['1989','Cade il Muro di Berlino.']],
 [['1991','Il World Wide Web è online.'],['1992','Mani pulite e trattato di Maastricht.'],['1999','Nasce l’euro; monete e banconote dal 2002.']],
 [['2001','Attentati dell’11 settembre.'],['2004','Nasce Facebook.'],['2007','Apple presenta l’iPhone.'],['2008','Fallisce Lehman Brothers: crisi finanziaria mondiale.']],
 [['2010','Nasce Instagram.'],['2011','Crisi del debito: lo spread, il governo Monti.'],['2015','Expo a Milano; accordo di Parigi sul clima.'],['2016','Il Regno Unito vota per uscire dall’Unione europea.']],
 [['2019','Fridays for Future: scioperi per il clima in tutto il mondo.'],['2020','Pandemia di Covid-19: l’Italia in lockdown.'],['2022','La Russia invade l’Ucraina; esce ChatGPT.']]];
// riassunti per i riquadri della storia (16/12, Ale): il testo completo si apre con «approfondisci»
P.RIASS=['Bruno Danese e Jacqueline Vodoz fondano l’azienda per portare l’arte nella vita di tutti i giorni, con Bruno Munari ed Enzo Mari.',
 'Il catalogo si apre a luce, arredo, gioco, ufficio e grafica d’artista. Arriva Angelo Mangiarotti; negozi e mostre nel mondo.',
 'Arriva Achille Castiglioni, ma i nuovi prodotti rallentano mentre nascono molte aziende nelle stesse categorie.',
 'Il decennio più difficile: cambi di proprietà e pochi prodotti nuovi. Nel 1999 l’azienda passa a Carlotta de Bevilacqua.',
 'Carlotta de Bevilacqua punta sulla tecnologia della luce, sulla sostenibilità e su firme internazionali.',
 'Una «palestra di linguaggi»: più tipologie e molti nuovi autori, da Matali Crasset a Naoto Fukasawa.',
 'Ron Gilad riduce il catalogo e lo riporta alla poesia e all’ironia delle origini.'];
P.STORIA0='Danese nasce a Milano nel 1957 da Bruno Danese e Jacqueline Vodoz con un’idea semplice: portare l’arte nella quotidianità delle persone. Non è una fabbrica ma un editore di oggetti: sceglie gli autori, a cominciare da Bruno Munari ed Enzo Mari, e ne cura la produzione. In quasi settant’anni cambia proprietà e direzione: Carlotta de Bevilacqua dal 1999, Artemide dal 2014, Ron Gilad nel 2017, Giulio Iacchetti nel 2019. Questa sezione ripercorre la sua storia periodo per periodo, attraverso gli oggetti e le mostre che l’hanno raccontata.';
// carte «nel frattempo»: prodotti Danese accanto a quello che succedeva intorno (8/12/2026, scelta di Ale). k = indice del periodo in P.PER
const L_=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
P.CTX=[
 {k:0,n:'Putrella',y:1958,a:'Enzo Mari',t:'Tra il 1957 e il 1960 la produzione industriale italiana cresce in media del 31,4% l’anno. Danese nasce a Milano in questo clima, ma lavora in piccola serie, mentre molte aziende puntano sulla grande. Con Putrella una trave d’acciaio da cantiere diventa un oggetto da tavola: l’industria entra in casa, ma in pochi esemplari.',b:[['I',`Tra il 1957 e il 1960 la produzione industriale italiana cresce in media del 31,4% l’anno. ${L_('https://it.wikipedia.org/wiki/Miracolo_economico_italiano','Wikipedia')}`],['R',`Danese nasce a Milano per il suo «fertile clima economico», ma lavora in piccola serie, mentre molte aziende puntano alla grande serie. ${L_('https://aisdesign.org/ser/index.php/SeR/article/download/23/19','Proverbio')}`],['L','Una trave d’acciaio da cantiere diventa un oggetto da tavola: l’industria entra in casa, ma in pochi esemplari.']]},
 {k:0,n:'16 Animali',y:1957,a:'Enzo Mari',b:[['I',`Nel 1964 le nascite in Italia toccano il picco del dopoguerra. ${L_('https://www.istat.it/60annidieuropa/popolazione.html','Istat')}`],['R',`Danese è tra i primi in Italia a fare giochi per bambini; Mari studia la psicologia infantile. ${L_('https://aisdesign.org/ser/index.php/SeR/article/download/23/19','Proverbio')} · ${L_('https://domusweb.it/en/from-the-archive/2020/03/05/the-bear-the-duck-the-apple-enzo-maris-visual-language.html','Domus')}`],['L','I giochi Danese crescono insieme alla generazione del baby boom. Nessuna fonte collega le due cose.']]},
 {k:0,n:'Formosa',y:1963,a:'Enzo Mari',t:'Nel 1963 Giulio Natta vince il Nobel per il polipropilene, venduto come Moplen: la plastica entra nelle case. Negli stessi anni entra anche nel catalogo Danese. Formosa, il calendario perpetuo di Mari, è in alluminio anodizzato e PVC litografato.',b:[['I',`Nel 1963 Giulio Natta vince il Nobel per il polipropilene, venduto come Moplen: la plastica entra nelle case. ${L_('https://www.focus.it/cultura/storia/giulio-natta-il-padre-della-plastica','Focus')}`],['R',`Formosa è in alluminio anodizzato e PVC litografato. ${L_('https://domusweb.it/en/biographies/enzo-mari.html','Domus')}`],['L','La plastica entra nel catalogo negli stessi anni. Nessuna fonte collega le due cose.']]},
 {k:5,n:'Fruit Bowl No. 10',y:2010,a:'Ron Gilad',t:'Nel novembre 2009 la Corte di Strasburgo dà ragione a chi chiede di togliere il crocifisso dalle aule; nel marzo 2011 la Grande Camera rovescia la sentenza. In mezzo, nel 2010, Gilad disegna per Danese un portafrutta a forma di croce, che «gioca con i simboli contemporanei». La croce diventa un oggetto da tavola proprio mentre l’Italia discute se sia un simbolo religioso o un arredo della tradizione.',b:[['I',`Il 3 novembre 2009 la Corte di Strasburgo dà ragione a chi chiede di togliere il crocifisso dalle aule; il 18 marzo 2011 la Grande Camera rovescia la sentenza, 15 voti a 2. ${L_('https://riviste.unimi.it/index.php/statoechiese/article/view/2028/2267','Stato, Chiese e pluralismo')}`],['R',`Per Danese la fruttiera a croce «gioca con i simboli contemporanei». ${L_('https://www.danesemilano.com/it/productDetails?idProduct=89','scheda')}`],['L','La croce diventa un portafrutta proprio mentre l’Italia discute se sia un simbolo religioso o un arredo della tradizione.']]},
 {k:5,n:'Elliott',y:2013,a:'Elliott Erwitt',t:'In Italia nel 2024 ci sono 193 anziani ogni 100 giovanissimi. Elliott è un bastone con una luce e una trombetta, che il fotografo ha progettato per sé, con ironia. È l’unico oggetto del catalogo pensato per la vecchiaia, e la tratta con il gioco, non come una cosa medica.',b:[['I',`Nel 2024 in Italia ci sono 193 anziani ogni 100 giovanissimi. ${L_('https://documenti.camera.it/_dati/leg19/lavori/documentiparlamentari/indiceetesti/022bis/003/intero.htm','Camera, dati Istat')}`],['R',`Un bastone con trombetta e luce, che il fotografo ha progettato per sé, «con ironia». ${L_('https://www.danesemilano.com/it/productDetails?idProduct=76','scheda')}`],['L','L’unico oggetto del catalogo per la vecchiaia, trattata col gioco e non come una cosa medica.']]},
 {k:6,n:'Sula',y:2019,a:'Giulio Iacchetti',b:[['I',`Il 5 giugno 2019 l’Unione europea approva la direttiva per ridurre la plastica monouso. ${L_('https://eur-lex.europa.eu/eli/dir/2019/904/oj?locale=it','EUR-Lex')}`],['R',`La brocca suggerisce l’acqua del rubinetto, «in linea con i valori di sostenibilità ambientale». ${L_('https://www.danesemilano.com/it/productDetails?idProduct=158','scheda')}`],['L','L’oggetto recente più vicino a Mari: un problema reale risolto con poco, nell’uso di ogni giorno.']]},
 {k:6,n:'Oramai',y:2021,a:'Giulio Iacchetti',b:[['I',`Dal 9 marzo al 18 maggio 2020 l’Italia è in lockdown. ${L_('https://en.wikipedia.org/wiki/COVID-19_lockdowns_in_Italy','Wikipedia')}`],['R',`Le cifre si mettono dove si vuole: tutte le ore, solo i quarti o nessuna. ${L_('https://www.danesemilano.com/it/productDetails?idProduct=183','scheda')}`],['L','Un orologio che si può lasciare vuoto, chiamato «Oramai», un anno dopo i mesi in cui il tempo aveva perso le sue scansioni. La scheda non lo dice.']]},
 {k:6,n:'Kintsugi',y:2025,a:'Michele De Lucchi',b:[['I',`Il 13 giugno 2024 l’Unione europea adotta la direttiva sul diritto alla riparazione, operativa dal 31 luglio 2026. ${L_('https://iris.unipa.it/retrieve/a52cd4b5-20c6-45ef-a530-47661ae6c539/rBD39_Art_10.pdf','testo e date')}`],['R',`Frammenti di noce uniti con viti, «ricomposto come un puzzle», come la tecnica giapponese di riparazione. ${L_('https://www.danesemilano.com/it/productDetails?idProduct=238','scheda')}`],['L','La riparazione entra nel catalogo come immagine: il piatto è fatto di pezzi, ma si monta, non si ripara.']]}];
P.cimg=c=>'sito/carte/'+c.n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.jpg';
// tendina di un oggetto «nel frattempo» (19/12, Barto): foto a sinistra, a destra che cosa succedeva intorno, con R/L e fonti
P.ctxPanel=c=>{const it=P.D.find(i=>i.n===c.n);const body=c.t?`<p class="cxt1">${c.t}</p><p class="cxf">fonti: ${c.b.map(x=>(x[1].match(/<a [^>]+>[^<]+<\/a>/g)||[]).join(' · ')).filter(Boolean).join(' · ')}</p>`:c.b.map(([t,x])=>`<p class="cxb">${t==='I'?'':`<span class="rl">${t}</span>`}${x}</p>`).join('');
 const pn=P.panel(`<div class="cxp"><div class="cxi"><img src="${P.cimg(c)}" alt="${P.esc(c.n)}"></div><div class="cxr2"><p class="kick">nel frattempo · ${c.y}</p><h2>${P.esc(c.n)}</h2><p class="cxa">${P.esc(c.a)}, ${c.y}</p>${body}${it?`<p><a href="#" class="sbtn cxs">scheda del prodotto</a></p>`:''}</div></div>`,'ctxpan',1);
 const sb=pn.querySelector('.cxs');if(sb)sb.onclick=e=>{e.preventDefault();P.scheda(it)}};
P.fcard=c=>{const f='sito/carte/'+c.n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.jpg';
 return `<div class="fc" role="button" tabindex="0" aria-pressed="false" aria-label="${P.esc(c.n)}, ${c.y}: gira la carta per vedere che cosa succedeva intorno"><div class="in">
  <div class="fr"><div class="pic"><img src="${f}" alt="${P.esc(c.n)}" loading="lazy"></div><div class="lab"><p class="k">nel frattempo · ${c.y}</p><p class="nm"><b>${P.esc(c.n)}</b> ${P.esc(c.a)}, ${c.y}</p></div></div>
  <div class="bk"><p class="k">${c.y} · intorno</p>${c.t?`<p><span class="hl">${c.t}</span></p><p class="t fs">fonti: ${c.b.map(x=>(x[1].match(/<a [^>]+>[^<]+<\/a>/g)||[]).join(' · ')).filter(Boolean).join(' · ')}</p>`:c.b.map(([t,s])=>`<p${t==='I'?'':' class="t"'}>${t==='I'?'':`<span class="rl">${t}</span>`}<span class="hl">${s}</span></p>`).join('')}<span class="tn" aria-hidden="true">↺</span></div></div></div>`};
P.sec('ricerca/storia',{label:'Storia',
 mount(el){Promise.all([P.get('sito/storia.json')]).then(([S])=>{const yr=i=>+P.year(i)||0;if(document.documentElement.classList.contains('st-g'))return this.mountG(el,S,yr);
  el.innerHTML=`<div class="tlbar" role="tablist">${P.PER.map((p,k)=>`<button type="button" data-k="${k}">${p[0]}</button>`).join('')}<button type="button" data-k="end">→</button></div>
   <div class="strip" tabindex="0" aria-label="linea del tempo, scorri in orizzontale">
    <section class="per" style="grid-template-columns:minmax(300px,420px) auto" data-k="intro"><div class="tx"><p class="kick">${P.kick('ricerca/storia')}</p><p class="yr">Chi è Danese</p><p class="sum">Dal 1957 a oggi in sette periodi, con i testi e le immagini dell’archivio Danese. Scorri verso destra.</p><p class="sum fch">Tra le foto ci sono carte bianche con l’angolo nero: sono prodotti Danese messi accanto a quello che succedeva in Italia e nel mondo. Cliccale per girarle.</p><p class="full">${P.esc(S[0].intro)}</p>${(S[0].cells||[]).filter(c=>c.k==='txt').map(c=>`<p class="cap">${P.esc(c.t)}</p>`).join('')}<p class="s" style="margin-top:8px"><span class="rl">R</span>testi e immagini: <a href="https://www.danesemilano.com/it/history" target="_blank" rel="noopener">danesemilano.com/history</a>, letta il 1/12/2026 · sintesi nostre (L)</p></div><div class="ph">${S[0].img.map(f=>`<img src="${f}" alt="" loading="lazy">`).join('')}</div></section>
    ${P.PER.map(([a,b,t,who,sum],k)=>{const s=S[k+1]||{img:[]},now=P.D.filter(i=>yr(i)>=+a&&yr(i)<=(b==='oggi'?2026:+b)&&P.IX[i.n]);
     return `<section class="per" data-k="${k}"><div class="tx"><p class="yr">${a}–${b==='oggi'?'oggi':b.slice(2)}</p><h3>${t}</h3><p class="who">${who}</p>${s.intro?`<p class="full">${P.esc(s.intro)}</p>`:''}${(s.cells||[]).filter(c=>c.k==='txt').map(c=>`<p class="cap">${P.esc(c.t)}</p>`).join('')}<p class="sum"><span class="rl">L</span>${sum}</p>${now.length?`<p class="s" style="margin:12px 0 0">ancora in catalogo da questi anni</p><div class="now">${now.map(i=>`<img src="${P.tb(i.n)}" alt="${P.esc(i.n)}" data-n="${P.esc(i.n)}">`).join('')}</div>`:''}</div>
      <div class="ph">${P.CTX.filter(c=>c.k===k).sort((a,b)=>a.y-b.y).map(P.fcard).join('')}${s.img.map(f=>`<img src="${f}" alt="" loading="lazy">`).join('')}</div></section>`}).join('')}
    <section class="per" data-k="end" style="grid-template-columns:320px;align-content:center"><div class="tx" style="justify-content:center"><p class="yr">E oggi?</p><p class="sum">Abbiamo la storia. Ora il catalogo di oggi, tipo per tipo: le 8 tavole tipologiche.</p><p><a class="btn" href="#/ricerca/tipologiche" style="text-decoration:none;display:inline-block">passa alle tipologiche →</a></p></div></section>
   </div><div class="lb" role="dialog" aria-label="immagine ingrandita"><img alt=""></div>`;
  const st=el.querySelector('.strip'),bar=el.querySelector('.tlbar'),lb=el.querySelector('.lb');
  st.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&innerWidth>760){st.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
  let dn=null;st.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dn={x:e.clientX,l:st.scrollLeft,m:0}});
  addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-dn.x;if(Math.abs(d)>4){dn.m=1;st.classList.add('drag')}st.scrollLeft=dn.l-d});
  addEventListener('pointerup',()=>{if(dn&&dn.m)st.dataset.dragged=1;dn=null;st.classList.remove('drag');setTimeout(()=>delete st.dataset.dragged,0)});
  st.addEventListener('click',e=>{if(st.dataset.dragged)return;const fc=e.target.closest('.fc');if(fc&&!e.target.closest('a')){const on=fc.classList.toggle('on');fc.setAttribute('aria-pressed',on);return}const z=e.target.dataset.z;if(z){lb.querySelector('img').src=z;lb.classList.add('on')}});lb.onclick=()=>lb.classList.remove('on');st.addEventListener('keydown',e=>{const fc=e.target.closest&&e.target.closest('.fc');if(fc&&e.target===fc&&(e.key==='Enter'||e.key===' ')){e.preventDefault();fc.click()}});
  P.bind(st,P.BY);
  bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=st.querySelector(`.per[data-k="${b.dataset.k}"]`);st.scrollTo({left:s.offsetLeft,behavior:P.reduce?'auto':'smooth'})};
  const pers=P.$$('.per',st),btns=P.$$('button',bar);
  const onS=()=>{const mid=st.scrollLeft+st.clientWidth*.45;let cur=pers[0];pers.forEach(p=>{if(p.offsetLeft<=mid)cur=p;p.classList.toggle('vis',p.offsetLeft<st.scrollLeft+st.clientWidth&&p.offsetLeft+p.offsetWidth>st.scrollLeft)});
   const k=cur.dataset.k,ki=btns.findIndex(b=>b.dataset.k===k);btns.forEach((b,j)=>b.classList.toggle('on',k!=='intro'&&j<=ki))};
  st.addEventListener('scroll',onS,{passive:true});onS();
 })},
 unmount(){if(this.onKey)removeEventListener('keydown',this.onKey);if(this.io)this.io.disconnect()}});

// storia a riquadri (18/12, Barto): come le altre pagine, un riquadro per periodo con le date in grande; al clic la tendina con testo, foto, carte «nel frattempo» e prodotti ancora in catalogo
// (la versione a righe del 16/12 è nella cronologia git, commit prima del 18/12)
P.SEC['ricerca/storia'].mountG=function(el,S,yr){
 const ds=(a,b)=>`${a} — ${b==='oggi'?'oggi':b}`;
 const T=P.PER.map(([a,b,t],k)=>{const im=((S[k+1]||{}).img||[])[0];return {t,k,prev:`<div class="stq">${ds(a,b)}</div>${im?`<img class="stim" src="${im}" alt="" loading="lazy">`:''}`}});
 el.innerHTML=`<div class="wrap stw">${P.hd('','Storia','Danese nasce a Milano nel 1957 e in quasi settant’anni cambia proprietà e direzione più volte. Abbiamo diviso la sua storia in sette periodi, con i testi e le foto dell’archivio Danese. Tocca un periodo per il dettaglio.')}<div class="stg"></div></div>`;
 const box=el.querySelector('.stg');box.innerHTML=P.tiles(T,7);const gr=box.querySelector('.tgr');gr.classList.add('stgr');
 // 19/12 (Barto): sotto i periodi la linea del tempo del libro con il contesto storico (P.EVT): una tacca per anno sulla linea, sotto gli eventi del periodo
 {const N=P.PER.length,pos=(k,y)=>{const[a,b]=P.PER[k],B=b==='oggi'?2026:+b;return (k+((+y-+a)+.5)/(B-+a+1))/N*100};
  const tl=document.createElement('div');tl.className='stl';tl.innerHTML=`<div class="stl-r">${P.EVT.map((L,k)=>L.map(([y],j)=>`<i style="left:${pos(k,y).toFixed(2)}%" data-e="${k}-${j}"></i>`).join('')).join('')}</div><div class="stl-c">${P.EVT.map((L,k)=>`<div>${L.map(([y,t],j)=>`<p data-e="${k}-${j}"><b>${y}</b> ${t}</p>`).join('')}</div>`).join('')}</div>`;
  box.appendChild(tl);const sync=()=>{tl.style.width=gr.style.width||''};new MutationObserver(sync).observe(gr,{attributes:true,attributeFilter:['style']});sync();
  tl.addEventListener('pointerover',e=>{const p=e.target.closest('p[data-e]');P.$$('.stl-r i',tl).forEach(i=>i.classList.toggle('on',!!p&&i.dataset.e===p.dataset.e))});tl.addEventListener('pointerleave',()=>P.$$('.stl-r i',tl).forEach(i=>i.classList.remove('on')))}
 P.fitTiles(gr,7,1,1);
 const caps=Object.assign({},...S.map(x=>x.caps||{}));
 P.bindTiles(box,T,t=>{const CX=P.CTX.filter(c=>c.k===t.k).sort((x,y)=>x.y-y.y),k=t.k,[a,b,ti,who,sum]=P.PER[k],s=S[k+1]||{img:[]},now=P.D.filter(i=>yr(i)>=+a&&yr(i)<=(b==='oggi'?2026:+b)&&P.IX[i.n]);
  const pn=P.panel(`<div class="stp"><div class="stt"><p class="kick">storia · ${k+1} di ${P.PER.length}</p><p class="sty">${ds(a,b)}</p><h2>${ti}</h2><p class="b2">${P.RIASS[k]}</p>${s.intro?`<p>${P.esc(s.intro)}</p>`:''}${(P.EVT[k]||[]).length?`<p class="gev">${P.EVT[k].map(([y,e])=>`<span><b>${y}</b> ${e}</span>`).join('')}</p>`:''}${now.length?`<p class="stn-l">ancora in catalogo da questi anni</p><div class="stn">${now.map(i=>`<img src="${P.tb(i.n)}" alt="${P.esc(i.n)}" data-n="${P.esc(i.n)}">`).join('')}</div>`:''}<p class="s">Testo e foto: <a href="${s.u||'https://www.danesemilano.com/it/history'}" target="_blank" rel="noopener">danesemilano.com/history</a> · eventi: linea del tempo del libro · le carte con l’angolo nero si girano: prodotti Danese accanto a quello che succedeva intorno.</p></div>
   <div class="stv">${s.img.map(f=>`<figure class="sgi"><img src="${f}" alt="" loading="lazy">${caps[f]?`<figcaption>${P.esc(caps[f])}</figcaption>`:''}</figure>`).join('')}</div><div class="stbar"><span><i></i></span><button type="button" data-d="-1" aria-label="indietro nella linea del tempo"><i class="dal"></i></button><button type="button" data-d="1" aria-label="avanti nella linea del tempo"><i class="dar"></i></button></div>${CX.length?`<div class="stx"><p class="stx-l">nel frattempo</p><div class="stxr">${CX.map((c,j)=>`<button type="button" class="stxc" data-c="${j}"><img src="${P.cimg(c)}" alt="" loading="lazy"><span><b>${P.esc(c.n)}</b>${P.esc(c.a)}, ${c.y}</span></button>`).join('')}</div></div>`:''}</div>`,'ecopan stpan');
  // 19/12 (Barto): gli oggetti «nel frattempo» stanno sotto la linea del tempo, piccoli; il clic apre la loro tendina con il contesto
  const sx=pn.querySelector('.stxr');if(sx)sx.onclick=e=>{const b=e.target.closest('[data-c]');if(b)P.ctxPanel(CX[+b.dataset.c])};
  pn.querySelector('.stv').addEventListener('click',e=>{const fc=e.target.closest('.fc');if(fc&&!e.target.closest('a')){const on=fc.classList.toggle('on');fc.setAttribute('aria-pressed',on);return}
   const z=e.target.dataset&&e.target.dataset.z;if(z){const d=document.createElement('div');d.className='zim';d.innerHTML=`<img src="${z}" alt=""><p>${caps[z]?P.esc(caps[z]):'Archivio Danese Milano'} · danesemilano.com/history</p>`;d.onclick=()=>d.remove();document.body.append(d)}});
  // la striscia delle foto scorre come una linea del tempo: rotella, trascinamento, frecce in basso
  const st=pn.querySelector('.stv');st.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&innerWidth>860){st.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
  let d=null;st.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;d={x:e.clientX,l:st.scrollLeft,m:0}});
  const mv=e=>{if(!d)return;const dx=e.clientX-d.x;if(Math.abs(dx)>5){d.m=1;st.classList.add('drag')}if(d.m)st.scrollLeft=d.l-dx},up=()=>{if(d&&d.m){st.dataset.dr=1;setTimeout(()=>delete st.dataset.dr,0)}d=null;st.classList.remove('drag')};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);st.addEventListener('click',e=>{if(st.dataset.dr){e.stopPropagation();e.preventDefault()}},true);
  const nav=pn.querySelector('.stbar'),upd=()=>{nav.querySelector('i').style.width=Math.min(100,(st.scrollLeft+st.clientWidth)/st.scrollWidth*100)+'%'};st.addEventListener('scroll',upd,{passive:true});requestAnimationFrame(upd);
  nav.onclick=e=>{const b=e.target.closest('button');if(b)st.scrollBy({left:(b.dataset.d==='1'?1:-1)*st.clientWidth*.8,behavior:P.reduce?'auto':'smooth'})};
  P._onClose=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};
  pn.querySelector('.stn')?.addEventListener('click',e=>{const n=e.target.dataset&&e.target.dataset.n;if(n&&P.BY[n])P.scheda(P.BY[n])})})};

// ---------- tipologiche: le 8 tavole di Barto nello spazio ----------
P.TCAT=['Ingresso e spazi comuni','Accessori per la tavola','Accessori vari','Scrivania e oggetti personali','Sedute e tavoli','Librerie e carrelli','Lampade','Edizioni d’arte'];
// 17/12 (Barto): un prodotto scontornato per categoria nelle copertine delle tavole, come nelle icone
P.TFOTO=['Sicilia','Bambù','Cubo','Timor','Abchair','Livorno','Bali','The Alphabet'];
P.sec('ricerca/tipologiche',{label:'Tipologiche',
 crumbs:sub=>sub[0]?[[P.TCAT[+sub[0]-1]||'',`ricerca/tipologiche/${sub[0]}`]]:[],
 mount(el,sub){P.get('sito/tipologiche.json').then(T=>{this.T=T;
  el.innerHTML=`<div class="wrap">${P.hd(P.kick('ricerca/tipologiche'),'Le tavole tipologiche','Le tavole tipologiche sono il primo strumento con cui abbiamo messo in ordine il catalogo: descrivono che cosa produce Danese, per chi e in che modo. Abbiamo diviso i 180 prodotti del catalogo 2026 in otto categorie, una tavola per categoria. In ogni tavola un prodotto è una riga, e le colonne dicono chi lo usa (una persona, i bambini, la famiglia, gli ospiti, il pubblico), se ha un intento didattico, di quali materiali è fatto, come si usa (da appoggiare, a parete, da terra, da portare), se se ne possono scegliere colore e misura, quanto è sostenibile e se è una riedizione. Chi lo usa e l’intento didattico sono una nostra lettura; tutto il resto viene dalle schede del Danese Catalogue 2026. Tocca una tavola per aprirla.')}<div class="sp"></div></div>${P.nx('ricerca/tipologiche')}`;
  const items=T.tav.map((t,k)=>({key:String(k+1),title:`${k+1} ${P.TCAT[k]}`,sub:`${t.rows.length} prodotti`,t}));
  // 16/12 sera (Ale): griglia fissa (niente «spazio | griglia»), copertina = nome della categoria impaginato come i designer
  const tsp=el.querySelector('.sp');tsp.classList.add('tavsp','griglia','tnames');this.sp=P.space(tsp,items,{cols:4,
   face:(it,f)=>{const ph=P.TFOTO[+it.key-1];f.innerHTML=`<span class="dgn"><i>${it.key}</i>${P.esc(P.TCAT[+it.key-1])}</span>${P.IX&&P.IX[ph]?`<img class="tim" src="mappe/img/${P.IX[ph]}" alt="${P.esc(ph)}">`:''}<span class="dgc">${it.sub}</span>`},
   full:(it,b)=>P.tavola(it.t,T,b),
   go:k=>P.go('ricerca/tipologiche/'+k)});
  tsp.querySelector('.sgt')?.remove();
  // 16/12 sera (Ale): quadrati abbastanza piccoli da vedersi tutti senza scorrere (8 in fila o 4×2, il più grande che entra)
  const stg=tsp.querySelector('.stage'),fitT=()=>{if(tsp.classList.contains('focus'))return;stg.style.width='';const W=tsp.clientWidth,H=innerHeight-(stg.getBoundingClientRect().top)-12;let best=[4,W/4];
   for(const c of innerWidth<760?[2]:[8,4]){const sz=Math.min(W/c,H/Math.ceil(8/c));if(sz>best[1]||c===8&&sz>=150&&best[0]!==8){best=[c,sz]}}
   const [c,sz]=innerWidth<760?[2,W/2]:best;stg.style.setProperty('--sc',c);stg.style.width=Math.floor(sz*c)+'px'};
  requestAnimationFrame(fitT);this.onR=fitT;addEventListener('resize',fitT);
  this.update(sub)})},
 update(sub){if(!this.sp)return;if(sub[0])this.sp.open(sub[0]);else this.sp.close();this.nav(sub[0]?+sub[0]:0)},
 // 19/12 (Barto): tavola aperta, frecce di Danese ai lati a metà altezza per la tavola prima e dopo (anche tasti ← →)
 nav(k){document.querySelectorAll('.tvn').forEach(b=>b.remove());removeEventListener('keydown',this.kd||(()=>{}));if(!k)return;
  const n=8,mk=(c,ic,j,lab)=>{const b=document.createElement('button');b.type='button';b.className='pnx tvn '+c;b.setAttribute('aria-label',lab);b.innerHTML=`<i class="${ic}"></i>`;b.onclick=()=>P.go('ricerca/tipologiche/'+j);document.body.append(b)};
  if(k>1)mk('pv','dal',k-1,'tavola precedente');if(k<n)mk('nx','dar',k+1,'tavola successiva');
  this.kd=e=>{if(document.querySelector('.dpan')||/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))return;if(e.key==='ArrowRight'&&k<n)P.go('ricerca/tipologiche/'+(k+1));if(e.key==='ArrowLeft'&&k>1)P.go('ricerca/tipologiche/'+(k-1))};addEventListener('keydown',this.kd)},
 unmount(){removeEventListener('resize',this.onR);this.nav(0)}});
P.tvsvg=(t,T)=>{const cols=26,gap=[5,6,15,19,21,25],cw=7,W=cols*cw+gap.length*5,H=Math.round(W*.62),rh=H/Math.max(t.rows.length,8);
 const X=c=>c*cw+gap.filter(g=>c>=g).length*5;let s=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">`;
 t.rows.forEach((r,k)=>{for(let c=0;c<cols;c++)s+=`<rect x="${X(c)}" y="${(k*rh).toFixed(2)}" width="${cw-1}" height="${Math.max(rh-1,1).toFixed(2)}" fill="${r.m.includes(c)?'#000':'#efefef'}"/>`});
 return s+'</svg>'};
// la tabella vera, usata sia aperta sia come copertina (8/12, Ale: copertine = stessa porzione per tutte, mai deformata)
P.tavHTML=(t,T,o={})=>{const C=T.cols,G=T.groups,tot=C.map((_,c)=>t.rows.filter(r=>r.m.includes(c)).length);
 let h=`<table class="tav${o.cls?' '+o.cls:''}"><thead><tr class="g"><th class="nm"></th>${G.map(([n,a,b],k)=>(k?'<th class="gp"></th>':'')+`<th colspan="${b-a}"><span>${n.toUpperCase()}</span></th>`).join('')}</tr>
  <tr class="c"><th class="nm" style="vertical-align:bottom;text-align:left;font-size:11px;color:#6a6a6a;padding-bottom:6px">${o.cover?'':'passa su una riga o una colonna'}</th>${G.map(([n,a,b],k)=>(k?'<th class="gp"></th>':'')+C.slice(a,b).map((c,j)=>`<th class="cc" data-c="${a+j}"><div>${c}</div></th>`).join('')).join('')}</tr></thead><tbody>`;
 let grp=null;
 (o.rows?t.rows.slice(0,o.rows):t.rows).forEach(r=>{if(r.grp&&r.grp!==grp){grp=r.grp;h+=`<tr class="grp"><td colspan="${C.length+G.length}">${P.esc(grp)}</td></tr>`}
  const i=P.BY[r.n];h+=`<tr data-n="${P.esc(r.n)}"><td class="nm"><span class="n">${r.num}</span>${i&&P.IX[i.n]?`<img src="${P.tb(i.n)}" alt="" loading="lazy">`:'<span style="width:26px"></span>'}<span class="tx">${P.esc(r.n)}</span></td>${G.map(([n,a,b],k)=>(k?'<td class="gp"></td>':'')+C.slice(a,b).map((c,j)=>`<td class="k${r.m.includes(a+j)?' on':''}" data-c="${a+j}"></td>`).join('')).join('')}</tr>`});
 h+='</tbody>';
 if(!o.cover)h+=`<tfoot><tr><td class="nm" style="font-weight:700">totale su ${t.rows.length}</td>${G.map(([n,a,b],k)=>(k?'<td class="gp"></td>':'')+C.slice(a,b).map((c,j)=>`<td class="${tot[a+j]?'':'z'}" data-c="${a+j}" title="${c}: ${tot[a+j]} prodotti">${tot[a+j]}</td>`).join('')).join('')}</tr></tfoot>`;
 return h+'</table>'};
// copertina: la tabella in scala, uguale per tutte, tagliata in basso
P.tvcover=(t,T)=>`<div class="cvw">${P.tavHTML(t,T,{rows:22,cover:1,cls:'cov'})}</div>`;
P.fitCovers=root=>P.$$('.cvw',root).forEach(w=>{const tb=w.firstElementChild,f=w.parentElement;if(!tb.offsetWidth)return;w.style.setProperty('--z',(f.clientWidth/620).toFixed(4))});
P.tavola=(t,T,box)=>{
 let h=`<div class="tavwrap"><div class="tavscroll">${P.tavHTML(t,T)}</div>
  <aside class="tavcard"><p class="s">In fondo, il totale di ogni colonna: in rosso i vuoti. Passa su un prodotto per la sua scheda, cliccalo per aprirla.</p><div class="tc"></div><p class="s" style="margin-top:14px"><span class="rl">L</span>Tavole di Bartolomeo Lodi-Fè per il Fare book. «Chi lo usa» e «didattico» sono una nostra lettura; il resto viene dalle schede del Danese Catalogue 2026.</p></aside></div>`;
 box.innerHTML=h;
 const tb=box.querySelector('.tav'),card=box.querySelector('.tc');
 const fit=()=>{const sc=box.querySelector('.tavscroll');tb.style.zoom=1;const z=Math.max(.6,Math.min(1.7,(sc.clientWidth-2)/tb.offsetWidth));tb.style.zoom=z.toFixed(3)};requestAnimationFrame(fit);setTimeout(fit,520);
 tb.addEventListener('pointerover',e=>{const td=e.target.closest('[data-c]');P.$$('.hl',tb).forEach(x=>x.classList.remove('hl'));if(td){const c=td.dataset.c;P.$$(`[data-c="${c}"]`,tb).forEach(x=>x.classList.add('hl'))}
  const tr=e.target.closest('tr[data-n]');if(tr){const i=P.BY[tr.dataset.n];card.innerHTML=i?`${P.IX[i.n]?`<img src="mappe/img/${P.IX[i.n]}" alt="">`:''}<h3>${P.esc(i.n)}</h3><p class="s" style="margin:2px 0 6px">${P.esc(P.des(i))}${P.year(i)?', '+P.year(i):''} · ${P.esc((i.i||'').split(' · ').pop())}</p><p style="margin:0">${P.esc((i.d||'').slice(0,240))}${(i.d||'').length>240?'…':''}</p>`:''}});
 tb.addEventListener('pointerleave',()=>P.$$('.hl',tb).forEach(x=>x.classList.remove('hl')));
 tb.addEventListener('click',e=>{const tr=e.target.closest('tr[data-n]');if(tr&&P.BY[tr.dataset.n])P.mini(P.BY[tr.dataset.n])})};
