// competitor: lo spazio dei marchi, la scheda di ogni marchio, il confronto
P.blob=(sets,o={})=>{const S=o.size||300,pad=o.pad==null?18:o.pad,n=56,c=(S-2*pad)/7,sg=o.sigma||.55;
 const geo=d3.geoPath(d3.geoIdentity().scale((S-2*pad)/n).translate([pad,pad]));
 let s=`<svg viewBox="0 0 ${S} ${S}" width="100%" class="svgmap" role="img" aria-label="${P.esc(o.label||'mappa a macchie')}"><rect x="${pad}" y="${pad}" width="${S-2*pad}" height="${S-2*pad}" fill="#fff"/>`;
 const grid=()=>'';s+=grid();
 sets.forEach(st=>{const v=new Float64Array(n*n),cells=P.cells(st.items);
  for(const k in cells){const[x,y]=k.split(',').map(Number),cx=(x+3.5)/7*n,cy=(3.5-y)/7*n,w=cells[k].length,r=Math.ceil(sg*n/7*3);
   for(let j=Math.max(0,Math.floor(cy-r));j<Math.min(n,cy+r);j++)for(let i=Math.max(0,Math.floor(cx-r));i<Math.min(n,cx+r);i++){const dx=(i+.5-cx)/(n/7),dy=(j+.5-cy)/(n/7);v[j*n+i]+=w*Math.exp(-(dx*dx+dy*dy)/(2*sg*sg))}}
  const th=st.th||(st.line?[.5]:[.5,3,10,30]),cs=d3.contours().size([n,n]).thresholds(th)(Array.from(v));
  s+=`<g class="blob" data-b="${st.id||''}">`+cs.map((cc,k)=>!geo(cc)?'':st.line?`<path d="${geo(cc)}" fill="none" stroke="${st.col}" stroke-width="${(o.lw||1.8)*(k?1.6:1)}" stroke-linejoin="round"${st.dash?' stroke-dasharray="6 5"':''}/>`:`<path d="${geo(cc)}" fill="${st.col}" fill-opacity="${[.22,.18,.18,.2][k]}" stroke="${k?'none':st.col}" stroke-opacity=".7" stroke-width=".8"/>`).join('')+'</g>'});
 s+=`<line x1="${pad}" y1="${S/2}" x2="${S-pad}" y2="${S/2}" stroke="#000" stroke-width=".9"/><line x1="${S/2}" y1="${pad}" x2="${S/2}" y2="${S-pad}" stroke="#000" stroke-width=".9"/>`;
 if(o.labels!==false){const F=`font-family="Archivo,sans-serif" font-weight="800" font-size="${o.fs||11}"`;s+=`<text x="${S/2}" y="${pad-5}" text-anchor="middle" ${F}>utopica</text><text x="${S/2}" y="${S-pad+14}" text-anchor="middle" ${F}>pratica</text><text transform="translate(${pad-5} ${S/2}) rotate(-90)" text-anchor="middle" ${F}>critica</text><text transform="translate(${S-pad+5} ${S/2}) rotate(90)" text-anchor="middle" ${F}>ludica</text>`}
 return s+'</svg>'};

P.comp=()=>P.compData||(P.compData=Promise.all([P.get('competitor_prezzi.json'),P.get('prezzi.json')]).then(([CP,PZ])=>{const G={};P.B.forEach(b=>b.items.forEach(i=>{G[b.id+'|'+i.n]=i}));
 const PR=Object.fromEntries(PZ.prodotti.map(p=>[p.famiglia,p.prezzo]));
 const look=(a,n)=>a.id==='ird'?(G['gufram|'+n]||G['memphis|'+n]||G['meritalia|'+n]):G[a.id+'|'+n];
 const WHY={alessi:'per catalogo: oggetti dello stesso tipo, molti autori',seletti:'per catalogo: oggetti per la casa, ironici e a prezzi bassi',fornasetti:'per catalogo: oggetti decorativi d’autore',dhs:'per valori: si definisce «publisher of design», come un editore',artek:'per valori: una cultura dell’abitare moderno, da Aalto',vitra:'per valori: autori, archivio, museo',qeeboo:'chiesto dal prof. Datti: oggetti-personaggio in plastica, ludici e a prezzi accessibili',ird:'come controllo: ci aspettavamo che stesse sul lato ludico, ed è così'};
 const dan={id:'danese',name:'Danese',col:'#000',items:P.D.map(i=>Object.assign({},i,{cd:(i.g.categoria||[])[0],prezzo:PR[i.n]||null}))};
 const CO=CP.aziende.map(a=>({id:a.id,name:a.name,col:a.col,desc:(P.BOOKC[a.id]||[a.desc])[0],why:(P.BOOKC[a.id]||[0,WHY[a.id]||a.perche])[1],com:(P.BOOKC[a.id]||[0,0,''])[2],wshort:P.BOOKW[a.id]||WHY[a.id],fonte:a.fonte_nota+' ('+a.fonte+')',items:a.items.map(i=>{const g=look(a,i.n)||{};return {n:i.n,v:i.voti,cd:i.cd,prezzo:i.prezzo,u:i.u||g.u,d:g.d,i:g.i,p:g.p||i.p||'',brand:a.id,g:{designer:(g.g&&g.g.designer)||[],categoria:[i.cd]}}})}));
 return {dan,CO,ALL:[dan,...CO]}}));

