// Formulario de edición y botones

const inp = (k,label,extra='') => `<input id="f_${esc(k)}" data-k="${esc(k)}" value="${esc(vals()[k])}" aria-label="${esc(label)}" title="${esc(k)}" ${/(_Country|^Flag)$/.test(k) ? 'list="countries"' : ''} ${extra}>`;
const row = (k,l) => `<div class="row"><label for="f_${esc(k)}">${esc(l)}</label>${inp(k,l)}</div>`;
const imageTools = () => `<div class="row"><label for="file">Subir imagen</label><input type="file" id="file" accept="image/*"></div>${vals()._img ? '<button data-act="noimg">Quitar imagen subida</button>' : ''}`;

const TABS = () => isGP() ? [['race','Carrera'],['results','Resultados'],['style','Estilo'],['import','Importar']] : [['fields',isB() ? 'Batalla' : 'Datos'],...(isB() ? [] : [['organize','Organizar campos']]),['style','Estilo'],['import','Importar']];

function editor(){
  const tabs = TABS();
  if(!tabs.some(t => t[0] === state.tab)) state.tab = tabs[0][0];
  $('tabs').innerHTML = tabs.map(([id,l]) => `<button data-tab="${id}" aria-pressed="${id === state.tab}">${l}</button>`).join('');
  $('leg').textContent = tabs.find(t => t[0] === state.tab)[1];
  const s = state.style; let h = '';
  if(state.tab === 'race') h = GENERAL.map(([k,l]) => row(k,l)).join('') + imageTools();
  if(state.tab === 'results'){
    const c = state.cls, side = c.startsWith('Sidecar');
    h = `<div class="tabs">${CLASSES.map(([id,l]) => `<button data-cls="${id}" aria-pressed="${id === c}">${l}${PLACES.some(([p]) => vals()[`${p}_Rider_${id}`]) ? ' ●' : ''}</button>`).join('')}</div>`
      + '<div class="cols"><span class="h"></span><span class="h">Piloto</span><span class="h">País</span><span class="h">Moto</span><span class="h">Tiempo</span></div>';
    for(const [p,l] of PLACES){
      const timed = p === 'Pole' || p === 'Fast';
      const cell = (k,ph) => inp(k, `${l}: ${ph}`, `placeholder="${ph}"`);
      h += `<div class="cols"><b>${l}</b>${cell(`${p}_Rider_${c}`,'Piloto')}${cell(`${p}_Rider_${c}_Country`,'País')}${cell(`${p}_Rider_${c}_Bike`,'Moto')}${timed ? cell(`${p}_Time_${c}`,'Tiempo') : '<span></span>'}</div>`;
      if(side) h += `<div class="cols"><span class="muted">Pasajero</span>${cell(`${p}_Passenger_${c}`,'Pasajero')}${cell(`${p}_Passenger_${c}_Country`,'País')}</div>`;
    }
  }
  if(state.tab === 'fields' && isB()) h = battleEditor();
  else if(state.tab === 'fields' && isA()) h = advEditor();
  else if(state.tab === 'fields') h = flist().map(f => f.sec ? `<h3>${esc(f.l)}</h3>` : row(f.k,f.l)).join('') + imageTools();
  if(state.tab === 'organize') h = flist().map((f,i) => `<div class="org"><input data-label="${i}" value="${esc(f.l)}" aria-label="Nombre del campo ${esc(f.k)}" title="${f.sec ? 'Sección' : esc(f.k)}" ${f.sec ? 'style="font-weight:700"' : ''}><div class="b"><button data-act="up" data-i="${i}" aria-label="Subir">↑</button><button data-act="down" data-i="${i}" aria-label="Bajar">↓</button><button data-act="del" data-i="${i}" aria-label="Quitar">×</button></div></div>`).join('')
    + `<h3>Añadir</h3><div class="org"><input id="newName" placeholder="Nombre del campo o sección" aria-label="Nombre nuevo"><div class="b"><button data-act="addField">Campo</button><button data-act="addBar">Barra negra</button><button data-act="addSub">Subtítulo gris</button></div></div>`;
  if(state.tab === 'style'){
    const chk = (k,l) => `<p><label><input type="checkbox" data-s="${k}" ${s[k] ? 'checked' : ''}> ${l}</label></p>`;
    h = `<div class="row"><label for="s_header">Fondo del título</label><input type="color" id="s_header" data-s="header" value="${esc(s.header)}"></div>
    <div class="row"><label for="s_text">Texto del título</label><input type="color" id="s_text" data-s="text" value="${esc(s.text)}"></div>
    <div class="row"><label for="s_width">Ancho (px)</label><input type="range" id="s_width" data-s="width" min="220" max="420" step="10" value="${+s.width}"></div>
    <div class="row"><label for="s_font">Tipografía</label><select id="s_font" data-s="font">${[['sans','Sans'],['serif','Serif'],['mono','Monoespaciada']].map(([k,l]) => `<option value="${k}" ${s.font === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`
      + chk('art','Ver junto a un párrafo') + (isGP() ? chk('noFlags','Ocultar banderas') : chk('hide','Ocultar campos vacíos en la caja')) + (isA() ? chk('noKpi','Quitar la franja de cifras destacadas') + chk('noConv','Mostrar una sola unidad') : '') + chk('wikiEmpty','Incluir campos vacíos en el wikitexto')
      + '<button data-act="wikiStyle">Restaurar estilo de Wikipedia</button>';
  }
  if(state.tab === 'import') h = '<p class="muted">Pega una plantilla {{Infobox …}} de la misma clase que la elegida arriba. Reemplaza los valores actuales; puedes deshacerlo.</p><textarea id="impText" rows="12" aria-label="Wikitexto a importar"></textarea><p><button class="primary" data-act="import">Importar</button></p><h3>Respaldo</h3><p class="muted">Un archivo con todas tus cajas, para guardarlo aparte o llevarlo a otro navegador.</p><p><button data-act="saveFile">Descargar respaldo</button> <button data-act="openFile">Abrir respaldo</button></p>';
  $('editor').innerHTML = h;
  $('pickBar').style.display = ['race','results','fields'].includes(state.tab) ? '' : 'none';
  if($('pickBar').style.display) $('pick').hidden = true;
}
function renderAll(){
  ensure();
  renderTabs();
  editor(); preview();
}

$('tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if(b){ state.tab = b.dataset.tab; editor(); save(); } });
$('editor').addEventListener('input', e => {
  const d = e.target.dataset;
  if(d.k){ vals()[d.k] = e.target.value; change(); }
  else if(d.label){ flist()[+d.label].l = e.target.value; change(); }
  else if(d.s){ state.style[d.s] = e.target.type === 'checkbox' ? e.target.checked : d.s === 'width' ? +e.target.value : e.target.value; change(); }
});
$('editor').addEventListener('change', e => {
  if(e.target.id !== 'file' || !e.target.files[0]) return;
  const target = vals(), r = new FileReader();
  r.onload = () => { remember(); target._img = r.result; editor(); change(); };
  r.readAsDataURL(e.target.files[0]);
});
// Enter pasa al siguiente campo
$('editor').addEventListener('keydown', e => {
  if(e.key !== 'Enter' || e.target.tagName !== 'INPUT') return;
  e.preventDefault();
  if(e.target.id === 'newName') return $('editor').querySelector('[data-act=addField]').click();
  const all = [...$('editor').querySelectorAll('input[data-k],input[data-lk]')];
  all[all.indexOf(e.target)+1]?.focus();
});
$('editor').addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  if(b.dataset.cls){ state.cls = b.dataset.cls; editor(); save(); return; }
  const a = b.dataset.act, i = +b.dataset.i; if(!a) return;
  if(a === 'saveFile') return descargarRespaldo();
  if(a === 'openFile') return respaldo.click();
  if(a === 'import'){
    if(isA()){
      if(!adv().name) return say('Esta plantilla no existe en Wikipedia, así que no hay wikitexto que importar.');
      const before = JSON.stringify(flist()), got = advParse($('impText').value);
      if(!got.n) return say('No encontré líneas del tipo |parámetro = valor.');
      const now = state.fields[state.tpl]; state.fields[state.tpl] = JSON.parse(before); remember(); state.fields[state.tpl] = now;
      state.values[state.tpl] = got.v; aReveal(); state.tab = ''; say(`Se importaron ${got.n} parámetros.`); editor(); change(); return;
    }
    const data = nombresDeHoy(state.tpl, parseWiki($('impText').value)), n = Object.keys(data).length;
    if(!n) return say('No encontré líneas del tipo |parámetro = valor.');
    remember(); state.values[state.tpl] = data;
    if(!isGP()) for(const k of Object.keys(data)) if(!flist().some(f => f.k === k)) flist().push({k,l:k});
    state.tab = ''; say(`Se importaron ${n} parámetros.`);
  }
  if(a === 'noimg'){ remember(); delete vals()._img; }
  if(a === 'wikiStyle'){ remember(); state.style = {...DEF}; say('Estilo restaurado.'); }
  if(a === 'del'){ remember(); flist().splice(i,1); say('Campo quitado. Puedes deshacerlo.'); }
  if(a === 'up' && i > 0){ remember(); const l = flist(); [l[i-1],l[i]] = [l[i],l[i-1]]; }
  if(a === 'down' && i < flist().length-1){ remember(); const l = flist(); [l[i+1],l[i]] = [l[i],l[i+1]]; }
  if(a.startsWith('add')){
    const name = $('newName').value.trim(); if(!name) return say('Escribe primero un nombre.');
    const sec = a === 'addBar' ? 'bar' : a === 'addSub' ? 'sub' : '';
    let k = name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'') || 'campo';
    if(sec) k = 'sec_' + Date.now().toString(36);
    if(flist().some(f => f.k === k)) return say('Ya existe un campo con ese nombre.');
    remember(); flist().push(sec ? {k,l:name,sec} : {k,l:name}); say('Añadido al final.');
  }
  editor(); change();
});
$('undo').addEventListener('click', () => {
  const last = history.pop(); if(!last) return;
  Object.assign(state, JSON.parse(last)); $('undo').disabled = !history.length;
  renderAll(); save(); say('Cambio deshecho.');
});
$('sample').addEventListener('click', () => {
  remember(); ensure();
  if(isB()){ battleSample(); editor(); change(); return say('Batalla inventada al azar. Con Deshacer vuelves a lo anterior.'); }
  if(isA()){ state.values[state.tpl] = ASAMPLE[state.tpl.slice(2)](); aReveal(); editor(); change(); return say('Ejemplo inventado al azar. Con Deshacer vuelves a lo anterior.'); }
  const own = SAMPLES[state.tpl]?.(), all = state.tpl === 'gp' ? {} : anySample();
  state.values[state.tpl] = {...all, ...Object.fromEntries(Object.entries(own || {}).filter(([k]) => state.tpl === 'gp' || flist().some(f => f.k === k)))};
  editor(); change(); say('Ejemplo inventado al azar. Con Deshacer vuelves a lo anterior.');
});
$('clear').addEventListener('click', () => {
  remember(); state.values[state.tpl] = {}; delete state.fields[state.tpl];
  renderAll(); save(); say('Caja vaciada. Puedes deshacerlo.');
});
async function copy(text){
  try{ await navigator.clipboard.writeText(text); say('Copiado.'); }
  catch(e){ $('codeBox').open = true; $('out').value = text; $('out').select(); say('No se pudo copiar solo. El texto está seleccionado: usa Ctrl+C.'); }
}
$('cWiki').addEventListener('click', () => copy(wikitext()));
$('cHtml').addEventListener('click', () => copy(cleanHTML()));
for(const [id,view] of [['mEdit','edit'],['mSee','see']]) $(id).addEventListener('click', () => {
  document.body.dataset.view = view;
  $('mEdit').setAttribute('aria-pressed', view === 'edit'); $('mSee').setAttribute('aria-pressed', view === 'see');
});
