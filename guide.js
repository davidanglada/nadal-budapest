Object.assign(links,{
'New York Café':'https://newyorkcafe.hu/en/table-reservation/',
'Carta del cafè':'https://newyorkcafe.hu/en/cafe-menu/',
'Horaris del creuer':'https://legenda.hu/en/timetable',
'Entrades dels banys':'https://tickets.szechenyibath.hu/',
'Horari dels banys':'https://www.szechenyibath.hu/opening-hours',
'Maties':'https://matyas-templom.hu/jegyvasarlas/',
'Szimpla':'https://szimpla.hu/',
'Festa de Nadal':'https://instant-fogas.com/fbcustomevents/%F0%9F%8E%84anyatlanok-unnepe-%E2%9C%98-az-instant-fogas-karacsonyi-fesztivalja%F0%9F%8E%84/',
'Mazel Tov':'https://mazeltov.hu/en/',
'Dreher':'https://www.dreherzrt.hu/markaink_oldal/dreher-markak/',
'FIRST':'https://shop.firstcraftbeer.com/en/aboutus',
'Helia-D':'https://helia-d.hu/collections/markaink/products/helia-d-classic-hidratalo-krem-normal-borre',
'Omorovicza':'https://www.omorovicza.com/pages/budapest-institute',
'Szentendre':'https://szentendre.hu/hirek/kultura/varoskartya-elfogadohelyek-edesszentendre'
})
Object.assign(pages,{avisos:'Avisos',excursio:'Excursió',bars:'Ruin pubs i cervesa',tapes:'Per picar',cosmetics:'Cosmètica'})
const navlink=(key,label)=>`<a href="#${key}">${label||pages[key]} →</a>`
function navBP(p){
const tab=(k,t)=>`<a href="#${k}" class="${p===k?'active':''}">${t}</a>`
return ['inici','agenda','avisos','excursio'].map(k=>tab(k,pages[k])).join('')+`<details class="more"><summary>Més ▾</summary><div>${['plats','tapes','locals','bars','regals','cosmetics','transport','videos','mercats','compra'].map(k=>tab(k,pages[k]||({mercats:'Mercats',compra:'Compra del 24'})[k])).join('')}</div></details>`}
document.addEventListener('click',e=>{const m=$('.more');if(m&&(!m.contains(e.target)||e.target.closest('a')))m.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.more')?.open){$('.more').open=false;$('.more summary').focus()}})
const reminders=[
[25,'ARAZ · Dinar de Nadal','Comproveu el pagament i el val del programa per a quatre. Confirmeu si podeu arribar a les 13 h. El bufet comença a les 12 h. No repetiu la compra si ja teniu el val.','Verificar','ARAZ',1],
[25,'Creuer de nit','Busqueu primer la confirmació. Si encara falta, reserveu quatre places després de les projeccions, idealment cap a les 19 h. Reviseu l’hora i el número de moll. Legenda és una opció.','Prioritari','Horaris del creuer',2],
[28,'Széchenyi · Matí','Comproveu si ja teniu quatre QR. Si falten, trieu una entrada de matí o de dia complet. En temporada alta obren a les 8 h. Sortida a les 11.30 h per arribar bé al Parlament.','Prioritari','Entrades dels banys',5],
[26,'New York Café · 08 h','Mireu si hi ha taula per a quatre a la cafeteria el 26. Seleccioneu New York Café, no el restaurant White Salon. Si no hi ha lloc en línia, s’atenen visites per ordre d’arribada segons disponibilitat.','Recomanat','New York Café'],
[26,'Església de Maties','Si voleu entrar, comproveu si el 26 hi ha visita turística disponible a les 10.45 h. Si coincideix amb un ofici, manteniu la passejada exterior.','Opcional','Maties'],
[28,'Sopar a Mazel Tov','Si voleu seure tots quatre després de Szimpla, mireu taula a les 20 h. També podeu sopar més informalment a Dob utca.','Opcional','Mazel Tov']]
const done=i=>!!get('rem'+i)
function alerts(day){
let entries=reminders.map(([d,n,t,k,link,id],i)=>day&&day!==d?'':card(n,t,ref(link)+(id!=null?ticket(id):'')+(day?'':navlink('agenda-'+d,'Dia '+d))+check('rem'+i,'Revisat'),'',d+' des. · '+k)).filter(Boolean)
if(!entries.length)return ''
return `<div class="section notice"><small>Abans de sortir</small><h2>${day?'Avisos del dia':'Què falta reservar?'}</h2><p>Comproveu els correus abans de comprar. Marcar «Revisat» només actualitza aquest navegador. No fa cap reserva ni envia notificacions.</p>${grid(entries,'two')}</div>`}
function pending(){let a=reminders.filter((r,i)=>!done(i)&&r[3]!=='Opcional');return `<div class="box row"><div><small>Reserves · ${a.length} per revisar</small><h3>${a.length?a.map(r=>r[1].split(' · ')[0]).join(' · '):'Revisió completada'}</h3></div><a class="btn dark" href="#avisos">Veure avisos →</a></div>`}
function explore(){return `<div class="wrap">${pending()}<div class="actions">${['excursio','bars','tapes','cosmetics','plats','locals','regals','transport'].map(k=>navlink(k)).join('')}</div></div>`}
function excursion(){return title('El revolt del Danubi','Diumenge 27 · Civitatis · Reservat')+`<p>De la cúpula d’Esztergom al mirador del castell i els carrerons de Szentendre. Compteu amb 8 h 30 min a 9 h 30 min. L’ordre pot variar segons el guia.</p><div class="actions">${ticket(4)}${ref('Civitatis')}${navlink('agenda-27','Agenda del 27')}</div>
<div class="box"><h3>Abans de pujar a l’autocar</h3>La fitxa general indica Báthory utca 19, però avisa que el punt pot canviar. Feu servir el del bo i arribeu-hi 15 minuts abans. La visita al castell està inclosa en la vostra modalitat. El dinar depèn de l’opció contractada. A l’hivern, compteu amb la tornada per carretera tret que el guia digui el contrari.</div>
${grid([card('Esztergom','Des de l’esplanada de la basílica busqueu el pont Mária Valéria. A l’altra riba hi ha Štúrovo, a Eslovàquia. Si hi ha missa, aprofiteu el temps al mirador.',map('Esztergomi Bazilika Hungary'),photo(32,'Basílica d’Esztergom'),'01 · La frontera'),
card('Visegrád','A la ciutadella, busqueu primer la terrassa que mira cap al meandre. Des d’aquí s’entén el nom de l’excursió. Reserveu uns minuts per tornar a baixar les escales de pedra.',map('Visegrádi Fellegvár Hungary'),photo(33,'Ciutadella de Visegrád'),'02 · Castell inclòs'),
card('Szentendre','Si teniu poc temps, passegeu per Fő tér i baixeu pel carrer Dumtsa Jenő. Al número 9 hi ha la casa de massapà Szamos. Si sobra temps, torneu pel passeig del riu.',map('Fő tér Szentendre Hungary')+map('Szamos Marcipán Szentendre Hungary','Massapà')+ref('Szentendre'),photo(15,'Vistes de Szentendre'),'03 · Artesania')])}
<div class="box"><h3>La nit abans</h3>${['Hora i lloc del bo comprovats','Document d’identitat i bo descarregat al mòbil','Dinar comprovat, entrepans i aigua si cal','Guants, calçat amb adherència i bateria externa'].map((t,i)=>check('tour'+i,t)).join('')}</div>`}
function bars(){return title('Ruin pubs i cervesa','Barri jueu · Districte VII')+`<p>Els romkocsmák van aprofitar edificis en desús i patis interiors. Per a quatre, faria Szimpla el 28 a les 18.30 h i soparia a Mazel Tov cap a les 20 h. Si preferiu tastar cervesa artesana, acabeu a FIRST.</p>
${grid([card('Szimpla Kert','Kazinczy utca 14. Exploreu el pati, el cotxe reconvertit i les sales amb mobles recuperats. Arribeu d’hora per poder parlar. Confirmeu l’horari festiu el mateix dia.',map('Szimpla Kert')+ref('Szimpla'),photo(24,'Trabant a Szimpla Kert'),'28 des. · Primera copa'),
card('Instant-Fogas','Akácfa utca 49–51. Per ballar. La festa anunciada del 24 i el 25 té entrada gratuïta. El 26 és gratuïta fins a les 23 h i costa 2.000 Ft després. La vigília de l’excursió, millor una visita curta.',map('Instant Fogas')+ref('Festa de Nadal'),'','24–26 des. · Festa'),
card('Mazel Tov','Akácfa utca 47. Restaurant de pati amb llums i vegetació. Bona opció per compartir hummus, pita i plats calents asseguts després del bar.',map('Mazel Tov')+ref('Mazel Tov'),'','28 des. · Sopar')])}
<div class="section"><h2>Quina cervesa demanem?</h2>${grid([card('Dreher Gold','Una lager rossa de gust net. Acompanyeu-la amb pogácsa de formatge. Si preferiu una cervesa fosca amb notes de malt torrat, busqueu Dreher Bak.',ref('Dreher'),photo(35,'Publicitat històrica de cervesa'),'Clàssiques hongareses'),
card('Dreher Meggy','Lager amb cirera àcida, de gust més afruitat. Meggy és la paraula que també trobareu als pastissos de cirera.',ref('Dreher'),'','Afruitada'),
card('FIRST Craft Beer & BBQ','Dob utca 3. Pregunteu quines cerveses locals tenen de barril. Demaneu una IPA si us agrada el llúpol o una lager per començar.',map('FIRST Craft Beer BBQ Dob utca 3')+ref('FIRST'),'','Artesana de Budapest')])}</div>
<div class="box"><h3>Per demanar a la barra</h3>Egy kis csapolt sört kérek! · Una cervesa petita de barril, si us plau.<br>Világos · Rossa &nbsp; / &nbsp; Barna · Fosca &nbsp; / &nbsp; Alkoholmentes · Sense alcohol<div class="actions">${navlink('tapes')}${navlink('agenda-28','Veure el dia 28')}</div></div>`}
function snacks(){return title('Per picar','Entrants · Előételek')+`<p>Per a quatre, demaneu una ració de crema de formatge amb pa, uns quants pogácsa i una taula freda. Si després ve el gulash, amb això ja fareu.</p>${grid([
card('Pogácsa','Panets salats petits, sovint de pasta amb capes. Sajtos vol dir de formatge i tepertős, amb llardons. Demaneu-ne uns quants al forn abans de l’excursió.','',photo(39,'Pogácsa hongaresos'),'De forn'),
card('Körözött','Crema de mató o formatge fresc amb paprika, ceba i comí de prat. Per untar amb pa i tires de pebrot. Al súper busqueu túró per preparar-la a casa.','',photo(41,'Crema de formatge per untar'),'Per compartir'),
card('Lángos','Demaneu-ne un amb all, crema agra i formatge, tallat en quatre. Mengeu-lo acabat de fregir.',map('Retro Lángos Budapest'),photo(2,'Lángos'),'Al mercat'),
card('Zsíros kenyér','Llesca amb llard, ceba vermella i paprika. Un acompanyament tradicional de la cervesa.','','','De taverna'),
card('Hidegtál','Taula freda. Segons la casa hi trobareu embotits, formatges, cogombrets i pa. Per imitar-la el 24, compreu téliszalámi i botifarra seca, kolbász.','','','Per a quatre'),
card('Hortobágyi palacsinta','Crep salada farcida de carn guisada amb salsa de paprika i crema agra. És un entrant calent força contundent.','','','Per menjar asseguts')])}<div class="actions">${navlink('plats')}${navlink('bars')}${navlink('compra','Compra del 24')}</div>`}
function beauty(){return title('Cosmètica hongaresa','Records · Per regalar')+`<p>Si voleu portar un detall petit, triaria la crema clàssica de gira-sol o un sabó sòlid. Per a un regal especial, mireu la cosmètica termal.</p>${grid([
card('Helia-D Classic','Crema hidratant hongaresa amb extracte de tija de gira-sol. Busqueu el pot de 50 ml a la drogueria. La versió per a pell normal figura a 2.099 Ft al web de la marca.',ref('Helia-D')+map('dm drogerie markt Oktogon','Drogueries')+check('gift12','Comprat'),'','€ · Gira-sol'),
card('Sabó de lavanda','Busqueu levendula szappan i pregunteu per l’origen de Tihany, al llac Balaton. Millor en pastilla si viatgeu amb equipatge de mà.',map('Vörösmarty tér')+check('gift8','Comprat'),'','Artesania · 28 des.'),
card('Omorovicza','Cosmètica de gamma alta inspirada en les aigües termals de Budapest. Pregunteu per la boira facial Queen of Hungary Mist en format de viatge. Botiga a Andrássy út 45.',map('Omorovicza Andrássy út 45')+ref('Omorovicza')+check('gift13','Comprat'),'','€€€ · Aigua termal')])}<div class="box">Confirmeu horaris i estoc abans d’anar-hi. El dia 28 és la millor ocasió per fer les compres després del Parlament.<div class="actions">${navlink('regals')}</div></div>`}

function dayLinks(n){let arr={24:['tapes','compra'],25:['mercats'],26:['bars','tapes'],27:['excursio','regals'],28:['cosmetics','bars'],29:['transport']}[n];return '<div class="actions jump">'+arr.map(k=>navlink(k,({compra:'Compra',mercats:'Mercats',excursio:'Guia dels tres pobles'})[k])).join('')+(reminders.some(r=>r[0]===n)?navlink('avisos','Revisar reserves'):'')+'</div>'}
