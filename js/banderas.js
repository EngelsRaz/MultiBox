// Banderas pequeñas

// Banderas: colección flag-icons (MIT), en datos/flags.json como [código, inglés, español, png en base64]
let COUNTRIES = [];
const FLAGS = new Map();
const norm = t => String(t).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function flag(c){
  if(!c || state.style.noFlags) return '';
  const f = FLAGS.get(norm(c));
  if(!f) return `<span style="font-size:10px;border:1px solid #a2a9b1;padding:0 2px;margin-right:4px">${esc(String(c).slice(0,3).toUpperCase())}</span>`;
  return `<img src="data:image/png;base64,${f[3]}" width="21" height="15" alt="${esc(c)}" style="vertical-align:-2px;margin-right:4px;outline:1px solid #ddd">`;
}
async function loadFlags(){
  try{
    const res = await fetch('datos/flags.json');
    if(!res.ok) throw new Error(res.status);
    COUNTRIES = await res.json();
    for(const f of COUNTRIES) for(const n of [f[0],f[1],f[2]]) FLAGS.set(norm(n), f);
    for(const [a,code] of Object.entries({usa:'us','united states of america':'us',uk:'gb','great britain':'gb',czechia:'cz',turkiye:'tr',holland:'nl',holanda:'nl','estados unidos':'us','reino unido':'gb',japon:'jp'})){
      const f = COUNTRIES.find(x => x[0] === code); if(f) FLAGS.set(a, f);
    }
    $('countries').innerHTML = COUNTRIES.map(f => `<option value="${esc(f[1])}" label="${esc(f[2])}">`).join('');
    preview(); if(picking === 'flags') picker();
  }catch(e){ say('No se pudieron cargar las banderas. Recarga la página.'); }
}
