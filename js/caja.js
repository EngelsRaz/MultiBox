// La caja: HTML, wikitexto, importación y avisos de estilo

const LINK = 'color:#3366cc';
const icon = (n,px) => state.icons[n] ? `<img src="${esc(state.icons[n])}" alt="${esc(n)}" style="width:${px}px;vertical-align:-3px">` : `<span style="color:#54595d">[${n}]</span>`;
const rich = x => esc(x)
  .replace(/\{\{fecha\|(\d{1,2})\|(\d{1,2})\|(\d{1,4})[^}]*\}\}/gi, (m,d,n,y) => MESES[n-1] ? `${+d} de ${MESES[n-1]} de ${y}` : m)
  .replace(/&lt;br\s*\/?&gt;/gi, '<br>')
  .replace(/\{\{bandera\|([^}|]*)[^}]*\}\}/gi, (m,c) => esFlag(c))
  .replace(/\{\{([A-Z]{3})\}\}/g, (m,c) => CODIGOS[c] ? esFlag(c,true) : m)
  .replace(/\{\{lang-es\|([^}|]*)\}\}/gi, 'en español: $1')
  .replace(/\{\{flagicon\|([^}|]*)\}\}/gi, (m,c) => flag(c))
  .replace(/\{\{flag\|([^}|]*)\}\}/gi, (m,c) => flag(c)+c)
  .replace(/\[\[File:([^\]|]+)(?:\|(\d+)px)?\]\]/gi, (m,n,px) => icon(n, Math.min(+px || 20, 120)))
  .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, `<span style="${LINK}">$1</span>`);

function table(rows){
  const s = state.style;
  const font = {sans:'Arial,Helvetica,sans-serif',serif:'Georgia,serif',mono:'Consolas,monospace'}[s.font];
  const float = s.art ? 'float:right;margin:0 0 10px 12px;' : 'margin:0 auto;';
  return `<table style="width:${s.width}px;max-width:100%;${float}font-family:${font};font-size:13px;line-height:1.45;color:#202122;background:#f8f9fa;border:1px solid #a2a9b1;border-collapse:separate;border-spacing:2px">${rows}</table>`;
}
const head = (html,n) => `<tr><th colspan="${n}" style="background:${state.style.header};color:${state.style.text};font-size:115%;padding:5px;text-align:center">${html}</th></tr>`;
const band = (t,n,bg,fg) => `<tr><th colspan="${n}" style="background:${bg};color:${fg};padding:3px 6px;text-align:center">${t}</th></tr>`;
const th = t => `<th scope="row" style="text-align:left;vertical-align:top;padding:3px 8px 3px 2px">${t}</th>`;
const td = (h,span) => `<td${span ? ` colspan="${span}"` : ''} style="vertical-align:top;padding:3px 4px">${h}</td>`;

