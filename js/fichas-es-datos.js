// Fichas de Wikipedia en español: definición de campos

// Ficha de Juegos Olímpicos de Wikipedia en español, con sus parámetros reales
//   o:lista  opciones    f  fecha que pasa a {{Fecha}}    ed / loc / crono  renglones que juntan varios campos
const OPC = {juegos:[['verano','Juegos Olímpicos de Verano'],['invierno','Juegos Olímpicos de Invierno'],['verano_juv','Juegos Olímpicos de la Juventud'],['invierno_juv','Juegos Olímpicos de la Juventud de Invierno'],['intercalado','Juegos Olímpicos intercalados'],['para_verano','Juegos Paralímpicos de Verano'],['para_invierno','Juegos Paralímpicos de Invierno'],['panamericanos','Juegos Panamericanos'],['parapanamericanos','Juegos Parapanamericanos'],['suramericanos','Juegos Suramericanos'],['suramericanos_juv','Juegos Suramericanos de la Juventud'],['suramericanos_playa','Juegos Suramericanos de Playa'],['centroaycaribe','Juegos Centroamericanos y del Caribe'],['centroamericano','Juegos Deportivos Centroamericanos'],['mancomunidad','Juegos de la Mancomunidad'],['asiáticos','Juegos Asiáticos'],['asiáticos_playa','Juegos Asiáticos de Playa'],['asiáticos_inv','Juegos Asiáticos de Invierno'],['sudeste_asiático','Juegos del Sudeste Asiático'],['universiadas','Juegos Universitarios'],['bolivarianos','Juegos Bolivarianos'],['panafricanos','Juegos Panafricanos'],['mediterráneos','Juegos Mediterráneos'],['nacionales_col','Juegos Deportivos Nacionales de Colombia'],['paranacionales_col','Juegos Deportivos Paranacionales de Colombia'],['nacionales_col_playa','Juegos Deportivos Nacionales de Mar y Playa de Colombia'],['nacionales_crc','Juegos Deportivos Nacionales de Costa Rica'],['europeos','Juegos Europeos'],['pacífico','Juegos del Pacífico']]};
ADV.olimpicos.menu = 'Juegos Olímpicos (en inglés)';
ADV.juegos = {g:'ev', menu:'Juegos Olímpicos', busca:'ficha olimpiadas paralimpicos panamericanos centroamericanos asiaticos juventud suramericanos', name:'juegos', full:'Ficha de Juegos Olímpicos', key:'nombre', spec:`
  nombre=Nombre;tipo=Tipo de juegos@o:juegos;edición=Edición (XXX);x_edicion=Edición@ed:edición,tipo
  imagen=Imagen@i;pie_imagen=Pie de imagen@c;tamaño=Tamaño de la imagen
  ciudad=Ciudad;país=País;país_nombre=Nombre del país (si es otro);país_alt=Variante de la bandera;x_lugar=Localización@loc:ciudad,país,país_nombre,país_alt,tamaño
  ~Participantes;países=Países;atletas=Deportistas
  ~_Eventos y lema;eventos=Eventos;lema=Lema
  ~Ceremonias;apertura=Apertura@f;clausura=Clausura@f;inaugurados_por=Inaugurado por
  ~Juramentos;juramento_atleta=Deportista;juramento_juez=Juez;juramento_entrenador=Entrenador
  ~_Llama y estadio;llama=Llama olímpica;estadio=Estadio olímpico
  ~Elección de la sede (solo si aún no hay sede);elección=Fecha de elección@f;sede_elección=Lugar de elección;candidatas=Candidatas;aspirantes=Aspirantes
  ~Cronología;año_anterior=Año anterior;edición_anterior=Edición anterior;año_siguiente=Año siguiente;edición_siguiente=Edición siguiente;x_crono=Cronología@crono:año_anterior,edición_anterior,año_siguiente,edición_siguiente`};
ADV = Object.fromEntries(Object.entries(ADV).flatMap(([k,a]) => k === 'juegos' ? [] : k === 'olimpicos' ? [['juegos',ADV.juegos],[k,a]] : [[k,a]]));
// Ficha de competición deportiva de Wikipedia en español. «~?» marca las secciones que empiezan ocultas
const carrera = n => { const s = n === 1 ? '' : '_r'+n, r = '_r'+n; return `
  ~?Motor: carrera ${n};fecha${r}=Fecha;vueltas${r}=Vueltas;pole_país${s}=País de la pole;pole_piloto${s}=Pole position;pole_equipo${s}=Equipo de la pole;pole_tiempo${s}=Tiempo de la pole
  primero${r}=🥇 Primero;primero_equipo${r}=Equipo del 1.º;segundo${r}=🥈 Segundo;segundo_equipo${r}=Equipo del 2.º;tercero${r}=🥉 Tercero;tercero_equipo${r}=Equipo del 3.º
  vuelta_rápida_país${s}=País de la vuelta rápida;vuelta_rápida_piloto${s}=Vuelta rápida;vuelta_rápida_equipo${s}=Equipo de la vuelta rápida;vuelta_rápida_tiempo${s}=Tiempo de la vuelta rápida`; };
