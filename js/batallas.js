// Editor de batallas (conflicto militar)

// ---- Editor de batallas (plantilla de conflicto militar) ----
const isB = () => TEMPLATES[state.tpl].name === 'Infobox military conflict';
const B_CATS = [['combatant','Beligerantes','Belligerents'],['commander','Comandantes y líderes','Commanders and leaders'],['units','Unidades involucradas','Units involved'],['strength','Fuerzas','Strength'],['casualties','Bajas y pérdidas','Casualties and losses']];
const B_ONE = [['territory','Cambios territoriales','Territorial changes'],['civil','Bajas civiles','Civilian casualties']];
const B_STATUS = [['','Sin estado','',''],['KIA','Muerto en combate','†','{{KIA}}'],['DOW','Murió por heridas','† (DOW)','{{DOW}}'],['POW','Prisionero','(POW)','{{POW}}'],['MIA','Desaparecido','(MIA)','{{MIA}}'],['EXE','Ejecutado','(executed)','{{Executed}}'],['SUR','Se rindió','🏳','{{Surrendered}}']];
const entry = o => ({t:'',flag:'',st:'',sub:false,line:false,status:'',...o});
function battle(){
  const v = vals();
  const b = v._b ||= {lists:{}, show:{units:false,territory:false,civil:false,map:false,third:false}, map:{x:50,y:50}};
  // textos sueltos (importados o de antes) pasan a ser entradas
  const read = x => String(x).split(/<br\s*\/?>/i).map(t => {
    const e = entry({}); t = t.replace(/<hr\s*\/?>/gi, () => (e.line = true, ''));
    t = t.replace(/\{\{flagicon\|([^}|]*)[^}]*\}\}/i, (m,c) => (e.flag = c, ''));
    for(const [k,,,w] of B_STATUS) if(w && t.includes(w)){ e.status = k; t = t.replace(w,''); }
    t = t.trim().replace(/^•\s*/, () => (e.sub = true, ''));
    const q = t.match(/^('{2,5})(.*)\1$/); if(q){ e.st = q[1].length === 5 ? 'bi' : q[1].length === 3 ? 'b' : 'i'; t = q[2]; }
    e.t = t; return e;
  }).filter(e => e.t || e.flag);
  const take = (key,cat,i) => { if(!v[key]) return; (b.lists[cat] ||= [[],[],[]])[i].push(...read(v[key])); if(i === 2) b.show.third = true; if(b.show[cat] === false) b.show[cat] = true; delete v[key]; };
  for(const [c] of B_CATS) for(let i = 0; i < 3; i++) take(c+(i+1),c,i);
  take('territory','territory',0);
  return b;
}
const bList = (cat,i) => (battle().lists[cat] ||= [[],[],[]])[i];
const bSides = () => battle().show.third ? [0,1,2] : [0,1];
const bVisible = cat => cat !== 'units' || battle().show.units;
const bLabel = (k,def) => state.labels?.[k] ?? def;

