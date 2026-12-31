// Pruebas en un navegador real. Uso: npm install && npx playwright install chromium && npm test
import {test, before, after, beforeEach, afterEach} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {servir} from './servidor.mjs';

let servidor, navegador, contexto, url, errores;
before(async () => { ({servidor, url} = await servir(0)); navegador = await chromium.launch(); });
after(async () => { await navegador?.close(); servidor?.close(); });
beforeEach(async () => { errores = []; contexto = await navegador.newContext({viewport:{width:1300, height:950}, acceptDownloads:true}); });
afterEach(async () => { await contexto.close(); assert.deepEqual(errores, []); });

async function abrir(){
  const p = await contexto.newPage();
  p.on('pageerror', e => errores.push(e.message));
  await p.goto(url);
  await p.waitForFunction(() => document.querySelector('#preview table') && COUNTRIES.length);
  return p;
}
async function elegir(p, texto){ await p.click('#pickTpl'); await p.fill('#catQ', texto); await p.press('#catQ', 'Enter'); }
const guardado = p => p.waitForFunction(() => document.querySelector('#saved').textContent === 'Guardado en este navegador');
const caja = p => p.textContent('#preview');

test('cada plantilla avanzada: ejemplos sin huecos y wikitexto de ida y vuelta', async () => {
  const p = await abrir();
  const malos = await p.evaluate(() => {
    const malos = [];
    for(const id of Object.keys(ADV)){
      choose('a:'+id);
      for(let i = 0; i < 5; i++){
        $('sample').click();
        if(/undefined|NaN|\[object/.test($('preview').textContent)) malos.push(id+': texto roto');
        if(/data-edit|noexp/.test(cleanHTML())) malos.push(id+': HTML sin limpiar');
        if(!adv().name && !adv().full) continue;
        const w = wikitext(); state.values[state.tpl] = advParse(w).v;
        if(wikitext() !== w) malos.push(id+': el wikitexto cambia al importarlo');
      }
    }
    return malos;
  });
  assert.deepEqual(malos, []);
});

test('los parámetros del wikitexto existen en las plantillas de Wikipedia', async () => {
  const {plantillas} = JSON.parse(await readFile(new URL('./parametros.json', import.meta.url), 'utf8'));
  const p = await abrir();
  const escritos = await p.evaluate(() => {
    const r = {};
    for(const [id,a] of Object.entries(ADV)){
      if(!a.name || a.full) continue;
      choose('a:'+id); const v = {};
      for(const f of flist()) if(!f.sec && !f.of) v[f.k] = f.t === 'l' ? [0,1].map(i => f.c.map((c,j) => 'V'+i+j)) : f.t === 'n' || f.t === 'u' ? '12' : 'V';
      state.values[state.tpl] = v;
      r[id] = [a.name, [...wikitext().matchAll(/^\|\s*([^=|{}]+?)\s*=/gm)].map(m => m[1])];
    }
    return r;
  });
  const malos = Object.entries(escritos).flatMap(([id,[n,l]]) => plantillas[n] ? l.filter(k => !plantillas[n].parametros.includes(k)).map(k => id+': '+k) : [id+': sin lista']);
  assert.deepEqual(malos, []);
});

test('los parámetros del resto del catálogo con campos propios existen en Wikipedia', async () => {
  const {plantillas} = JSON.parse(await readFile(new URL('./parametros.json', import.meta.url), 'utf8'));
  const p = await abrir();
  const escritos = await p.evaluate(() => {
    const r = {};
    for(const n of new Set([...BASE.map(i => TEMPLATES[i].name.slice(8)), ...Object.keys(DETAIL), ...Object.keys(F)])){
      const id = idOf(n); register(id); choose(id); state.style.wikiEmpty = true;
      state.values[id] = isGP() ? gpSample() : isB() ? {} : Object.fromEntries(flist().filter(f => !f.sec).map(f => [f.k,'V']));
      r[n] = [...wikitext().matchAll(/^\|\s*([^=|{}]+?)\s*=/gm)].map(m => m[1]);
    }
    return r;
  });
  assert.ok(Object.keys(escritos).length > 35 && Object.values(escritos).every(l => l.length));
  assert.deepEqual(Object.entries(escritos).flatMap(([n,l]) => plantillas[n] ? l.filter(k => !plantillas[n].parametros.includes(k)).map(k => n+': '+k) : [n+': sin lista']), []);
});

test('los ejemplos solo usan campos que existen', async () => {
  const p = await abrir();
  assert.deepEqual(await p.evaluate(() => Object.keys(ADV).flatMap(id => Array.from({length:12}, () => Object.keys(ASAMPLE[id]())).flat().filter(k => !k.startsWith('_') && !TEMPLATES['a:'+id].fields.some(f => f.k === k || f.of?.includes(k))).map(k => id+': '+k))), []);
});

test('nombres viejos: se conservan en lo guardado y al importar', async () => {
  let p = await abrir();
  await elegir(p, 'ciudad'); await p.click('#sample'); await guardado(p);
  await p.evaluate(async () => {
    const g = await leer('actual');
    g.estado.values['a:ciudad'] = {name:'Prueba', settlement_type:'Puerto antiguo', timezone1:'UTC-6', image_skyline:'Vista.jpg', _i:{image_skyline:'data:image/png;base64,iVBORw0KGgo='}};
    g.estado.values['a:ataque'] = {title:'T', fatalities:'7'}; g.estado.huellas['a:ciudad'] = 1;
    await escribir('actual', g);
  });
  await p.close(); p = await abrir();
  assert.match(await caja(p), /Puerto antiguo/);
  assert.deepEqual(await p.evaluate(() => [vals().type, vals().time_zone, vals().image, Object.keys(vals()._i), state.values['a:ataque'], flist().length === TEMPLATES[state.tpl].fields.length]),
    ['Puerto antiguo','UTC-6','Vista.jpg',['image'],{name:'T', deaths:'7'},true]);
  const importar = async (id, t) => { await p.evaluate(id => { choose(id); state.tab = 'import'; editor(); }, id); await p.fill('#impText', t); await p.click('[data-act=import]'); return p.evaluate(() => wikitext()); };
  assert.match(await importar('x:football biography', '{{Infobox football biography\n| name = A\n| currentclub = Valdemora\n| nationalteam1 = México\n}}'), /current_club = Valdemora\n[\s\S]*national_team1 = México/);
  assert.match(await importar('x:song', '{{Infobox song\n| name = A\n| b-side = Luz\n| writer = Ana\n}}'), /b-side = Luz\n[\s\S]*songwriter = Ana/);
  assert.match(await importar('x:writer', '{{Infobox writer\n| name = A\n| education = Letras\n| alma_mater = UNAM\n}}'), /education = Letras<br>UNAM/);
  assert.match(await importar('company', '{{Infobox company\n| name = A\n| hq_location_city = Puebla\n| hq_location_country = México\n}}'), /headquarters_location = Puebla, México/);
  assert.match(await importar('x:military conflict', '{{Infobox military conflict\n| conflict = A\n| partof = Guerra\n| place = Lugar\n}}'), /part_of = Guerra[\s\S]*location = Lugar/);
  assert.match(await importar('settlement', '{{Infobox settlement\n| name = A\n| image_skyline = V.jpg\n| settlement_type = Puerto\n}}'), /type = Puerto\n[\s\S]*image = V.jpg/);
  assert.match(await importar('a:buque', '{{Infobox ship career\n| Ship name = Aurora\n| Ship laid down = 1990\n}}'), /name = Aurora[\s\S]*laid_down = 1990/);
  assert.match(await importar('a:aeropuerto', '{{Infobox airport\n| name = A\n| r1-number = 09/27\n| r1-length-m = 3000\n}}'), /r1_number = 09\/27\n\| r1_length_m = 3000/);
  assert.match(await importar('a:torneo', '{{Infobox international football competition\n| champion = España\n| runner_up = Italia\n}}'), /champions_other = España\n\| runner_up_other = Italia/);
});

test('selector: todas las plantillas avanzadas están en un tema y la búsqueda acierta', async () => {
  const p = await abrir();
  assert.deepEqual(await p.evaluate(() => Object.keys(ADV).filter(k => !TEMAS.some(t => t[1].split(',').includes('a:'+k)))), []);
  assert.deepEqual(await p.evaluate(() => Object.keys(CATALOG).filter(c => !TEMAS.some(t => t[2].includes(c)))), []);
  await p.click('#pickTpl');
  for(const [q,esperado] of [['asentamiento','Ciudad'],['batalla','Conflicto militar'],['motogp','Carrera de motociclismo'],['libro','Libro']]){
    await p.fill('#catQ', q); assert.equal(await p.textContent('#catL button'), esperado);
  }
});

test('lo editado sigue ahí al volver a abrir', async () => {
  let p = await abrir();
  await elegir(p, 'libro'); await p.fill('#editor input[data-k=name]', 'El faro'); await guardado(p);
  await elegir(p, 'pais'); await p.click('#sample');
  const pais = await caja(p); await guardado(p); await p.close();
  p = await abrir();
  assert.equal(await p.textContent('#pickTpl'), 'País'); assert.equal(await caja(p), pais);
  await elegir(p, 'libro'); assert.match(await caja(p), /El faro/);
});

test('cerrar justo después de escribir no pierde el cambio', async () => {
  let p = await abrir();
  await elegir(p, 'libro'); await p.fill('#editor input[data-k=name]', 'Último segundo');
  await p.reload(); await p.waitForSelector('#preview table');
  assert.match(await caja(p), /Último segundo/);
});

test('dos pestañas: la segunda recibe lo que guarda la primera', async () => {
  const a = await abrir(); await elegir(a, 'libro'); await a.fill('#editor input[data-k=name]', 'Uno'); await guardado(a);
  const b = await abrir(); await a.fill('#editor input[data-k=name]', 'Dos'); await guardado(a);
  await b.waitForFunction(() => document.querySelector('#preview').textContent.includes('Dos'));
  await b.fill('#editor input[data-k=author]', 'Ana'); await guardado(b);
  await a.waitForFunction(() => document.querySelector('#preview').textContent.includes('Ana'));
  assert.match(await caja(a), /Dos/);
});

test('un guardado dañado no bloquea la página y se conserva aparte', async () => {
  let p = await abrir();
  await p.evaluate(() => escribir('actual', {estado:{tpl:'gp', values:7}})); await p.close();
  p = await abrir();
  assert.match(await p.textContent('#saved'), /quedó una copia aparte/);
  assert.equal(await p.evaluate(async () => (await leer('no-se-pudo-abrir')).estado.values), 7);
});

test('sin almacenamiento la página funciona y avisa', async () => {
  await contexto.addInitScript(() => { indexedDB.open = () => { throw new Error('no permitido'); }; });
  const p = await abrir();
  assert.match(await p.textContent('#saved'), /no permite guardar/);
  await elegir(p, 'libro'); await p.fill('#editor input[data-k=name]', 'Igual sirve'); assert.match(await caja(p), /Igual sirve/);
});

test('si una plantilla cambia, se usan sus campos nuevos y no se pierden datos', async () => {
  let p = await abrir();
  await elegir(p, 'pais'); await p.click('#sample'); await guardado(p);
  await p.evaluate(async () => {
    const g = await leer('actual'), id = 'a:pais';
    g.estado.huellas[id] = 1; g.estado.fields[id] = [{k:'viejo', l:'Dato viejo'},{k:'vacio', l:'Vacío'}]; g.estado.values[id].viejo = 'se queda';
    await escribir('actual', g);
  });
  await p.close(); p = await abrir();
  const c = await p.evaluate(() => ({n:flist().length, de:TEMPLATES['a:pais'].fields.length, fin:flist().at(-1).k}));
  assert.equal(c.n, c.de + 1); assert.equal(c.fin, 'viejo'); assert.match(await caja(p), /se queda/);
});

test('respaldo: descargar, abrir en otro navegador, deshacer y rechazar otros archivos', async () => {
  const a = await abrir(); await elegir(a, 'libro'); await a.fill('#editor input[data-k=name]', 'Viajero'); await a.click('[data-tab=import]');
  const [d] = await Promise.all([a.waitForEvent('download'), a.click('[data-act=saveFile]')]);
  const buffer = await readFile(await d.path());
  const otro = await navegador.newContext(), b = await otro.newPage(); b.on('pageerror', e => errores.push(e.message));
  await b.goto(url); await b.waitForSelector('#preview table'); const antes = await caja(b);
  const abrirArchivo = async f => { await b.click('[data-tab=import]'); const [fc] = await Promise.all([b.waitForEvent('filechooser'), b.click('[data-act=openFile]')]); await fc.setFiles(f); };
  await abrirArchivo({name:'x.json', mimeType:'application/json', buffer:Buffer.from('{"a":1}')});
  await b.waitForFunction(() => /no es un respaldo/.test(document.querySelector('#hint').textContent)); assert.equal(await caja(b), antes);
  await abrirArchivo({name:'r.json', mimeType:'application/json', buffer});
  await b.waitForFunction(() => document.querySelector('#preview').textContent.includes('Viajero'));
  await b.click('#undo'); assert.equal(await caja(b), antes);
  await otro.close();
});

test('un respaldo ajeno no puede meter código en la página', async () => {
  const p = await abrir(), x = '"><img src=x onerror="window.colado=1">';
  await p.evaluate(x => {
    aplicar({tpl:'x:book', values:{'x:book':{name:x, author:x, _img:x}, 'a:pais':{common_name:x}}, fields:{'x:book':[{k:x, l:x},{k:'name', l:x}]}, labels:{a:x}, icons:{[x]:x}, style:{header:x, text:x, font:x, width:x}, cls:x, tab:x, recent:[x], detailed:{'x:book':true}});
    renderAll(); choose('a:pais'); for(const t of ['fields','organize','style','import']){ state.tab = t; editor(); }
  }, x);
  await p.click('[data-tab=fields]'); await p.click('[data-pick=icons]'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => window.colado), undefined);
});

test('presentación: primera visita con una caja completa y ejemplos que no pisan lo editado', async () => {
  const p = await abrir();
  assert.match(await caja(p), /Elección/);
  assert.equal(await p.evaluate(() => [...document.images].filter(i => i.loading !== 'lazy' && !i.naturalWidth).length), 0);
  await p.click('[data-ejemplo="a:ciudad"]');
  assert.match(await caja(p), /Ubicación/);
  await p.evaluate(() => { vals().name = 'Mi ciudad'; change(); });
  await p.click('[data-ejemplo="a:pais"]'); await p.click('[data-ejemplo="a:ciudad"]');
  assert.match(await caja(p), /Mi ciudad/);
  const rotos = await p.evaluate(async () => {
    const r = [...document.querySelectorAll('a[href^="#"]')].filter(a => !document.getElementById(a.hash.slice(1))).map(a => a.hash);
    for(const i of document.images) if(i.closest('.ejemplos') && !(await fetch(i.src)).ok) r.push(i.src);
    return r;
  });
  assert.deepEqual(rotos, []);
});

test('en un teléfono nada se sale de la pantalla', async () => {
  const p = await abrir(); await p.setViewportSize({width:375, height:800}); await elegir(p, 'competicion'); await p.click('#sample');
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
});
