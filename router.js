const restaurantInfo={
  "Cirkusz": [
    "4.500–7.000",
    "Ous Benedict i cafè de torrador"
  ],
  "à table!": [
    "1.500–3.000",
    "Croissant de mantega i cafè per emportar"
  ],
  "New York Café": [
    "6.000–11.000",
    "Cafè i una porció de pastís de la casa"
  ],
  "Frici Papa": [
    "3.000–5.000",
    "Menú del dia (napi menü) o pollastre a la paprika"
  ],
  "Menza": [
    "5.000–9.000",
    "Sopa de gulash i un plat del dia"
  ],
  "ARAZ": [
    "23.500",
    "Bufet de Nadal del 25 de desembre amb begudes incloses"
  ],
  "Bors GasztroBár": [
    "2.000–4.000",
    "Sopa en got i mitja baguette torrada"
  ],
  "Retró Lángos": [
    "2.500–4.500",
    "Lángos amb all, formatge i crema agra"
  ],
  "Parades de Vörösmarty": [
    "3.000–6.500",
    "Salsitxa a la graella i vi calent. Comproveu el preu per pes"
  ],
  "Advent Bazilika": [
    "3.500–7.000",
    "Col farcida i un kürtőskalács per compartir"
  ],
  "Hungarikum Bisztró": [
    "6.600",
    "Cuixa d’ànec cruixent amb patata i col. Afegiu-hi el 15% de servei"
  ],
  "Mazel Tov": [
    "5.000–9.000",
    "Hummus amb tahina, pita i falàfel per compartir"
  ],
  "Szimpla Kert": [
    "1.500–3.000",
    "Una cervesa de barril al pati"
  ],
  "Instant-Fogas": [
    "1.500–3.000",
    "Una cervesa o un refresc. Entrada a part si escau"
  ],
  "FIRST Craft Beer & BBQ": [
    "5.000–9.000",
    "Barbacoa, nachos per compartir i cervesa artesana"
  ]
}
const geo=[[47.498421,19.061576],[47.4968,19.0615],[47.498678,19.070464],[47.50237,19.063729],[47.503961,19.06277],[47.4968,19.066734],[47.496727,19.063549],[47.503159,19.055227],[47.49659,19.05066],[47.50078,19.053],[47.503462,19.048057],[47.500231,19.065616],[47.49693,19.063313],[47.50056,19.065161],[47.496568,19.05955]]
const moreDining=[
['Ramazuri','Úri utca 30','Dinar · Sopar','€€€','Al castell de Buda, per al 26 si voleu dinar asseguts.','8.940','Pollastre a la paprika amb nyoquis de mantega','https://ramazuri.com/en/menu',47.500937,19.032562],
['Pest-Buda Bistro','Fortuna utca 3','Esmorzar · Dinar · Sopar','€€€','Al barri del castell, a prop del bastió.','7.000–11.000','Escalopa arrebossada amb guarnició','https://www.budacastle.hu/where-to-eat/pest-buda-bistro/',47.503316,19.032329],
['Madal Café','Alkotmány utca 4','Esmorzar · Ràpid','€','Al costat del Parlament, per fer una pausa curta el 28.','1.400–2.800','Cafè amb llet i una peça de pastisseria','https://madalcafe.hu/contact/',47.507417,19.049133],
['Tüköry Étterem','Hold utca 15','Dinar · Sopar','€€','A prop del Parlament. Deixeu marge per al control d’entrada.','3.500–6.500','Gulash i una guarnició per compartir','https://tukoryetterem.hu/kapcsolat/',47.505193,19.052564],
['Városliget Café','Olof Palme sétány 5','Dinar · Sopar','€€','Al parc de la ciutat. Opció de dinar lleuger després dels banys.','3.590','Sopa de gulash de vedella amb pasta','https://varosligetcafe.hu/en/etlap-angol/',47.514489,19.080182],
['Paprika Vendéglő','Dózsa György út 72','Dinar · Sopar','€€','A tocar de Városliget. Millor per a un àpat sense presses.','4.990','Pollastre a la paprika amb galuska','https://www.paprikavendeglo.hu/en/menu/',47.508849,19.083045],
['Gettó Gulyás','Wesselényi utca 18','Dinar · Sopar','€€','Guisats al barri jueu, a prop de Szimpla Kert.','4.490','Pollastre de pagès amb paprika i pasta a l’ou','https://gettogulyas.hu/en/menu/',47.497421,19.062614],
['Kőleves','Kazinczy utca 37–41','Dinar · Sopar','€€','Cuina jueva de temporada al barri dels ruin pubs.','4.500–8.000','Sopa amb boletes de matzà o cholent, un guisat de llegums','https://kolevesvendeglo.hu/en/restaurant/',47.499072,19.061279],
['Belvárosi Disznótoros','Károlyi utca 17','Dinar · Ràpid · Dempeus','€','Taulell de carns prop de Ferenciek tere. Pregunteu si cobren per pes.','2.500–4.500','Botifarra a la graella, mostassa i cogombrets','https://belvarosidisznotoros.hu/kapcsolat/',47.491524,19.057768],
['Két Szerecsen','Nagymező utca 14','Dinar · Sopar','€€','A prop de l’Òpera. Tancat del 24 al 26. Del 27 al 30 obre de 12 a 23.30 h.','4.000–7.500','Plat de temporada de la carta','https://www.ketszerecsen.hu/en',47.502841,19.060849],
['Espresso Embassy','Arany János utca 15','Esmorzar · Ràpid','€','Entre la basílica i el Danubi. Una parada curta per entrar en calor.','1.500–3.000','Cafè de filtre i brioixeria','https://espressoembassy.hu/index_en.html',47.501992,19.049752],
['Café Gerbeaud','Vörösmarty tér 7–8','Esmorzar · Berenar','€€€','Al costat del mercat de Nadal de Vörösmarty.','4.500–8.000','Cafè i una porció de zserbó amb nous, albercoc i xocolata','https://gerbeaud.hu/en/our-selection/',47.497007,19.050339]]
for(const [n,a,c,k,info,price,dish,url,lat,lng] of moreDining){
 restaurantInfo[n]=[price,dish];geo.push([lat,lng]);links[n]=url
 places.splice(places.findIndex(x=>x[2].includes('Supermercats')),0,[n,a,c,k,info,n])
}
const fees={'Hungarikum Bisztró':15,'Ramazuri':15,'Városliget Café':15,'Gettó Gulyás':12}
restaurantInfo['Hungarikum Bisztró'][1]='Cuixa d’ànec cruixent amb patata i col'
const eurRate=365.70
function diningPrice(n){
 const [value]=restaurantInfo[n],fee=fees[n]||0
 const huf=value.split('–').map(x=>Number(x.replaceAll('.',''))*(1+fee/100))
 const price=count=>huf.map(x=>(x*count/eurRate).toLocaleString('ca-ES',{minimumFractionDigits:2,maximumFractionDigits:2})).join('–')+' €'
 return `<span class="budget" style="display:block;margin:9px 0;color:#153d3c;line-height:1.55"><b style="color:#a3392c">${price(1)}</b> per persona<br><b>${price(4)}</b> entre tots quatre<br><span style="font-size:13px">${value} Ft${fee?' + '+fee+'% de servei ja inclòs en euros':''}</span></span>`
}
const diningKeys=Object.keys(restaurantInfo)
function diningMap(){return `<div class="row"><small id="pins">${diningKeys.length} llocs · Budapest</small><button id="allPins">Veure tots els punts</button></div>
<p>Toqueu un número per ampliar la zona o un símbol € per veure què demanar i com arribar-hi. Veureu el cost en euros per persona i per als quatre, amb el preu original en florins. Als bars comptem una consumició per persona.</p>
<style>#dmap{height:clamp(355px,53vh,540px);margin:14px 0;isolation:isolate;border-radius:17px;background:#e6eee6}#dmap .leaflet-popup-content{font-size:14px;line-height:1.45}#dmap .leaflet-popup-content a{color:#175546;text-decoration:underline}#dmap .leaflet-popup-close-button{padding:0}#dmap .leaflet-control a{color:#153d3c}.dPin{font:700 13px/25px system-ui;color:white;border:2px solid white;text-align:center;border-radius:50%;box-shadow:0 2px 6px #0005}.dPin:focus{outline:3px solid black}.dPin:hover{filter:brightness(1.3)}</style>
<div id="dmap" aria-label="Mapa de restaurants de Budapest"><p style="padding:20px">Carregant el mapa… Les fitxes i les rutes a Google Maps són a sota.</p></div>
<div class="actions" id="prices">${['Tots els preus','€ Econòmic','€€ Mitjà','€€€ Especial'].map((t,i)=>`<button data-price="${i}" aria-pressed="${!i}" class="${i?'':'active'}">${t}</button>`).join('')}</div>
<p class="muted">Canvi del ${ext('https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.hu.html','BCE')} del 18/12/2026 · 1 € = 365,70 Ft. Els intervals són orientatius. Calculem quatre comandes iguals i només incloem el servei quan s’indica. Confirmeu la carta, el servei i l’horari festiu. Els supermercats només apareixen a la llista.</p>`}
let loadDining,stopDining=()=>{}
function initDining(){
const root=$('#dmap'),results=$('.results')
if(!root)return
let mapView,layer,price=0,markers={},active=[]
const refresh=()=>{
active=[]
for(const article of results.querySelectorAll('article')){
 const name=article.querySelector('h3').textContent,i=diningKeys.indexOf(name)
 const visible=!price||places.find(p=>p[0]===name)?.[3].length===price
 article.style.display=visible?'':'none'
 if(i>=0&&visible)active.push(i)
}
$('#pins').textContent=active.length+' de '+diningKeys.length+' punts'
$('#allPins').textContent=active.length===diningKeys.length?'Recentrar':'Mostrar els '+diningKeys.length
if(!mapView)return
layer.clearLayers();markers={}
const groups=[]
for(const i of active){
 const pos=mapView.latLngToLayerPoint(geo[i])
 const near=groups.find(g=>g.pos.distanceTo(pos)<34)
 if(near&&mapView.getZoom()<19)near.members.push(i)
 else groups.push({pos,members:[i]})
}
for(const {members} of groups){
 const i=members[0],xy=geo[i]
 if(members.length>1){
 const icon=L.divIcon({className:'',iconSize:[32,32],html:`<div class="dPin" style="background:#163c3b;line-height:28px">${members.length}</div>`})
 L.marker(xy,{icon,title:members.length+' locals · Amplia'}).addTo(layer).on('click',()=>mapView.fitBounds(members.map(j=>geo[j]),{padding:[50,60],maxZoom:19,animate:false}))
 continue
 }
 const n=diningKeys[i],[,a,,cost]=places.find(p=>p[0]===n),[,dish]=restaurantInfo[n]
 const color=['','#12705b','#a74526','#633b74'][cost.length]
 const icon=L.divIcon({className:'',iconSize:[29,29],html:`<div class="dPin" style="background:${color}">${cost}</div>`})
 markers[i]=L.marker(xy,{icon,title:n+' · '+cost,alt:n}).addTo(layer).bindPopup(`<b>${n} · ${cost}</b><br>${a}${diningPrice(n)}${dish}<br>${ext('https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='+encodeURIComponent(a+', Budapest, Hungary'),'Ruta a Google Maps')}`,{maxWidth:235,offset:[0,-10]})
}
}
const obs=new MutationObserver(refresh);obs.observe(results,{childList:true})
stopDining=()=>{obs.disconnect();mapView?.remove();stopDining=()=>{}}
$('#prices').onclick=e=>{if(!e.target.dataset.price)return;price=+e.target.dataset.price;document.querySelectorAll('[data-price]').forEach((b,j)=>{b.classList.toggle('active',price===j);b.setAttribute('aria-pressed',String(price===j))});refresh()}
const fit=()=>mapView?.fitBounds(geo,{padding:[36,48],maxZoom:16})
$('#allPins').onclick=()=>{$('[data-price="0"]').click();$('input[type=search]').value='';$('[data-filter="0"]').click();fit()}
results.onclick=e=>{const btn=e.target.closest('[data-showpin]');if(!btn)return;root.scrollIntoView({block:'center'});if(mapView){let i=+btn.dataset.showpin;mapView.setView(geo[i],19,{animate:false});markers[i]?.openPopup()}}
refresh()
if(!loadDining)loadDining=Promise.all(['css','js'].map(type=>new Promise((resolve,reject)=>{
 const css=type==='css',tag=document.createElement(css?'link':'script')
 if(css)tag.rel='stylesheet'
 tag.crossOrigin='anonymous';tag.integrity='sha256-'+(css?'p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=':'20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=')
 tag.onload=resolve;tag.onerror=reject;tag[css?'href':'src']='https://unpkg.com/leaflet@1.9.4/dist/leaflet.'+type;document.head.append(tag)
})))
loadDining.then(()=>{
 if(!root.isConnected)return
 root.replaceChildren()
 mapView=L.map(root,{scrollWheelZoom:false,zoomSnap:1,zoomAnimation:false});fit()
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,referrerPolicy:"origin",attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(mapView)
 layer=L.layerGroup().addTo(mapView);mapView.on('zoomend resize',refresh);refresh()
}).catch(()=>{loadDining=null;root.textContent='Mapa no disponible. Obriu Google Maps des de les fitxes.';root.style.height='auto'})
}
function diningCard([name,address,category,level,description,source]){
 const item=restaurantInfo[name]
 const route=ext('https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(address+', Budapest, Hungary')+'&travelmode=walking','Com arribar-hi')
 const note=item?`${diningPrice(name)}${item[1]}<br><br>`:'<br>'
 const details=({'Cirkusz':'Aneu-hi amb marge si hi ha cua.','à table!':'Una parada ràpida al barri jueu.','New York Café':'Proposta per al 26 a les 8 h. Mireu si hi ha taula per a quatre.','Frici Papa':'Comproveu si serveixen menú el dia de la visita.','Menza':'A prop d’Oktogon. Consulteu si hi ha menú el 28.','ARAZ':'De 12 a 15 h. Comproveu el val abans de sortir.','Bors GasztroBár':'Per menjar dempeus a prop de Szimpla.','Retró Lángos':'A prop de la basílica.','Parades de Vörösmarty':'El 24, fins a les 14 h.','Advent Bazilika':'Setmana de la col farcida fins al dia 25.','FIRST Craft Beer & BBQ':'Pregunteu quines cerveses locals tenen de barril.'})[name]||description
 return [card(name,address+note+details,(item?'<button data-showpin="'+diningKeys.indexOf(name)+'">Veure al mapa</button>':'')+route+map(address,'Google Maps')+(source?ref(source):''),'',level+' · '+category),category]
}
const mealSources={
 kiraly:'https://www.starbucks.hu/hu/unnepi-nyitvatartas-2026',
 coffee:'https://www.starbucks.hu/en/store-locator/1796-142667',
 nyugati:'https://www.starbucks.hu/en/store-locator/50032-272504/budapest-nyugati',
 arrival:'https://www.bud.hu/en/shopping-services/at-the-airport/restaurants/fresh-corner-2.html',
 airport:'https://www.bud.hu/vasarlas-es-szolgaltatasok/a-terminalon/repuloteri-ettermek',
 ger:'https://gerbeaud.hu/en/contact/',voro:links['Vörösmarty Classic Xmas'],basil:'https://adventbazilika.hu/en/contact',
 posner:'https://posnerbistro.hu/termek/karacsony-a-posner-bisztroban-2026-12-25-26/',
 araz:links.ARAZ,ny:'https://newyorkcafe.hu/en/contact/',
 castle:'https://budacastlebudapest.com/buda-castle-christmas-events-advent-fair/',
 ram:'https://ramazuri.com/en/contact/',renaissance:'https://renvisegrad.hu/main-page/',
 tour:links.Civitatis,ket:'https://www.ketszerecsen.hu/en',menza:'https://menzaetterem.hu/asztalfoglalas/',
 tuk:'https://tukoryetterem.hu/kapcsolat/',hung:'https://hungarikumbisztro.hu/',mazel:'https://mazeltov.hu/en/',
 bakery:'https://atable.hu/wesselenyi-utca/',returnFlight:'https://www.bud.hu/en/mediacenter/airport-news/a-holiday-guide-to-stress-free-travel-from-budapest-airport.html'}
const mealDays={
24:[
['09 h · Aeroport o barri de l’apartament',
 ['Fresh Corner · T2B','Habitual des de les 8 h','A l’entrada d’arribades, al costat de les màquines de BKK. Cafè i entrepà per emportar si és obert.','arrival','Fresh Corner Budapest Airport Terminal 2B'],
 ['Starbucks Király','Festiu · 6.30–14 h','Si preferiu arribar primer al barri, agafeu cafè i brioixeria a Erzsébet körút 53.','kiraly','Starbucks Erzsébet körút 53']],
['11.45 h · Mercats de Pest',
 ['Parades de Vörösmarty','Festiu · 10–14 h','Prioritzeu aquest mercat, que tanca primer. Pregunteu si la ració es cobra per pes.','voro','Vörösmarty tér'],
 ['Advent Bazilika','Festiu · 11–15 h','Si la compra s’allarga, aneu directes a la plaça de Sant Esteve. No apureu fins al tancament.','basil','Szent István tér']],
['18.30 h · Cuina de l’apartament',
 ['El menú que heu triat','A casa','Feu la compra abans de les 14 h. Trobareu la recepta i les quantitats per a quatre més avall.','#compra'],
 ['Sopar fred de reserva','Compra al matí','Si no trobeu el principal, compreu pa, salami, cogombrets, pogácsa i bejgli. Eviteu dependre d’una botiga oberta al vespre.','#locals-Supermercats']]],
25:[
['08.30 h · A casa si feu el tour, o 9 h a Oktogon',
 ['Esmorzar a casa','Recomanat','Cafè, fruita i una llesca de bejgli del dia abans. Deixeu gana per al bufet.'],
 ['Starbucks Oktogon','Festiu · 9–18 h','Si preferiu sortir, un cafè i un croissant abans de baixar per Andrássy fins a l’Òpera.','kiraly','Starbucks Oktogon']],
['13 h · Barri jueu',
 ['ARAZ','Festiu · Bufet de 12 a 15 h','Manteniu el dinar previst. Confirmeu el val per a quatre i l’arribada a les 13 h.','araz'],
 ['Posner Bistro','Festiu · Cuina de 12 a 22 h','Només si falla ARAZ. Carta de Nadal o menú de quatre plats a l’Up Hotel, a prop del pis. Cal consultar taula.','posner','Csengery utca 31']],
['18 h o després del vaixell · Basílica i tornada',
 ['Advent Bazilika','Festiu · Fins a les 20 h','Després de la projecció de les 17.30 h, compartiu alguna cosa si hi ha temps per arribar al moll amb 30 minuts de marge.','basil','Szent István tér'],
 ['Posner Bistro','Festiu · Cuina fins a les 22 h','Si preferiu sopar asseguts en tornar del riu, reserveu a la carta només quan sapigueu a quina hora acaba el creuer. Si s’allarga, deixeu menjar al pis.','posner','Csengery utca 31']]],
26:[
['07.30 h · Abans de pujar a Buda',
 ['New York Café','Habitual des de les 7 h','Comproveu el torn del 26 i la taula per a quatre. Si a les 8.30 h encara feu cua, passeu a l’altra opció.','ny'],
 ['Starbucks Astoria','Festiu · 8–17 h','Una parada de metro M2 des de Blaha Lujza tér, direcció Deák. Cafè i entrepà abans del bus 16.','kiraly','Starbucks Astoria']],
['13.15 h · Barri del castell',
 ['Fira de Szentháromság tér','Previsió · 12–18 h','Al costat de Maties. Si les parades serveixen menjar, trieu una salsitxa o una pasta calenta. Horari provisional. Porteu també entrepans.','castle','Szentháromság tér'],
 ['Ramazuri','Habitual · 10–22 h','Confirmeu abans que obren per Sant Esteve. Acabeu cap a les 14.45 h per ser al punt del tour a les 15.40 h.','ram']],
['19.30 h · Després del tour',
 ['Posner Bistro','Festiu · Cuina de 12 a 22 h','Si torneu cap al pis o aneu a Instant-Fogas, podeu sopar a la carta a Csengery utca 31. Reserveu si voleu assegurar taula.','posner','Csengery utca 31'],
 ['Advent Bazilika','Festiu · Tanca a les 20 h','Si el tour acaba a prop del centre i hi arribeu abans de les 19.15 h, aprofiteu les parades. Si aneu tard, torneu al barri.','basil','Szent István tér']]],
27:[
['Abans de la sortida · Segons el bo',
 ['Esmorzar a casa','Sense cues','Deixeu preparats fruita, entrepans i aigua la nit abans. Comproveu l’hora i el punt de sortida.','#excursio'],
 ['Starbucks Nyugati','Habitual · Diumenge des de les 6 h','Només si el bo indica Báthory utca i passeu per Nyugati amb prou marge. Cafè i brioixeria per emportar.','nyugati','Starbucks Nyugati tér']],
['Migdia · Parada de Civitatis',
 ['Dinar del tour o pícnic','Segons modalitat','El castell està inclòs. Mireu si el bo també cobreix el dinar. Si no, porteu entrepans i seguiu la parada del guia.','tour'],
 ['Renaissance · Visegrád','Habitual · Diumenge des de les 12 h','Només si l’autocar us deixa a la part baixa, a prop de Fő utca 11, i hi ha temps lliure per dinar. Pregunteu pel rostit del dia. No baixeu a peu des del castell.','renaissance','Renaissance Étterem Visegrád Hungary']],
['19.30 h · Òpera i Oktogon',
 ['Két Szerecsen','Festiu · 12–23.30 h','Al carrer Nagymező, prop de l’Òpera. Confirmeu fins quan serveixen sopars si l’autocar es retarda.','ket'],
 ['Menza','Habitual · Cuina fins a les 22.30 h','A Liszt Ferenc tér, de camí al pis. Trieu un plat calent i deixeu la bossa dels banys feta abans de dormir.','menza']]],
28:[
['06.45–07.15 h · De camí a l’M1',
 ['Starbucks Király','Habitual · Dilluns des de les 6.30 h','Cafè i entrepà ràpid a Erzsébet körút 53 abans de caminar cap a Oktogon.','coffee','Starbucks Erzsébet körút 53'],
 ['Esmorzar a casa','Per sortir puntuals','Pa torrat, plàtan i cafè. Sortiu amb el banyador, les xancletes, la tovallola i els documents per al Parlament.','#maleta']],
['12.30 h · A prop del Parlament',
 ['Tüköry Étterem','Habitual · Dilluns 11–23 h','A Hold utca, a uns 8 minuts a peu del Parlament. Demaneu el compte a les 13.30 h per arribar al centre de visitants a les 14 h.','tuk'],
 ['Hungarikum Bisztró','Habitual · 12–14.30 h','Requereix reserva en línia. Si teniu torn a les 12 o les 12.15 h, salteu el parc. Si sortiu tard dels banys, prioritzeu un mos ràpid.','hung']],
['20 h · Després de Szimpla Kert',
 ['Mazel Tov','Habitual · Cuina fins a les 22 h','Continueu fins a Akácfa utca 47. Reserveu taula per compartir plats al pati cobert.','mazel'],
 ['Két Szerecsen','Festiu · 12–23.30 h','Si no hi ha lloc a Mazel Tov, podeu tornar cap a l’Òpera i sopar a Nagymező utca 14.','ket']]],
29:[
['08 h · A prop del pis',
 ['Starbucks Király','Habitual · Dimarts des de les 6.30 h','A Erzsébet körút 53. Cafè per emportar si encara heu de tancar maletes.','coffee','Starbucks Erzsébet körút 53'],
 ['à table!','Habitual · Dimarts des de les 7 h','A Wesselényi utca 9. Només si ja teniu les maletes fetes i passeu pel barri jueu. Si aneu justos, esmorzeu a casa.','bakery']],
['11.15 h · SkyCourt, després del control',
 ['Frank’s Deli','Directori de l’aeroport','Busqueu un entrepà per al vol. Comproveu primer la porta i l’hora d’embarcament.','airport'],
 ['KFC · SkyCourt','Directori de l’aeroport','Opció ràpida de pollastre si preferiu dinar calent abans del vol de les 13.15 h. Si hi ha cua, prioritzeu la porta.','airport']],
['Després del vol de tornada',
 ['Sopar a destinació','Fora de Budapest','El vol surt a les 13.15 h. No cal reservar cap restaurant a Budapest al vespre.']]]}
function dayMeals(day){
 const one=([n,status,note,src,addr])=>{
 const place=places.find(p=>p[0]===n),q=addr||place?.[1]
 const actions=(q?ext('https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='+encodeURIComponent(q+(q.includes('Hungary')?'':', Budapest')),'Ruta a peu'):'')+(src?.startsWith('#')?navlink(src.slice(1),({'#compra':'Menús i compra','#excursio':'Excursió','#maleta':'Maleta'})[src]||'Supermercats'):src?ext(mealSources[src],src==='tour'?'Modalitats':src==='airport'?'Directori':'Consultar horari'):'')+(n==='ARAZ'?ticket(1):n==='New York Café'?ref(n):'')
 return `<article class="pad"><small class="${status.startsWith('Festiu')?'ok':''} tag">${status}</small><h3>${n}</h3>${place?`<span class="muted">${place[1]}</span><p>${restaurantInfo[n][1]}</p>${diningPrice(n)}`:''}<p>${note}</p>${actions?`<div class="actions">${actions}</div>`:''}</article>`}
 return `<section class="dayMeals" style="margin:22px 0 30px"><div class="row"><h2>On mengem?</h2>${navlink('locals','Mapa i preus')}</div><p class="muted">«Festiu» indica un horari especial publicat. Preus orientatius per a la proposta indicada. Confirmeu els horaris habituals i provisionals abans d’anar-hi. Les taules depenen de la disponibilitat.</p>
 ${mealDays[day].map(([time,...options],i)=>`<details name="meal-day"><summary>${['Esmorzar','Dinar','Sopar'][i]} <span style="display:block;font-weight:400">${time}</span><span class="muted">${options.map(o=>o[0]).join(' · ')}</span></summary>${grid(options.map(one),'two')}</details>`).join('')}</section>`}

const returnTrip=days[5][3][1]
returnTrip[0]='09:15'
returnTrip[2]='Sortiu a les 9.15 h si agafeu el bus 100E a Deák Ferenc tér o a les 9.45 h si aneu en taxi. Arribeu a les 10.45 h, dues hores i mitja abans del vol. '+ext(mealSources.returnFlight,'Recomanació de l’aeroport')
// Opcions de Nadal. Afegim els avisos al final per conservar les marques locals.
Object.assign(links,{
 'Civitatis · Budapest':'https://www.civitatis.com/es/budapest/free-tour-budapest/',
 'Reservar a GuruWalk':'https://www.guruwalk.com/es/walks/46716-free-free-tour-por-la-herencia-judia-con-guias-locales',
 'Civitatis · Barri jueu':'https://www.civitatis.com/es/budapest/tour-barrio-judio/',
 'Posner Bistro':mealSources.posner,'Két Szerecsen':mealSources.ket,'Tüköry':mealSources.tuk
})
const generalTour='Civitatis · Budapest', jewishTour='Reservar a GuruWalk'
const optionalStop=(time,name,desc,buttons)=>[time,name,desc+'<div class="actions">'+buttons+'</div>',null,null,'Opcional']
const [eve,xmas,buda,bend,baths,flight]=days.map(d=>d[3])
const tour24='Si heu fet la compra i teniu energia, comproveu quatre places en castellà per a les 15.30 h. Reserveu 2 h 30 min per visitar Pest, amb el Parlament per fora i final a la Gran Sinagoga cap a les 18 h. Consulteu el punt de trobada del bo i arribeu-hi 15 minuts abans. Si el feu, salteu el descans de les 16 h i trieu un sopar senzill.'
const tour25='Top Budapest Tours · En castellà · 10.30–12.30 h. Reserveu per a quatre adults. Sigueu a les 10.15 h a la plaça Madách, al costat de l’estàtua de Sissi. Busqueu el paraigua blau. Aviseu el guia que dineu a ARAZ a les 13 h. Des de l’última parada prevista, el memorial de Raoul Wallenberg, compteu uns 10–15 minuts a peu fins al restaurant.'
const tourPending=' · Torn per confirmar'
reminders[2][2]=reminders[2][2].replace('Sortida a les 11.30 h per arribar bé al Parlament.','Sortiu a les 10.45 h per visitar el parc o a les 11.30 h si aneu directes a dinar.')
reminders[3][1]='New York Café · 7.30 h'
reminders.push([24,'Free tour de Budapest · 15.30 h',tour24,'Opcional'+tourPending,generalTour],
 [25,'Barri jueu · GuruWalk · 10.30 h',tour25,'Opcional',jewishTour],
 [26,'Sopar a Posner Bistro','Consulteu taula per a quatre a les 19.30 h.','Opcional','Posner Bistro'],
 [27,'Sopar a Két Szerecsen','Abans de reservar, mireu l’hora de tornada de l’excursió.','Opcional','Két Szerecsen'],
 [28,'Dinar a Tüköry','Demaneu taula a les 12.30 h i el compte a les 13.30 h.','Opcional','Tüköry'])
eve[2][2]+=' Compartiu un lángos amb formatge i crema agra, salsitxa amb mostassa i un kürtőskalács de canyella amb vi calent.'
eve[3][2]='El mercat tanca a les 15 h. Si feu el tour, aneu directes al punt del bo. Si descanseu, podeu acostar-vos al pont de les Cadenes abans de tornar.'
eve.splice(-2,0,optionalStop('15:30','Free tour de Budapest'+tourPending,tour24,ref(generalTour)))
eve.at(-2)[1]='Alternativa sense tour · Descans al pis'
xmas[0][1]='Alternativa sense tour · Passeig per Pest'
xmas.unshift(optionalStop('10:30','Free tour del barri jueu · GuruWalk',tour25,ref(jewishTour)+map('Sissi Statue, Madách Imre tér','Punt de trobada')))
xmas.splice(3,1,['15:15','Pausa al pis','Descanseu després del bufet i comproveu el moll del creuer.'],['16:30','Andrássy i l’Òpera','Baixeu des d’Oktogon fins a l’Òpera i continueu a peu cap a la Basílica.','Magyar Állami Operaház'])
const pubLinks=ref('Festa de Nadal')+map('Instant-Fogas','Instant-Fogas')+ref('Szimpla')+map('Szimpla Kert','Szimpla Kert')+navlink('bars','Ruin pubs i cerveses')
xmas.push(['20:30','Sopar lleuger després del creuer','Adapteu l’hora al desembarcament. Si teniu gana, Posner serveix fins a les 22 h. També podeu picar alguna cosa al pis.'],
 optionalStop('21:30','Ruin pubs · Nit de Nadal a Instant-Fogas','Després del vaixell i de sopar, aneu a <b>Instant-Fogas</b> (Akácfa utca 49–51). La festa de Nadal del 25 té entrada gratuïta. Consulteu el programa abans de sortir. Si preferiu una cervesa entre mobles antics, proveu <b>Szimpla Kert</b> (Kazinczy utca 14) si confirma l’horari festiu. Si hi ha cua, el 28 hi tornem més d’hora.',pubLinks))
buda[0][0]='07:30'
buda[0][2]='Cafè i pastís a Erzsébet körút 9–11. Confirmeu l’horari festiu. Si a les 8.30 h encara feu cua, esmorzeu ràpid i agafeu l’M2 a Blaha Lujza tér cap a les 9 h.'
buda[1][2]='Pugeu a peu des de Batthyány tér. Per evitar la pujada, salteu el mirador del riu i agafeu el bus 16 des de Deák fins a Szentháromság tér.'
buda.splice(1,0,['09:30','Batthyány tér','Baixeu de l’M2 i acosteu-vos a la riba per fotografiar el Parlament de cara.','Batthyány tér'])
buda.splice(4,0,['11:30','Carrerons de Buda','Passegeu per Úri utca i Tóth Árpád sétány abans de continuar cap al palau.','Tóth Árpád sétány'])
buda.splice(-2,0,['14:30','Baixada cap al pont de les Cadenes','Aneu directes al punt del bo si el trajecte és llarg.','Széchenyi Lánchíd'])
buda.splice(-1,1,['18:30','Llums del centre i sopar','Passegeu per Fashion Street si acabeu a prop de Váci utca. Cap a les 19.30 h, sopar a Posner Bistro.','Posner Bistro'],
 optionalStop('21:00','Ruin pubs · Una cervesa abans de l’excursió','Si ahir no hi vau anar, Instant-Fogas té entrada gratuïta fins a les 23 h el 26 i després costa 2.000 Ft per persona. També podeu triar Szimpla Kert si és obert. Feu una visita curta, que demà toca matinar.',pubLinks))
buda[0][2]+='<p><b>Alternativa si va fallar el tour del 25.</b> Si hi ha torn que acabi abans de les 11.45 h, substituïu el matí de Buda pel tour jueu. Des de Deák, bus 16 al Bastió, dinar ràpid i baixada cap al punt de trobada de les 15.40 h.</p>'+ref('Civitatis · Barri jueu')
bend[3][2]+=' Si les botigues són obertes, busqueu massapà, ornaments nadalencs i ceràmica pintada.'
bend.push(['19:30','Sopar prop de l’Òpera','Két Szerecsen o Menza segons l’hora de tornada.','Két Szerecsen'])
baths.splice(1,1,['10:45','Sortida dels banys','Si us quedeu fins a les 11.30 h, salteu el parc i aneu directes a dinar.'],
 ['11:00','Castell de Vajdahunyad','Passejada exterior pel parc de Városliget.','Vajdahunyad vára'],
 ['11:20','Pista de gel','Mireu la pista des del pont, sense entrar a patinar.','Városligeti Műjégpálya'],
 ['11:35','Plaça dels Herois','A les 11.50 h agafeu l’M1 a Hősök tere i canvieu a l’M2 a Deák fins a Kossuth Lajos tér.','Hősök tere'],
 ['12:30','Dinar a Tüköry','Demaneu el compte a les 13.30 h. Si aneu tard, feu un mos ràpid.','Tüköry Étterem'])
baths.splice(-2,0,['16:15','Tramvia 2 al costat del riu','Des del memorial, torneu a Kossuth Lajos tér o seguiu a peu fins a Széchenyi István tér. Baixeu a Vigadó tér per anar al mercat.','Vigadó tér'])
baths.push(['20:00','Sopar a Mazel Tov','Compartiu hummus, falàfel i pa de pita. Reserveu per a quatre.','Mazel Tov'],
 optionalStop('21:30','Última copa','Si encara teniu energia, Instant-Fogas és al mateix carrer. Comproveu el programa del dia.',map('Instant-Fogas')))
flight[0][0]='07:30'
flight[0][2]='Acabeu les maletes. A les 8 h, esmorzar al barri o a casa. Per als quatre amb maletes, prioritzaria el taxi.'

function render(){
stopDining()
if(dialog.open)dialog.close()
let [p,arg]=location.hash.slice(1).split('-');try{arg=decodeURIComponent(arg)}catch{arg=""}if(!Object.hasOwn(pages,p)&&!['mercats','compra','entrades','fonts'].includes(p))p='inici'
$('nav').innerHTML=navBP(p)
let body=''
if(p==='maleta')body=packing(arg)
if(p==='avisos')body=alerts()+'<div class="box"><h3>Ja reservat</h3>Misterios y leyendas el 26 a les 16 h, excursió amb castell el 27 i Parlament el 28 a les 14.30 h. Reviseu només els punts de trobada i l’hora de sortida del 27.<div class="actions">'+navlink('entrades','Consultar reserves')+'</div></div>'
if(p==='bars')body=bars()
if(p==='cosmetics')body=beauty()
if(p==='tapes')body=snacks()
if(p==='excursio')body=excursion()
if(p==='inici')body=home().replace('href="#locals">On menjar','href="#locals">Mapa de restaurants')
if(p==='mercats')body=markets()
if(p==='compra')body=shopping()
if(p==='agenda'){
 const day=[24,25,26,27,28,29].includes(+arg)?+arg:24
 body=agenda(day).replace('<div class="plan">',()=>dayMeals(day)+'<div class="plan">')
}
if(p==='plats')body=title('A taula a Hongria')+'<a class="textlink" href="#compra">Cuinem per a quatre →</a><div class="filters"></div>'
if(p==='locals')body=title('On menjar i comprar')+diningMap()+'<div class="filters"></div>'
if(p==='regals')body=title('Un trosset d’Hongria')+'<p>Marqueu els records comprats en aquest dispositiu. Mireu les botigues de Szentendre el 27 i acabeu les compres el 28 a Vörösmarty.</p>'+grid([['Del rebost',8,0,8],['Artesania',11,8,12]].map(([t,i,a,b])=>`<article>${photo(i)}<div class="pad"><h3>${t}</h3>${gifts.slice(a,b).map(([n,d],j)=>check('gift'+(a+j),'<b>'+n+'</b><br>'+d)).join('')}</div></article>`),'two')+'<div class="actions">'+map('Nagy Vásárcsarnok','Mercat Central')+map('Vörösmarty tér','Mercat de Nadal')+'</div>'
if(p==='transport')body=transit()
if(p==='videos')body=title('Budapest en vídeo')+'<p>Obriu cada vídeo sencer o aneu directament a una parada. Per als horaris de 2026 feu servir les fonts oficials.</p>'+grid(videos.map(([id,n,d,parts],i)=>{let url='https://www.youtube.com/watch?v='+id;return card(n,d,ext(url,'▶ YouTube')+parts.filter(([s])=>s).map(([s,t])=>ext(url+'&t='+s+'s',t)).join(''),photo([17,16,14,13,12][i]),['05:50','1:59:45','18:43','59:12','00:32'][i])}),'two')
if(p==='entrades')body=title('Les entrades')+'<p>Cerqueu la confirmació a Gmail o obriu el web de cada servei. La guia no desa entrades.</p>'+grid(tickets.map(([n,q,k,d],i)=>card(n,d,ticket(i)+ref(k),'',[24,25,25,26,27,28,28,29][i]+' des.')),'two')
if(p==='fonts')body=title('Fonts i fotografies')+'<p>Consulta del 15 de desembre de 2026. Els horaris poden canviar. Per a les reserves preval el comprovant de l’operador.</p><div class="actions">'+Object.keys(links).map(ref).join('')+'</div><h3>Wikimedia Commons</h3><p>Il·lustració de portada generada amb IA. Fotografies redimensionades i comprimides, amb les llicències indicades.</p>'+Object.entries(credits).map(([i,[u,a,l]])=>`<p>${ext(u,'Foto '+i+' · '+a)} · ${l.startsWith('CC')?ext('https://creativecommons.org/licenses/'+l.split(' ')[1].toLowerCase()+'/'+l.split(' ')[2]+'/'+(l.endsWith(' hu')?'hu/':''),l):l}</p>`).join('')
if(p==='regals')body=body.replace('<div class="grid','<a class="btn dark" href="#cosmetics">Cosmètica hongaresa →</a><div class="grid')
if(p==='plats'||p==='locals')body=body.replace('<div class="filters">','<div class="actions">'+navlink('tapes')+navlink('bars')+'</div><div class="filters">')
if(p==='entrades')body=pending()+body
main.innerHTML=p==='inici'?body:'<div class="wrap section">'+body+'</div>'
if(p==='maleta')updateBags()
if(p==='locals')filter(places.map(diningCard),['Tots','Esmorzar','Dinar','Sopar','Berenar','Menú','Ràpid','Dempeus','Nadal','Bars','Supermercats'],arg)
if(p==='locals')initDining()
if(p==='plats')filter(food.map(([i,n,d,c])=>[card(n,d,'',photo(i,n),c),c]),['Tots','Salat','Dolç'])
if(p==='transport'){let el=$('#rides');el.oninput=()=>{let n=el.valueAsNumber;$('output').textContent=el.validity.valid&&Number.isInteger(n)?`Per a quatre, ${(n*2000).toLocaleString('ca')} Ft en senzills o 11.000 Ft en abonaments de 24 h. ${n>=6?'Guanya l’abonament.':'Guanyen els senzills.'}`:'Indiqueu entre 0 i 60 viatges.'};el.oninput()}
$('nav .active')?.scrollIntoView({block:'nearest',inline:'nearest'});window.scrollTo(0,0)}
window.onhashchange=render
render()
document.addEventListener('click',e=>{let b=e.target.closest('[data-t]');if(!b)return
let i=Number(b.dataset.t),[n,q,k,d]=tickets[i]
let panel=$('dialog section')
panel.innerHTML=`<small>Informació de la reserva</small><h3>${n}</h3><p>${d}</p><div class="actions">${ext('https://mail.google.com/mail/u/0/#search/'+encodeURIComponent(q),'Cercar a Gmail')}${ref(k)}</div>`
dialog.showModal()
})