P.CL={mappa:'la mappa',ruota:'la ruota dei prezzi'};
P.LOGO={danese:'danese-logo.svg',alessi:'sito/loghi/alessi.svg',seletti:'sito/loghi/seletti.svg',fornasetti:'sito/loghi/fornasetti.svg',dhs:'sito/loghi/dhs.svg',artek:'sito/loghi/artek.svg',vitra:'sito/loghi/vitra.svg',qeeboo:'sito/loghi/qeeboo.svg',gufram:'sito/loghi/gufram.svg',ird:['sito/loghi/gufram.svg','sito/loghi/memphis.svg','sito/loghi/meritalia.svg']};
// larghezza di ogni logo in unità --lu, per un equilibrio ottico (8/12, Ale): larghezza ∝ proporzione^0,4 × (0,4/nero)^0,25, nero misurato sui file e tetto 0,6
P.LOGOK={"alessi": 1.54, "artek": 1.61, "dhs": 3.14, "fornasetti": 2.09, "gufram": 1.56, "memphis": 1.57, "meritalia": 2.18, "seletti": 1.59, "vitra": 1.57, "qeeboo": 1.61, "danese": 0.93};
P.LOGOU={'sito/loghi/alessi.svg':'alessi','sito/loghi/seletti.svg':'seletti','sito/loghi/fornasetti.svg':'fornasetti','sito/loghi/dhs.svg':'dhs','sito/loghi/artek.svg':'artek','sito/loghi/vitra.svg':'vitra','sito/loghi/qeeboo.svg':'qeeboo','sito/loghi/gufram.svg':'gufram','sito/loghi/memphis.svg':'memphis','sito/loghi/meritalia.svg':'meritalia','danese-logo.svg':'danese'};
P.logo=(id,name)=>{const L=P.LOGO[id];if(!L)return `<span class="wm">${P.esc(name)}</span>`;const im=(u,c)=>`<img class="${c}" src="${u}" alt="${c==='lg1'?P.esc(name):''}" style="--k:${P.LOGOK[P.LOGOU[u]]||1.8}">`;return Array.isArray(L)?`<span class="lgs">${L.map(u=>im(u,'lgi')).join('')}</span>`:im(L,'lg1')};
// anteprima grande di un prodotto (al posto del riquadro che segue il mouse)
P.pvHTML=(i,brand)=>{const v=String(i.v||i.voti).split('').map(Number),im=P.pic(i);return `<div class="pvp">${im?`<img src="${P.esc(im)}" alt="" referrerpolicy="no-referrer">`:''}</div><p class="s" style="margin:10px 0 0">${P.esc(brand||'')}</p><h3>${P.esc(i.n)}</h3><p class="s">${P.esc([P.des(i),P.year(i),i.cd||((i.g&&i.g.categoria)||[]).join(', ')].filter(Boolean).join(' · '))}${i.prezzo?' · '+P.eur(i.prezzo):''}</p><div class="vb">${P.VAL.map(([k,n,c],j)=>`<span style="color:${c};font-weight:700">${n}</span><i><s style="width:${v[j]/3*100}%;background:${c}"></s></i><b>${v[j]}</b>`).join('')}</div>`};
// testi del libro (pp. 139–178, 16/12)
P.BOOKC={alessi:['Omegna, 1921. Nata come laboratorio di ottone e alpacca, oggi «fabbrica del design italiano» per la tavola e la casa, con molti autori.','Concorrente per catalogo: fa oggetti dello stesso tipo di Danese','Achille Castiglioni, Pierre Charpin, Naoto Fukasawa, Giulio Iacchetti, Michele De Lucchi, Enzo Mari, Nendo, Jean Nouvel'],
 seletti:['Cicognara (Mantova), 1964. Da importatore di oggetti per la casa a marchio di design: oggetti ironici, «democratici», spesso ready-made.','Concorrente per catalogo: fa oggetti dello stesso tipo di Danese','Nei nostri dati Seletti non indica i designer.'],
 fornasetti:['Milano, anni ’40. Atelier di arti decorative di Piero Fornasetti: la variazione su un tema, decorazione a mano su porcellana, legno, tessuto.','Concorrente per catalogo: fa oggetti dello stesso tipo di Danese','Nessuno: gli oggetti sono di Piero Fornasetti.'],
 qeeboo:['Milano, 2016. Fondata da Stefano Giovannoni: mobili, lampade e oggetti-personaggio in plastica rotostampata, come la Rabbit Chair e la lampada Kong, con autori come Studio Job, Nika Zupanc e Marcantonio.','Concorrente per catalogo: fa oggetti dello stesso tipo di Danese','Richard Hutten'],
 dhs:['Stoccolma, 1992. Si definisce «publisher of design»: un editore di design scandinavo più che un produttore.','Concorrente per valori: per come si presenta e per gli obiettivi che dichiara, è vicina a Danese','Nessuno nel catalogo Danese di oggi.'],
 artek:['Helsinki, 1935. Fondata da Alvar e Aino Aalto, Maire Gullichsen e Nils-Gustav Hahl per «una cultura moderna dell’abitare».','Concorrente per valori: per come si presenta e per gli obiettivi che dichiara, è vicina a Danese','Nessuno.'],
 vitra:['Basilea e Weil am Rhein, dal 1950. Mobili per casa, ufficio e spazi pubblici; produce su licenza Eames e Nelson, ha un campus e un museo.','Concorrente per valori: per come si presenta e per gli obiettivi che dichiara, è vicina a Danese','Nessuno nel catalogo Danese di oggi.'],
 ird:['Gufram (Torino, 1966, mobili pop in poliuretano), Memphis Milano (Milano, 1980, il gruppo di Ettore Sottsass), Meritalia (1987, divani e oggetti di Gaetano Pesce e altri).','Non è un concorrente diretto: serve a controllare che il metodo funzioni','Achille Castiglioni · Meritalia, Giulio Iacchetti · Meritalia, Michele De Lucchi · Memphis']};
