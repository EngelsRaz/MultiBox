// Elección de plantilla

// Catálogo completo
let recent = [], catSel = '';
const idOf = n => BY_NAME['Infobox '+n] || 'x:'+n;
const titleOf = n => ES[n] || n;
const catButton = n => `<button data-cat="${esc(n)}" title="Infobox ${esc(n)}">${esc(titleOf(n))}</button>`;
// Temas del selector: [nombre, plantillas elegidas, categorías del catálogo completo]. "a:" = plantilla del motor ADV
const TEMAS = [
 ['Populares', 'a:persona,a:ciudad,a:pais,a:pelicula,a:competicion,a:equipo,football biography,musical artist,album,television,a:videojuego,a:empresa,a:eleccion,book', []],
 ['Personas', 'a:persona,football biography,sportsperson,musical artist,officeholder,military person,scientist,writer', ['Personas']],
 ['Lugares', 'a:ciudad,a:pais,a:historico,a:edificio,a:monumento,a:museo,a:puente,a:rio,mountain,a:aeropuerto,a:carretera,school,university', ['Lugares']],
 ['Deportes', 'a:competicion,a:equipo,a:torneo,a:partido,a:juegos,a:olimpicos,a:formula1,gp,a:boxeo,a:lucha', ['Deportes']],
 ['Arte y medios', 'a:pelicula,television,a:videojuego,album,song,book,radio station,a:gira,a:festival,a:concurso,a:premios,a:premio', ['Arte y cultura']],
 ['Historia y sociedad', 'a:eleccion,a:partidopol,military conflict,a:unidad,a:protesta,a:ataque,a:festividad,a:evento,a:empresa,a:distribucion,a:idioma,a:comida', ['Historia y eventos','Sociedad','Política','Religión']],
 ['Ciencia y clima', 'a:huracan,a:terremoto,a:epidemia,a:medicamento,a:satelite', ['Ciencia y naturaleza','Salud','Matemáticas','Tecnología']],
 ['Transporte', 'a:vehiculo,a:aeronave,a:buque,a:aerolinea,station,a:accidente', ['Transporte']],
];
let catFull = false;
// si una plantilla del catálogo tiene versión completa, se ofrece solo esa
const advOf = n => { const h = Object.entries(ADV).find(([,a]) => a.name === n); return h ? 'a:'+h[0] : n.startsWith('Grand Prix motorcycle') ? 'gp' : n; };
const GP_L = 'Carrera de motociclismo';
const catLabel = x => x === 'gp' ? GP_L : x.startsWith('a:') ? ADV[x.slice(2)].menu : titleOf(x);
const catItem = x => x.startsWith('a:') ? `<button data-adv="${x}">${esc(catLabel(x))}</button>` : x === 'gp' ? `<button data-cat="Grand Prix motorcycle race report">${GP_L}</button>` : catButton(x);
function catalogList(){
  const q = norm($('catQ').value.trim()), sort = l => l.sort((a,b) => catLabel(a).localeCompare(catLabel(b),'es'));
  const tema = TEMAS.find(t => t[0] === catSel) || TEMAS[0];
  let list, msg = '';
  const full = [...new Set(tema[2].flatMap(c => CATALOG[c]).map(advOf))];
  if(q){
    const words = {};
    const add = (x,t) => words[x] = (words[x] || '')+' '+norm(t);
    for(const [id,a] of Object.entries(ADV)) add('a:'+id, a.menu+' '+(a.busca || ''));
    add('gp', GP_L+' motogp grand prix motorcycle');
    for(const n of Object.values(CATALOG).flat()) add(advOf(n), n+' '+(ES[n] || ''));
    add('military conflict','batalla guerra'); add('officeholder','politico presidente'); add('musical artist','cantante grupo'); add('television','programa'); add('station','metro tren');
    const all = Object.keys(words), top = new Set(TEMAS.flatMap(t => t[1].split(',')));
    // primero las que empiezan una palabra con lo escrito; si no hay, cualquier coincidencia
    list = all.filter(x => words[x].includes(' '+q));
    if(!list.length) list = all.filter(x => words[x].includes(q));
    const rank = x => norm(catLabel(x)) === q ? 0 : norm(catLabel(x)).startsWith(q) && top.has(x) ? 1 : top.has(x) ? 2 : 3;
    sort(list).sort((a,b) => rank(a)-rank(b));
    msg = list.length ? `${list.length} ${list.length === 1 ? 'resultado' : 'resultados'}` : 'Ninguna plantilla coincide. Prueba con otra palabra o con el nombre en inglés.';
  }
  else list = catFull ? sort([...new Set(full.concat(tema[1].split(',')))]) : tema[1].split(',');
  $('catN').textContent = msg;
  $('catL').innerHTML = list.map(catItem).join('');
  $('catL').scrollTop = 0;
  $('catAll').hidden = !!q || !full.length;
  $('catAll').textContent = catFull ? 'Ver solo las principales' : `Ver todas las de ${tema[0]} (${new Set(full.concat(tema[1].split(','))).size})`;
  document.querySelectorAll('[data-group]').forEach(b => b.setAttribute('aria-pressed', !q && b.dataset.group === tema[0]));
}
function openCatalog(open){
  $('catalog').hidden = !open; $('pickTpl').setAttribute('aria-expanded', open);
  if(open){ $('catQ').value = ''; catFull = false; catalogList(); $('catQ').focus(); }
}
function renderTabs(){
  $('pickTpl').textContent = TEMPLATES[state.tpl].menu || TEMPLATES[state.tpl].title;
  $('recent').innerHTML = recent.filter(id => id !== state.tpl && register(id)).slice(-4).reverse().map(id => `<button data-tpl="${esc(id)}">${esc(TEMPLATES[id].menu || TEMPLATES[id].title)}</button>`).join('');
}
function choose(id){
  if(!register(id)) return;
  recent = recent.filter(x => x !== id && x !== state.tpl).concat(state.tpl).slice(-5);
  state.tpl = id; state.tab = ''; state.recent = recent; openCatalog(false); renderAll(); say(''); save();
}
$('catCats').innerHTML = TEMAS.map(t => `<button data-group="${esc(t[0])}" aria-pressed="false">${esc(t[0])}</button>`).join('');
$('catAll').addEventListener('click', () => { catFull = !catFull; catalogList(); });
$('pickTpl').addEventListener('click', () => openCatalog($('catalog').hidden));
$('catX').addEventListener('click', () => openCatalog(false));
$('recent').addEventListener('click', e => { const b = e.target.closest('[data-tpl]'); if(b) choose(b.dataset.tpl); });
$('catQ').addEventListener('input', catalogList);
$('catalog').addEventListener('keydown', e => {
  if(e.key === 'Escape'){ openCatalog(false); $('pickTpl').focus(); }
  if(e.key === 'Enter' && e.target === $('catQ')) $('catL').querySelector('button')?.click();
});
$('catalog').addEventListener('click', e => {
  const g = e.target.closest('[data-group]'); if(g){ catSel = g.dataset.group; catFull = false; $('catQ').value = ''; catalogList(); return; }
  const b = e.target.closest('[data-cat]'); if(b) choose(b.dataset.cat.startsWith('Grand Prix motorcycle') ? 'gp' : idOf(b.dataset.cat));
});
