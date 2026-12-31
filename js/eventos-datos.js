// Eventos y otras plantillas populares: definición de campos

// ---- Eventos y otras cosas populares (mismo motor que las avanzadas) ----
//   vs:equipo1,tantos1,equipo2,tantos2  marcador    l:e  candidaturas con barra de porcentaje
Object.assign(ADV, {
 eleccion:{g:'ev', menu:'Elección', busca:'elecciones votacion presidencial', name:'election', key:'election_name', sub:['x_ambito'], kpi:['election_date','turnout','seats_for_election'], spec:`
  election_name=Nombre;x_ambito=Ámbito;election_date=Fecha
  ~Datos generales;country=País;type=Tipo de elección;seats_for_election=Cargos en juego;majority_seats=Escaños para mayoría;registered=Votantes registrados@n;turnout=Participación
  ~Candidaturas;image1=Candidatura 1@i;image2=Candidatura 2@i;candidatos=Candidaturas@l:e:Candidatura,Partido,Votos,%,Color:candidate#,party#,popular_vote#,percentage#,color#
  ~Mapa;map_image=Mapa de resultados@i;map_caption=Pie del mapa@c
  ~Cargo;title=Cargo;before_election=Titular anterior;before_party=Partido anterior;after_election=Electo;after_party=Partido electo
  ~Cronología;x_nav=Elecciones@nav:previous_election,next_election;previous_election=Anterior@l:n:Elección;next_election=Siguiente@l:n:Elección`},
 torneo:{g:'ev', menu:'Mundial o torneo de fútbol', busca:'copa del mundo campeonato eurocopa copa america', name:'international football competition', key:'name', sub:['other_titles'], kpi:['num_teams','matches','goals'], spec:`
  name=Nombre;other_titles=Nombre oficial;year=Año;image=Logotipo@i;caption=Pie de imagen@c
  ~Sede;host_country=País anfitrión;dates=Fechas;num_teams=Equipos@n;venues=Estadios@n;cities=Ciudades@n
  ~Resultados;champions_other=🥇 Campeón;count=Títulos del campeón@n;runner_up_other=🥈 Subcampeón;third_place_other=🥉 Tercer lugar;fourth_place_other=Cuarto lugar
  ~Estadísticas;matches=Partidos@n;goals=Goles@n;attendance=Asistencia@n;top_scorer=Goleador;best_player=Mejor jugador;best_goalkeeper=Mejor portero
  ~Cronología;x_nav=Ediciones@nav:prev_season,next_season;prev_season=Anterior@l:n:Edición;next_season=Siguiente@l:n:Edición`},
 partido:{g:'ev', menu:'Partido de fútbol', busca:'final clasico juego', name:'football match', key:'title', sub:['event'], spec:`
  title=Nombre;event=Competición;image=Imagen@i;caption=Pie de imagen@c
  x_marcador=Marcador@vs:team1,team1score,team2,team2score;team1=Equipo 1;team1score=Goles 1;team2=Equipo 2;team2score=Goles 2;details=Detalle del resultado@c
  ~Goles;x_goles=Goles@l:t:Min.,Jugador,Equipo
  ~Datos del partido;date=Fecha;stadium=Estadio;city=Ciudad;referee=Árbitro;attendance=Asistencia@n;weather=Clima;man_of_the_match1a=Jugador del partido
  ~Cronología;x_nav=Ediciones@nav:previous,next;previous=Anterior@l:n:Edición;next=Siguiente@l:n:Edición`},
 olimpicos:{g:'ev', menu:'Juegos Olímpicos', busca:'olimpiadas panamericanos', name:'Olympic games', key:'x_nombre', sub:['motto'], kpi:['nations','athletes','events'], spec:`
  x_nombre=Nombre;motto=Lema;image=Emblema@i;caption=Pie de imagen@c
  ~Sede;host_city=Ciudad anfitriona;stadium=Estadio;opening=Inauguración;closing=Clausura;opened_by=Inaugurados por;cauldron=Encendido del pebetero
  ~Participación;nations=Países@n;athletes=Atletas@n;events=Eventos@n
  ~Medallero;x_medallero=Medallero@l:t:País,🥇,🥈,🥉
  ~Cronología;x_nav=Ediciones@nav:prev,next;prev=Anterior@l:n:Edición;next=Siguiente@l:n:Edición`},
 formula1:{g:'ev', menu:'Carrera de Fórmula 1', busca:'gran premio f1 automovilismo', name:'Grand Prix race report', key:'x_titulo', sub:['Official name'], kpi:['Distance_laps','Course_km','Attendance'], spec:`
  x_titulo=Título;Official name=Nombre oficial;Image=Trazado@i;Caption=Pie de imagen@c
  ~Datos de la carrera;Year=Año;Grand Prix=Gran Premio;Country=País;Fulldate=Fecha;Location=Lugar;Course=Tipo de circuito;Course_km=Longitud del circuito@u:km:raw;Distance_laps=Vueltas@n;Weather=Clima;Attendance=Asistencia@n
  ~Pole position;Pole_Driver=Piloto;Pole_Team=Equipo;Pole_Time=Tiempo
  ~Vuelta rápida;Fast_Driver=Piloto;Fast_Team=Equipo;Fast_Time=Tiempo;Fast_Lap=Vuelta
  ~Podio;First_Driver=🥇 Primero;First_Team=Equipo;Second_Driver=🥈 Segundo;Second_Team=Equipo;Third_Driver=🥉 Tercero;Third_Team=Equipo`},
 boxeo:{g:'ev', menu:'Pelea de boxeo', busca:'box combate mma', name:'boxing match', key:'Fight Name', sub:['titles'], spec:`
  Fight Name=Nombre;titles=Títulos en juego;image=Cartel@i;caption=Pie de imagen@c
  x_marcador=Púgiles@vs:fighter1,,fighter2,;fighter1=Púgil 1;fighter2=Púgil 2;result=Resultado@c
  ~Cara a cara;x_ficha=Cara a cara@l:t:Dato,Púgil 1,Púgil 2
  ~Datos de la pelea;fight date=Fecha;location=Lugar;x_asaltos=Asaltos@n;x_arbitro=Árbitro;x_asistencia=Asistencia@n;x_tv=Transmisión`},
 lucha:{g:'ev', menu:'Función de lucha libre', busca:'wrestling wwe pago por evento', name:'professional wrestling event', key:'name', sub:['tagline'], spec:`
  name=Nombre;tagline=Eslogan;image=Cartel@i;caption=Pie de imagen@c
  ~Datos del evento;promotion=Empresa;brand=Marca;date=Fecha;city=Ciudad;venue=Recinto;attendance=Asistencia@n;buyrate=Compras
  ~Cartelera;x_luchas=Cartelera@l:t:Lucha,Ganador
  ~Cronología;x_nav=Eventos@nav:lastevent,nextevent;lastevent=Anterior@l:n:Evento;nextevent=Siguiente@l:n:Evento`},
 festival:{g:'ev', menu:'Festival', busca:'feria musica carnaval', name:'recurring event', key:'name', sub:['genre'], kpi:['attendance','x_dias','x_ediciones'], spec:`
  name=Nombre;genre=Tipo;image=Cartel@i;image_caption=Pie de imagen@c
  ~Datos generales;status=Estado;frequency=Frecuencia;venue=Recinto;location=Ubicación;country=País;inaugurated=Primera edición;most_recent=Edición más reciente;x_ediciones=Ediciones@n;x_dias=Duración (días)@n
  ~Asistencia y organización;attendance=Asistencia@n;organizer=Organización;sponsor=Patrocinio
  ~Cartel;x_cartel=Cartel@l:t:Escenario,Artista,Día
  ~Enlaces;website=Sitio web@a`},
 gira:{g:'ev', menu:'Gira o concierto', busca:'tour musica', name:'concert', key:'concert_tour_name', sub:['artist'], kpi:['number_of_shows','attendance','gross'], spec:`
  concert_tour_name=Nombre;artist=Artista;image=Cartel@i;image_caption=Pie de imagen@c
  ~Datos de la gira;type=Tipo;location=Regiones;album=Álbum;start_date=Inicio;end_date=Fin;number_of_legs=Etapas@n;number_of_shows=Conciertos@n;attendance=Asistencia@n;gross=Recaudación
  ~Etapas;x_etapas=Etapas@l:t:Etapa,Conciertos
  ~Repertorio;x_canciones=Repertorio@l:b:Canción
  ~Cronología;x_nav=Giras@nav:last_tour,next_tour;last_tour=Anterior@l:n:Gira;next_tour=Siguiente@l:n:Gira`},
 premios:{g:'ev', menu:'Entrega de premios', busca:'ceremonia oscar gala goya grammy', name:'film awards', key:'award', sub:['number'], spec:`
  award=Premio;number=Edición;image=Cartel@i;caption=Pie de imagen@c
  ~Ceremonia;date=Fecha;site=Recinto;host=Presentación;producer=Producción;director=Dirección
  ~Ganadores;x_ganadores=Ganadores@l:t:Categoría,Ganador;most_wins=Más premios;most_nominations=Más nominaciones
  ~Transmisión;network=Cadena;duration=Duración;ratings=Audiencia
  ~Cronología;x_nav=Ediciones@nav:last,next;last=Anterior@l:n:Edición;next=Siguiente@l:n:Edición`},
 concurso:{g:'ev', menu:'Festival de la canción', busca:'eurovision concurso musica', name:'song contest', key:'name', sub:['theme'], kpi:['entries','winner'], spec:`
  name=Nombre;year=Año;theme=Lema;logo=Logotipo@i;x_caption=Pie de imagen@c
  ~Fechas;semi1=Semifinal 1;semi2=Semifinal 2;final=Final
  ~Organización;venue=Recinto;presenters=Presentación;director=Dirección;broadcaster=Cadena anfitriona
  ~Participantes;entries=Participantes@n;debut=Debuts;return=Regresos;withdraw=Retiros
  ~Resultados;vote=Sistema de votación;winner=🏆 Ganador;x_tabla=Clasificación@l:t:Lugar,País,Puntos`},
 festividad:{g:'ev', menu:'Festividad', busca:'dia festivo fiesta celebracion navidad', name:'holiday', key:'holiday_name', sub:['type'], spec:`
  holiday_name=Nombre;type=Tipo;image=Imagen@i;caption=Pie de imagen@c
  ~Datos generales;observedby=Celebrada por;significance=Significado;begins=Comienza;ends=Termina;date=Fecha;frequency=Frecuencia
  ~Tradiciones;celebrations=Celebraciones@l:b:Celebración;observances=Observancias@l:b:Observancia;relatedto=Relacionada con
  ~Próximas fechas;x_fechas=Próximas fechas@l:t:Año,Fecha`},
 huracan:{g:'ev', menu:'Huracán o tormenta', busca:'ciclon tifon tropical', name:'weather event', key:'name', color:'#d5e6f3', sub:['x_categoria'], kpi:['x_vientos','x_presion','x_muertes'], spec:`
  name=Nombre;x_categoria=Categoría;image=Imagen satelital@i;image_caption=Pie de imagen@c
  ~Historia meteorológica;formed=Formación;dissipated=Disipación;x_vientos=Vientos máximos@u:kmh;x_presion=Presión mínima (hPa);x_trayectoria=Trayectoria@i
  ~Efectos;x_muertes=Muertes;x_danos=Daños;x_zonas=Zonas afectadas@l:b:Zona
  ~Evolución;x_evolucion=Evolución@l:h:Fecha,Estado`},
 terremoto:{g:'ev', menu:'Terremoto', busca:'sismo temblor', name:'earthquake', key:'name', color:'#eadfd3', kpi:['magnitude','depth','casualties'], spec:`
  name=Nombre;image=Imagen@i;caption=Pie de imagen@c;map2=Mapa del epicentro@i:dot
  ~Datos del sismo;local_date=Fecha local;local_time=Hora local;magnitude=Magnitud;depth=Profundidad@u:km;duration=Duración;coordinates=Epicentro;type=Tipo;max_intensity=Intensidad máxima
  ~Efectos;areas_affected=Zonas afectadas;damage=Daños;casualties=Víctimas;tsunami=Tsunami;landslide=Deslizamientos;aftershocks=Réplicas`},
 epidemia:{g:'ev', menu:'Epidemia o pandemia', busca:'brote virus enfermedad', name:'outbreak', key:'name', color:'#e3eddc', kpi:['confirmed_cases','deaths','territories'], spec:`
  name=Nombre;image=Imagen@i;caption=Pie de imagen@c
  ~Datos generales;disease=Enfermedad;virus_strain=Agente;location=Ubicación;origin=Origen;first_case=Primer caso;date=Fecha
  ~Cifras;confirmed_cases=Casos confirmados@n;recovery_cases=Recuperados@n;deaths=Muertes@n;territories=Territorios@n;x_casos=Casos por año@l:v:Año,Casos
  ~Enlaces;website=Sitio web@a`},
 protesta:{g:'ev', menu:'Protesta o movimiento', busca:'manifestacion revolucion disturbios marcha', name:'civil conflict', key:'name', sub:['part_of'], spec:`
  name=Nombre;part_of=Parte de;image=Imagen@i;caption=Pie de imagen@c
  ~Datos generales;date=Fecha;location=Lugar;causes=Causas@l:b:Causa;goals=Objetivos@l:b:Objetivo;methods=Métodos;result=Resultado;status=Estado
  ~Participantes;x_nav=Partes@nav:side1,side2;side1=Parte 1@l:n:Grupo;side2=Parte 2@l:n:Grupo;lead_figures1=Figuras de la parte 1;lead_figures2=Figuras de la parte 2;how_many1=Participantes (parte 1);how_many2=Participantes (parte 2)
  ~Saldo;fatalities=Muertes;injuries=Heridos;arrests=Detenidos
  ~Cronología;x_cronologia=Cronología@l:h:Fecha,Hecho`},
 ataque:{g:'ev', menu:'Atentado o ataque', busca:'ataque civil', name:'civilian attack', key:'name', sub:['part_of'], spec:`
  name=Nombre;part_of=Parte de;image=Imagen@i;caption=Pie de imagen@c;map=Mapa@i:dot
  ~Datos generales;location=Lugar;coordinates=Coordenadas;date=Fecha;time=Hora;target=Objetivo;type=Tipo de ataque
  ~Saldo;deaths=Muertes;injuries=Heridos
  ~Investigación;perpetrators=Responsables;motive=Motivo;verdict=Sentencia`},
 accidente:{g:'ev', menu:'Accidente aéreo', busca:'avion vuelo siniestro', name:'aircraft occurrence', key:'name', kpi:['occupants','fatalities','survivors'], spec:`
  name=Nombre;image=Imagen@i;caption=Pie de imagen@c
  ~Accidente;date=Fecha;summary=Causa;site=Lugar;coordinates=Coordenadas
  ~Aeronave;aircraft_type=Modelo;operator=Operador;tail_number=Matrícula;origin=Origen;stopover=Escala;destination=Destino
  ~Personas a bordo;occupants=Ocupantes@n;passengers=Pasajeros@n;crew=Tripulación@n;fatalities=Muertes@n;injuries=Heridos@n;survivors=Supervivientes@n
  ~Investigación;x_investigacion=Cronología@l:h:Fecha,Hecho`},
 evento:{g:'ev', menu:'Evento en general', busca:'suceso acontecimiento conferencia exposicion', name:'event', key:'name', sub:['theme'], spec:`
  name=Nombre;theme=Tema;image=Imagen@i;image_caption=Pie de imagen@c
  ~Datos generales;date=Fecha;time=Hora;venue=Recinto;location=Lugar;coordinates=Coordenadas;type=Tipo;also_known_as=También llamado
  ~Organización;organisers=Organizadores;participants=Participantes;budget=Presupuesto;outcome=Resultado
  ~Programa;x_programa=Programa@l:t:Hora,Actividad
  ~Enlaces;website=Sitio web@a`},

 aeropuerto:{g:'mas', fijo:{stat1_header:['stat1_data','Pasajeros']}, menu:'Aeropuerto', name:'airport', key:'name', color:'#cddeff', sub:['x_codigos'], kpi:['stat1_data','x_destinos','x_puertas'], spec:`
  name=Nombre;x_codigos=Códigos;image=Fotografía@i;caption=Pie de imagen@c
  ~Datos generales;IATA=IATA;ICAO=OACI;type=Tipo;owner=Propietario;operator=Operador;area_served=Ciudad;location=Ubicación;opened=Apertura;hub=Base de@l:b:Aerolínea;elevation_m=Altitud@u:m:raw;coordinates=Coordenadas;website=Sitio web@a
  ~Pistas;pistas=Pistas@l:t:Dirección,Largo (m),Superficie:r#_number,r#_length_m,r#_surface
  ~Estadísticas;stat1_data=Pasajeros al año@n;x_destinos=Destinos@n;x_puertas=Puertas@n`},
 aerolinea:{g:'mas', menu:'Aerolínea', name:'airline', key:'airline', kpi:['fleet_size','destinations','founded'], spec:`
  airline=Nombre;logo=Logotipo@i;image=Fotografía@i;caption=Pie de imagen@c
  ~Datos generales;IATA=IATA;ICAO=OACI;callsign=Indicativo;founded=Fundación;hubs=Bases@l:b:Aeropuerto;alliance=Alianza;frequent_flyer=Programa de viajero;parent=Empresa matriz;headquarters=Sede;key_people=Personas clave@l:b:Nombre,Cargo
  ~Flota y destinos;fleet_size=Flota@n;destinations=Destinos@n;x_flota=Flota@l:t:Modelo,Unidades
  ~Enlaces;website=Sitio web@a`},
 rio:{g:'mas', menu:'Río', name:'river', key:'name', color:'#cfe3f5', kpi:['length','basin_size','discharge1_avg'], spec:`
  name=Nombre;image=Fotografía@i;image_caption=Pie de imagen@c;map=Mapa de la cuenca@i;map_caption=Pie del mapa@c
  ~Ubicación;subdivision_name1=Países;x_ciudades=Ciudades@l:b:Ciudad
  ~Curso;source1_location=Nacimiento;source1_elevation=Altitud del nacimiento@u:m;mouth=Desembocadura;mouth_location=Lugar de la desembocadura;length=Longitud@u:km
  ~Caudal;basin_size=Cuenca@u:km2;discharge1_avg=Caudal medio (m³/s)@n
  ~Afluentes;tributaries_left=Margen izquierda@l:b:Río;tributaries_right=Margen derecha@l:b:Río`},
 carretera:{g:'mas', menu:'Carretera', busca:'autopista', name:'road', key:'name', kpi:['length_km','x_carriles'], spec:`
  name=Nombre;x_escudo_flag=Señal@i;map=Mapa@i;map_notes=Pie del mapa@c
  ~Datos generales;country=País;maint=Administración;length_km=Longitud@u:km:raw;established=Apertura;x_carriles=Carriles;x_velocidad=Velocidad máxima@u:kmh
  ~Recorrido;terminus_a=Inicio;terminus_b=Fin;cities=Ciudades@l:b:Ciudad;x_cruces=Cruces principales@l:t:Km,Cruce`},
 puente:{g:'mas', menu:'Puente', name:'bridge', key:'name', kpi:['length','mainspan','height'], spec:`
  name=Nombre;image=Fotografía@i;caption=Pie de imagen@c
  ~Datos generales;carries=Uso;crosses=Cruza;locale=Ubicación;coordinates=Coordenadas;owner=Propietario
  ~Características;design=Diseño;material=Material;length=Longitud@u:m;width=Anchura@u:m;height=Altura@u:m;mainspan=Vano principal@u:m;lanes=Carriles@n
  ~Historia;designer=Diseño de;builder=Constructor;begin=Inicio de obras;open=Apertura;cost=Coste
  ~Tráfico;traffic=Tráfico diario@n;toll=Peaje`},
 museo:{g:'mas', menu:'Museo', name:'museum', key:'name', kpi:['visitors','established','x_piezas'], spec:`
  name=Nombre;image=Fotografía@i;caption=Pie de imagen@c
  ~Datos generales;established=Fundación;location=Ubicación;coordinates=Coordenadas;type=Tipo;director=Dirección;architect=Arquitecto;owner=Propietario
  ~Colección;collections=Colección;x_piezas=Piezas@n;x_obras=Obras destacadas@l:t:Obra,Autor
  ~Visitas;visitors=Visitantes al año@n;x_horarios=Horarios@l:t:Días,Horario;public_transit=Transporte;website=Sitio web@a`},
 monumento:{g:'mas', menu:'Monumento', name:'monument', key:'name', spec:`
  name=Nombre;image=Fotografía@i;caption=Pie de imagen@c
  ~Datos generales;location=Ubicación;coordinates=Coordenadas;designer=Diseño;type=Tipo;material=Material;height=Altura@u:m;length=Longitud@u:m
  ~Historia;begin=Inicio;complete=Finalización;open=Inauguración;dedicated_to=Dedicado a;restore=Restauración;website=Sitio web@a`},
 comida:{g:'mas', menu:'Comida o platillo', busca:'receta alimento gastronomia', name:'food', key:'name', color:'#f7ead2', sub:['alternate_name'], kpi:['x_tiempo','x_porciones','calories'], spec:`
  name=Nombre;alternate_name=Otros nombres;image=Fotografía@i;caption=Pie de imagen@c
  ~Origen;country=País de origen;region=Región;creator=Creador;year=Año
  ~Preparación;type=Tipo;course=Tiempo de comida;served=Se sirve;main_ingredient=Ingredientes principales@l:b:Ingrediente;variations=Variantes@l:b:Variante;x_tiempo=Tiempo (min)@n;x_porciones=Porciones@n
  ~Receta;x_receta=Receta@l:t:Ingrediente,Cantidad
  ~Información nutrimental;calories=Calorías@n;protein=Proteínas (g)@n;fat=Grasas (g)@n;carbohydrate=Carbohidratos (g)@n`},
 idioma:{g:'mas', menu:'Idioma', busca:'lengua', name:'language', key:'name', sub:['native_name'], spec:`
  name=Nombre;native_name=Nombre nativo;map=Mapa@i;map_caption=Pie del mapa@c
  ~Datos generales;states=Se habla en;region=Región;ethnicity=Pueblo;speakers=Hablantes;date=Año de la cifra
  ~Clasificación;familias=Familia@l:p:Nivel,Familia:,fam#;dialects=Dialectos@l:b:Dialecto;script=Escritura
  ~Estatus oficial;nation=Oficial en;agency=Regulado por
  ~Códigos;iso1=ISO 639-1;iso2=ISO 639-2;iso3=ISO 639-3
  ~Frases;x_frases=Frases@l:t:Español,Traducción`},
 partidopol:{g:'mas', menu:'Partido político', name:'political party', key:'name', sub:['slogan'], spec:`
  name=Nombre;slogan=Lema;logo=Logotipo@i;x_colores=Colores@l:c:Color,Nombre
  ~Dirección;leader=Liderazgo;secretary_general=Secretaría general;founder=Fundadores@l:b:Nombre;founded=Fundación;headquarters=Sede
  ~Ideas;ideology=Ideología@l:b:Ideología;political_position=Posición;international_affiliation=Afiliación internacional;membership=Militantes@n
  ~Representación;escanos=Escaños@l:p:Cámara,Escaños:seats#_title,seats#
  ~Enlaces;website=Sitio web@a`},
 premio:{g:'mas', menu:'Premio', name:'award', key:'name', sub:['awarded_for'], spec:`
  name=Nombre;awarded_for=Se otorga por;image=Imagen@i;caption=Pie de imagen@c
  ~Datos generales;presenter=Otorgado por;country=País;location=Lugar;reward=Dotación;first_award=Primera entrega;final_award=Última entrega;most_awards=Más premiado
  ~Ganadores;x_ganadores=Ganadores recientes@l:t:Año,Ganador
  ~Enlaces;website=Sitio web@a`},
 medicamento:{g:'mas', menu:'Medicamento', busca:'farmaco medicina', name:'drug', key:'drug_name', color:'#dcebe6', sub:['x_grupo'], spec:`
  drug_name=Nombre;x_grupo=Grupo;image=Estructura@i;caption=Pie de imagen@c
  ~Datos clínicos;tradename=Marcas comerciales;pregnancy_category=Embarazo;routes_of_administration=Vías de administración;ATC_prefix=Código ATC (prefijo);ATC_suffix=Código ATC (sufijo);legal_status=Estado legal
  ~Farmacocinética;bioavailability=Biodisponibilidad;metabolism=Metabolismo;elimination_half-life=Semivida;excretion=Excreción
  ~Identificadores;CAS_number=Número CAS;PubChem=PubChem;DrugBank=DrugBank
  ~Datos químicos;IUPAC_name=Nombre IUPAC;chemical_formula=Fórmula;molecular_weight=Masa molar`}
});
