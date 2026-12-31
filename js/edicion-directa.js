// Edición directa sobre la vista previa

// ---- Edición directa en la vista previa ----
const pop = document.body.appendChild(Object.assign(document.createElement('div'), {id:'inline', hidden:true}));
pop.setAttribute('role','dialog'); pop.setAttribute('aria-label','Editar en la vista previa');
let editing = null;
const mark = (k,h,hint) => `<span data-edit="${esc(k)}">${h || (hint ? `<span class="noexp" style="color:#72777d">${hint}</span>` : '')}</span>`;
function closeInline(cancel){
  if(!editing) return;
  const {changed} = editing; editing = null; pop.hidden = true;
  if(changed && cancel){ Object.assign(state, JSON.parse(history.pop())); $('undo').disabled = !history.length; }
  if(changed || cancel){ editor(); change(); }
}
// fields: [{label, value, set, list, options}]
function openInline(el, fields, remove){
  const r = el.getBoundingClientRect(), width = Math.min(Math.max(r.width, 240), innerWidth-16);
  closeInline();
  editing = {changed:false};
  pop.innerHTML = fields.map((f,i) => `<label>${esc(f.label)}${f.options
      ? `<select data-i="${i}">${f.options.map(([v,l]) => `<option value="${v}" ${v === f.value ? 'selected' : ''}>${l}</option>`).join('')}</select>`
      : `<input data-i="${i}" ${f.type ? `type="${f.type}"` : ''} value="${esc(f.value)}" ${f.list ? 'list="countries"' : ''}>`}</label>`).join('')
    + `<div>${remove ? '<button data-x="del">Quitar</button>' : ''}<button data-x="ok" class="primary">Listo</button></div>`;
  pop.hidden = false; pop.style.width = width+'px';
  pop.style.left = Math.max(8, Math.min(r.left, innerWidth-width-8)) + scrollX + 'px';
  pop.style.top = r.top + scrollY + 'px';
  const touch = () => { if(!editing.changed){ remember(); editing.changed = true; } };
  pop.oninput = e => { touch(); fields[+e.target.dataset.i].set(e.target.value); preview(); save(); };
  pop.onclick = e => {
    const x = e.target.dataset.x; if(!x) return;
    if(x === 'del'){ touch(); remove(); }
    closeInline();
  };
  const first = pop.querySelector('input,select'); first?.focus(); first?.select?.();
}
pop.addEventListener('keydown', e => {
  if(e.key === 'Enter' && e.target.tagName !== 'BUTTON'){ e.preventDefault(); closeInline(); }
  if(e.key === 'Escape') closeInline(true);
});
addEventListener('pointerdown', e => { if(editing && !pop.contains(e.target)) closeInline(); }, true);

const LABEL_OF = k => (isGP() ? GENERAL.find(g => g[0] === k)?.[1] : flist().find(f => f.k === k)?.l) || k.replace(/_/g,' ');
const valueField = (k,label) => ({label:label || LABEL_OF(k), value:vals()[k] || '', list:/(_Country|^Flag)$/.test(k), set:x => { vals()[k] = x; }});
function editFromPreview(el){
  const d = el.dataset;
  if(d.edit && isA()) return openInline(el, d.edit.split(',').flatMap(advValue));
  if(d.edit) return openInline(el, d.edit.split(',').map(k => valueField(k)));
  if(d.flabel){ const f = flist()[+d.flabel]; return openInline(el, [{label:'Nombre del título', value:f.l, set:x => { f.l = x; }}]); }
  if(d.labelKey){
    const k = d.labelKey;
    return openInline(el, [{label:'Título', value:el.textContent, set:x => { state.labels ||= {}; if(x.trim()) state.labels[k] = x; else delete state.labels[k]; }}]);
  }
  if(d.ent){
    const [c,i,n] = d.ent.split('|'), list = bList(c,+i), e = list[+n];
    const f = (key,label,extra) => ({label, value:e[key], set:x => { e[key] = x; }, ...extra});
    return openInline(el, [f('t','Texto'), f('flag','Bandera (país)',{list:true}), f('st','Estilo',{options:[['','Normal'],['b','Negrita'],['i','Cursiva'],['bi','Negrita y cursiva']]}),
      ...(c === 'commander' ? [f('status','Estado del líder',{options:B_STATUS})] : [])], () => list.splice(list.indexOf(e),1));
  }
}
const filePick = Object.assign(document.createElement('input'), {type:'file', accept:'image/*'});
filePick.onchange = () => {
  if(!filePick.files[0]) return;
  const target = vals(), r = new FileReader();
  r.onload = () => { remember(); target._img = r.result; filePick.value = ''; editor(); change(); };
  r.readAsDataURL(filePick.files[0]);
};
$('preview').addEventListener('click', e => {
  const add = e.target.closest('[data-padd]');
  if(add){
    const [c,i] = add.dataset.padd.split('|'), list = bList(c,+i);
    remember(); list.push(entry({})); editor(); change();
    const el = $('preview').querySelector(`[data-ent="${c}|${i}|${list.length-1}"]`); if(el) editFromPreview(el);
    return;
  }
  if(e.target.closest('[data-pick=img]')) return filePick.click();
  const el = e.target.closest('[data-edit],[data-flabel],[data-label-key],[data-ent]');
  if(el) editFromPreview(el);
});
// «Añadir dato»: los campos vacíos no se ven en la caja
$('preview').addEventListener('change', e => {
  if(!e.target.matches('[data-addfield]')) return;
  const k = e.target.value; if(isA()) advAdd(k, e.target); else openInline(e.target, [valueField(k)]);
});
const addMenu = (list,n) => list.length ? `<tr class="noexp"><td colspan="${n}" style="text-align:center;padding:4px"><select data-addfield aria-label="Añadir dato"><option value="">＋ Añadir dato…</option>${list.map(([k,l]) => `<option value="${esc(k)}">${esc(l)}</option>`).join('')}</select></td></tr>` : '';
