function render(){
if(dialog.open)dialog.close()
let [p,arg]=location.hash.slice(1).split('-');try{arg=decodeURIComponent(arg)}catch{arg=""}if(!Object.hasOwn(pages,p)&&!['mercats','compra','entrades','fonts'].includes(p))p='inici'
$('nav').innerHTML=Object.entries(pages).map(([k,t])=>`<a href="#${k}" class="${p===k?'active':''}">${t}</a>`).join('')
let body=''
if(p==='inici')body=home()
if(p==='mercats')body=markets()
if(p==='compra')body=shopping()
if(p==='agenda')body=agenda([24,25,26,27,28,29].includes(+arg)?+arg:24)
if(p==='plats')body=title('A taula a Hongria')+'<a class="textlink" href="#compra">Cuinem per a quatre →</a><div class="filters"></div>'
if(p==='locals')body=title('On menjar i comprar')+'<p>€ econòmic · €€ mitjà · €€€ ocasió especial. Els preus són orientatius. Del 24 al 26, confirmeu cada obertura abans d’anar-hi. Els bars també poden canviar d’horari.</p><div class="filters"></div>'
if(p==='regals')body=title('Un trosset d’Hongria')+'<p>Marqueu els records comprats en aquest dispositiu. Mireu les botigues de Szentendre el 27 i acabeu les compres el 28 a Vörösmarty.</p>'+grid([['Del rebost',8,0,8],['Artesania',11,8,12]].map(([t,i,a,b])=>`<article>${photo(i)}<div class="pad"><h3>${t}</h3>${gifts.slice(a,b).map(([n,d],j)=>check('gift'+(a+j),'<b>'+n+'</b><br>'+d)).join('')}</div></article>`),'two')+'<div class="actions">'+map('Nagy Vásárcsarnok','Mercat Central')+map('Vörösmarty tér','Mercat de Nadal')+'</div>'
if(p==='transport')body=transit()
if(p==='videos')body=title('Budapest en vídeo')+'<p>Obriu cada vídeo sencer o aneu directament a una parada. Per als horaris de 2026 feu servir les fonts oficials.</p>'+grid(videos.map(([id,n,d,parts],i)=>{let url='https://www.youtube.com/watch?v='+id;return card(n,d,ext(url,'▶ YouTube')+parts.filter(([s])=>s).map(([s,t])=>ext(url+'&t='+s+'s',t)).join(''),photo([17,16,14,13,12][i]),['05:50','1:59:45','18:43','59:12','00:32'][i])}),'two')
if(p==='entrades')body=title('Les entrades')+'<p>Els botons permeten cercar el correu o afegir els vostres arxius en aquest navegador. No hi ha comprovants publicats. Conserveu sempre els originals.</p>'+grid(tickets.map(([n,q,k,d],i)=>card(n,d,ticket(i)+ref(k),'',[24,25,25,26,27,28,28,29][i]+' des.')),'two')
if(p==='fonts')body=title('Fonts i fotografies')+'<p>Consulta del 15 de desembre de 2026. Els horaris poden canviar. Per a les reserves preval el comprovant de l’operador.</p><div class="actions">'+Object.keys(links).map(ref).join('')+'</div><h3>Wikimedia Commons</h3><p>Il·lustració de portada generada amb IA. Fotografies redimensionades i comprimides, amb les llicències indicades.</p>'+Object.entries(credits).map(([i,[u,a,l]])=>`<p>${ext(u,'Foto '+i+' · '+a)} · ${l.startsWith('CC')?ext('https://creativecommons.org/licenses/'+l.split(' ')[1].toLowerCase()+'/'+l.split(' ')[2]+'/',l):l}</p>`).join('')
main.innerHTML=p==='inici'?body:'<div class="wrap section">'+body+'</div>'
if(p==='locals')filter(places.map(([n,a,c,cost,d,k])=>[card(n,a+'<br>'+d,map(a)+(k?ref(k):''),'',cost+' · '+c),c]),['Tots','Esmorzar','Dinar','Sopar','Menú','Ràpid','Dempeus','Nadal','Bars','Supermercats'],arg)
if(p==='plats')filter(food.map(([i,n,d,c])=>[card(n,d,'',photo(i,n),c),c]),['Tots','Salat','Dolç'])
if(p==='transport'){let el=$('#rides');el.oninput=()=>{let n=el.valueAsNumber;$('output').textContent=el.validity.valid&&Number.isInteger(n)?`Per a quatre, ${(n*2000).toLocaleString('ca')} Ft en senzills o 11.000 Ft en abonaments de 24 h. ${n>=6?'Guanya l’abonament.':'Guanyen els senzills.'}`:'Indiqueu entre 0 i 60 viatges.'};el.oninput()}
$('nav .active')?.scrollIntoView({block:'nearest',inline:'nearest'});window.scrollTo(0,0)}
window.onhashchange=render
render()
let urls=[]
dialog.onclose=()=>{urls.forEach(s=>URL.revokeObjectURL(s));urls=[]}
function storage(i,files){return new Promise((ok,fail)=>{let request=indexedDB.open('nadal-budapest-2026',1)
request.onupgradeneeded=()=>request.result.createObjectStore('docs')
request.onerror=fail
request.onsuccess=()=>{let db=request.result,tx=db.transaction('docs',files?'readwrite':'readonly'),store=tx.objectStore('docs'),result=files?store.put(files,i):store.get(i)
tx.oncomplete=()=>{ok(files||result.result||[]);db.close()};tx.onabort=fail}})}
document.addEventListener('click',async e=>{let b=e.target.closest('[data-t]');if(!b)return
let i=Number(b.dataset.t),[n,q,k,d]=tickets[i]
let panel=$('dialog section')
panel.innerHTML=`<small>Documents del viatge</small><h3>${n}</h3><p>${d}</p><div class="actions">${ext('https://mail.google.com/mail/u/0/#search/'+encodeURIComponent(q),'Cercar a Gmail')}${ref(k)}</div><hr><b>En aquest dispositiu</b><p class="muted">Afegiu PDF o fotos només en un navegador de confiança. Es desen localment, sense sincronitzar. Si esborreu les dades del navegador es perdran.</p><div id="docs"></div><label>Afegir entrades<input type="file" accept="image/png,image/jpeg,application/pdf" multiple></label><p role="status"></p>`
dialog.showModal()
let list=$('#docs'),input=$('dialog input'),status=$('dialog [role=status]'),files=[]
function show(){list.replaceChildren();if(!files.length)list.textContent='Encara no hi ha cap arxiu.'
files.forEach((f,j)=>{let row=document.createElement('p'),a=document.createElement('a'),del=document.createElement('button');a.href=URL.createObjectURL(f);urls.push(a.href);a.target='_blank';a.rel='noopener';a.textContent='Obrir · '+f.name;a.style.overflowWrap='anywhere';del.textContent='Treure';del.onclick=()=>save(files.filter((_,idx)=>j!==idx));row.append(a,' ',del);list.append(row)})}
function error(){status.textContent='No s’ha pogut accedir a la memòria local. Proveu un altre navegador o obriu el correu.'}
async function save(next){try{files=await storage(i,next);show();status.textContent='Canvis desats.'}catch{error()}}
input.onchange=()=>{let added=Array.from(input.files);input.value='';if(added.some(f=>!['image/png','image/jpeg','application/pdf'].includes(f.type)))return status.textContent='Trieu un PDF, PNG o JPEG.';save(files.concat(added))}
try{files=await storage(i);show()}catch{error();input.disabled=true}})

