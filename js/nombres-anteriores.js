// Nombres de parámetros que cambiaron

// Las cajas guardadas y el wikitexto con nombres viejos se pasan a los de hoy. Formato: viejo:nuevo
const ANTES = Object.fromEntries(Object.entries({
  ciudad: 'settlement_type:type,image_skyline:image,image_caption:caption,timezone1:time_zone',
  empresa: 'hq_location:headquarters_location,subsid:subsidiaries',
  vehiculo: 'powerout:power_output',
  buque: 'Ship name:name,Ship image:image,Ship caption:image_caption,Ship country:country,Ship operator:operator,Ship builder:builder,Ship laid down:laid_down,Ship launched:launched,Ship in service:in_service,Ship out of service:out_of_service,Ship identification:identification,Ship status:status,Ship class:class,Ship type:type,Ship displacement:displacement,Ship length:length,Ship beam:beam,Ship draught:draught,Ship propulsion:propulsion,Ship speed:speed,Ship range:range,Ship complement:complement,Ship capacity:capacity',
  edificio: 'start_date:construction_start_date,architectural_height:architectural',
  equipo: 'clubname:name,fullname:full_name',
  torneo: 'tourney_name:name,country:host_country,champion:champions_other,second:runner_up_other,third:third_place_other,fourth:fourth_place_other,player:best_player,goalkeeper:best_goalkeeper,prevseason:prev_season,nextseason:next_season',
  olimpicos: 'name:x_nombre,logo:image,previous:prev',
  formula1: 'Course km:Course_km,Distance laps:Distance_laps,Date:Fulldate',
  boxeo: 'Fight Date:fight date',
  festival: 'caption:image_caption,first:inaugurated,last:most_recent,organised:organizer',
  concurso: 'caption:x_caption',
  huracan: 'caption:image_caption',
  terremoto: 'title:name,local-date:local_date,local-time:local_time,intensity:max_intensity,countries affected:areas_affected',
  protesta: 'title:name,partof:part_of,place:location,leadfigures1:lead_figures1,leadfigures2:lead_figures2,howmany1:how_many1,howmany2:how_many2,deaths:fatalities',
  ataque: 'title:name,partof:part_of,fatalities:deaths',
  evento: 'title:name,caption:image_caption',
  aeropuerto: 'city-served:area_served,elevation-m:elevation_m,stat1-data:stat1_data',
  carretera: 'map_caption:map_notes',
  museo: 'collection:collections,publictransit:public_transit',
  monumento: 'beginning_date:begin,completion_date:complete,opened:open,restored_date:restore',
  idioma: 'nativename:native_name,mapcaption:map_caption',
  partidopol: 'foundation:founded,position:political_position,international:international_affiliation',
  premio: 'year:first_award,year2:final_award',
}).map(([id,l]) => ['a:'+id, Object.fromEntries(l.split(',').map(x => x.split(':')))]));
// Otros nombres vigentes que esta página escribe de una sola forma
const OTROS = {'a:torneo':{champions:'champions_other', runner_up:'runner_up_other', third_place:'third_place_other', fourth_place:'fourth_place_other'}};

function nombresDeHoy(id, v, otros){
  const cambia = {...ANTES[id], ...(otros ? OTROS[id] : {})}, nuevo = k => Object.hasOwn(cambia,k) ? cambia[k] : id === 'a:aeropuerto' && /^r\d+-/.test(k) ? k.replace(/-/g,'_') : k;
  const pasa = o => Object.fromEntries([...Object.entries(o).map(([k,x]) => [nuevo(k), x]), ...Object.entries(o).filter(([k]) => nuevo(k) === k)]);
  const r = pasa(v);
  for(const m of ['_i','_u','_d']) if(r[m] && typeof r[m] === 'object') r[m] = pasa(r[m]);
  return r;
}
