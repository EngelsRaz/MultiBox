// Plantillas avanzadas: definición de campos

// ---- Plantillas avanzadas ----
// Cada campo es «clave=Etiqueta@tipo:opciones». Las claves que empiezan con x_ no existen en la plantilla de Wikipedia:
// salen en la caja, pero no en el wikitexto.
//   u:unidad[:raw]  número con conversión    n  número    a  enlace    c  pie centrado    i[:flag|dot]  imagen
//   l:estilo:columnas[:parámetros]  lista repetible (p = etiqueta y valor, t = tabla, h = cronología, b = renglones, c = colores)
//   nav:clave1,clave2  dos listas enfrentadas    bars:clave1,clave2  barras comparativas
const UNITS = {
  km2:[['km²','km2',1],['mi²','sqmi',.386102]], m2:[['m²','m2',1],['ft²','sqft',10.7639]], m3:[['m³','m3',1],['ft³','cuft',35.3147]],
  m:[['m','m',1],['ft','ft',3.28084]], mm:[['mm','mm',1],['in','in',.0393701]], km:[['km','km',1],['mi','mi',.621371]],
  kg:[['kg','kg',1],['lb','lb',2.20462]], t:[['t','t',1],['toneladas largas','LT',.984207]], kmh:[['km/h','km/h',1],['mph','mph',.621371]],
  kn:[['nudos','kn',1],['km/h','km/h',1.852]], hp:[['hp','hp',1],['kW','kW',.7457]], nm:[['N·m','Nm',1],['lb·ft','lbft',.737562]],
  dens:[['hab./km²','/km2',1],['hab./mi²','/sqmi',2.58999]]
};
const advFields = spec => spec.trim().split(/\s*;\s*|\s*\n\s*/).filter(Boolean).map((x,i) => {
  if(x[0] === '~') return x[1] === '?' ? {k:'_sec'+i, l:x.slice(2), sec:'grey', off:true} : x[1] === '_' ? {k:'_sec'+i, l:x.slice(2), sec:'none'} : {k:'_sec'+i, l:x.slice(1), sec:'grey'};
  const [a,opt] = x.split('@'), n = a.indexOf('='), f = {k:a.slice(0,n), l:a.slice(n+1)};
  if(opt){
    const [t,...o] = opt.split(':'); f.t = t;
    if(t === 'u'){ f.u = o[0]; f.raw = o[1] === 'raw'; }
    if(t === 'i') f.m = o[0] || '';
    if(t === 'l'){ f.s = o[0]; f.c = o[1].split(','); if(o[2]) f.w = o[2].split(','); }
    if(t === 'o') f.op = o[0];
    if(['nav','bars','vs','ed','loc','crono'].includes(t)) f.of = o[0].split(',');
  }
  return f;
});
const PERSONAL = 'birth_date=Fecha de nacimiento;birth_place=Lugar de nacimiento;death_date=Fecha de defunción;death_place=Lugar de defunción';
let ADV = {
 pais:{menu:'País', name:'country', key:'common_name', sub:['conventional_long_name','native_name'], kpi:['population_estimate','area_km2','GDP_nominal'], spec:`
  common_name=Nombre;conventional_long_name=Nombre oficial;native_name=Nombre nativo
  image_flag=Bandera@i:flag;image_coat=Escudo@i;image_map=Mapa@i;map_caption=Pie del mapa@c
  national_motto=Lema;national_anthem=Himno
  ~Datos generales;capital=Capital;largest_city=Ciudad más poblada;x_continente=Continente;official_languages=Idiomas oficiales@l:b:Idioma;demonym=Gentilicio
  ~Gobierno;government_type=Forma de gobierno;leaders=Autoridades@l:p:Cargo,Nombre:leader_title#,leader_name#;legislature=Legislatura
  ~Historia;established=Hitos@l:p:Hito,Fecha:established_event#,established_date#
  ~Territorio;area_km2=Superficie@u:km2:raw;percent_water=Agua (%);x_division=División administrativa@l:t:División,Capital,Población
  ~Población;population_estimate=Población@n;population_estimate_year=Año de la cifra;population_density_km2=Densidad@u:dens:raw
  ~Economía;GDP_nominal=PIB (nominal);GDP_nominal_year=Año del PIB;GDP_nominal_per_capita=PIB per cápita;currency=Moneda
  ~Más datos;time_zone=Huso horario;calling_code=Prefijo telefónico;cctld=Dominio de internet`},
 ciudad:{menu:'Ciudad', name:'settlement', key:'name', color:'#cddeff', sub:['official_name','settlement_type'], kpi:['population_total','area_total_km2','elevation_m'], spec:`
  name=Nombre;official_name=Nombre oficial;settlement_type=Tipo de localidad
  image_skyline=Panorámica@i;image_caption=Pie de imagen@c;image_flag=Bandera@i;image_shield=Escudo@i;image_map=Mapa de ubicación@i:dot;map_caption=Pie del mapa@c
  coordinates=Coordenadas
  ~Ubicación;divisiones=País y región@l:p:Tipo,Nombre:subdivision_type#0,subdivision_name#0
  ~Gobierno;leader_name=Alcaldía;established_date=Fundación;founder=Fundador
  ~Geografía;area_total_km2=Superficie@u:km2:raw;elevation_m=Altitud@u:m:raw;x_clima=Clima
  ~Población;population_total=Población@n;population_as_of=Año del censo;population_density_km2=Densidad@u:dens:raw;population_demonym=Gentilicio
  ~Infraestructura;x_infraestructura=Infraestructura principal@l:t:Tipo,Nombre
  ~Más datos;postal_code=Código postal;area_code=Prefijo telefónico;timezone1=Huso horario;website=Sitio web@a`},
 empresa:{menu:'Empresa', name:'company', key:'name', sub:['x_razon_social'], kpi:['revenue','num_employees','founded'], spec:`
  name=Nombre comercial;x_razon_social=Razón social;logo=Logotipo@i;logo_caption=Pie del logotipo@c;image=Fotografía de la sede@i;image_caption=Pie de imagen@c
  ~Datos generales;type=Tipo;industry=Sector;founded=Fundación;founder=Fundadores@l:b:Nombre;hq_location=Sede
  ~Dirección;key_people=Personas clave@l:b:Nombre,Cargo
  ~Cifras;x_cifras=Ingresos por año@l:v:Año,Ingresos;revenue=Ingresos;net_income=Beneficio neto;num_employees=Empleados@n
  ~Estructura;parent=Empresa matriz;subsid=Filiales@l:b:Nombre;brands=Marcas@l:b:Nombre;products=Productos@l:b:Nombre
  ~Presencia geográfica;area_served=Área de servicio;num_locations=Sedes@n;x_presencia=Presencia por país@l:t:País,Sedes
  ~Enlaces;website=Sitio web@a`},
 persona:{menu:'Persona', name:'person', key:'name', sub:['occupation'], spec:`
  name=Nombre;occupation=Ocupación;image=Retrato@i;caption=Pie de imagen@c
  x_biografia=Biografía breve@c
  ~Datos personales;birth_name=Nombre completo;${PERSONAL};citizenship=Nacionalidad
  ~Formación;education=Formación@l:b:Institución,Título
  ~Trayectoria;years_active=Años activo;known_for=Conocido por;notable_works=Obras destacadas@l:b:Obra,Año;organization=Afiliaciones@l:b:Organización
  ~Reconocimientos;awards=Reconocimientos@l:b:Premio,Año
  ~Cronología;x_cronologia=Cronología@l:h:Año,Hecho
  ~Enlaces;website=Sitio web@a;x_enlaces=Enlaces externos@l:a:Texto,Dirección`},
 vehiculo:{menu:'Vehículo', name:'automobile', key:'name', sub:['x_generacion'], kpi:['powerout','x_velocidad','x_aceleracion'], spec:`
  name=Modelo;x_generacion=Generación;image=Fotografía principal@i;caption=Pie de imagen@c
  ~Producción;manufacturer=Fabricante;production=Producción;model_years=Años de modelo;assembly=Ensamblaje;designer=Diseño;class=Categoría;body_style=Carrocería;layout=Configuración
  ~Motor y transmisión;engine=Motor;powerout=Potencia@u:hp;x_torque=Torque@u:nm;transmission=Transmisión
  ~Prestaciones;x_velocidad=Velocidad máxima@u:kmh;x_aceleracion=0–100 km/h (s);x_consumo=Consumo (L/100 km)
  ~Dimensiones;length=Longitud@u:mm;width=Anchura@u:mm;height=Altura@u:mm;wheelbase=Batalla@u:mm;weight=Peso@u:kg;x_plazas=Plazas@n;x_maletero=Maletero (L)@n
  ~Versiones;x_versiones=Versiones@l:t:Versión,Motor,Potencia
  ~Cronología;x_nav=Cronología@nav:predecessor,successor;predecessor=Predecesor@l:n:Modelo;successor=Sucesor@l:n:Modelo`},
 aeronave:{menu:'Aeronave', name:'aircraft', key:'name', color:'#cddeff', sub:['x_designacion'], kpi:['x_velocidad','x_autonomia','x_techo'], spec:`
  name=Modelo;x_designacion=Designación;image=Imagen lateral@i;caption=Pie de imagen@c
  ~Información general;aircraft_type=Tipo;national_origin=País de origen;manufacturer=Fabricante;designer=Diseño;status=Estado;number_built=Unidades construidas@n
  ~Historia;first_flight=Primer vuelo;introduction=Entrada en servicio;retired=Retiro;developed_from=Desarrollado a partir de
  ~Operadores;primary_user=Operador principal;more_users=Otros operadores@l:b:Operador
  ~Dimensiones;x_longitud=Longitud@u:m;x_envergadura=Envergadura@u:m;x_altura=Altura@u:m
  ~Rendimiento;x_motores=Motores;x_velocidad=Velocidad máxima@u:kmh;x_autonomia=Autonomía@u:km;x_techo=Techo de servicio@u:m
  ~Capacidad;x_tripulacion=Tripulación;x_capacidad=Pasajeros@n;x_carga=Carga útil@u:kg
  ~Variantes;variants=Variantes@l:b:Variante`},
 buque:{menu:'Buque', name:'ship', key:'Ship name', color:'#c3d6ef', ship:true, kpi:['Ship length','Ship displacement','Ship speed'], spec:`
  Ship name=Nombre;Ship image=Fotografía@i;Ship caption=Pie de imagen@c
  ~Historial;Ship country=País;Ship operator=Operador;Ship builder=Astillero;Ship laid down=Puesta de quilla;Ship launched=Botadura;Ship in service=Entrada en servicio;Ship out of service=Baja;Ship identification=Identificación;Ship status=Estado
  ~Características generales;Ship class=Clase;Ship type=Tipo;Ship displacement=Desplazamiento@u:t;Ship length=Eslora@u:m;Ship beam=Manga@u:m;Ship draught=Calado@u:m;Ship propulsion=Propulsión;Ship speed=Velocidad@u:kn;Ship range=Autonomía@u:km;Ship complement=Tripulación@n;Ship capacity=Capacidad
  ~Cronología;x_cronologia=Cronología@l:h:Año,Hecho`},
 edificio:{menu:'Edificio', name:'building', key:'name', kpi:['height','floor_count','floor_area'], spec:`
  name=Nombre;image=Fotografía@i;caption=Pie de imagen@c
  ~Información general;status=Estado actual;building_type=Uso;architectural_style=Estilo;address=Dirección;location_city=Ciudad;location_country=País;coordinates=Coordenadas
  ~Construcción;start_date=Inicio de obras;completion_date=Finalización;opened_date=Inauguración;cost=Coste
  ~Altura;architectural_height=Altura arquitectónica@u:m;height=Altura total@u:m;top_floor=Última planta@u:m
  ~Datos técnicos;material=Materiales@l:b:Material;floor_count=Plantas@n;floor_area=Superficie construida@u:m2;elevator_count=Ascensores@n
  ~Diseño y obra;architect=Arquitecto;structural_engineer=Ingeniería estructural;main_contractor=Constructor
  ~Usos por planta;x_plantas=Usos por planta@l:t:Plantas,Uso
  ~Enlaces;website=Sitio web@a`},
 videojuego:{menu:'Videojuego', name:'video game', key:'title', sub:['series'], spec:`
  title=Nombre;series=Franquicia;image=Portada@i;caption=Pie de imagen@c
  ~Desarrollo;developer=Desarrollador;publisher=Distribuidor;director=Director;designer=Diseñador;composer=Música;engine=Motor gráfico
  ~Lanzamiento;platforms=Plataformas@l:b:Plataforma;released=Fechas de lanzamiento@l:b:Región,Fecha;x_clasificacion=Clasificación por edades@l:b:Sistema,Edad;x_ventas=Ventas
  ~Juego;genre=Género;modes=Modos de juego;x_jugadores=Jugadores
  ~Requisitos técnicos;x_requisitos=Requisitos técnicos@l:t:Componente,Mínimo,Recomendado`},
 pelicula:{menu:'Película', name:'film', key:'name', sub:['native_name'], spec:`
  name=Título;native_name=Título original;image=Cartel@i;caption=Pie de imagen@c
  ~Ficha técnica;director=Dirección;screenplay=Guion;based_on=Basada en;producer=Producción;starring=Reparto@l:b:Intérprete,Personaje;cinematography=Fotografía;editing=Montaje;music=Música;studio=Productora;distributor=Distribución
  ~Datos y cifras;released=Estreno@l:b:Fecha,Lugar;runtime=Duración;country=País;language=Idioma;x_genero=Género;budget=Presupuesto;gross=Recaudación;x_barras=Presupuesto y recaudación@bars:budget,gross
  ~Premios;x_premios=Premios@l:t:Premio,Categoría,Resultado`},
 equipo:{menu:'Equipo deportivo', name:'football club', key:'clubname', sub:['nickname'], kpi:['founded','capacity','x_total'], spec:`
  clubname=Nombre;nickname=Apodo;image=Escudo@i;caption=Pie de imagen@c
  ~Datos generales;fullname=Nombre completo;founded=Fundación;x_ciudad=Ciudad;x_pais=País;x_colores=Colores@l:c:Color,Nombre
  ~Instalaciones;ground=Estadio;capacity=Capacidad@n
  ~Dirección;chairman=Presidente;manager=Entrenador
  ~Competición;league=Liga;season=Temporada;position=Posición;x_estadisticas=Estadísticas@l:t:PJ,G,E,P,GF,GC
  ~Títulos;x_total=Títulos totales@n;x_titulos=Títulos@l:t:Competición,N.º,Último
  ~Plantilla;x_plantilla=Plantilla@l:t:N.º,Jugador,Posición
  ~Rivalidades;x_rivales=Rivalidades@l:b:Rival,Clásico
  ~Enlaces;website=Sitio web@a`},
 historico:{menu:'País histórico', name:'country', key:'common_name', sub:['conventional_long_name','life_span'], kpi:['x_duracion','stat_area1','stat_pop1'], spec:`
  common_name=Nombre;conventional_long_name=Nombre oficial;life_span=Periodo de existencia
  image_flag=Bandera histórica@i;image_coat=Escudo@i;image_map=Mapa histórico@i;map_caption=Pie del mapa@c
  national_motto=Lema
  ~Datos generales;status=Estatus;capital=Capital;official_languages=Idiomas@l:b:Idioma;religion=Religión;currency=Moneda
  ~Gobierno;government_type=Sistema político;gobernantes=Gobernantes@l:p:Periodo,Nombre:year_leader#,leader#
  ~Historia;x_duracion=Años de duración;year_start=Año de fundación;event_start=Fundación;year_end=Año de disolución;event_end=Disolución;eventos=Hitos@l:h:Año,Hecho:date_event#,event#
  ~Territorio y población;stat_area1=Superficie@u:km2:raw;stat_year1=Año de la cifra;stat_pop1=Población@n
  ~Predecesores y sucesores;x_nav=Predecesores y sucesores@nav:anteriores,posteriores;anteriores=Estados predecesores@l:n:Estado:p#;posteriores=Estados sucesores@l:n:Estado:s#`},
 unidad:{menu:'Unidad militar', name:'military unit', key:'unit_name', color:'#c3d6ef', sub:['x_designacion'], spec:`
  unit_name=Nombre;x_designacion=Designación;image=Insignia@i;caption=Pie de imagen@c
  ~Información;dates=Fundación y actividad;country=País;branch=Rama militar;type=Tipo de unidad;role=Función;size=Personal;command_structure=Organización superior;garrison=Cuartel general;x_estado=Estado;motto=Lema
  ~Mando;current_commander=Comandante;notable_commanders=Comandantes destacados@l:b:Nombre,Periodo
  ~Organización;x_subunidades=Unidades subordinadas@l:t:Unidad,Función
  ~Equipamiento;x_equipo=Equipamiento@l:t:Tipo,Modelo,Cantidad
  ~Historial;battles=Batallas@l:b:Batalla,Año;decorations=Condecoraciones@l:b:Condecoración;x_historial=Cronología@l:h:Año,Hecho
  ~Emblemas;identification_symbol=Emblema 1@i;identification_symbol_2=Emblema 2@i`},
 satelite:{menu:'Satélite', name:'spaceflight', key:'name', color:'#dfe3f3', sub:['mission_type'], kpi:['orbit_altitude','launch_mass','mission_duration'], spec:`
  name=Nombre;mission_type=Tipo de misión;image=Render del satélite@i;image_caption=Pie de imagen@c
  ~Misión;COSPAR_ID=Designación internacional;SATCAT=N.º SATCAT;operator=Operador;x_pais=País;x_mision=Objetivo;mission_duration=Vida útil;x_estado=Estado operativo;website=Sitio web@a
  ~Nave;spacecraft_bus=Plataforma;manufacturer=Fabricante;launch_mass=Masa@u:kg;dimensions=Dimensiones;power=Potencia
  ~Lanzamiento;launch_date=Fecha de lanzamiento;launch_rocket=Vehículo lanzador;launch_site=Lugar de lanzamiento;launch_contractor=Contratista
  ~Órbita;orbit_reference=Sistema de referencia;orbit_regime=Órbita;orbit_altitude=Altitud orbital@u:km;orbit_inclination=Inclinación (°);orbit_period=Periodo orbital (min)
  ~Instrumentos;instruments=Instrumentos@l:b:Instrumento,Función
  ~Fin de la misión;disposal_type=Tipo de retiro;deactivated=Desactivación`},
 distribucion:{menu:'Centro de distribución', name:'', key:'x_nombre', color:'#fbe7c6', sub:['x_tipo'], kpi:['x_superficie','x_diaria','x_andenes'], spec:`
  x_nombre=Nombre;x_tipo=Tipo de instalación;x_foto=Fotografía@i;x_pie=Pie de imagen@c
  ~Ubicación;x_operador=Operador;x_ubicacion=Ubicación;x_direccion=Dirección;x_coord=Coordenadas;x_mapa=Mapa@i:dot
  ~Instalación;x_apertura=Apertura;x_superficie=Superficie@u:m2;x_andenes=Andenes@n;x_empleados=Empleados@n
  ~Capacidad;x_almacen=Almacenamiento@u:m3;x_tarimas=Posiciones de tarima@n;x_diaria=Paquetes por día@n
  ~Flota;x_flota=Flota asociada@l:t:Vehículo,Unidades
  ~Cobertura;x_cobertura=Cobertura geográfica@l:t:Zona,Entrega
  ~Tecnología;x_tecnologia=Almacenamiento@l:b:Tecnología;x_sistemas=Sistemas de gestión@l:b:Sistema
  ~Horarios;x_horarios=Horarios de operación@l:t:Días,Horario`}
};
