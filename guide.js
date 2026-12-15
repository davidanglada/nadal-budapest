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
Object.assign(pages,{maleta:'Maleta',avisos:'Avisos',excursio:'Excursió',bars:'Ruin pubs i cervesa',tapes:'Per picar',cosmetics:'Cosmètica'})
const navlink=(key,label)=>`<a href="#${key}">${label||pages[key]} →</a>`
function navBP(p){
const tab=(k,t)=>`<a href="#${k}" class="${p===k?'active':''}">${t}</a>`
return ['inici','agenda','avisos','excursio'].map(k=>tab(k,pages[k])).join('')+`<details class="more"><summary>Més ▾</summary><div>${['maleta','plats','tapes','locals','bars','regals','cosmetics','transport','videos','mercats','compra'].map(k=>tab(k,pages[k]||({mercats:'Mercats',compra:'Compra del 24'})[k])).join('')}</div></details>`}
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
function explore(){return `<div class="wrap">${pending()}<div class="actions">${['maleta','excursio','bars','tapes','cosmetics','plats','locals','regals','transport'].map(k=>navlink(k)).join('')}</div></div>`}
Object.assign(links,{
'Capella Bakócz':'https://visitesztergom.hu/wp-content/uploads/2023/04/varhegy2022_EN.pdf#page=10',
'Basílica':'https://bazilika-esztergom.hu/opening-hours',
'VisitEsztergom Shop':'https://visitesztergom.hu/en/information/visitesztergom-shop-en/',
'Castell i horaris':'https://visitvisegrad.hu/en/latnivalo/visegradi-fellegvar-magyarorszag-egyik-legszebb-panoramaja/',
'Botigues del castell':'https://www.visegrad.hu/turizmus/latnivalok/ajandekbolt/fellegvari-ajandekboltok',
'Creu dels mercaders':'https://iranyszentendre.hu/en/keresztek/plague-cross/',
'Mercat d’Advent':'https://szentendre.hu/hirek/kozlekedes/valtozik-a-kozlekedes-a-duna-korzon-a-dumtsa-utcaban-es-a-fo-teren-az-adventi-rendezvenyek-idejen',
'Pastisseria Szamos':'https://iranyszentendre.hu/muzeumok/szamos-marcipan-muzeum-cukraszda/',
'Taller de ceràmica':'https://iranyszentendre.hu/en/galeriak/szente-krisztina-ceramics-studio/'})
const stops=[
['Esztergom',32,'La ciutat de la basílica','Esplanada de la basílica','Esztergomi Bazilika Hungary',
'El turó del castell ja tenia una catedral cap a l’any 1010. De l’edifici antic se’n conserva una joia del Renaixement, la capella funerària que l’arquebisbe Tamás Bakócz va encarregar a principis del segle XVI.',
'Si podeu entrar, busqueu el marbre vermell de la capella Bakócz. Després sortiu a l’esplanada que mira al Danubi. Seguiu amb la vista el pont Mária Valéria fins a Štúrovo. Les cases de l’altra riba ja són a Eslovàquia.',
'És diumenge i els oficis poden limitar la visita. Si aneu justos, quedeu-vos al mirador. No compteu amb la botiga de la basílica, que no publica horari per al 27.',
['Basílica','Capella Bakócz'],
[['VisitEsztergom Shop','Táncsics Mihály utca 5 · Esztergom','Una bossa de tela EGOM o una postal amb la cúpula i el pont. Si preferiu menjar, pregunteu quins productes de la comarca tenen aquell dia. La botiga turística anuncia de 9 a 17 h els diumenges, sense confirmació especial per Nadal. Aneu-hi només si el guia us deixa temps al centre.','Táncsics Mihály utca 5 Esztergom Hungary','VisitEsztergom Shop','Bossa EGOM o postal de la basílica']]],
['Visegrád',33,'La fortalesa i el meandre','Ciutadella de Visegrád','Visegrádi Fellegvár Hungary',
'El 1335 s’hi van reunir els reis d’Hongria, Bohèmia i Polònia. A més de defensar el pas pel riu, la fortalesa va custodiar la Santa Corona hongaresa. Fellegvár és el nom que veureu als rètols del castell de dalt.',
'Comenceu per la terrassa on es veu el gir del Danubi entre les muntanyes. Feu una foto horitzontal amb la muralla en primer pla. Si hi ha boira, mireu les exposicions de la fortalesa i torneu a provar el mirador abans de baixar.',
'El 27 de desembre el castell obre de 9 a 16 h. Ja teniu l’entrada inclosa. El palau reial és un altre recinte, a la part baixa de la ciutat. Reserveu marge per baixar fins a l’autocar.',
['Castell i horaris'],
[['Botigues de Várhegy','Aparcament de la ciutadella · Visegrád','Hi ha diverses botigues de records a l’aparcament. Si són obertes, busqueu una làmina o un imant amb el perfil de la fortalesa i la corba del riu. Si només teniu cinc minuts, guardeu-los per al mirador. L’horari comercial del 27 no està confirmat.','Fellegvár parkoló Visegrád Hungary','Botigues del castell','Record del revolt del Danubi']]],
['Szentendre',15,'Cases de colors i tallers','Fő tér','Fő tér Szentendre Hungary',
'La plaça major té forma triangular perquè aquí conflueixen antics camins comercials. Al mig, darrere d’una reixa de ferro, hi ha la creu que els mercaders serbis van fer aixecar el 1763 en agraïment perquè la pesta havia passat de llarg.',
'Comenceu a Fő tér i fixeu-vos en les façanes de colors. Seguiu el carrer de vianants Dumtsa Jenő per les parades de Nadal i el massapà. Si encara teniu temps, passegeu per la riba del Danubi fins a l’embarcador.',
'L’Ajuntament anuncia mercat d’Advent de 10 a 21 h els diumenges a Dumtsa Jenő i Fő tér. Cada parada pot fer un horari diferent. Confirmeu amb el guia on heu de tornar abans de separar-vos.',
['Creu dels mercaders','Mercat d’Advent'],
[['Szamos · Botiga de dolços','Dumtsa Jenő utca 9 · Szentendre','La primera compra que faria. Busqueu figuretes de massapà per regalar o una capsa petita de massapà amb xocolata per compartir. Si hi ha cua, prioritzeu la botiga i deixeu l’exposició de figures per a una altra visita. Horari del 27 sense confirmar.','Dumtsa Jenő utca 9 Szentendre Hungary','Szentendre','Massapà de Szamos'],
['Szamos · Pastisseria','Dumtsa Jenő utca 14 · Szentendre','Per berenar asseguts, aneu al número 14. Demaneu un rétes, un pastís de pasta fina enrotllada, o compartiu dues porcions de pastís entre quatre. Horari habitual de 10 a 19 h, pendent de possibles canvis de Nadal.','Dumtsa Jenő utca 14 Szentendre Hungary','Pastisseria Szamos','Pastís o rétes per tastar'],
['Mercat de Nadal','Fő tér i Dumtsa Jenő utca · Szentendre','Mireu si trobeu galetes de mel decorades, mézeskalács, o un ornament pintat amb les casetes del poble. Pregunteu si ho han fet a Szentendre abans de comprar-ho. La selecció depèn dels paradistes.','Fő tér Szentendre Hungary','Mercat d’Advent','Galeta de mel o ornament de Nadal'],
['Taller de Krisztina Szente','Gőzhajó utca 1 · Davant de l’embarcador','La ceramista ha treballat els motlles de forn tradicionals i ara també crea peces de porcellana. Si el taller és obert, pregunteu per una peça petita signada i demaneu que l’emboliquin bé. Sense horari confirmat per al 27.','Gőzhajó utca 1 Szentendre Hungary','Taller de ceràmica','Ceràmica de taller']]]]
function tourGuide(){return `<div class="box"><small>Si només feu una compra</small><h3>Massapà de Szamos a Szentendre</h3>Guardeu la major part del temps de compres per a Szentendre. A Esztergom aprofiteu les vistes i a Visegrád visiteu el castell amb calma.<div class="actions">${stops.map(([name],i)=>`<button onclick="document.getElementById('stop${i}').scrollIntoView()">0${i+1} · ${name} ↓</button>`).join('')}</div></div>
${stops.map(([name,img,sub,m,q,history,walk,note,sources,shops],i)=>`<section class="section" id="stop${i}" style="scroll-margin-top:100px"><small>0${i+1} · ${sub}</small><h2>${name}</h2><div class="grid two"><article>${photo(img,name)}<div class="pad"><h3>Què hi veurem?</h3><p>${history}</p><p>${walk}</p><div class="actions">${map(q,m)}${sources.map(ref).join('')}</div></div></article><div><div class="box" style="margin-top:0"><small>Diumenge 27</small><p>${note}</p></div>${i===2?'<h3>Segons el temps lliure</h3><p><b>20 minuts</b> · Plaça i botiga de Szamos.</p><p><b>40 minuts</b> · Afegiu-hi les parades del mercat.</p><p><b>Una hora</b> · Trieu entre berenar a la pastisseria o anar fins al taller i passejar pel riu.</p><p class="muted">Temps orientatius des del centre. Descompteu el trajecte fins al punt de trobada.</p>':''}<h3>Què comprar a ${name}</h3>${shops.map(([t,a,d,loc,src,item],j)=>`<details ${!j?'open':''}><summary>${t}</summary><p class="muted">${a}</p><p>${d}</p><div class="actions">${map(loc)}${ref(src)}</div>${check('poble'+i+'-'+j,item+' · comprat')}</details>`).join('')}</div></div></section>`).join('')}
<div class="box"><h3>Per preguntar a les parades</h3><b>Helyi termék?</b> · És un producte local?<br><b>Ön készítette?</b> · Ho ha fet vostè?<br><b>Ajándékba lesz.</b> · És per regalar.<p class="muted">Les compres marcades es desen en aquest navegador.</p><div class="actions">${navlink('regals','Tots els records')}${navlink('agenda-27','Agenda del 27')}</div></div>`}
function excursion(){return title('El revolt del Danubi','Diumenge 27 · Civitatis · Reservat')+`<p>De la cúpula d’Esztergom al mirador del castell i els carrerons de Szentendre. Compteu amb 8 h 30 min a 9 h 30 min. L’ordre pot variar segons el guia.</p><div class="actions">${ticket(4)}${ref('Civitatis')}${navlink('agenda-27','Agenda del 27')}</div>
<div class="box"><h3>Abans de pujar a l’autocar</h3>La fitxa general indica Báthory utca 19, però avisa que el punt pot canviar. Feu servir el del bo i arribeu-hi 15 minuts abans. La visita al castell està inclosa en la vostra modalitat. El dinar depèn de l’opció contractada. A l’hivern, compteu amb la tornada per carretera tret que el guia digui el contrari.</div>
${tourGuide()}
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

function dayLinks(n){let arr={24:['maleta','tapes','compra'],25:['mercats'],26:['bars','tapes'],27:['excursio','maleta','regals'],28:['maleta','cosmetics','bars'],29:['maleta','transport']}[n];return '<div class="actions jump">'+arr.map(k=>navlink(k,({compra:'Compra',mercats:'Mercats',excursio:'Guia dels tres pobles'})[k])).join('')+(reminders.some(r=>r[0]===n)?navlink('avisos','Revisar reserves'):'')+'</div>'}

// Una llista per persona i una sola llista compartida en aquest navegador.
const carry=[
['A mà per al vol','24 i 29 des.',['DNI o passaport vigent, també per al Parlament','Targeta d’embarcament disponible a l’app','Targeta sanitària europea i dades de l’assegurança, si en teniu','Cartera i targeta de pagament','Mòbil, carregador i cable','Medicació habitual per a tot el viatge']],
['Roba per a sis dies','Inclou el que porteu posat',['Abric càlid que protegeixi del vent i la pluja','2 samarretes tèrmiques i 3 de màniga llarga','2 jerseis que es puguin combinar per capes','2 pantalons còmodes i unes malles tèrmiques','6 mudes i 6 parells de mitjons, alguns de gruixuts','Pijama i sabatilles per al pis','Gorro, bufanda i guants per al creuer','Calçat còmode i impermeable amb bona sola','Una camisa o peça de vestir per a ARAZ i el New York Café']],
['Necesser','Formats petits',['Raspall de dents i desodorant','Crema hidratant i protector labial','Pinta i productes d’higiene personal','Ulleres o lentilles i estoig, si en feu servir']],
['Excursió dels tres pobles','27 des. · Prepareu-ho la nit abans',['Motxilla petita amb document d’identitat','Ampolla reutilitzable i alguna cosa per picar','Impermeable plegable i mitjons de recanvi per al castell']],
['Banys Széchenyi','28 des. · Prepareu-ho en tornar del tour',['Banyador','Xancletes de bany','Tovallola de microfibra','Bossa impermeable per a la roba mullada','Muda seca per anar després al Parlament','Casquet si voleu fer servir la piscina de natació']]]
const sharedBag=[
['Documents i tecnologia','Una persona se n’encarrega',['Comproveu l’equipatge contractat dels quatre en cada vol','Descarregueu al mòbil els comprovants i els punts de trobada','Deseu les instruccions d’entrada a l’apartament fora de la web pública','Bateria externa carregada i cables compatibles']],
['Per al pis i les sortides','Per compartir',['Pasta de dents, gel i xampú si no n’hi ha al pis','Bossa plegable per a la compra del 24','Bosses per a roba bruta i calçat','Un parell de paraigües compactes','Espai lliure per a massapà, paprika i records']],
['Abans de tornar','29 des. · Abans de les 9.45 h',['Deixeu assecar els banyadors i les tovalloles la nit del 28','Reviseu endolls, calaixos, bany i nevera','Protegiu la ceràmica entre la roba i reviseu els líquids','Comproveu documents, targetes d’embarcament i claus del pis']]]
links['Equipatge de Ryanair']='https://help.ryanair.com/hc/es-es/articles/12888036565521-Pol%C3%ADtica-de-equipaje-de-Ryanair'
function packing(arg){
const who=['1','2','3','4'].includes(arg)?arg:'1'
const boxes=(groups,key)=>groups.map(([name,when,items],j)=>`<article class="pad"><small>${when}</small><h3>${name}</h3>${items.map((item,k)=>check('bag-'+key+'-'+j+'-'+k,item)).join('')}</article>`).join('')
return title('Fem la maleta','24–29 de desembre · 5 nits')+`<p>Trieu un número per a cadascú. Les quatre llistes personals són independents. La llista de grup és comuna dins d’aquest navegador i no se sincronitza entre mòbils. Deixeu sense marcar el que no necessiteu.</p>
<div class="actions">${[1,2,3,4].map(n=>`<a href="#maleta-${n}" class="btn ${n==who?'active':''}" ${n==who?'aria-current="page"':''}>Persona ${n}</a>`).join('')}</div>
<div class="box"><div class="row"><b>Persona ${who}</b><output id="bagCount"></output></div><progress id="bagProgress" aria-label="Maleta personal" style="width:100%;accent-color:#133d3c"></progress><div class="actions"><button data-jump="groupBag">Maleta de grup ↓</button><button id="bagPending" aria-pressed="false">Només pendents</button></div></div>
<div class="grid two" id="ownBag">${boxes(carry,who)}<article class="pad"><small>Abans de tancar la maleta</small><h3>Què cap a la cabina?</h3><p>Ryanair inclou una bossa petita de 40 × 30 × 20 cm per persona, sota el seient. Comproveu si heu contractat equipatge addicional. Si aneu justos d’espai, viatgeu amb l’abric i el calçat més voluminós posats.</p><div class="actions">${ref('Equipatge de Ryanair')}${ref('Széchenyi')}</div></article></div>
<section class="section" id="groupBag" style="scroll-margin-top:110px"><small>Una sola llista per als quatre</small><h2>Maleta de grup</h2><output id="sharedCount"></output><div class="grid two">${boxes(sharedBag,'group')}</div></section><div class="actions">${navlink('agenda-24','Dia d’arribada')}${navlink('excursio')}${navlink('agenda-28','Dia dels banys')}</div>`}
function updateBags(){
if(!$('#bagPending'))return
const pending=$('#bagPending').getAttribute('aria-pressed')==='true'
for(const [id,count] of [['ownBag','bagCount'],['groupBag','sharedCount']]){
const items=[...$('#'+id).querySelectorAll('input[type=checkbox]')],n=items.filter(x=>x.checked).length
$('#'+count).textContent=n+' de '+items.length+' preparats'
if(id==='ownBag'){ $('#bagProgress').max=items.length;$('#bagProgress').value=n }
items.forEach(x=>x.closest('label').style.display=pending&&x.checked?'none':'')
$('#'+id).querySelectorAll('article').forEach(el=>{const left=el.querySelector('input:not(:checked)');el.style.display=pending&&!left?'none':''})
}}
document.addEventListener('change',e=>{if(e.target.dataset.save?.startsWith('bag-'))updateBags()})
document.addEventListener('click',e=>{
if(e.target.dataset.jump==='groupBag')$('#groupBag').scrollIntoView()
if(e.target.id!=='bagPending')return
let active=e.target.getAttribute('aria-pressed')!=='true'
e.target.setAttribute('aria-pressed',String(active));e.target.textContent=active?'Veure-ho tot':'Només pendents';updateBags()
})
