const links={
'Vörösmarty Classic Xmas':'https://vorosmartyclassicxmas.hu/en/opening-hours',
'Advent Bazilika':'https://adventbazilika.hu/en',
'Projeccions':'https://adventbazilika.hu/programok',
'Manna ABC':'https://mannaabc.hu/boltok/podmaniczky-utca/',
'SPAR Szobránc':'https://www.spar.hu/uzletek/spar-market-budapest-1149-szobranc-u-18-22',
'ARAZ':'https://araz.hu/en/christmas-brunch-on-the-25th',
'ARAZ · val':'https://voucher.araz.hu/en/vouchers/christmas-brunch-on-the-25th',
'Creuer Legenda':'https://legenda.hu/en/danube-legend',
'Civitatis':'https://www.civitatis.com/es/budapest/excursion-esztergom-visegrad-szentendre/',
'Széchenyi':'https://www.szechenyibath.hu/faq',
'Parlament':'https://www.parlament.hu/web/visitors',
'BKK · preus':'https://bkk.hu/en/tickets-and-passes/prices/',
'BKK · validació':'https://bkk.hu/en/tickets-and-passes/validation-of-paper-tickets/',
'BKK · aeroport':'https://bkk.hu/en/travel-information/airport-express/',
'BudapestGO':'https://go.bkk.hu/',
'Ryanair':'https://www.ryanair.com/',
'Tour':'https://www.civitatis.com/es/budapest/'}
const tickets=[
['Vol d’anada','Ryanair','Ryanair','Targeta d’embarcament a l’app de Ryanair.'],
['Dinar de Nadal','ARAZ','ARAZ','La comanda rebuda no acredita el pagament. Comproveu el val del programa per a quatre i l’hora d’arribada.'],
['Creuer nocturn','{cruise crucero hajó Legenda Civitatis}','Creuer Legenda','Legenda és una opció. Cal comprovar companyia, moll i hora.'],
['Misterios y leyendas','{leyendas misterios}','Tour','Consulteu l’operador i el punt de trobada al comprovant.'],
['El revolt del Danubi','Civitatis','Civitatis','Consulteu l’hora, el punt de sortida i els àpats inclosos al bo.'],
['Banys Széchenyi','{Szechenyi Széchenyi BudapestSpas}','Széchenyi','Matí triat. Falta verificar el QR, l’hora d’entrada i el vestidor.'],
['Visita al Parlament','{parlament jegymester parliament}','Parlament','Porteu les entrades i el document d’identitat de cadascú.'],
['Vol de tornada','Ryanair','Ryanair','Reviseu l’embarcament i la porta a l’app.']]
const days=[
['Dj','Arribada i nit de Nadal',17,[
['08:35','Aterratge a Budapest','Després de recollir les maletes, busqueu el City SPAR a arribades de la T2B. Horari festiu sense confirmar.','Budapest Airport Terminal 2B',0,'Vol previst'],
['09:30','Primer, la compra','Si el City SPAR és tancat, truqueu al Manna ABC de Podmaniczky utca 1–3. L’avís de tancament a les 14 h no indica l’any. Si confirma que obre, aneu directament al centre. Si no ho podeu confirmar, el SPAR de Szobránc anuncia de 6 a 14 h. Confirmeu que podeu deixar les maletes i refrigerar la compra.','Podmaniczky utca 1-3'],
['11:45','Vörösmarty tér','Dineu a les parades abans de les 14 h. Compartiu un lángos i seguiu els llums de Fashion Street fins a Deák. Si aneu tard, prioritzeu la compra.','Vörösmarty tér'],
['13:30','Advent Bazilika','Passeu per la plaça de Sant Esteve fins a les 15 h. Si encara hi ha energia, continueu per Zrínyi utca fins al pont de les Cadenes.','Szent István tér'],
['16:00','Tornada tranquil·la','Torneu d’hora a peu si és possible. Després de la matinada, deixeu el tour per un altre dia.'],
['18:30','Sopar a l’apartament','Feu pollastre amb pebre vermell i acabeu amb bejgli de nous. La recepta i la compra són al final del dia.']]],
['Dv','Nadal al Danubi',16,[
['10:30','Un matí sense presses','Esmorzeu a casa. Passegeu des d’Oktogon per Andrássy fins a l’Òpera i entreu al barri jueu per Király utca.','Magyar Állami Operaház'],
['13:00','Dinar de Nadal a ARAZ','Dohány utca 42–44. Bufet de 12 a 15 h amb música en directe i selecció de begudes. Les 13 h són l’hora demanada.','ARAZ Restaurant',1,'Val per verificar'],
['16:15','Els llums del centre','Després d’una pausa, passeu per la sínagoga de Dohány per fora i aneu cap a la basílica per Deák tér.','Dohány utcai Zsinagóga'],
['17:30','Projecció de Sant Esteve','Situeu-vos de cara a la façana, a la part posterior de la plaça. Hi ha projeccions cada mitja hora. El mercat tanca a les 20 h.','Szent István tér'],
['Vespre','Creuer pel Danubi','Ideal cap a les 19 h. Deixeu marge per anar al moll correcte i arribeu-hi 30 minuts abans. Busqueu una cabina climatitzada amb coberta exterior.',null,2,'Hora pendent']]],
['Ds','Els miradors de Buda',14,[
['08:00','Esmorzar al New York Café','Erzsébet körút 9–11. Cafè i pastís al saló històric. Comproveu l’obertura festiva i reserveu per a quatre. Si hi ha massa cua a les 8.30 h, feu un esmorzar ràpid. Cap a les 9.10 h, aneu a Blaha Lujza tér per agafar l’M2 fins a Deák.','New York Café Budapest',null,'Proposta · Pendent de taula'],
['10:00','Bastió dels Pescadors','Bus 16 des de Deák fins a Szentháromság tér. Comenceu pels arcs amb vistes al Parlament abans dels grups.','Halászbástya'],
['10:45','Església de Maties','Fixeu-vos en les teules de colors. Si hi ha ofici, continueu pels carrers d’Úri i Tárnok.','Mátyás templom'],
['12:00','Patis del castell','Seguiu fins al palau i la terrassa sobre el riu. Si hi ha obres, seguiu els desviaments locals.','Budavári Palota'],
['13:15','Dinar i descans','Porteu entrepans de reserva. Trieu on dinar segons el punt de trobada del tour.'],
['16:00','Misterios y leyendas','Sigueu al punt indicat al bo a les 15.40 h. Porteu guants i calçat amb bona sola.',null,3,'Reservat'],
['Vespre','Ambient de Nadal al barri jueu','Si teniu energia, consulteu la festa d’Instant-Fogas. Demà toca matinar i deixem Szimpla per al dia 28.','Instant Fogas']]],
['Dg','Tres pobles del Danubi',15,[
['Tot el dia','Excursió amb Civitatis','Porteu document d’identitat, aigua, esmorzar i alguna cosa per picar. Mana l’horari del bo. L’ordre de les parades pot canviar.',null,4,'Reservat'],
['01','Esztergom','Des de l’esplanada de la basílica es veu l’altra riba, ja a Eslovàquia. L’accés a l’interior pot dependre dels oficis.','Esztergomi Bazilika Hungary'],
['02','Visegrád','Castell inclòs. Al mirador de la ciutadella es veu com gira el riu. Abrigueu-vos pel vent.','Visegrádi Fellegvár Hungary'],
['03','Szentendre','Busqueu els carrerons que pugen des de Fő tér, les petites galeries i les peces de ceràmica.','Fő tér Szentendre Hungary'],
['Vespre','Tornada a Pest','Compteu amb la tornada per carretera a l’hivern. Deixeu preparades les bosses del balneari.']]],
['Dl','Aigües termals i Parlament',13,[
['08:00','Banys Széchenyi','M1 des d’Oktogon fins a Széchenyi fürdő. Banyador, xancletes, tovallola, bossa per a roba mullada i QR. Casquet per a la piscina de natació. Locker és una taquilla i cabin és una cabina privada.','Széchenyi Gyógyfürdő',5,'Matí previst'],
['11:30','Sortida i dinar','M1 fins a Deák i M2 fins a Kossuth Lajos tér. Dineu a prop del Parlament. Deixeu marge per canviar-vos abans de sortir dels banys.','Kossuth Lajos tér'],
['14:30','Interior del Parlament','A les 14 h, centre de visitants al costat nord de la plaça. Porteu el document original i deixeu temps per al control.','Hungarian Parliament Visitor Centre',6,'Reservat'],
['15:45','Sabates a la riba del Danubi','Baixeu pel passeig del riu fins al memorial. Si fa fred, agafeu el tramvia 2 en direcció al centre.','Cipők a Duna-parton'],
['16:45','Últimes compres','Darrer dia de parades artesanes a Vörösmarty. Passeu-hi abans de sopar.','Vörösmarty tér'],
['18:30','Szimpla Kert','Ideal per explorar els racons d’aquest bar en ruïnes abans de l’hora punta. Per sopar asseguts, mireu Mazel Tov.','Szimpla Kert']]],
['Dt','Últim cafè i tornada',12,[
['08:00','Esmorzar a prop','Deixeu les maletes fetes i reviseu el pis. Si aneu justos, esmorzeu a casa.','Oktogon'],
['09:45','Sortida cap a l’aeroport','Bus 100E des de Deák Ferenc tér o taxi per als quatre. Objectiu d’arribada a les 11 h. Avanceu la sortida si factureu o hi ha incidències.','Deák Ferenc tér 100E'],
['13:15','Vol de tornada','Comproveu a les pantalles la terminal i l’hora límit d’embarcament.','Budapest Airport',7,'Vol previst']]]]
const food=[
['00','Gulyás','Sopa de vedella amb patata, verdures, comí de prat i pebre vermell. Busqueu gulyásleves per demanar la versió de cullera.','Salat'],
[1,'Paprikás csirke','Pollastre guisat amb ceba i paprika. La crema agra lliga la salsa i els petits nyoquis nokedli la recullen. El nostre sopar del 24.','Salat'],
[2,'Lángos','Massa de pa fregida, cruixent a les vores. Demaneu sajtos-tejfölös per menjar-la amb formatge ratllat i crema agra.','Salat'],
[3,'Kürtőskalács','Una cinta de massa enrotllada i torrada sobre un cilindre. Trieu canyella, fahéjas, i desenrotlleu-la a poc a poc mentre és calenta.','Dolç'],
[4,'Bejgli','El rotlle de Nadal, amb espirals de farcit dens. Diós és de nous i mákos de llavors de rosella. Proveu-ne una llesca de cada.','Dolç'],
[5,'Halászlé','Sopa vermella de peix de riu, sovint de carpa. Un clàssic de la vigília de Nadal. Pot picar i portar espines.','Salat'],
[7,'Töltött káposzta','Fulles de col farcides de carn i arròs, cuites amb col fermentada. Un plat nadalenc contundent per compartir.','Salat'],
[6,'Dobostorta','Capes fines de pa de pessic i crema de xocolata sota una tapa cruixent de caramel. Feu-la acompanyar d’un cafè.','Dolç'],
[8,'Szaloncukor','Bombons embolicats amb serrells per penjar a l’arbre. Els de gelea s’anomenen zselés. Un bon detall per repartir.','Dolç']]

