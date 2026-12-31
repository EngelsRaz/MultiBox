// Ejemplos inventados de las plantillas básicas

// Ejemplos inventados al azar, sin imágenes
const rnd = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const pick = l => l[rnd(0,l.length-1)];
const some = (l,n) => [...l].sort(() => Math.random()-.5).slice(0,n);
const NOMBRES = ['Ana','Bruno','Carla','Diego','Elena','Fabio','Greta','Hugo','Inés','Joel','Kira','Lucas','Mara','Nico','Olga','Pablo','Rita','Saúl','Tania','Víctor'];
const APELLIDOS = ['Arvel','Belmar','Corvina','Delmonte','Esparra','Ferrel','Galindor','Hervas','Ibarrola','Landeta','Morvan','Norberg','Orsini','Peralva','Quiroga','Rosetti','Salvatierra','Tovar','Ulmen','Varela'];
const LUGARES = ['Valdemora','Puerto Lirio','San Orel','Monteclaro','Villa Azahar','Costa Brisa','Río Sereno','Alto Pinar','Nueva Umbría','Bahía Coral'];
const PAISES = ['Mexico','Spain','Italy','France','Germany','Japan','Australia','Argentina','Brazil','Colombia','Chile','Portugal','Netherlands','Austria','Canada','Sweden'];
const EN_ES = {Mexico:'México',Spain:'España',Italy:'Italia',France:'Francia',Germany:'Alemania',Japan:'Japón',Australia:'Australia',Argentina:'Argentina',Brazil:'Brasil',Colombia:'Colombia',Chile:'Chile',Portugal:'Portugal',Netherlands:'Países Bajos',Austria:'Austria',Canada:'Canadá',Sweden:'Suecia'};
const pais = () => EN_ES[pick(PAISES)];
const persona = () => `${pick(NOMBRES)} ${pick(APELLIDOS)}`;
const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const fecha = (a,b) => `${rnd(1,28)} de ${pick(MESES)} de ${rnd(a,b)}`;
const miles = n => n.toLocaleString('en-US').replace(/,/g,' ');
const marca = () => `${pick(['Grupo','Industrias','Estudios','Laboratorios'])} ${pick(APELLIDOS)}`;
const web = () => `www.${pick(APELLIDOS).toLowerCase()}.example`;
const SAMPLES = {
 person:() => ({name:persona(),birth_date:fecha(1900,1995),birth_place:`${pick(LUGARES)}, ${pais()}`,citizenship:pais(),occupation:pick(['Ingeniería','Pintura','Economía','Arquitectura','Periodismo','Música']),years_active:`${rnd(1980,2010)}–presente`,known_for:pick(['Puentes colgantes','Murales urbanos','Modelos de inflación','Crónicas de viaje']),website:web()}),
 settlement:() => ({name:pick(LUGARES),country:pais(),subdivision_type:'Región',subdivision_name:pick(APELLIDOS),population_total:miles(rnd(3000,900000)),population_as_of:String(rnd(2010,2026)),area_total_km2:miles(rnd(20,4000)),elevation_m:miles(rnd(2,2600)),timezone1:`UTC${pick(['−6','−3','+1','+9'])}`}),
 film:() => ({name:`${pick(['La noche de','El último verano en','Regreso a','Cartas desde'])} ${pick(LUGARES)}`,director:persona(),producer:persona(),screenplay:persona(),starring:`${persona()}, ${persona()}, ${persona()}`,music:persona(),studio:marca(),release_date:fecha(1970,2026),running_time:`${rnd(80,170)} minutos`,country:pais(),language:'Español',budget:`US$${rnd(1,60)} millones`,box_office:`US$${rnd(1,200)} millones`}),
 company:() => ({name:marca(),type:pick(['Privada','Pública','Cooperativa']),industry:pick(['Software','Alimentos','Transporte','Energía','Textil']),founded:String(rnd(1920,2022)),founder:persona(),headquarters:`${pick(LUGARES)}, ${pais()}`,revenue:`US$${rnd(2,900)} millones`,num_employees:miles(rnd(8,12000)),website:web()}),
 software:() => ({name:pick(['Faro','Brújula','Colibrí','Nimbo','Ámbar','Tejido'])+pick([' Studio',' Notes',' Maps','']),developer:marca(),released:fecha(1995,2024),latest_release_version:`${rnd(1,12)}.${rnd(0,9)}`,latest_release_date:fecha(2025,2026),programming_language:pick(['Python','C++','Rust','Java']),operating_system:pick(['Windows','Linux','macOS','Windows, Linux']),genre:pick(['Productividad','Cartografía','Edición']),license:pick(['MIT','GPL','Propietaria']),website:web()}),
 album:() => ({name:`${pick(['Mareas','Ecos','Luces','Mapas'])} de ${pick(LUGARES)}`,artist:persona(),released:fecha(1970,2026),recorded:String(rnd(1970,2026)),genre:pick(['Rock','Pop','Jazz','Cumbia','Electrónica']),length:`${rnd(28,64)}:${String(rnd(0,59)).padStart(2,'0')}`,label:marca(),producer:persona()}),
 university:() => ({name:`Universidad de ${pick(LUGARES)}`,established:String(rnd(1780,2000)),type:pick(['Pública','Privada']),endowment:`US$${rnd(5,900)} millones`,students:miles(rnd(900,60000)),location:`${pick(LUGARES)}, ${pais()}`,campus:pick(['Urbano','Suburbano','Rural']),colors:pick(['Azul y oro','Verde y blanco','Guinda y gris']),website:web()}),
 building:() => ({name:`Torre ${pick(APELLIDOS)}`,location:`${pick(LUGARES)}, ${pais()}`,architect:persona(),style:pick(['Art déco','Brutalista','Contemporáneo','Neoclásico']),completed:String(rnd(1900,2026)),height:`${rnd(40,320)} m`,floors:String(rnd(8,70)),owner:marca()}),
 gp:() => {
  const year = rnd(2030,2045), total = rnd(16,22), gp = pick([['Mexican','Mexico'],['Spanish','Spain'],['Italian','Italy'],['French','France'],['German','Germany'],['Japanese','Japan'],['Australian','Australia'],['Argentine','Argentina'],['Brazilian','Brazil']]);
  const s = {Grand_Prix:gp[0],Flag:gp[1],Year:String(year),Date:`${pick(['March','April','May','June','September','October'])} ${rnd(1,28)}`,Race_No:String(rnd(1,total)),Season_No:String(total),Official_Name:`Gran Premio ${pick(APELLIDOS)} de ${EN_ES[gp[1]]}`,Location:`Circuito de ${pick(LUGARES)}, ${gp[1]}`,Course_km:(rnd(3800,5900)/1000).toFixed(3)};
  for(const [c,base] of [['MotoGP',95],['Moto2',100],['Moto3',106]]){
   const riders = some(APELLIDOS,5).map(a => [`${pick(NOMBRES)} ${a}`,pick(PAISES),pick(['Honda','Yamaha','Ducati','KTM','Aprilia'])]);
   const time = () => { const t = base + Math.random()*4; return `${Math.floor(t/60)}:${(t%60).toFixed(3).padStart(6,'0')}`; };
   PLACES.forEach(([p],i) => {
    const r = i < 2 ? pick(riders) : riders[i];
    [s[`${p}_Rider_${c}`], s[`${p}_Rider_${c}_Country`], s[`${p}_Rider_${c}_Bike`]] = r;
    if(i < 2) s[`${p}_Time_${c}`] = time();
   });
  }
  return s;
 }
};
