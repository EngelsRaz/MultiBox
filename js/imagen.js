// Exportar la caja como PNG

// ---- Guardar la caja como imagen PNG (todas las plantillas) ----
async function savePNG(){
  const t = $('preview').querySelector('table'); if(!t) return;
  const copyT = t.cloneNode(true); copyT.querySelectorAll('.noexp').forEach(x => x.remove()); copyT.style.float = 'none'; copyT.style.margin = '0'; copyT.style.maxWidth = 'none'; copyT.style.width = t.offsetWidth+'px';
  const probe = document.body.appendChild(copyT.cloneNode(true)); probe.style.position = 'absolute'; probe.style.visibility = 'hidden';
  const w = probe.offsetWidth, h = probe.offsetHeight + 4; probe.remove();
  const xml = new XMLSerializer().serializeToString(copyT);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="font-family:sans-serif"><style>table{border-spacing:2px}th{font-weight:bold}</style>${xml}</div></foreignObject></svg>`;
  try{
    const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg); await img.decode();
    const c = document.createElement('canvas'); c.width = w*2; c.height = h*2;
    const g = c.getContext('2d'); g.scale(2,2); g.drawImage(img,0,0);
    const data = await new Promise((ok,no) => c.toBlob(b => b ? ok(b) : no(new Error('vacío')), 'image/png'));
    await descargar('infobox.png', data);
    say('Imagen lista.');
  }catch(e){ say('No se guardó la imagen. Inténtalo de nuevo.'); }
}
$('cPng').addEventListener('click', savePNG);
