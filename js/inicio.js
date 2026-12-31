// Arranque: recupera lo guardado y dibuja la página

// Quien llega por primera vez ve una caja completa, con datos inventados
function primeraVisita(){
  state.tpl = 'a:eleccion'; ensure();
  state.values[state.tpl] = ASAMPLE.eleccion(); aReveal();
  if(innerWidth <= 900) $('mSee').click();
}
// Ejemplos de la página: abre la plantilla y la llena solo si estaba vacía
document.querySelector('.ejemplos').addEventListener('click', e => {
  const b = e.target.closest('[data-ejemplo]'); if(!b) return;
  choose(b.dataset.ejemplo);
  if(!Object.values(vals()).some(x => x && (typeof x !== 'object' || Object.keys(x).length))) $('sample').click();
  else say('Aquí sigue lo que ya tenías en esta plantilla.');
  $('editor-de-infoboxes').scrollIntoView(); $('pickTpl').focus({preventScroll:true});
});

async function start(d){
  const deFabrica = foto().estado;
  let guardado = null;
  try{ guardado = await recuperar(); puedeGuardar = true; }
  catch(e){ avisoGuardado('Este navegador no permite guardar. Descarga un respaldo antes de cerrar.', true); }
  try{
    if(d?.tpl) aplicar(d);
    else if(guardado) aplicar(guardado.estado);
    else primeraVisita();
    renderAll();
    if(d?.tpl) save(); else if(guardado) avisoGuardado('Guardado en este navegador');
  }catch(e){
    // lo guardado no se pudo abrir: se aparta una copia y la página abre de cero
    if(guardado) await escribir('no-se-pudo-abrir', guardado).catch(() => { puedeGuardar = false; });
    aplicar(deFabrica); renderAll();
    avisoGuardado('No se pudo abrir lo guardado; quedó una copia aparte.', true);
  }
}
hot?.ready ? hot.ready(start) : start(hot?.data);
loadFlags();