function battleEditor(){
  const b = battle(), v = vals();
  const opt = (list,cur) => list.map(([k,l]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${l}</option>`).join('');
  const column = (cat,i,title) => {
    const list = bList(cat,i), at = `data-c="${cat}" data-side="${i}"`;
    return `<div class="bcol"><b>${title}</b>` + list.map((e,n) => `<div class="bent" ${at} data-n="${n}">
      <input data-b="t" value="${esc(e.t)}" placeholder="Texto" aria-label="${title}, entrada ${n+1}">
      <input data-b="flag" value="${esc(e.flag)}" list="countries" placeholder="Bandera (país)" aria-label="Bandera">
      <select data-b="st" aria-label="Estilo del texto">${opt([['','Normal'],['b','Negrita'],['i','Cursiva'],['bi','Negrita y cursiva']],e.st)}</select>
      ${cat === 'commander' ? `<select data-b="status" aria-label="Estado del líder">${opt(B_STATUS,e.status)}</select>` : ''}
      <label><input type="checkbox" data-b="sub" ${e.sub ? 'checked' : ''}> Subentrada</label><label><input type="checkbox" data-b="line" ${e.line ? 'checked' : ''}> Línea antes</label>
      <span class="b"><button data-bact="up" aria-label="Subir">↑</button><button data-bact="down" aria-label="Bajar">↓</button><button data-bact="del" aria-label="Quitar">✕</button></span></div>`).join('')
      + `<div class="badd" ${at}><button data-bact="add">+ Añadir</button>${list.length ? '<button data-bact="empty">Vaciar</button>' : ''}</div></div>`;
  };
  const single = [['conflict','Nombre'],['part_of','Parte de'],['date','Fecha'],['location','Lugar'],['coordinates','Coordenadas'],['result','Resultado'],['status','Estado'],['image','Imagen (archivo)'],['caption','Pie de imagen']];
  let h = `<div class="row"><label for="preset">Batalla de ejemplo</label><select id="preset"><option value="">Elegir…</option>${Object.keys(PRESETS).map(n => `<option>${n}</option>`).join('')}</select></div>
    <p class="bshow">${[['third','Tercer bando'],['units','Unidades'],['territory','Cambios territoriales'],['civil','Bajas civiles'],['map','Mapa']].map(([k,l]) => `<label><input type="checkbox" data-show="${k}" ${b.show[k] ? 'checked' : ''}> ${l}</label>`).join('')}</p>`
    + single.map(([k,l]) => row(k,l)).join('') + imageTools();
  for(const [c,l] of B_CATS) if(bVisible(c)) h += `<h3>${l}</h3><div class="bcols">${bSides().map(i => column(c,i,'Bando '+(i+1))).join('')}</div>`;
  for(const [c,l] of B_ONE) if(b.show[c]) h += `<h3>${l}</h3>${column(c,0,l)}`;
  if(b.show.map) h += `<h3>Mapa</h3><p class="muted">Arrastra el punto en la vista previa o escribe su posición.</p>
    <div class="row"><label for="mapfile">Imagen del mapa</label><input type="file" id="mapfile" accept="image/*"></div>
    <div class="row"><label for="mx">Horizontal (0–100)</label><input type="number" id="mx" data-map="x" min="0" max="100" value="${b.map.x}"></div>
    <div class="row"><label for="my">Vertical (0–100)</label><input type="number" id="my" data-map="y" min="0" max="100" value="${b.map.y}"></div>`;
  return h;
}

function battleHTML(){
  const v = vals(), b = battle(), sides = bSides(), n = sides.length;
  const title = (k,def,span) => `<tr><th colspan="${span}" data-label-key="${k}" title="Clic para cambiar este título" style="background:#c3d6ef;text-align:center;padding:2px 6px;cursor:text">${esc(bLabel(k,def))}</th></tr>`;
  const cell = (list,c,side) => list.map((e,n) => {
    let t = rich(e.t);
    if(e.st.includes('b')) t = `<b>${t}</b>`; if(e.st.includes('i')) t = `<i>${t}</i>`;
    const s = B_STATUS.find(x => x[0] === e.status)?.[2];
    return `${e.line ? '<hr style="border:0;border-top:1px solid #a2a9b1;margin:3px 0">' : ''}<div data-ent="${c}|${side}|${n}" style="${e.sub ? 'padding-left:10px' : ''}">${e.sub ? '• ' : ''}${flag(e.flag)}${t || (e.flag ? '' : '<span class="noexp">(vacío)</span>')}${s ? ' '+s : ''}</div>`;
  }).join('') + `<button class="noexp" data-padd="${c}|${side}" aria-label="Añadir entrada">＋</button>`;
  const span = 6;  // 6 columnas sirven para dos o tres bandos
  let h = head(mark('conflict',rich(v.conflict || v.name || 'Conflicto')), span);
  if(v.part_of) h += `<tr><td colspan="6" style="text-align:center;background:#c3d6ef">Part of ${mark('part_of',rich(v.part_of))}</td></tr>`;
  const pic = v._img ? `<img src="${esc(v._img)}" alt="" style="max-width:100%">` : v.image ? `<div style="border:1px solid #c8ccd1;padding:30px 8px;color:#54595d">[${esc(v.image)}]</div>` : '';
  if(pic) h += `<tr><td colspan="6" style="text-align:center"><div data-pick="img" style="cursor:pointer">${pic}</div><div style="font-size:12px">${mark('caption',rich(v.caption),'Añadir pie de imagen')}</div></td></tr>`;
  for(const [k,def] of [['date','Date'],['location','Location'],['result','Result'],['status','Status']]) if(v[k]) h += `<tr><th colspan="2" data-label-key="${k}" style="text-align:left;vertical-align:top;cursor:text">${esc(bLabel(k,def))}</th><td colspan="4" data-edit="${k}">${rich(v[k])}</td></tr>`;
  if(b.show.territory) h += title('territory','Territorial changes',span) + `<tr><td colspan="6">${cell(bList('territory',0),'territory',0)}</td></tr>`;
  for(const [c,,def] of B_CATS){
    if(!bVisible(c)) continue;
    const empty = !sides.some(i => bList(c,i).length);
    const rows = title(c,def,span) + '<tr>' + sides.map((i,x) => `<td colspan="${span/n}" style="vertical-align:top;padding:3px 4px;width:${100/n}%;${x ? 'border-left:1px dotted #a2a9b1' : ''}">${cell(bList(c,i),c,i)}</td>`).join('') + '</tr>';
    h += empty ? rows.replace(/<tr>/g,'<tr class="noexp">') : rows;
  }
  if(b.show.civil) h += title('civil','Civilian casualties',span) + `<tr><td colspan="6" style="text-align:center">${cell(bList('civil',0),'civil',0)}</td></tr>`;
  if(b.show.map) h += `<tr><td colspan="6"><div data-pick="map" style="position:relative;touch-action:none;cursor:crosshair;border:1px solid #c8ccd1;${v._map ? '' : 'height:150px;background:#eef2ea'}">${v._map ? `<img src="${esc(v._map)}" alt="Mapa" draggable="false" style="display:block;width:100%">` : ''}<span style="position:absolute;left:${b.map.x}%;top:${b.map.y}%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#c00;border:1px solid #fff"></span></div></td></tr>`;
  h += addMenu([['part_of','Parte de'],['date','Fecha'],['location','Lugar'],['result','Resultado'],['status','Estado']].filter(([k]) => !v[k]),6);
  return table(h);
}

function battleWiki(){
  const v = vals(), b = battle(), out = ['{{Infobox military conflict'];
  const text = list => list.map(e => {
    const q = {b:"'''",i:"''",bi:"'''''"}[e.st] || '';
    const s = B_STATUS.find(x => x[0] === e.status)?.[3];
    return `${e.line ? '<hr />' : ''}${e.sub ? '• ' : ''}${e.flag ? `{{flagicon|${e.flag}}} ` : ''}${q}${e.t}${q}${s ? ' '+s : ''}`;
  }).join('<br />');
  const put = (k,x) => { if(x || state.style.wikiEmpty) out.push(`| ${k} = ${x || ''}`); };
  for(const k of ['conflict','part_of','image','caption','date','location','coordinates','result','status']) put(k, v[k]);
  if(b.show.territory) put('territory', text(bList('territory',0)));
  for(const [c] of B_CATS) if(bVisible(c)) for(const i of bSides()) put(c+(i+1), text(bList(c,i)));
  if(b.show.civil) put(b.show.third ? 'notes' : 'casualties3', (b.show.third ? 'Civilian casualties: ' : '') + text(bList('civil',0)));
  return out.concat('}}').join('\n');
}

// Batallas de ejemplo (cifras aproximadas). "*" marca el estado del líder.
const PRESETS = {
  'Batalla de Lützen (1632)':{f:{conflict:'Battle of Lützen',part_of:"[[Thirty Years' War]]",date:'16 November 1632',location:'[[Lützen]], Saxony',result:'Swedish victory'},
    combatant:[['Swedish Empire|Sweden','Electorate of Saxony'],['Holy Roman Empire','Catholic League']],commander:[['[[Gustavus Adolphus]]|Sweden|KIA','[[Bernhard of Saxe-Weimar]]'],['[[Albrecht von Wallenstein]]','[[Gottfried Pappenheim]]||DOW']],strength:[['c. 19,000'],['c. 17,000–22,000']],casualties:[['c. 3,500–6,000'],['c. 3,000–6,000']]},
  'Batalla de Poltava (1709)':{f:{conflict:'Battle of Poltava',part_of:'[[Great Northern War]]',date:'8 July 1709',location:'[[Poltava]]',result:'Russian victory'},
    combatant:[['Tsardom of Russia|Russia'],['Swedish Empire|Sweden','Cossack Hetmanate']],commander:[['[[Peter the Great|Peter I]]','[[Alexander Menshikov]]'],['[[Charles XII of Sweden|Charles XII]]','[[Carl Gustav Rehnskiöld]]||POW','[[Ivan Mazepa]]']],strength:[['c. 42,000'],['c. 25,000']],casualties:[['c. 4,600'],['c. 9,000, including captured']]},
  'Caída de Constantinopla (1453)':{f:{conflict:'Fall of Constantinople',part_of:'[[Byzantine–Ottoman wars]]',date:'6 April – 29 May 1453',location:'[[Constantinople]]',result:'Ottoman victory'},
    combatant:[['Ottoman Empire'],['Byzantine Empire']],commander:[['[[Mehmed II]]','[[Zagan Pasha]]'],['[[Constantine XI]]||KIA','[[Giovanni Giustiniani]]||DOW']],strength:[['c. 50,000–80,000'],['c. 7,000–10,000']],casualties:[['Unknown'],['Unknown']]}
};
function loadPreset(p){
  const v = {...p.f, _b:{lists:{}, show:{units:false,territory:false,civil:false,map:false,third:false}, map:{x:50,y:50}}};
  for(const [c] of B_CATS) if(p[c]) v._b.lists[c] = [0,1,2].map(i => (p[c][i] || []).map(s => { const [t,fl,status] = s.split('|'); const wl = s.match(/^\[\[[^\]]*\]\]/); if(wl){ const [, f2, st2] = s.slice(wl[0].length).split('|'); return entry({t:wl[0],flag:f2 || '',status:st2 || ''}); } return entry({t,flag:fl || '',status:status || ''}); }));
  state.values[state.tpl] = v;
}
function battleSample(){
  const army = () => [`Reino de ${pick(LUGARES)}`];
  loadPreset({f:{conflict:`Batalla de ${pick(LUGARES)}`,part_of:`Guerra de ${pick(LUGARES)}`,date:fecha(1400,1900),location:pick(LUGARES),result:pick(['Victoria del bando 1','Victoria del bando 2','Sin resultado claro'])},
    combatant:[army(),army()],commander:[[persona()],[persona()]],strength:[[`${miles(rnd(2000,40000))} hombres`],[`${miles(rnd(2000,40000))} hombres`]],casualties:[[miles(rnd(100,3000))],[miles(rnd(100,3000))]]});
}

// controles de la lista
$('editor').addEventListener('input', e => {
  const d = e.target.dataset;
  if(d.b){ const box = e.target.closest('.bent'), x = bList(box.dataset.c,+box.dataset.side)[+box.dataset.n]; x[d.b] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; change(); }
  else if(d.map){ battle().map[d.map] = Math.max(0, Math.min(100, +e.target.value || 0)); change(); }
});
$('editor').addEventListener('change', e => {
  const d = e.target.dataset;
  if(d.show){ remember(); battle().show[d.show] = e.target.checked; editor(); change(); }
  if(e.target.id === 'preset' && PRESETS[e.target.value]){ remember(); loadPreset(PRESETS[e.target.value]); editor(); change(); say('Ejemplo cargado, con cifras aproximadas. Puedes deshacerlo.'); }
  if(e.target.id === 'mapfile' && e.target.files[0]){ const target = vals(), r = new FileReader(); r.onload = () => { remember(); target._map = r.result; change(); }; r.readAsDataURL(e.target.files[0]); }
});
$('editor').addEventListener('click', e => {
  const a = e.target.closest('[data-bact]'); if(!a) return;
  const box = a.closest('[data-c]'), list = bList(box.dataset.c,+box.dataset.side), n = +box.dataset.n, act = a.dataset.bact;
  remember();
  if(act === 'add') list.push(entry({}));
  if(act === 'empty') list.length = 0;
  if(act === 'del') list.splice(n,1);
  if(act === 'up' && n > 0) [list[n-1],list[n]] = [list[n],list[n-1]];
  if(act === 'down' && n < list.length-1) [list[n+1],list[n]] = [list[n],list[n+1]];
  editor(); change();
  if(act === 'add') $('editor').querySelector(`.bent[data-c="${box.dataset.c}"][data-side="${box.dataset.side}"][data-n="${list.length-1}"] input`)?.focus();
});
$('preview').addEventListener('pointerdown', e => {
  const m = isB() && e.target.closest('[data-pick=map]'); if(!m) return;
  e.preventDefault(); remember();
  const r = m.getBoundingClientRect(), dot = m.querySelector('span'), pos = battle().map;
  const move = ev => {
    pos.x = Math.round(Math.max(0, Math.min(100, (ev.clientX - r.left) / r.width * 100))); pos.y = Math.round(Math.max(0, Math.min(100, (ev.clientY - r.top) / r.height * 100)));
    dot.style.left = pos.x+'%'; dot.style.top = pos.y+'%'; if($('mx')){ $('mx').value = pos.x; $('my').value = pos.y; }
  };
  const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); change(); };
  move(e); addEventListener('pointermove', move); addEventListener('pointerup', up);
});