function gpHTML(){
  const v = state.values.gp;
  const row = (l,h,k) => h ? `<tr>${th(l)}${td(h,2).replace('<td',`<td data-edit="${k}"`)}</tr>` : '';
  const person = (l,n,co,b,k,kb) => n ? `<tr>${th(l)}${td(flag(co)+rich(n)).replace('<td',`<td data-edit="${k},${k}_Country"`)}${kb ? td(rich(b)).replace('<td',`<td data-edit="${kb}"`) : td('')}</tr>` : '';
  const title = [mark('Year',rich(v.Year),'Año'), mark('Grand_Prix',rich(v.Grand_Prix),'Gran Premio'), mark('GP_suffix',rich(v.GP_suffix || 'Grand Prix'))].join(' ');
  let h = head(mark('Flag',flag(v.Flag))+title,3) + `<tr><th colspan="3" style="font-size:110%;text-align:center">Race details</th></tr>`;
  if(v.Race_No || v.Year){
    const a = v.Race_No ? `Race ${esc(v.Race_No)}${v.Season_No ? ' of '+esc(v.Season_No)+' races' : ''} in the<br>` : '';
    const b = v.Year ? `<span style="${LINK}">${esc(v.Year)} Grand Prix motorcycle racing season</span>` : '';
    h += `<tr><td colspan="3" data-edit="Race_No,Season_No,Year" style="text-align:center">${a}${b}</td></tr>`;
  }
  const img = v._img ? `<img src="${esc(v._img)}" alt="" style="max-width:100%">` : v.Image ? `<div style="border:1px solid #c8ccd1;padding:36px 8px;color:#54595d">[${esc(v.Image)}]</div>` : '';
  if(img) h += `<tr><td colspan="3" style="text-align:center;padding:4px"><div data-pick="img" style="cursor:pointer">${img}</div><div style="font-size:12px">${mark('Caption',rich(v.Caption),'Añadir pie de imagen')}</div></td></tr>`;
  h += row('Date', [v.Date,v.Year].filter(Boolean).map(rich).join(' '), 'Date,Year') + row('Official name', rich(v.Official_Name), 'Official_Name') + row('Location', rich(v.Location), 'Location');
  const km = parseFloat(v.Course_km), mi = parseFloat(v.Course_mi);
  if(km || mi) h += row('Course', `Permanent racing facility<br>${(km || mi*1.609344).toFixed(3)} km (${(mi || km*0.621371).toFixed(3)} mi)`, 'Course_km,Course_mi');
  const b2b = PLACES.some(([p]) => v[`${p}_Rider_Sidecar_B2B`]);
  for(const [c,label] of CLASSES){
    if(!PLACES.some(([p]) => v[`${p}_Rider_${c}`])) continue;
    h += band(c === 'Sidecar' && b2b ? 'Sidecars (B2A)' : label, 3, '#000', '#fff');
    const who = (p,l) => person(l, v[`${p}_Rider_${c}`], v[`${p}_Rider_${c}_Country`], v[`${p}_Rider_${c}_Bike`], `${p}_Rider_${c}`, `${p}_Rider_${c}_Bike`) + person('', v[`${p}_Passenger_${c}`], v[`${p}_Passenger_${c}_Country`], '', `${p}_Passenger_${c}`);
    for(const [p,t] of [['Pole','Pole position'],['Fast','Fastest lap']])
      if(v[`${p}_Rider_${c}`]) h += band(t,3,'#eaecf0','#202122') + who(p,'Rider') + row('Time', rich(v[`${p}_Time_${c}`]), `${p}_Time_${c}`);
    const pod = who('First','First') + who('Second','Second') + who('Third','Third');
    if(pod) h += band('Podium',3,'#eaecf0','#202122') + pod;
  }
  if(v.Previous_round || v.Next_round) h += `<tr><td colspan="3" style="border-top:1px solid #a2a9b1">${v.Previous_round ? mark('Previous_round','← '+rich(v.Previous_round)) : ''}<span style="float:right">${v.Next_round ? mark('Next_round',rich(v.Next_round)+' →') : ''}</span></td></tr>`;
  h += addMenu(GENERAL.filter(([k]) => !v[k]),3);
  return table(h);
}
function genericHTML(){
  const v = vals(), list = flist();
  const img = IMG.map(k => list.find(f => !f.sec && f.k === k && v[k])).find(Boolean);
  const cap = v.caption || v.image_caption || v.photo_caption;
  const nameKey = ['name','title','conflict','unit_name'].find(k => list.some(f => f.k === k)) || 'name';
  let h = head(mark(nameKey, rich(v[nameKey] || TEMPLATES[state.tpl].title)),2);
  if(v.x_subtitle) h += `<tr><td colspan="2" style="text-align:center">${mark('x_subtitle',rich(v.x_subtitle))}</td></tr>`;
  if(img){
    const pic = v._img ? `<img src="${esc(v._img)}" alt="" style="max-width:100%">` : `<div style="border:1px solid #c8ccd1;padding:30px 8px;color:#54595d">[${esc(v[img.k])}]</div>`;
    const capKey = ['caption','image_caption','photo_caption'].find(k => list.some(f => f.k === k));
    h += `<tr><td colspan="2" style="text-align:center"><div data-pick="img" style="cursor:pointer">${pic}</div>${capKey ? `<div style="font-size:12px">${mark(capKey,rich(cap),'Añadir pie de imagen')}</div>` : ''}</td></tr>`;
  } else if(!v._img && list.some(f => IMG.includes(f.k))) h += `<tr class="noexp"><td colspan="2" data-pick="img" style="text-align:center;cursor:pointer;color:#72777d">＋ Añadir imagen</td></tr>`;
  else if(v._img) h += `<tr><td colspan="2" style="text-align:center"><img src="${esc(v._img)}" alt="" style="max-width:100%"></td></tr>`;
  const shown = f => !f.sec && !IMG.includes(f.k) && !['name','caption','image_caption','photo_caption','x_subtitle'].includes(f.k) && (v[f.k] || !state.style.hide);
  for(const [i,f] of list.entries()){
    // una sección sin datos no se muestra
    if(f.sec){ const rest = list.slice(i+1), end = rest.findIndex(g => g.sec); if(state.style.hide && !rest.slice(0, end < 0 ? rest.length : end).some(shown)) continue; h += (f.sec === 'bar' ? band(esc(f.l),2,'#000','#fff') : band(esc(f.l),2,'#eaecf0','#202122')).replace('<th ',`<th data-flabel="${i}" `); continue; }
    if(!shown(f)) continue;
    const cells = String(v[f.k] || '').split(/\|(?![^\[{]*(\]\]|\}\}))/).filter((c,i) => !(i % 2)).map(c => c.trim()).filter(Boolean);
    h += `<tr>${th(esc(f.l)).replace('<th ',`<th data-flabel="${i}" `)}${td(cells.length ? cells.map(rich).join(' · ') : '—').replace('<td',`<td data-edit="${esc(f.k)}"`)}</tr>`;
  }
  if(state.style.hide) h += addMenu(list.filter(f => !f.sec && !v[f.k] && !IMG.includes(f.k) && !['name','title','conflict','unit_name','caption','image_caption','photo_caption'].includes(f.k)).map(f => [f.k,f.l]),2);
  return table(h);
}
const boxHTML = () => isA() ? advHTML() : isGP() ? gpHTML() : isB() ? battleHTML() : genericHTML();