ADV.competicion = {g:'ev', menu:'Competición deportiva', busca:'ficha torneo campeonato liga deporte tenis ciclismo beisbol voleibol rugby motor copa', name:'competicion', full:'Ficha de competición deportiva', key:'nombre', sub:['nombre_original','tipo'], spec:`
  nombre=Nombre;nombre_original=Nombre original;tipo=Tipo o edición;imagen=Imagen@i;imagen_pie=Pie de imagen@c;imagen_tamaño=Tamaño de la imagen@oculto
  ~Datos generales;deporte=Deporte;recinto=Recinto;ubicación=Ubicación;país=País;asociación=Asociación;confederación=Confederación;categoría=Categoría;modalidad=Modalidad
  fecha=Año;fecha de inicio=Fecha de inicio@f;fecha de cierre=Fecha de cierre@f;edición=Edición;cantidad de torneos=Cantidad de torneos;num_de_ediciones=Ediciones;primera_edición=Primera edición;última_edición=Última edición;inicio=Inicio
  promoción=Promoción;marca=Marca;clima=Clima;organizador=Organizador;patrocinador=Patrocinador;televisión=Televisión;premio=Premio;recaudación=Recaudación;mod_masculinas=Modalidades masculinas;mod_femeninas=Modalidades femeninas;página web=Sitio web@a
  ~Palmarés;defensor del título=Defensor del título;posición=Posición;campeón=Campeón;campeona=Campeona;subcampeón=Subcampeón;subcampeona=Subcampeona
  primero=🥇 Primero;primero_tiempo=Tiempo del 1.º;primero_equipo=Equipo del 1.º;ganador=Ganador;ganador_equipo=Equipo del ganador;ganador_velocidad=Velocidad del ganador;segundo=🥈 Segundo;segundo_tiempo=Tiempo del 2.º;segundo_equipo=Equipo del 2.º;tercero=🥉 Tercero;tercero_tiempo=Tiempo del 3.º;tercero_equipo=Equipo del 3.º;cuarto=Cuarto lugar
  finalistas=Finalistas;semifinalistas=Semifinalistas;oro=🥇 Oro;plata=🥈 Plata;bronce=🥉 Bronce;MVP=MVP;mejor_jugador=Mejor jugador;mejor_jugadora=Mejor jugadora;mejor_portero=Mejor portero;mejor_portera=Mejor portera;podios=Otros puestos@l:p:Puesto,Nombre:nom_podio#,podio#
  ~Estadísticas;asistentes=Asistentes;participantes=Participantes;partidos=Partidos;victorias=Victorias;derrotas=Derrotas;anotaciones=Anotaciones;goles=Goles;goleador=Goleador;goleadora=Goleadora;goleadores=Goleadores;goleadoras=Goleadoras;maximo_goleador=Máximo goleador;mayor_anotador=Mayor anotador;mayor_anotadora=Mayor anotadora;equipo del goleador=Equipo del goleador;estadisticas=Otras estadísticas@l:p:Dato,Valor:est_nombre#,est#
  ~Clasificación a otros torneos;clasificaciones=Clasificados@l:p:Torneo,Clasificado:torneo#,clasificado#
  ~?Ascensos y descensos;ascendidos=Ascendidos;descendidos=Descendidos;ascenso=Asciende a;descenso=Desciende a;s1=S1;s2=S2
  ~?Autoridades;entrenador en jefe=Entrenador en jefe;gerente=Gerente;propietario=Propietario
  ~?Tenis;superficie=Superficie;cuadro=Cuadro;individual masculino=Individual masculino;individual femenino=Individual femenino;dobles masculino=Dobles masculino;dobles femenino=Dobles femenino;dobles mixto=Dobles mixto;defensora del título=Defensora del título;defensores del título=Defensores del título;defensoras del título=Defensoras del título
  ~?Voleibol;mejor_anotador=Mejor anotador;mejor_ataque=Mejor ataque;mejor_bloqueo=Mejor bloqueo;mejor_servicio=Mejor servicio;mejor_recepción=Mejor recepción;mejor_defensa=Mejor defensa;mejor_líbero=Mejor líbero
  ~?Rugby y equipos;mayor_anotador_ensayos=Más ensayos;equipos=Equipos
  ~?Ciclismo;país2=Países;región=Región;equipos_participantes=Equipos participantes;creación=Creación;formato=Formato;último_ganador=Último ganador;más_victorias=Más victorias;más_etapas=Más etapas;última_ganadora=Última ganadora;última_ganadora2=Última ganadora (2);más_victorias2=Más victorias (2);más_etapas2=Más etapas (2);último_ganador3=Último ganador (3);más_victorias3=Más victorias (3);más_etapas3=Más etapas (3)
  ~?Motor: datos generales;más_victorias_p=Más victorias (piloto);más_victorias_c=Más victorias (copiloto);más_victorias_e=Más victorias (equipo);tipo_circuito=Tipo de circuito;longitud=Longitud;longitud_km=Longitud (km);longitud_mi=Longitud (mi);vueltas=Vueltas;total_km=Total (km);total_mi=Total (mi);líderes=Líderes;tipo1=Tipo 1;descripcióntipo1=Descripción 1;tipo2=Tipo 2;descripcióntipo2=Descripción 2;Indy500_novato_del_año=Novato del año (Indy 500);Indy500_mayor_líder=Mayor líder (Indy 500)
  ${[1,2,3,4].map(carrera).join('')}
  ~?Videojuegos;serie torneo=Serie;invitado=Invitado;videojuegoscant=Cantidad de videojuegos;recompensa=Recompensa;torneovideojuegodificultad=Dificultad;cantidad participantes=Cantidad de participantes;videojuego puntajemasc=Puntaje masculino;videojuego puntajefem=Puntaje femenino;ganadores=Ganadores
  ~Cronología;sucesion=Cronología@l:s:Anterior,Actual,Siguiente:anterior#1,actual#1,siguiente#1`};
ADV = Object.fromEntries(Object.entries(ADV).flatMap(([k,a]) => k === 'competicion' ? [] : k === 'torneo' ? [['competicion',ADV.competicion],[k,a]] : [[k,a]]));