P.BOOKMED={alessi:'70',seletti:'106',fornasetti:'300',qeeboo:'399',dhs:'190',artek:'599',vitra:'703',ird:'3.530'};
P.BOOKW={alessi:'Omegna, 1921. Per catalogo: oggetti per la tavola e la casa, firmati da oltre trecento progettisti nella sua storia.',seletti:'Cicognara, 1964. Per catalogo: oggetti di tutti i giorni rifatti con ironia, da Estetico Quotidiano a Toiletpaper.',fornasetti:'Milano, anni ’40. Per catalogo: oggetti decorati a mano, variazioni su un tema.',qeeboo:'Milano, 2016, fondata da Stefano Giovannoni. Per catalogo: oggetti-personaggio in plastica, ironici e a prezzi accessibili.',dhs:'Stoccolma, 1992. Per valori: si definisce «publisher of design», un editore che lavora con i designer come una casa editrice con gli autori, proprio come Danese.',artek:'Helsinki, 1935, fondata da Alvar e Aino Aalto con Maire Gullichsen e Nils-Gustav Hahl. Per valori: un manifesto per una cultura moderna dell’abitare.',vitra:'Weil am Rhein, vicino a Basilea, 1950. Per valori: arredi che durano e una cultura del design, con il campus e il museo.',ird:'Gufram (1966), Memphis (1980), Meritalia (1987). Verifica del metodo: ci aspettavamo che stesse sul lato ludico del quadrato, e ci stanno 291 prodotti su 296.'};
// valori del brand dal libro (pp. 144–172; 16/12, Ale: anche nel sito)
P.VALBRAND={alessi:['Acciaio','Tavola','Fabbrica','Autori','Icona','Poesia','Responsabilità'],seletti:['Ironia','Pop','Quotidiano','Ibrido','Arte','Provocazione','Accessibilità'],
 fornasetti:['Regolazione','Variazione','Immaginazione','Surreale','Bianco e nero','Porcellana','Artigianato','Archivio'],qeeboo:['Plastica','Personaggio','Pop','Ironia','Racconto','Accessibilità','Meraviglia','Riciclabilità'],
 dhs:['Editore','Scandinavia','Semplicità','Funzione','Prodotto','Scoperta','Accessibilità','Durata'],artek:['Betulla','Arte e tecnica','Modernismo','Umanità','Semplicità','Componibilità','Durata','Cultura'],
 vitra:['Autori','Originali','Classici','Architettura','Museo','Ufficio','Durata'],ird:['Radicale','Icona','Colore','Ironia','Decoro','Sperimentazione','Pop']};
