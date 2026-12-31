// Selector de banderas e iconos

// Selector de banderas e iconos
let lastKey = '', caret = null, picking = '';
const note = () => { const e = document.activeElement; if((e?.dataset?.k || e?.dataset?.lk) && e.type !== 'color'){ lastKey = e.dataset.k || e.dataset.lk; caret = [e.selectionStart, e.selectionEnd]; } };
for(const ev of ['focusin','keyup','mouseup','input']) $('editor').addEventListener(ev, note);
const SYMBOLS = ['🥇','🥈','🥉','🏆','🏁','★','☆','●','▲','▼','✓','✗','†','→','←','♦'];

function picker(){
  document.querySelectorAll('[data-pick]').forEach(b => b.setAttribute('aria-expanded', b.dataset.pick === picking));
  const p = $('pick'); p.hidden = !picking;
  if(picking === 'flags') p.innerHTML = '<input id="flagQ" type="search" placeholder="Buscar país…" aria-label="Buscar país"><div class="g" id="flagList"></div>';
  if(picking === 'icons') p.innerHTML = `<div class="g">${SYMBOLS.map(x => `<button data-ins="${x}">${x}</button>`).join('')}${Object.keys(state.icons).map(n => `<button data-ins="[[File:${esc(n)}|20px]]">${icon(n,18)} ${esc(n)}</button>`).join('')}</div><p style="margin:8px 0 4px" class="muted">Subir un icono propio (logo, escudo, medalla)</p><input type="file" id="iconFile" accept="image/*">`;
  if(picking === 'flags') flagList('');
}
function flagList(q){
  const n = norm(q);
  const all = COUNTRIES.filter(f => norm(f[1] + ' ' + f[2]).includes(n)).sort((a,b) => a[2].localeCompare(b[2],'es'));
  $('flagList').innerHTML = all.map(f => `<button data-ins="${esc(f[1])}" data-flag="1"><img src="data:image/png;base64,${f[3]}" width="21" height="15" alt="" style="outline:1px solid #ddd">${esc(f[2])}</button>`).join('') || '<span class="muted">Ningún país coincide.</span>';
}
function insert(text, isFlag){
  const el = [...$('editor').querySelectorAll('input[data-k],input[data-lk]')].find(e => (e.dataset.k || e.dataset.lk) === lastKey);
  if(!el) return say('Primero haz clic en el campo donde lo quieres.');
  remember();
  // en los campos de país va solo el nombre; en el resto, la plantilla flagicon
  const countryField = /(_Country|^Flag)$/.test(lastKey);
  if(countryField && isFlag) el.value = text;
  else {
    const t = isFlag ? (isA() && adv().full ? `{{bandera|${FLAGS.get(norm(text))?.[2] || text}}} ` : `{{flagicon|${text}}} `) : text;
    const [a,b] = caret || [el.value.length, el.value.length];
    el.value = el.value.slice(0,a) + t + el.value.slice(b);
    caret = [a + t.length, a + t.length];
  }
  el.dispatchEvent(new Event('input',{bubbles:true}));
  el.focus(); if(caret && !countryField) el.setSelectionRange(...caret);
  say('Insertado.');
}
$('pickBar').addEventListener('click', e => {
  const b = e.target.closest('[data-pick]'); if(!b) return;
  picking = picking === b.dataset.pick ? '' : b.dataset.pick; picker();
});
$('pick').addEventListener('click', e => { const b = e.target.closest('[data-ins]'); if(b) insert(b.dataset.ins, !!b.dataset.flag); });
$('pick').addEventListener('input', e => { if(e.target.id === 'flagQ') flagList(e.target.value); });
$('pick').addEventListener('change', e => {
  const file = e.target.id === 'iconFile' && e.target.files[0]; if(!file) return;
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const k = Math.min(1, 80 / Math.max(im.width || 80, im.height || 80));
      const c = document.createElement('canvas');
      c.width = Math.max(1, (im.width || 80) * k); c.height = Math.max(1, (im.height || 80) * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      remember(); state.icons[file.name.replace(/[\[\]{}|<>"'&]/g,'')] = c.toDataURL('image/png');
      picker(); change(); say('Icono guardado. Haz clic en él para insertarlo.');
    };
    im.onerror = () => say('No pude leer esa imagen.');
    im.src = r.result;
  };
  r.readAsDataURL(file);
});
