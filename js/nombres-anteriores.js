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
}).map(([id,l]) => ['a:'+id, l]).concat(Object.entries({
  // resto del catálogo
  person: 'alma_mater:education',
  settlement: 'settlement_type:type,image_skyline:image,image_caption:caption,timezone1:time_zone',
  company: 'caption:image_caption,ISIN:isin,hq_location_city:headquarters_location,hq_location_country:headquarters_location,headquarters:headquarters_location,assets:total_assets,equity:total_equity,subsid:subsidiaries',
  software: 'subtitle:x_subtitle,genre:type',
  university: 'mottoeng:motto_eng,founder:founders,nickname:sports_nickname',
  building: 'named_for:etymology',
  'x:language': 'nativename:native_name,familycolor:family_color',
  'x:book': 'title_orig:original_title,country:publication_place,pub_date:publication_date,english_pub_date:english_publication_date',
  'x:song': 'B-side:b-side,writer:songwriter',
  'x:radio station': 'image_caption:caption',
  'x:artwork': 'image_file:image',
  'x:football biography': 'currentclub:current_club,clubnumber:club_number,youthyears1:youth_years1,youthclubs1:youth_clubs1,youthyears2:youth_years2,youthclubs2:youth_clubs2,nationalyears1:national_years1,nationalteam1:national_team1,nationalcaps1:national_caps1,nationalgoals1:national_goals1,manageryears1:manager_years1,managerclubs1:manager_clubs1,medaltemplates:medal_templates',
  'x:sportsperson': 'turnedpro:turned_pro,highestranking:highest_ranking,pb:personal_best,medaltemplates:medal_templates',
  'x:scientist': 'alma_mater:education,influences:x_influences,influenced:x_influenced',
  'x:military person': 'placeofburial:resting_place,serviceyears:service_years,servicenumber:service_number,unit:units,relations:relatives,laterwork:other_work',
  'x:officeholder': 'alma_mater:education,serviceyears:service_years',
  'x:writer': 'pseudonym:pen_name,nationality:citizenship,alma_mater:education,notableworks:notable_works',
  'x:mountain': 'photo:image,photo_caption:image_caption,map:image_map',
  'x:museum': 'collection:collections',
  'x:church': 'founded_date:founded',
  'x:planet': 'orbital_period:period',
  'x:website': 'url:website,type:website_type,author:creator,launch_date:launched',
  'x:school': 'school_district:district',
  'x:military conflict': 'partof:part_of,place:location,casus:x_casus',
  'x:organization': 'membership:num_members',
  'x:station': 'type:classification,image_caption:caption,owned:owner,bicycle:cyclepark',
})).map(([id,l]) => [id, Object.fromEntries(l.split(',').map(x => x.split(':')))]));
// Otros nombres vigentes que esta página escribe de una sola forma
const OTROS = {'a:torneo':{champions:'champions_other', runner_up:'runner_up_other', third_place:'third_place_other', fourth_place:'fourth_place_other'}};
// Datos que antes iban separados y hoy comparten un parámetro, con lo que se escribe entre ellos
const JUNTA = {alma_mater:'<br>', nationality:', ', hq_location_city:', ', hq_location_country:', '};

function nombresDeHoy(id, v, otros){
  const cambia = {...ANTES[id], ...(otros ? OTROS[id] : {})}, nuevo = k => Object.hasOwn(cambia,k) ? cambia[k] : id === 'a:aeropuerto' && /^r\d+-/.test(k) ? k.replace(/-/g,'_') : k;
  const pasa = o => {
    const r = {}, une = {};
    for(const [k,x] of Object.entries(o)){
      const n = nuevo(k); if(n === k) continue;
      const s = JUNTA[k] && typeof x === 'string' ? JUNTA[k] : '';
      r[n] = s && r[n] && x ? r[n]+s+x : x || r[n]; if(s) une[n] = s;
    }
    for(const [k,x] of Object.entries(o)) if(nuevo(k) === k) r[k] = une[k] && x && r[k] && x !== r[k] ? x+une[k]+r[k] : x || (r[k] ?? x);
    return r;
  };
  const r = pasa(v);
  for(const m of ['_i','_u','_d']) if(r[m] && typeof r[m] === 'object') r[m] = pasa(r[m]);
  return r;
}