P.sec('analisi/competitor',{label:'Competitor',
 crumbs:sub=>{const out=[];if(sub[0])out.push([(P.BRAND&&P.BRAND[sub[0]])||sub[0],'analisi/competitor/'+sub[0]]);if(sub[1])out.push([P.CL[sub[1]]||sub[1],`analisi/competitor/${sub[0]}/${sub[1]}`]);if(sub[2])out.push(['confronta','']);return out},
 mount(el,sub){P.comp().then(C=>{this.C=C;P.BRAND=Object.fromEntries(C.ALL.map(a=>[a.id,a.name]));this.el=el;this.mode=null;this.update(sub);P.setCrumbs()})},
 update(sub){if(!this.C)return;const el=this.el;this.sub=sub;
  if(sub[2]==='confronta'){this.mode='cmp';return this.confronta(el,sub[0],sub[1])}
  if(this.mode!=='tiles'){this.mode='tiles';this.tiles(el)}
  if(sub[0]){const a=this.C.CO.find(x=>x.id===sub[0]);if(a)this.brand(a)}},
 // 17/12 (Barto): pagina a riquadri come la Ricerca; un marchio apre il pannello con scheda, mappa e ruota
 tiles(el){const{CO,ALL,dan}=this.C,self=this;
  const G=[['per catalogo',['alessi','seletti','fornasetti','qeeboo']],['per valori',['dhs','artek','vitra']],['prova del metodo',['ird']]];
  const nm=id=>(ALL.find(a=>a.id===id)||{}).name||id;
  const allRings=()=>ALL.map(a=>P.ring(a.name,a.col,a.items,{bold:a.id==='danese'}));
  const bari=(S=600)=>{const pad=18,c=(S-2*pad)/7;let s=P.blob([],{size:S,fs:13}).replace('</svg>','');
   ALL.forEach(t=>{const[x,y]=P.cent(t.items),X=pad+(x+3.5)*c,Y=pad+(3.5-y)*c,col=t.id==='danese'?'#000':t.col;s+=`<g stroke="${col}" stroke-width="2.4"><circle cx="${X}" cy="${Y}" r="8" fill="#fff"/><line x1="${X-13}" x2="${X+13}" y1="${Y}" y2="${Y}"/><line x1="${X}" x2="${X}" y1="${Y-13}" y2="${Y+13}"/></g><text x="${X+11}" y="${Y-10}" font-size="13" font-weight="700" fill="${col}">${P.esc(t.name)}</text>`});return s+'</svg>'};
  const blobs=()=>P.blob(ALL.map(a=>a.id==='danese'?{...a,line:1,col:'#000'}:a),{size:600,fs:13,lw:2.2});
  const T=[...CO.map(a=>({t:a.name,k:'b:'+a.id,prev:`<span class="cpl">${P.logo(a.id,a.name)}</span>`})),
   {t:'Perché questi concorrenti',k:'perche',prev:`<div class="cpg">${G.map(([g,L])=>`<p><b>${g}</b>${L.map(nm).join(', ')}</p>`).join('')}</div>`},
   {t:'I prezzi a confronto',k:'prezzi',prev:'<div class="wheel"></div>'},
   {t:'I baricentri',k:'bari',prev:bari(300)},
   {t:'Le mappe a confronto',k:'mappe',prev:blobs()}];
  el.innerHTML=`<div class="wrap cpt">${P.hd(P.kick('analisi/competitor'),'I concorrenti','Abbiamo confrontato Danese con otto marchi vicini per tipo di oggetti o per valori: per ognuno abbiamo rilevato i prezzi e dato i voti a ogni prodotto, con lo stesso metodo usato per Danese. Tocca un riquadro per il dettaglio.')}<div class="cpw"></div></div>`;
  el.querySelector('.cpw').innerHTML=P.tiles(T,6);const g=el.querySelector('.cpw .tgr');g.classList.add('cpgr');P.fitTiles(g,6,2);
  P.wheel(g.querySelector('[data-t="9"] .wheel'),allRings(),{small:1,c1:'tutti i marchi'});
  const txt={perche:['Perché questi concorrenti',`<p>Abbiamo scelto i concorrenti in tre gruppi, secondo che cosa hanno in comune con Danese.</p><p>Alessi, Seletti, Fornasetti e Qeeboo sono <mark>concorrenti per catalogo</mark>: fanno oggetti dello stesso tipo.</p><p>Design House Stockholm, Artek e Vitra sono <mark>concorrenti per valori</mark>: per come si presentano e per gli obiettivi che dichiarano, sono vicini a Danese.</p><p>Italian Radical Design, che riunisce Gufram, Memphis e Meritalia, non è un concorrente ma <mark>una prova del metodo</mark>: sono marchi che ci aspettavamo sul lato ludico del quadrato, e se i voti li avessero messi altrove il metodo non avrebbe funzionato.</p>`],
   prezzi:['I prezzi a confronto',`<p>Un anello per azienda, quello esterno è Danese. Si parte da 0 € in alto e si gira in senso orario fino a 35.000 €, il prezzo più alto che abbiamo trovato: La Cova di Gufram. Ogni tacca è un prodotto al suo prezzo d’ingresso; il cerchio bianco è la mediana.</p><p>Danese sta tutta nel primo tratto: <mark>la metà dei suoi oggetti costa meno di 275 €</mark>. Hanno una mediana più bassa Alessi (70 €), Seletti (106 €) e Design House Stockholm (190 €), vicina Fornasetti (300 €) e Qeeboo (399 €), più alta Artek (599 €), Vitra (703 €) e Italian Radical Design (3.530 €).</p>`,'#/analisi/competitor/alessi/ruota/confronta','confronta per categoria →'],
   bari:['I baricentri',`<p>Per ogni marchio abbiamo calcolato il baricentro: la media delle posizioni di tutti i suoi oggetti sul quadrato. Tutti cadono nella metà bassa e verso destra, tra pratica e ludica: nessuno sta dalla parte dell’utopica o della critica.</p><p><mark>Danese è quello che si avvicina di più al centro</mark>, a meno di una casella di distanza. Artek e Design House Stockholm si allontanano verso la pratica, Vitra ancora più in basso; Alessi, Seletti, Fornasetti e Qeeboo verso la ludica, e Italian Radical Design è il più spostato di tutti in quella direzione.</p><p><span class="rl">L</span>Secondo noi il baricentro vicino al centro non significa che Danese sia neutra: significa che il suo catalogo tiene insieme tutti e quattro i valori, senza che uno prevalga sugli altri.</p>`,'#/analisi/competitor/alessi/mappa/confronta','confronta le mappe →'],
   mappe:['Le mappe a confronto',`<p>Ogni macchia mostra dove si addensano i prodotti di un marchio sul quadrato dei valori; Danese è il contorno nero.</p><p>Le macchie dei concorrenti stanno quasi tutte <mark>tra la pratica e la ludica</mark>; quella di Danese è la più larga e tocca anche l’utopica e la critica.</p>`,'#/analisi/competitor/alessi/mappa/confronta','confronta le mappe →']};
  P.bindTiles(el.querySelector('.cpw'),T,t=>{
   if(t.k.startsWith('b:'))return self.brand(CO.find(a=>a.id===t.k.slice(2)));
   const[h,b,lk,lt]=txt[t.k];
   const pn=P.panel(`<div class="ecp cpp"><div class="ect"><p class="kick">i concorrenti</p><h2>${h}</h2>${b}${lk?`<p><a class="sbtn" href="${lk}">${lt.replace(' →','')} <b>→</b></a></p>`:''}<p class="s"><span class="rl">R</span>prezzi letti il 30/11/2026 · <span class="rl">L</span>voti nostri</p></div><div class="ecv cpv">${t.k==='perche'?`<div class="cpgb">${G.map(([g,L])=>`<section><h3>${g}</h3><div>${L.map(id=>`<button type="button" data-b="${id}">${P.logo(id,nm(id))}</button>`).join('')}</div></section>`).join('')}</div>`:t.k==='prezzi'?'<div class="eco ecof"><div class="wheel"></div><div><table class="wt sm"></table></div></div>':t.k==='bari'?bari(640):blobs()}</div></div>`,'ecopan cpan');
   P.$$('a.sbtn',pn).forEach(x=>x.addEventListener('click',()=>P.closePanel()));
   P.$$('[data-b]',pn).forEach(x=>x.onclick=()=>self.brand(CO.find(a=>a.id===x.dataset.b)));
   if(t.k==='prezzi'){const R=allRings(),wd=pn.querySelector('.wheel'),tb=pn.querySelector('.wt');let on=null;const sel=k=>{on=on===k?null:k;P.dimRings(wd,on);P.wtable(tb,R,on)};
    P.wheel(wd,R,{c1:'tutti i marchi',c2:'prezzo d’ingresso',onRing:sel,hover:1,sel:()=>on,onHover:P.hoverRow(tb),onItem:p=>{const a=ALL.find(x=>x.id===(p.brand||'danese'));P.scheda(p,a&&a.name)}});P.wtable(tb,R);tb.onclick=e=>{const r=e.target.closest('tr[data-r]');if(r)sel(+r.dataset.r)}}})},
 brand(a){if(!a)return;const{dan}=this.C,A=this.st(a),Dn=this.st(dan);
  const pn=P.panel(`<div class="cbp"><div class="cbl"><div class="cbh">${P.logo(a.id,a.name)}</div><p class="sd">${P.esc(a.desc)}</p><p><b>Perché lo confrontiamo:</b> ${P.esc(a.why)}.</p>${a.com?`<p><b>Designer in comune con Danese:</b> ${P.esc(a.com)}</p>`:''}${P.VALBRAND[a.id]?`<p><b>Valori del brand:</b> ${P.VALBRAND[a.id].map(P.esc).join(', ')}.</p>`:''}
    <dl class="cbn"><div><dt>famiglie</dt><dd>${A.n}<span>Danese ${Dn.n}</span></dd></div><div><dt>caselle su 49</dt><dd>${A.c}<span>Danese ${Dn.c}</span></dd></div><div><dt>prezzo mediano</dt><dd>${P.BOOKMED[a.id]?P.BOOKMED[a.id]+' €':P.eur(A.med)}<span>Danese 275 €</span></dd></div></dl>
    <p class="cbb"><a class="sbtn" href="#/analisi/competitor/${a.id}/mappa/confronta">confronta le mappe <b>→</b></a> <a class="sbtn" href="#/analisi/competitor/${a.id}/ruota/confronta">confronta i prezzi <b>→</b></a></p>
    <p class="s"><span class="rl">R</span>prezzi: ${P.esc(a.fonte)}, letti il 30/11/2026 · <span class="rl">L</span>voti nostri${['alessi','fornasetti','artek','vitra','qeeboo'].includes(a.id)?', in prima versione':''}</p></div>
   <figure class="cbf"><figcaption><b>La mappa dei valori</b><span>colori per categoria · tocca un pallino</span></figcaption><div class="cbm"></div></figure>
   <figure class="cbf"><figcaption><b>La ruota dei prezzi</b><span>filo nero: Danese nella stessa categoria</span></figcaption><div class="wheel"></div></figure></div>`,'cbpan');
  P.$$('a.sbtn',pn).forEach(x=>x.addEventListener('click',()=>P.closePanel()));
  const BY=Object.fromEntries(a.items.map(i=>[i.n,i])),mp=pn.querySelector('.cbm');
  P.dots(mp,a.items,{col:i=>P.catCol(i.cd),brand:a.name,nobind:true});setTimeout(()=>P.fit(mp),60);
  mp.addEventListener('click',e=>{const t=e.target.closest('[data-n]');if(t&&BY[t.dataset.n])P.scheda(BY[t.dataset.n],a.name)});
  P.wheel(pn.querySelector('.cbf .wheel'),this.rings(a),{small:1,c1:a.name,hover:1,onItem:p=>P.scheda(p,a.name)})},
 st(x){const pr=x.items.map(i=>i.prezzo).filter(p=>p>0);return{n:x.items.length,c:P.count(x.items),cen:P.cent(x.items),med:P.med(pr),np:pr.length}},
 rings(a){const{dan}=this.C,dr=c=>dan.items.filter(i=>i.cd===c&&i.prezzo>0).map(i=>i.prezzo).sort((x,y)=>x-y);
  return [P.ring('tutto '+a.name,a.col,a.items,{bold:1,ref:dan.items.map(i=>i.prezzo).filter(p=>p>0).sort((x,y)=>x-y)}),...P.CATORD.map(c=>P.ring(c,P.catCol(c),a.items.filter(i=>i.cd===c),{ref:dr(c)}))]},
 scheda(){const a=this.a,{dan}=this.C,A=this.st(a),Dn=this.st(dan),fb=this.fb;
  fb.innerHTML=`<div class="sch"><aside class="schl"><p class="sd">${P.esc(a.desc)}</p><p class="sw"><span class="hl2">Perché lo confrontiamo:</span> ${P.esc(a.why)}.</p>${P.BOOKMED[a.id]?`<p class="svb">Il prezzo d’ingresso mediano è ${P.BOOKMED[a.id]} €, quello di Danese 275 €.</p>`:''}${a.com?`<p class="svb"><span class="hl2">Designer in comune con Danese:</span> ${P.esc(a.com)}</p>`:''}${P.VALBRAND[a.id]?`<p class="svb"><span class="hl2">Valori del brand:</span> ${P.VALBRAND[a.id].map(P.esc).join(', ')}.</p>`:''}
    <dl class="sn"><div><dt>caselle occupate su 49</dt><dd>${A.c}<span>Danese ${Dn.c}</span></dd></div><div><dt>prezzo d’ingresso mediano</dt><dd>${P.eur(A.med)}<span>Danese ${P.eur(Dn.med)}</span></dd></div><div><dt>baricentro: + verso utopica, − verso pratica</dt><dd>${P.f1(A.cen[1])}<span>Danese ${P.f1(Dn.cen[1])}</span></dd></div></dl>
    <p class="s"><span class="rl">R</span>prezzi: ${P.esc(a.fonte)}, letti il 30/11/2026 · <span class="rl">L</span>voti nostri${['alessi','fornasetti','artek','vitra'].includes(a.id)?', in prima versione':''}</p></aside>
   <a class="ctile" href="#/analisi/competitor/${a.id}/mappa"><h3>La mappa dei valori <span>apri ↗</span></h3><div class="tv tvd"></div><p class="s">${A.n} famiglie · colori per categoria</p></a>
   <a class="ctile" href="#/analisi/competitor/${a.id}/ruota"><h3>La ruota dei prezzi <span>apri ↗</span></h3><div class="tv wheel"></div><p class="s">${A.np} prezzi · filo nero: Danese nella stessa categoria</p></a></div>`;
  // 8/12 (Ale): mappa e ruota in due quadrati che toccano alto e basso; la scatola si accorcia se serve
  const box=fb.parentElement,hh=box.querySelector('.fh').offsetHeight,full=innerHeight-P.topH()-16;
  if(innerWidth>900){const S=Math.floor(Math.min(full-hh-30,(fb.clientWidth-28-320-48)/2));fb.style.setProperty('--S',S+'px');box.style.height=(hh+30+S)+'px'}
  P.wheel(fb.querySelector('.tv.wheel'),this.rings(a),{small:1,c1:a.name});P.dots(fb.querySelector('.tvd'),a.items,{col:i=>P.catCol(i.cd),brand:a.name,nobind:true});
  P.$$('.ctile',fb).forEach(t=>t.addEventListener('click',()=>{P.flipRect=t.querySelector('.tv').getBoundingClientRect()}))},
 big(v){const a=this.a,fb=this.fb;fb.parentElement.style.height=(innerHeight-P.topH()-16)+'px';
  const cmpBtn=`<a class="btn" href="#/analisi/competitor/${a.id}/${v}/confronta" style="text-decoration:none">confronta con gli altri marchi →</a>`;
  fb.innerHTML=v==='mappa'?`<div class="bigv bm"><div class="mpw"><div class="mp"></div></div><aside class="bs"><div class="bvbar"><div class="chips"><span class="s">colora per</span><button class="chip" data-g="categoria" type="button">categoria</button><button class="chip" data-g="designer" type="button">designer</button></div>${cmpBtn}</div>
     <div class="pvi"><p class="pvh">Passa su un pallino: qui vedi il prodotto.</p></div><div class="st"></div><p class="s" style="margin:10px 0 4px;display:flex;gap:10px">tocca per accendere o spegnere <a href="#" data-a="all">tutte</a><a href="#" data-a="none">nessuna</a></p><ul class="leg"></ul></aside></div>`
   :`<div class="bigv bw"><div class="wheel"></div><aside class="bs"><div class="bvbar">${cmpBtn}</div><table class="wt sm"></table><p class="s" style="margin-top:10px">Passa su un anello per i numeri, su una tacca per il prodotto. Tocca un anello per isolarlo. Il filo nero è Danese nella stessa categoria.</p></aside></div>`;
  const bv=fb.querySelector('.bigv');
  if(P.flipRect&&!P.reduce){const r0=P.flipRect,r1=bv.getBoundingClientRect();bv.style.transformOrigin='0 0';bv.style.transform=`translate(${r0.left-r1.left}px,${r0.top-r1.top}px) scale(${r0.width/r1.width})`;bv.style.opacity=.3;bv.getBoundingClientRect();bv.style.transition='transform .45s cubic-bezier(.2,.7,.2,1),opacity .3s';bv.style.transform='none';bv.style.opacity=1}
  P.flipRect=null;
  if(v==='ruota'){const R=this.rings(a),wd=fb.querySelector('.wheel'),tb=fb.querySelector('.wt');let on=null;const sel=k=>{on=on===k?null:k;P.dimRings(wd,on);P.wtable(tb,R,on)};
   P.wheel(wd,R,{c1:a.name,c2:'filo nero: Danese',onRing:sel,onItem:p=>P.open(p,a.name),hover:1,sel:()=>on,onHover:P.hoverRow(tb)});P.wtable(tb,R);tb.onclick=e=>{const r=e.target.closest('tr[data-r]');if(r)sel(+r.dataset.r)};return}
  let G='categoria';const off={categoria:new Set(),designer:new Set()},mp=fb.querySelector('.mp'),lg=fb.querySelector('.leg'),pvi=fb.querySelector('.pvi'),BY=Object.fromEntries(a.items.map(i=>[i.n,i]));
  mp.addEventListener('pointerover',e=>{const t=e.target.closest('[data-n]');if(t&&BY[t.dataset.n])pvi.innerHTML=P.pvHTML(BY[t.dataset.n],a.name)});
  mp.addEventListener('click',e=>{const t=e.target.closest('[data-n]');if(t&&BY[t.dataset.n])P.open(BY[t.dataset.n],a.name)});
  const gv=i=>G==='categoria'?[i.cd]:i.g.designer;
  const draw=()=>{P.$$('[data-g]',fb).forEach(x=>x.setAttribute('aria-pressed',x.dataset.g===G));const vals={};a.items.forEach(i=>gv(i).forEach(v=>v&&(vals[v]=(vals[v]||0)+1)));
   const keys=Object.keys(vals).sort((x,y)=>G==='categoria'?P.CATORD.indexOf(x)-P.CATORD.indexOf(y):vals[y]-vals[x]),cm={};keys.forEach((k,j)=>cm[k]=G==='categoria'?P.catCol(k):(j<11?P.PAL[j+1]||P.PAL[0]:'#c4c4c4'));
   const O=off[G],on=i=>gv(i).some(v=>!O.has(v));
   P.dots(mp,a.items,{col:i=>{const v=gv(i).find(v=>cm[v]&&!O.has(v));return v?cm[v]:'#c4c4c4'},brand:a.name,nobind:true});setTimeout(()=>P.fit(mp),520);
   P.$$('.pt',mp).forEach(p=>{const i=BY[p.dataset.n];p.classList.toggle('dim',!(i&&on(i)))});
   fb.querySelector('.st').innerHTML=P.stats(a.items.filter(on),a.name);
   lg.innerHTML=keys.slice(0,40).map(k=>`<li><button type="button" data-v="${P.esc(k)}" class="${O.has(k)?'off':''}"><i style="background:${cm[k]}"></i>${P.esc(k)}<span>${vals[k]}</span></button></li>`).join('')};
  fb.querySelector('.chips').onclick=e=>{const b=e.target.closest('[data-g]');if(b){G=b.dataset.g;draw()}};
  fb.querySelector('.bs').onclick=e=>{const x=e.target.closest('[data-a]');if(x){e.preventDefault();const O=off[G];if(x.dataset.a==='all')O.clear();else P.$$('.leg [data-v]',fb).forEach(b=>O.add(b.dataset.v));draw();return}const b=e.target.closest('.leg button');if(b){const O=off[G];O.has(b.dataset.v)?O.delete(b.dataset.v):O.add(b.dataset.v);draw()}};
  draw()},
 confronta(el,from,kind){const{ALL}=this.C,st=P.S('cmp',{on:null,from:null,cats:new Set(P.CATORD),view:'pallini'});
  if(st.from!==from||!st.on){st.on=new Set(['danese',from]);st.from=from}
  const isMap=kind==='mappa';
  el.innerHTML=`<div class="wrap cfr${isMap?'':' cfrw'}"><div class="cxl"><p class="kick">${P.kick('analisi/competitor')}</p><h1 class="cxt">${isMap?'Confronta le mappe':'Confronta i prezzi'}</h1>
    <p class="cxh">marchi <a href="#" id="ba">tutti</a> <a href="#" id="bn">solo Danese</a></p><div class="lgrid" id="cb">${ALL.map(a=>`<button type="button" class="lbt" data-b="${a.id}" title="${P.esc(a.name)}" style="--bc:${a.col}">${P.logo(a.id,a.name)}<span class="nb" data-nb="${a.id}"></span></button>`).join('')}</div>
    <p class="cxh">categorie <a href="#" id="ca">tutte</a></p><div class="chips" id="cc">${P.CATORD.map(c=>`<button class="chip" type="button" data-c="${P.esc(c)}"><i style="background:${P.catCol(c)}"></i>${P.esc(c)}</button>`).join('')}</div>
    ${isMap?`<p class="cxh">vista</p><div class="chips" id="cv">${['pallini','macchie','baricentri'].map(v=>`<button class="chip" type="button" data-v="${v}">${v}</button>`).join('')}</div>`:''}
    <a class="chip" href="#/analisi/competitor/${from}/${isMap?'ruota':'mappa'}/confronta" style="text-decoration:none;margin-top:6px;align-self:flex-start">passa a ${isMap?'i prezzi':'le mappe'} →</a></div>
   <div class="cmap" id="cm"></div>
   <aside class="cxr"><p class="s" id="cnote" style="margin:0 0 8px"></p>${isMap?'<div class="pvi"><p class="pvh">Passa su un pallino: qui vedi il prodotto. Cliccalo per la scheda.</p></div>':'<table class="wt sm" id="ct"></table><p class="s" style="margin-top:10px">Un anello per marchio. Con una sola categoria accesa è la ruota del libro.</p>'}</aside></div>`;
  const cm=el.querySelector('#cm'),pvi=el.querySelector('.pvi');
  const draw=()=>{P.$$('#cb [data-b]',el).forEach(b=>b.setAttribute('aria-pressed',st.on.has(b.dataset.b)));P.$$('#cc [data-c]',el).forEach(b=>b.setAttribute('aria-pressed',st.cats.has(b.dataset.c)));P.$$('#cv [data-v]',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.view));
   const sets=ALL.filter(a=>st.on.has(a.id)).map(a=>({id:a.id,name:a.name,col:a.col,items:a.items.filter(i=>st.cats.has(i.cd))}));
   ALL.forEach(a=>{const s=el.querySelector(`[data-nb="${a.id}"]`);if(s)s.textContent=a.items.filter(i=>st.cats.has(i.cd)).length});
   if(!isMap){const R=sets.sort((x,y)=>(y.id==='danese')-(x.id==='danese')).map(s=>P.ring(s.name,s.col,s.items,{bold:s.id==='danese'}));
    cm.innerHTML='<div class="wheel"></div>';const wd=cm.querySelector('.wheel'),tb=el.querySelector('#ct');let k0=null;const sel=k=>{k0=k0===k?null:k;P.dimRings(wd,k0);P.wtable(tb,R,k0)};
    P.wheel(wd,R,{c1:st.cats.size===8?'tutte le categorie':st.cats.size===1?[...st.cats][0]:st.cats.size+' categorie',c2:'prezzo d’ingresso',onRing:sel,onItem:p=>P.open(p,(ALL.find(a=>a.id===(p.brand||'danese'))||{}).name),hover:1,sel:()=>k0,onHover:P.hoverRow(tb)});P.wtable(tb,R);tb.onclick=e=>{const r=e.target.closest('tr[data-r]');if(r)sel(+r.dataset.r)};return}
   const note=el.querySelector('#cnote');note.innerHTML=st.view==='pallini'?(sets.length===1?'un solo marchio acceso: colori per <b>categoria</b>':'più marchi accesi: colori per <b>marchio</b>'):st.view==='macchie'?'macchie: dove si addensano i prodotti di ogni marchio; Danese è il contorno nero':'baricentri: il punto medio di ogni marchio';
   if(st.view==='macchie'){cm.innerHTML=P.blob(sets.map(s=>s.id==='danese'?{...s,line:1,col:'#000'}:s),{size:600,fs:13,lw:2.2});return}
   const S=600,pad=18,c=(S-2*pad)/7;let s=P.blob([],{size:S,fs:13}).replace('</svg>','');
   if(st.view==='baricentri'){sets.forEach(t=>{if(!t.items.length)return;const[x,y]=P.cent(t.items),X=pad+(x+3.5)*c,Y=pad+(3.5-y)*c;s+=`<g stroke="${t.col}" stroke-width="2.4"><circle cx="${X}" cy="${Y}" r="9" fill="#fff"/><line x1="${X-15}" x2="${X+15}" y1="${Y}" y2="${Y}"/><line x1="${X}" x2="${X}" y1="${Y-15}" y2="${Y+15}"/></g><text x="${X+12}" y="${Y-11}" font-size="13" font-weight="700" fill="${t.col}" font-family="Archivo,sans-serif">${P.esc(t.name)}</text>`});cm.innerHTML=s+'</svg>';return}
   const one=sets.length===1;
   const cells={};sets.forEach(t=>t.items.forEach(i=>{const k=P.xy(i.v).join(',');(cells[k]=cells[k]||[]).push([t,i])}));const mx=Math.max(1,...Object.values(cells).map(L=>L.length)),k=Math.ceil(Math.sqrt(mx*1.1)),r=Math.max(1.6,Math.min(7,c*.88/k/2-.5));
   for(const key in cells){const[x,y]=key.split(',').map(Number),L=cells[key],kk=Math.ceil(Math.sqrt(L.length)),x0=pad+(x+3)*c+c/2-(kk-1)*(r*2+1)/2,y0=pad+(3-y)*c+c/2-(Math.ceil(L.length/kk)-1)*(r*2+1)/2;
    L.forEach(([t,i],j)=>{s+=`<circle class="cp" cx="${(x0+(j%kk)*(r*2+1)).toFixed(1)}" cy="${(y0+Math.floor(j/kk)*(r*2+1)).toFixed(1)}" r="${r.toFixed(2)}" fill="${one?P.catCol(i.cd):t.col}" data-t="${t.id}" data-i="${P.esc(i.n)}"/>`})}
   cm.innerHTML=s+'</svg>'};
  if(isMap){cm.addEventListener('pointerover',e=>{const t=e.target.closest('circle[data-i]');if(t){const a=ALL.find(x=>x.id===t.dataset.t),i=a.items.find(x=>x.n===t.dataset.i);pvi.innerHTML=P.pvHTML(i,a.name)}});
   cm.addEventListener('click',e=>{const t=e.target.closest('circle[data-i]');if(t){const a=ALL.find(x=>x.id===t.dataset.t);P.open(a.items.find(x=>x.n===t.dataset.i),a.name)}})}
  el.querySelector('#cb').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;st.on.has(b.dataset.b)?st.on.delete(b.dataset.b):st.on.add(b.dataset.b);draw()};
  el.querySelector('#ba').onclick=e=>{e.preventDefault();st.on=new Set(ALL.map(a=>a.id));draw()};el.querySelector('#bn').onclick=e=>{e.preventDefault();st.on=new Set(['danese']);draw()};
  el.querySelector('#cc').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=b.dataset.c;if(st.cats.size===8){st.cats=new Set([c])}else st.cats.has(c)?st.cats.delete(c):st.cats.add(c);if(!st.cats.size)st.cats=new Set(P.CATORD);draw()};
  el.querySelector('#ca').onclick=e=>{e.preventDefault();st.cats=new Set(P.CATORD);draw()};
  const cv=el.querySelector('#cv');if(cv)cv.onclick=e=>{const b=e.target.closest('[data-v]');if(b){st.view=b.dataset.v;draw()}};
  draw()}});

