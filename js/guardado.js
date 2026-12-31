// Guardado automático en este navegador (IndexedDB) y respaldo en archivo
//
// Todo el estado va en un solo registro. Si no se pudo leer lo guardado, no se escribe encima.

const VERSION = 1;
let baseP = null, puedeGuardar = false, pendiente = false, escribiendo = false, reloj = 0;
const canal = typeof BroadcastChannel === 'function' ? new BroadcastChannel('estudio-de-infoboxes') : null;

const abrirBase = () => baseP ||= new Promise((ok,no) => {
  const r = indexedDB.open('estudio-de-infoboxes', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('estado');
  r.onsuccess = () => ok(r.result);
  r.onerror = r.onblocked = () => no(r.error || new Error('bloqueada'));
  setTimeout(() => no(new Error('sin respuesta')), 3000);
});
async function leer(clave){
  const db = await abrirBase();
  return new Promise((ok,no) => { const r = db.transaction('estado').objectStore('estado').get(clave); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
}
async function escribir(clave, valor){
  const db = await abrirBase();
  return new Promise((ok,no) => { const t = db.transaction('estado','readwrite'); t.objectStore('estado').put(valor, clave); t.oncomplete = () => ok(); t.onerror = t.onabort = () => no(t.error); });
}
function avisoGuardado(texto, mal){ $('saved').textContent = texto; $('saved').toggleAttribute('data-mal', !!mal); }

// Huella de los campos de fábrica: permite saber si una plantilla cambió desde que se guardó la caja
const huella = id => { let h = 5381; for(const c of JSON.stringify(TEMPLATES[id].fields)) h = (h*33 ^ c.charCodeAt(0)) >>> 0; return h; };
const foto = () => ({app:'estudio-de-infoboxes', version:VERSION, hora:Date.now(), estado:JSON.parse(JSON.stringify({...state, huellas:Object.fromEntries(Object.keys(state.fields).filter(id => TEMPLATES[id]).map(id => [id, huella(id)]))}))});

function save(){
  hot?.snapshot(() => foto().estado);
  if(!puedeGuardar) return;
  pendiente = true; avisoGuardado('Guardando…');
  clearTimeout(reloj); reloj = setTimeout(guardarYa, 400);
}
async function guardarYa(){
  clearTimeout(reloj);
  if(!pendiente || !puedeGuardar) return;
  pendiente = false; escribiendo = true;
  try{
    await escribir('actual', foto());
    try{ localStorage.removeItem('estudio-de-infoboxes'); }catch(e){}
    if(!pendiente) avisoGuardado('Guardado en este navegador');
    canal?.postMessage('guardado');
  }catch(e){ pendiente = true; avisoGuardado('No se pudo guardar. Descarga un respaldo en la pestaña Importar.', true); }
  escribiendo = false;
}
// Al cerrar no da tiempo de usar IndexedDB: lo pendiente va a localStorage y se recoge al volver a abrir
addEventListener('pagehide', () => {
  if(!(pendiente || escribiendo) || !puedeGuardar) return;
  try{ localStorage.setItem('estudio-de-infoboxes', JSON.stringify(foto())); }catch(e){ guardarYa(); }
});
async function recuperar(){
  let ultimo = null;
  try{ ultimo = JSON.parse(localStorage.getItem('estudio-de-infoboxes')); }catch(e){}
  const g = await leer('actual');
  if(ultimo?.estado && !(g?.hora > ultimo.hora)) return ultimo;
  return g;
}
document.addEventListener('visibilitychange', () => { if(document.hidden) guardarYa(); });
// otra pestaña guardó: esta toma lo nuevo para no pisarlo después
canal?.addEventListener('message', async () => {
  if(pendiente || !puedeGuardar) return;
  try{ const g = await leer('actual'); if(g && !pendiente){ aplicar(g.estado); history.length = 0; $('undo').disabled = true; renderAll(); } }catch(e){}
});

// Pasa a la página un estado guardado o de un respaldo; ignora lo que no tenga la forma esperada
function aplicar(d){
  const obj = x => x && typeof x === 'object' && !Array.isArray(x);
  if(!obj(d) || !obj(d.values)) throw new Error('estado no válido');
  const st = obj(d.style) ? d.style : {}, color = x => /^#[0-9a-f]{6}$/i.test(x);
  state.values = Object.fromEntries(Object.entries(d.values).filter(([id,v]) => obj(v) && register(id)).map(([id,v]) => [id, nombresDeHoy(id,v)]));
  state.fields = {}; state.labels = obj(d.labels) ? nombresDeHoy('x:military conflict', d.labels) : {}; state.icons = obj(d.icons) ? d.icons : {}; state.detailed = obj(d.detailed) ? d.detailed : {};
  const nuevas = [];
  for(const [id,l] of Object.entries(obj(d.fields) ? d.fields : {})){
    if(!Array.isArray(l) || !register(id)) continue;
    const lista = l.filter(f => obj(f) && typeof f.k === 'string' && typeof f.l === 'string');
    if(!d.huellas || d.huellas[id] === huella(id)){ state.fields[id] = lista; continue; }
    // la plantilla cambió: campos de hoy, más los de antes que todavía tienen un dato
    const hoy = TEMPLATES[id].fields.map(f => ({...f}));
    state.fields[id] = hoy.concat(lista.filter(f => !f.sec && state.values[id]?.[f.k] && !hoy.some(g => g.k === f.k)));
    if(id.startsWith('a:')) nuevas.push(id);
  }
  state.style = {...DEF, ...Object.fromEntries(['hide','wikiEmpty','art','noFlags','noKpi','noConv'].filter(k => k in st).map(k => [k, !!st[k]])),
    width:Math.min(420, Math.max(220, +st.width || DEF.width)), font:['sans','serif','mono'].includes(st.font) ? st.font : DEF.font,
    header:color(st.header) ? st.header : DEF.header, text:color(st.text) ? st.text : DEF.text};
  for(const id of nuevas){ state.tpl = id; state.values[id] ||= {}; aReveal(); }
  state.tpl = register(d.tpl) ? d.tpl : 'gp';
  state.tab = typeof d.tab === 'string' ? d.tab : '';
  state.cls = CLASSES.some(c => c[0] === d.cls) ? d.cls : 'MotoGP';
  state.recent = recent = Array.isArray(d.recent) ? d.recent.filter(id => register(id)).slice(-5) : [];
}

async function descargar(filename, data){
  const dl = window.claude?.use ? await window.claude.use('downloads') : null;
  if(dl) return dl.save({filename, data});
  const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
async function descargarRespaldo(){
  try{ await descargar('infoboxes-respaldo.json', new Blob([JSON.stringify(foto())], {type:'application/json'})); say('Respaldo listo.'); }
  catch(e){ say('No se descargó el respaldo. Inténtalo de nuevo.'); }
}
const respaldo = Object.assign(document.createElement('input'), {type:'file', accept:'.json,application/json'});
respaldo.onchange = async () => {
  const f = respaldo.files[0]; respaldo.value = ''; if(!f) return;
  const antes = foto().estado;
  try{
    const g = JSON.parse(await f.text());
    if(g.app !== 'estudio-de-infoboxes') throw new Error('otro archivo');
    if(g.version > VERSION) return say('Ese respaldo es de una versión más nueva del estudio.');
    remember(); aplicar(g.estado); renderAll(); save(); say('Respaldo abierto. Con Deshacer vuelves a lo anterior.');
  }catch(e){ aplicar(antes); renderAll(); say('Ese archivo no es un respaldo del Estudio de infoboxes.'); }
};
