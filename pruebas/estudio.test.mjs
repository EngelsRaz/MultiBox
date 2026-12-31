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

test('en un teléfono nada se sale de la pantalla', async () => {
  const p = await abrir(); await p.setViewportSize({width:375, height:800}); await elegir(p, 'competicion'); await p.click('#sample');
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
});
