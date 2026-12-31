// Plantillas básicas y la del Gran Premio de motociclismo

const T = (name,title,spec) => ({name,title,fields:spec.split(';').map((x,i) => { if(x[0] === '~') return {k:'_sec'+i, l:x.slice(1), sec:'grey'}; const [k,l,s] = x.split('='); return s ? {k,l,sec:s} : {k,l}; })});
const TEMPLATES = {
 gp: {name:'Infobox Grand Prix motorcycle race report', title:'Carrera de motociclismo', fields:[]},
 person: T('Infobox person','Persona','name=Nombre;image=Imagen;caption=Pie de imagen;subtitle=Subtítulo;birth_name=Nombre de nacimiento;birth_date=Fecha de nacimiento;birth_place=Lugar de nacimiento;death_date=Fecha de defunción;death_place=Lugar de defunción;citizenship=Ciudadanía;occupation=Ocupación;years_active=Años activo;known_for=Conocido por;website=Sitio web'),
 settlement: T('Infobox settlement','Asentamiento','name=Nombre;image=Imagen;caption=Pie de imagen;subtitle=Subtítulo;country=País;subdivision_type=Tipo de subdivisión;subdivision_name=Subdivisión;population_total=Población;population_as_of=Año del censo;area_total_km2=Superficie (km²);elevation_m=Altitud (m);timezone1=Zona horaria;coordinates=Coordenadas;website=Sitio web'),
 film: T('Infobox film','Película','name=Título;image=Cartel;caption=Pie de imagen;subtitle=Subtítulo;director=Dirección;producer=Producción;screenplay=Guion;based_on=Basada en;starring=Reparto;music=Música;cinematography=Fotografía;editing=Edición;studio=Estudio;distributor=Distribución;release_date=Estreno;running_time=Duración;country=País;language=Idioma;budget=Presupuesto;box_office=Recaudación'),
 company: T('Infobox company','Empresa','name=Nombre;logo=Logotipo;subtitle=Subtítulo;type=Tipo;industry=Industria;founded=Fundación;founder=Fundador(es);headquarters=Sede;products=Productos;revenue=Ingresos;num_employees=Empleados;website=Sitio web'),
 software: T('Infobox software','Software','name=Nombre;logo=Logotipo;subtitle=Subtítulo;developer=Desarrollador;released=Lanzamiento;latest_release_version=Última versión;latest_release_date=Fecha de última versión;programming_language=Lenguaje;operating_system=Sistema operativo;genre=Género;license=Licencia;website=Sitio web'),
 album: T('Infobox album','Álbum','name=Título;cover=Portada;caption=Pie de imagen;subtitle=Subtítulo;artist=Artista;released=Lanzamiento;recorded=Grabación;genre=Género;length=Duración;label=Sello;producer=Productor(es)'),
 university: T('Infobox university','Universidad','name=Nombre;subtitle=Subtítulo;established=Fundación;type=Tipo;endowment=Patrimonio;students=Estudiantes;location=Ubicación;campus=Campus;colors=Colores;website=Sitio web'),
 building: T('Infobox building','Edificio','name=Nombre;image=Imagen;caption=Pie de imagen;subtitle=Subtítulo;location=Ubicación;architect=Arquitecto;style=Estilo;completed=Finalización;height=Altura;floors=Pisos;owner=Propietario')
};
const CLASSES = [['MotoGP','MotoGP'],['Moto2','Moto2'],['Moto3','Moto3'],['500','500cc'],['350','350cc'],['250','250cc'],['125','125cc'],['80','80cc'],['50','50cc'],['Sidecar','Sidecars'],['Sidecar_B2B','Sidecars (B2B)']];
const PLACES = [['Pole','Pole'],['Fast','Vuelta rápida'],['First','1.º lugar'],['Second','2.º lugar'],['Third','3.º lugar']];
const GENERAL = [['Grand_Prix','Gran Premio'],['GP_suffix','Sufijo (ej. TT)'],['Flag','País (bandera)'],['Year','Año'],['Date','Fecha'],['Race_No','Carrera n.º'],['Season_No','Total de carreras'],['Official_Name','Nombre oficial'],['Location','Ubicación'],['Course_km','Circuito (km)'],['Course_mi','Circuito (millas)'],['Previous_round','Ronda anterior'],['Next_round','Ronda siguiente'],['Image','Archivo del mapa'],['Caption','Pie de imagen']];
const keysOf = (c,p) => {
  const k = [`${p}_Rider_${c}`,`${p}_Rider_${c}_Country`,`${p}_Rider_${c}_Bike`];
  if(c.startsWith('Sidecar')) k.push(`${p}_Passenger_${c}`,`${p}_Passenger_${c}_Country`);
  if(p === 'Pole' || p === 'Fast') k.push(`${p}_Time_${c}`);
  return k;
};
const GP_ORDER = GENERAL.map(g => g[0]).concat(...CLASSES.map(([c]) => PLACES.flatMap(([p]) => keysOf(c,p))));

function gpSample(){
  const s = {Grand_Prix:'Spanish',Flag:'Spain',Year:'2011',Date:'April 3',Race_No:'2',Season_No:'18',Official_Name:'Gran Premio bwin de España',Location:'[[Circuito de Jerez]], [[Jerez de la Frontera]], Spain',Image:'Jerez.svg',Course_km:'4.423'};
  const rows = {
   MotoGP:'Casey Stoner,Australia,Honda,1:38.757;Valentino Rossi,Italy,Ducati,1:48.753;Jorge Lorenzo,Spain,Yamaha;Dani Pedrosa,Spain,Honda;Nicky Hayden,United States,Ducati',
   Moto2:'Stefan Bradl,Germany,Kalex,1:42.706;Andrea Iannone,Italy,Suter,1:53.893;Andrea Iannone,Italy,Suter;Thomas Luthi,Switzerland,Suter;Simone Corsi,Italy,FTR',
   '125':'Sandro Cortese,Germany,Aprilia,1:47.399;Héctor Faubel,Spain,Aprilia,1:55.605;Nicolás Terol,Spain,Aprilia;Jonas Folger,Germany,Aprilia;Johann Zarco,France,Derbi'};
  for(const [c,list] of Object.entries(rows)) list.split(';').forEach((x,i) => {
    const [r,co,b,t] = x.split(','), p = PLACES[i][0];
    s[`${p}_Rider_${c}`] = `[[${r}]]`; s[`${p}_Rider_${c}_Country`] = co; s[`${p}_Rider_${c}_Bike`] = `[[${b}]]`;
    if(t) s[`${p}_Time_${c}`] = t;
  });
  return s;
}