function wikitext(){
  if(isA()) return advWiki();
  if(isB()) return battleWiki();
  const v = vals(), empty = state.style.wikiEmpty;
  const base = isGP() ? GP_ORDER : flist().filter(f => !f.sec && !f.k.startsWith('x_')).map(f => f.k);
  const keys = isGP() ? base.concat(Object.keys(v).filter(k => !k.startsWith('_') && !base.includes(k))) : base;
  // fuera de [[enlaces]] y {{plantillas}}, la barra se escribe como {{!}}
  const clean = x => isGP() ? x : x.replace(/\|(?![^\[{]*(\]\]|\}\}))/g,'{{!}}');
  const lines = ['{{' + TEMPLATES[state.tpl].name];
  for(const k of keys){
    const val = String(v[k] || '').trim();
    if(val || (empty && base.includes(k))) lines.push(`| ${k} = ${clean(val)}`);
  }
  return lines.concat('}}').join('\n');
}
function parseWiki(text){
  const out = {};
  for(const line of String(text).split(/\r?\n/)){
    if(Object.keys(out).length && line.trim() === '}}') break;
    const m = line.match(/^\s*\|\s*([A-Za-z0-9_-]+)\s*=(.*)$/);
    if(m && m[2].trim()) out[m[1]] = m[2].trim();
  }
  return out;
}

function issues(){
  const v = vals(), s = state.style, out = [];
  const keys = isGP() ? Object.keys(v).filter(k => !k.startsWith('_')) : flist().filter(f => !f.sec).map(f => f.k);
  const filled = keys.filter(k => typeof v[k] === 'string' && v[k].trim() && !k.startsWith('x_'));
  if(!isGP()){
    const banned = {ethnicity:'No se permite el parámetro de etnia en biografías.',religion:'La religión solo va cuando es esencial para la notoriedad.',nationality:'Usa «citizenship» en lugar de «nationality».',alma_mater:'«alma_mater» está en desuso.'};
    if(state.tpl === 'person') filled.forEach(k => banned[k] && out.push(banned[k]));
    if(filled.length > 25) out.push(`Hay ${filled.length} campos llenos; conviene dejar los esenciales.`);
    filled.filter(k => String(v[k]).length > 90).forEach(k => out.push(`«${k}» es muy largo; los detalles van en el artículo.`));
    if(!isA() && v.caption && !v._img && !IMG.some(k => v[k])) out.push('El pie de imagen no se muestra sin imagen.');
  }
  if(!isGP() && !isB() && (!isA() || adv().name)){
    const only = flist().filter(f => !f.sec && f.k.startsWith('x_') && !f.of && (isA() ? aHas(f) : v[f.k])).map(f => f.l);
    if(only.length) out.push(`Solo salen en la caja, no en el wikitexto, porque la plantilla de Wikipedia no los tiene: ${only.join(', ')}.`);
    if(isA() && !state.style.noKpi && (adv().kpi || []).map(aField).filter(f => f && aHas(f)).length > 1) out.push('La franja de cifras destacadas no existe en Wikipedia; puedes quitarla en Estilo.');
  }
  if(filled.some(k => String(v[k]).includes('[[#'))) out.push('Evita enlaces a secciones del mismo artículo.');
  if(filled.some(k => /(_Country|^Flag)$/.test(k) && v[k] === 'USA')) out.push('Prefiere «United States» en lugar de «USA».');
  if(s.header !== DEF.header || s.text !== DEF.text || s.font !== DEF.font) out.push('La guía pide no añadir estilo propio sin una buena razón.');
  if(isGP() && !s.noFlags) out.push('La guía desaconseja las banderas, salvo excepciones (puedes ocultarlas en Estilo).');
  return out;
}

function preview(){
  const box = boxHTML();
  $('preview').innerHTML = state.style.art ? `${box}<p style="margin:0">Este es un párrafo de muestra. El texto rodea la caja como en un artículo de Wikipedia, y así se puede juzgar el ancho elegido junto al contenido.</p><div style="clear:both"></div>` : box;
  $('out').value = wikitext(); $('cWiki').disabled = isA() && !adv().name; $('cWiki').title = $('cWiki').disabled ? NO_WIKI : '';
  const list = issues();
  $('review').innerHTML = list.length ? `<details style="margin-bottom:8px"><summary>Revisión de estilo: ${list.length} ${list.length === 1 ? 'aviso' : 'avisos'}</summary><ul>${list.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>` : '';
}
const change = () => { preview(); save(); };
function cleanHTML(){ const d = document.createElement('div'); d.innerHTML = boxHTML(); d.querySelectorAll('.noexp').forEach(x => x.remove()); d.querySelectorAll('[data-edit],[data-flabel],[data-label-key],[data-ent],[data-pick],[data-acell],[data-aimg],[data-adot]').forEach(x => ['data-edit','data-flabel','data-label-key','data-ent','data-pick','data-acell','data-aimg','data-adot','draggable','title'].forEach(a => x.removeAttribute(a))); return d.innerHTML; }
