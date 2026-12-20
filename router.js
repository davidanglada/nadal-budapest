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
const diningKeys=Object.keys(restaurantInfo)
function diningMap(){return `<div class="row"><small id="pins">15 llocs · Budapest</small><button id="allPins">Veure tots els punts</button></div>
<p>Toqueu un punt per veure què demanar i com arribar-hi a peu. Preus orientatius per persona en florins. Als bars, per consumició.</p>
<style>#dmap{height:clamp(355px,53vh,540px);margin:14px 0;isolation:isolate;border-radius:17px;background:#e6eee6}#dmap .leaflet-popup-content{font-size:14px;line-height:1.45}#dmap .leaflet-popup-content a{color:#175546;text-decoration:underline}#dmap .leaflet-popup-close-button{padding:0}#dmap .leaflet-control a{color:#153d3c}.dPin{font:700 13px/25px system-ui;color:white;border:2px solid white;text-align:center;border-radius:50%;box-shadow:0 2px 6px #0005}.dPin:focus{outline:3px solid black}.dPin:hover{filter:brightness(1.3)}</style>
<div id="dmap" aria-label="Mapa de restaurants de Budapest"><p style="padding:20px">Carregant el mapa… Les fitxes i les rutes a Google Maps són a sota.</p></div>
<div class="actions" id="prices">${['Tots els preus','€ Econòmic','€€ Mitjà','€€€ Especial'].map((t,i)=>`<button data-price="${i}" aria-pressed="${!i}" class="${i?'':'active'}">${t}</button>`).join('')}</div>
<p class="muted">Els imports són estimacions per al plat o la combinació suggerida. Confirmeu la carta, el servei i l’horari festiu. Els supermercats només apareixen a la llista.</p>`}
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
$('#pins').textContent=active.length+' de 15 punts'
$('#allPins').textContent=active.length===15?'Recentrar':'Mostrar els 15'
if(!mapView)return
layer.clearLayers();markers={}
const occupied=[]
for(const i of active){
 const n=diningKeys[i],[,a,,cost]=places.find(p=>p[0]===n),[value,dish]=restaurantInfo[n]
 const pos=mapView.latLngToLayerPoint(geo[i]),point=pos.clone()
 let tries=0
 while(occupied.some(v=>v.distanceTo(point)<33)&&tries++<18){
  const angle=tries*2.4,r=32*Math.ceil(tries/8)
  point.x=pos.x+Math.round(Math.cos(angle)*r);point.y=pos.y+Math.round(Math.sin(angle)*r)
 }
 occupied.push(point)
 const xy=mapView.layerPointToLatLng(point)
 if(tries)L.polyline([geo[i],xy],{color:'#163c3b',weight:2,interactive:false}).addTo(layer)
 const color=['','#12705b','#a74526','#633b74'][cost.length]
 const icon=L.divIcon({className:'',iconSize:[29,29],html:`<div class="dPin" style="background:${color}">${cost}</div>`})
 markers[i]=L.marker(xy,{icon,title:n+' · '+cost,alt:n}).addTo(layer).bindPopup(`<b>${n} · ${cost}</b><br>${a}<br><b>${value} Ft</b><br>${dish}<br>${ext('https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='+encodeURIComponent(a+', Budapest, Hungary'),'Ruta a Google Maps')}`,{maxWidth:215,offset:[0,-10]})
}
}
const obs=new MutationObserver(refresh);obs.observe(results,{childList:true})
stopDining=()=>{obs.disconnect();mapView?.remove();stopDining=()=>{}}
$('#prices').onclick=e=>{if(!e.target.dataset.price)return;price=+e.target.dataset.price;document.querySelectorAll('[data-price]').forEach((b,j)=>{b.classList.toggle('active',price===j);b.setAttribute('aria-pressed',String(price===j))});refresh()}
const fit=()=>mapView?.fitBounds(geo,{padding:[36,48],maxZoom:16})
$('#allPins').onclick=()=>{$('[data-price="0"]').click();$('input[type=search]').value='';$('[data-filter="0"]').click();fit()}
results.onclick=e=>{const btn=e.target.closest('[data-showpin]');if(!btn)return;root.scrollIntoView({block:'center'});if(mapView){let i=+btn.dataset.showpin;mapView.setView(geo[i],17,{animate:false});markers[i]?.openPopup()}}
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
 const note=item?`<br><br><b style="color:#a3392c">${item[0]} Ft per ${category==='Bars'?'consumició':'persona'}</b><br>${item[1]}<br><br>`:'<br>'
 const details=({'Cirkusz':'Aneu-hi amb marge si hi ha cua.','à table!':'Una parada ràpida al barri jueu.','New York Café':'Proposta per al 26 a les 8 h. Mireu si hi ha taula per a quatre.','Frici Papa':'Comproveu si serveixen menú el dia de la visita.','Menza':'A prop d’Oktogon. Consulteu si hi ha menú el 28.','ARAZ':'De 12 a 15 h. Comproveu el val abans de sortir.','Bors GasztroBár':'Per menjar dempeus a prop de Szimpla.','Retró Lángos':'A prop de la basílica.','Parades de Vörösmarty':'El 24, fins a les 14 h.','Advent Bazilika':'Setmana de la col farcida fins al dia 25.','FIRST Craft Beer & BBQ':'Pregunteu quines cerveses locals tenen de barril.'})[name]||description
 return [card(name,address+note+details,(item?'<button data-showpin="'+diningKeys.indexOf(name)+'">Veure al mapa</button>':'')+route+map(address,'Google Maps')+(source?ref(source):''),'',level+' · '+category),category]
}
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
if(p==='agenda')body=agenda([24,25,26,27,28,29].includes(+arg)?+arg:24)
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
if(p==='locals')filter(places.map(diningCard),['Tots','Esmorzar','Dinar','Sopar','Menú','Ràpid','Dempeus','Nadal','Bars','Supermercats'],arg)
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
