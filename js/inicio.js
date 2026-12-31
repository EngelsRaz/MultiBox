// Arranque: recupera lo guardado y dibuja la página

async function start(d){
  const deFabrica = foto().estado;
  let guardado = null;
  try{ guardado = await recuperar(); puedeGuardar = true; }
  catch(e){ avisoGuardado('Este navegador no permite guardar. Descarga un respaldo antes de cerrar.', true); }
  try{
    if(d?.tpl) aplicar(d);
    else if(guardado) aplicar(guardado.estado);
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
