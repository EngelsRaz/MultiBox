// Motor de las plantillas avanzadas

// una sección oculta se abre sola cuando llegan datos por importación o ejemplo
function aReveal(){
  let sec = null;
  for(const f of flist()){ if(f.sec) sec = f; else if(sec?.off && !f.of && aHas(f)) sec.off = false; }
}
// {{bandera|Japón}} y códigos como {{JAP}}
const CODIGOS = {JAP:'jp',JPN:'jp',MEX:'mx',ESP:'es',ARG:'ar',BRA:'br',COL:'co',CHI:'cl',CHL:'cl',PER:'pe',URU:'uy',URY:'uy',PAR:'py',PRY:'py',BOL:'bo',ECU:'ec',VEN:'ve',CUB:'cu',PUR:'pr',PRI:'pr',DOM:'do',CRC:'cr',CRI:'cr',PAN:'pa',GUA:'gt',GTM:'gt',HON:'hn',HND:'hn',SLV:'sv',ESA:'sv',NCA:'ni',NIC:'ni',USA:'us',EUA:'us',CAN:'ca',FRA:'fr',GER:'de',DEU:'de',ALE:'de',ITA:'it',POR:'pt',PRT:'pt',NED:'nl',NLD:'nl',BEL:'be',SUI:'ch',CHE:'ch',AUT:'at',POL:'pl',CZE:'cz',SVK:'sk',HUN:'hu',ROU:'ro',RUM:'ro',BUL:'bg',GRE:'gr',GRC:'gr',TUR:'tr',RUS:'ru',UKR:'ua',SWE:'se',NOR:'no',DEN:'dk',DNK:'dk',FIN:'fi',ISL:'is',IRL:'ie',GBR:'gb',ENG:'gb-eng',ING:'gb-eng',SCO:'gb-sct',ESC:'gb-sct',WAL:'gb-wls',GAL:'gb-wls',CRO:'hr',HRV:'hr',SRB:'rs',SVN:'si',SLO:'si',KOR:'kr',COR:'kr',PRK:'kp',CHN:'cn',TPE:'tw',AUS:'au',NZL:'nz',RSA:'za',ZAF:'za',EGY:'eg',MAR:'ma',ALG:'dz',DZA:'dz',TUN:'tn',NGA:'ng',NGR:'ng',CMR:'cm',GHA:'gh',SEN:'sn',CIV:'ci',KEN:'ke',ETH:'et',JAM:'jm',TRI:'tt',TTO:'tt',HAI:'ht',HTI:'ht',IRN:'ir',IRQ:'iq',KSA:'sa',SAU:'sa',ARS:'sa',QAT:'qa',CAT:'qa',UAE:'ae',ARE:'ae',ISR:'il',IND:'in',PAK:'pk',THA:'th',VIE:'vn',VNM:'vn',INA:'id',IDN:'id',MAS:'my',MYS:'my',PHI:'ph',PHL:'ph',KAZ:'kz',UZB:'uz',EST:'ee',LAT:'lv',LVA:'lv',LTU:'lt',BLR:'by',GEO:'ge',ARM:'am',AZE:'az',LUX:'lu',CUW:'cw'};
const esFlag = (c,name) => { const f = FLAGS.get(norm(c)) || FLAGS.get(CODIGOS[String(c).trim().toUpperCase()] || '-'); return flag(f ? f[0] : c) + (name ? (f ? f[2] : c) : ''); };
for(const [id,a] of Object.entries(ADV)) TEMPLATES['a:'+id] = {name:a.full || (a.name ? 'Infobox '+a.name : ''), title:a.menu, menu:a.menu, fields:advFields(a.spec)};
const isA = () => state.tpl.startsWith('a:');
const adv = () => ADV[state.tpl.slice(2)];
const aField = k => flist().find(f => f.k === k);
const aRows = k => Array.isArray(vals()[k]) ? vals()[k] : [];
const aFull = r => r.some(x => String(x || '').trim());

// números y unidades
function toNum(x){
  let t = String(x ?? '').trim().replace(/[\s\u00a0\u202f]/g,'');
  if(/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) t = t.replace(/,/g,'');
  else if(/^-?\d{1,3}(\.\d{3}){2,}$/.test(t)) t = t.replace(/\./g,'');
  else t = t.replace(',','.');
  return /^-?\d+(\.\d+)?$/.test(t) ? +t : NaN;
}
const fmt = n => { const a = Math.abs(n), r = +n.toFixed(a >= 100 ? 0 : a >= 10 ? 1 : 2), [i,d] = String(r).split('.'); return (i.replace('-','').length > 4 ? i.replace(/\B(?=(\d{3})+$)/g,'\u00a0') : i) + (d ? '.'+d : ''); };
const exact = n => { const [i,d] = String(n).split('.'); return (i.replace('-','').length > 4 ? i.replace(/\B(?=(\d{3})+$)/g,'\u00a0') : i) + (d ? '.'+d : ''); };
const uIdx = k => vals()._u?.[k] || 0;
// la densidad se calcula sola si hay población y superficie
function densidad(){
  const v = vals(), p = toNum(v.population_estimate ?? v.population_total), ak = v.area_km2 !== undefined ? 'area_km2' : 'area_total_km2', a = toNum(v[ak]) / UNITS.km2[uIdx(ak)][2];
  return p > 0 && a > 0 ? p/a : NaN;
}
function aText(f, short){
  const raw = vals()[f.k];
  if(f.t === 'n'){ const n = toNum(raw); return raw && !isNaN(n) ? exact(n) : rich(raw); }
  if(f.t === 'u'){
    const us = UNITS[f.u], i = uIdx(f.k), auto = f.u === 'dens' && !raw, n = auto ? densidad()*us[i][2] : toNum(raw);
    if(isNaN(n)) return rich(raw);
    const o = us[1-i], main = `${auto ? fmt(n) : exact(n)}\u00a0${us[i][0]}`;
    return short || state.style.noConv ? main : `${main} (${fmt(n/us[i][2]*o[2])}\u00a0${o[0]})`;
  }
  if(f.t === 'a' && /^(https?:\/\/|www\.)\S+$/i.test(String(raw || '').trim())) return aLink(raw, '');
  return rich(raw);
}
const aLink = (url,text) => { const u = String(url).trim(); return `<a href="${esc(/^https?:/i.test(u) ? u : 'https://'+u)}" target="_blank" rel="noopener" style="${LINK};overflow-wrap:anywhere">${rich(text || u.replace(/^https?:\/\/(www\.)?|\/$/gi,''))}</a>`; };
const aHas = f => f.t === 'l' ? aRows(f.k).some(aFull) : f.t === 'i' ? !!(vals()._i?.[f.k] || vals()[f.k] || (f.m === 'flag' && bigFlag())) : f.t === 'nav' ? f.of.some(k => aRows(k).some(aFull)) : ['ed','loc','crono'].includes(f.t) ? f.of.some(k => vals()[k]) : f.t === 'vs' ? [0,2].some(i => vals()[f.of[i]]) : f.t === 'bars' ? f.of.every(k => money(vals()[k]) > 0) : !!String(vals()[f.k] || '').trim() || (f.u === 'dens' && !isNaN(densidad()));
function money(x){
  const m = String(x || '').replace(/[\u00a0\u202f]/g,' ').match(/\d[\d .,]*/); if(!m) return NaN;
  const n = toNum(m[0].trim().replace(/[.,]$/,'')), t = norm(x);
  return n * (/mil millones|billion/.test(t) ? 1e9 : /millon|million|\bm\b/.test(t) ? 1e6 : /\bmil\b|thousand/.test(t) ? 1e3 : 1);
}
// banderas grandes: se cargan solo cuando hacen falta
let BIG = null, bigBusy = false;
function bigFlag(){
  const f = FLAGS.get(norm(vals().common_name || '')); if(!f) return '';
  if(BIG) return BIG[f[0]] ? 'data:image/png;base64,'+BIG[f[0]] : '';
  if(!bigBusy){ bigBusy = true; fetch('datos/flags-lg.json').then(r => r.ok ? r.json() : {}).catch(() => ({})).then(d => { BIG = d; preview(); }); }
  return 'data:image/png;base64,'+f[3];
}

// caja
const full = (h,x='') => `<tr${x}><td colspan="2" style="padding:3px 4px;text-align:center">${h}</td></tr>`;
const inner = (h,x='') => `<table style="width:100%;border-collapse:collapse;font-size:12px;${x}">${h}</table>`;
const cellEd = (k,r) => `data-acell="${esc(k)}|${r}"`;
const more = f => `<button class="noexp" data-aadd="${esc(f.k)}" aria-label="Añadir a ${esc(f.l)}">＋</button>`;
function aImage(f, n){
  const v = vals(), up = v._i?.[f.k] || (f.m === 'flag' && !v[f.k] ? bigFlag() : ''), a = `data-aimg="${esc(f.k)}"`;
  if(!up && !v[f.k]) return `<div class="noexp" ${a} style="cursor:pointer;color:#72777d;border:1px dashed #a2a9b1;padding:8px 4px;font-size:12px">＋ ${esc(f.l)}</div>`;
  const pic = up ? `<img src="${esc(up)}" alt="${esc(f.l)}" draggable="false" style="display:inline-block;max-width:100%;${n > 1 || /_flag|_coat|_shield|symbol|image[12]$/.test(f.k) ? 'max-width:min(100%,125px);max-height:125px' : 'max-height:420px'};${/flag/.test(f.k) ? 'outline:1px solid #c8ccd1' : ''}">` : `<div style="border:1px solid #c8ccd1;padding:22px 8px;color:#54595d;overflow-wrap:anywhere">[${esc(v[f.k])}]</div>`;
  if(f.m !== 'dot') return `<div ${a} style="cursor:pointer">${pic}</div>${n > 1 ? `<div style="font-size:12px">${esc(f.l)}</div>` : ''}`;
  const p = v._d?.[f.k] || {x:50,y:50};
  return `<div data-adot="${esc(f.k)}" title="Arrastra el punto" style="position:relative;touch-action:none;cursor:crosshair;display:inline-block;max-width:100%">${pic}<span style="position:absolute;left:${p.x}%;top:${p.y}%;width:10px;height:10px;margin:-6px 0 0 -6px;border-radius:50%;background:#c00;border:1px solid #fff"></span></div>`;
}
function aList(f, bg){
  const all = aRows(f.k), rows = all.map((r,i) => [r,i]).filter(([r]) => aFull(r) || !state.style.hide);
  if(!rows.length) return '';
  const cell = x => rich(x) || '';
  if(f.s === 'p') return rows.map(([r,i]) => `<tr ${cellEd(f.k,i)}>${th(cell(r[0]))}${td(cell(r[1]))}</tr>`).join('') + `<tr class="noexp"><td colspan="2" style="text-align:center">${more(f)}</td></tr>`;
  if(f.s === 't') return full(inner(`<tr>${f.c.map((c,i) => `<th style="background:${bg};text-align:${i ? 'center' : 'left'};padding:2px 4px;font-weight:600">${esc(c)}</th>`).join('')}</tr>` + rows.map(([r,i]) => `<tr ${cellEd(f.k,i)}>${f.c.map((c,j) => `<td style="border-top:1px solid #dcdfe3;text-align:${j ? 'center' : 'left'};padding:2px 4px;vertical-align:top">${cell(r[j])}</td>`).join('')}</tr>`).join('')) + more(f));
  if(f.s === 's') return full(inner(rows.map(([r,i]) => `<tr ${cellEd(f.k,i)}>${[0,1,2].map(j => `<td style="width:33%;text-align:${['left','center','right'][j]};vertical-align:middle;padding:3px 4px">${r[j] ? (j ? '' : '← ')+(j === 1 ? `<b>${cell(r[j])}</b>` : cell(r[j]))+(j === 2 ? ' →' : '') : ''}</td>`).join('')}</tr>`).join('')) + more(f));
  if(f.s === 'h') return full(inner(rows.map(([r,i]) => `<tr ${cellEd(f.k,i)}><td style="width:52px;text-align:right;font-weight:bold;vertical-align:top;padding:2px 8px 4px 0;border-right:2px solid #a2a9b1;white-space:nowrap">${cell(r[0])}</td><td style="text-align:left;vertical-align:top;padding:2px 0 4px 8px">${cell(r[1])}</td></tr>`).join('')) + more(f));
  if(f.s === 'v'){
    const max = Math.max(...rows.map(([r]) => money(r[1]) || 0));
    return full(inner(rows.map(([r,i]) => `<tr ${cellEd(f.k,i)}><td style="width:44px;text-align:left;padding:2px 4px">${cell(r[0])}</td><td style="padding:2px 0"><div style="height:11px;background:#7a9cc6;width:${max ? Math.max(1,(money(r[1]) || 0)/max*100) : 0}%"></div></td><td style="text-align:right;padding:2px 4px;width:40%">${cell(r[1])}</td></tr>`).join('')) + more(f));
  }
  if(f.s === 'e'){
    const max = Math.max(1,...rows.map(([r]) => toNum(String(r[3]).replace('%','')) || 0));
    return full(inner(rows.map(([r,i]) => { const p = toNum(String(r[3]).replace('%','')); return `<tr ${cellEd(f.k,i)}><td style="text-align:left;padding:4px 4px 2px"><b>${cell(r[0])}</b>${r[1] ? `<br><span style="color:#54595d">${cell(r[1])}</span>` : ''}</td><td style="text-align:right;padding:4px 4px 2px;vertical-align:top;white-space:nowrap"><b>${cell(r[3])}${isNaN(p) ? '' : '\u00a0%'}</b>${r[2] ? `<br>${cell(r[2])}` : ''}</td></tr><tr><td colspan="2" style="padding:0 4px 5px"><div style="height:7px;background:#e4e7eb"><div style="height:7px;width:${isNaN(p) ? 0 : p/max*100}%;background:${/^#[0-9a-f]{3,8}$/i.test(r[4]) ? r[4] : '#a2a9b1'}"></div></div></td></tr>`; }).join('')) + more(f));
  }
  const label = th(esc(f.l)).replace('<th ',`<th data-flabel="${flist().indexOf(f)}" `);
  const line = ([r,i]) => {
    if(f.s === 'c') return `<div ${cellEd(f.k,i)}><span style="display:inline-block;width:14px;height:14px;vertical-align:-2px;margin-right:6px;border:1px solid #72777d;background:${/^#[0-9a-f]{3,8}$/i.test(r[0]) ? r[0] : '#fff'}"></span>${cell(r[1])}</div>`;
    if(f.s === 'a') return `<div ${cellEd(f.k,i)}>${r[1] ? aLink(r[1],r[0]) : cell(r[0])}</div>`;
    return `<div ${cellEd(f.k,i)}>${cell(r[0])}${r[1] ? ` <span style="color:#54595d">(${cell(r[1])})</span>` : ''}</div>`;
  };
  return `<tr>${label}${td(rows.map(line).join('') + more(f))}</tr>`;
}
function aBars(f){
  const d = f.of.map(k => [aField(k)?.l || k, money(vals()[k]), vals()[k]]), max = Math.max(...d.map(x => x[1]));
  return full(inner(d.map(([l,n,t],i) => `<tr><td style="text-align:left;width:86px;padding:2px 4px">${esc(l)}</td><td style="padding:2px 0"><div style="height:12px;width:${Math.max(1,n/max*100)}%;background:${i ? '#5b8c5a' : '#a2a9b1'}"></div></td></tr>`).join('')));
}
const AROS = '<svg xmlns="http://www.w3.org/2000/svg" width="34" height="17" viewBox="0 0 68 34" fill="none" stroke-width="3" style="vertical-align:-3px;margin-right:6px"><circle cx="12" cy="12" r="9.5" stroke="#0081c8"/><circle cx="34" cy="12" r="9.5" stroke="#1d1d1b"/><circle cx="56" cy="12" r="9.5" stroke="#ee334e"/><circle cx="23" cy="21" r="9.5" stroke="#fcb131"/><circle cx="45" cy="21" r="9.5" stroke="#00a651"/></svg>';
function aJunto(f){
  const v = vals(), g = k => rich(v[k]);
  if(f.t === 'ed'){
    const t = OPC.juegos.find(x => x[0] === v.tipo)?.[1] || '';
    return full(`<span data-edit="${f.of}">${/^(verano|invierno|intercalado)/.test(v.tipo) ? AROS : /_col/.test(v.tipo) ? flag('Colombia') : /_crc/.test(v.tipo) ? flag('Costa Rica') : ''}<b>${g('edición')} ${esc(t)}</b></span>`);
  }
  if(f.t === 'loc') return `<tr>${th(esc(f.l)).replace('<th ',`<th data-flabel="${flist().indexOf(f)}" `)}<td data-edit="ciudad,país,país_nombre" style="vertical-align:top;padding:3px 4px">${g('ciudad')}${v.ciudad && v.país ? '<br>' : ''}${v.país ? (FLAGS.has(norm(v.país)) ? flag(v.país) : '')+(g('país_nombre') || g('país')) : ''}</td></tr>`;
  const side = (a,e,x) => `<td data-edit="${a},${e}" style="width:50%;vertical-align:top;text-align:${x ? 'right' : 'left'};padding:3px 4px;${x ? 'border-left:1px solid #c8ccd1' : ''}">${v[a] || v[e] ? `<b>${x ? '' : '← '}${g(a)}${x ? ' →' : ''}</b><div>${g(e)}</div>` : '<span class="noexp" style="color:#72777d">＋</span>'}</td>`;
  return full(inner(`<tr>${side(f.of[0],f.of[1],0)}${side(f.of[2],f.of[3],1)}</tr>`));
}
function aVs(f){
  const v = vals(), [a,x,b,y] = f.of, team = k => `<td data-edit="${esc(k)}" style="width:36%;text-align:center;padding:6px 3px;font-weight:bold;vertical-align:middle;overflow-wrap:anywhere">${FLAGS.has(norm(v[k] || '')) ? flag(v[k])+'<br>' : ''}${rich(v[k]) || '—'}</td>`;
  const mid = x ? `<span data-edit="${esc(x)}">${rich(v[x]) || '<span style="color:#a2a9b1">?</span>'}</span>\u00a0–\u00a0<span data-edit="${esc(y)}">${rich(v[y]) || '<span style="color:#a2a9b1">?</span>'}</span>` : 'vs.';
  return full(inner(`<tr>${team(a)}<td style="width:28%;text-align:center;font-size:${x ? 22 : 15}px;font-weight:bold;vertical-align:middle;white-space:nowrap">${mid}</td>${team(b)}</tr>`,'background:#fff;border:1px solid #c8ccd1;'));
}
function aNav(f){
  const col = (k,s) => { const g = aField(k); if(!g) return ''; return `<td style="width:50%;vertical-align:top;text-align:${s ? 'right' : 'left'};padding:3px 4px;${s ? 'border-left:1px solid #c8ccd1' : ''}"><div style="color:#54595d">${k.startsWith('side') ? esc(g.l) : s ? esc(g.l)+' →' : '← '+esc(g.l)}</div>${aRows(k).map((r,i) => aFull(r) || !state.style.hide ? `<div ${cellEd(k,i)}>${FLAGS.has(norm(r[0])) ? flag(r[0]) : ''}${rich(r[0])}</div>` : '').join('')}${more(g)}</td>`; };
  return full(inner(`<tr>${col(f.of[0],0)}${col(f.of[1],1)}</tr>`));
}
function advHTML(){
  const v = vals(), a = adv(), list = flist(), bg = a.color || '#eaecf0', s = state.style;
  let h = head(mark(a.key, rich(v[a.key]) || esc(a.menu)),2);
  if(a.color && s.header === DEF.header) h = h.replace(`background:${s.header}`,`background:${a.color}`);
  const top = [a.key,...(a.sub || [])];
  for(const k of a.sub || []) if(v[k] && aField(k)) h += full(mark(k,rich(v[k])));
  const kpi = s.noKpi ? [] : (a.kpi || []).map(aField).filter(f => f && aHas(f));
  const strip = kpi.length > 1 ? full(inner(`<tr>${kpi.map((f,i) => { const [n,...u] = aText(f,true).split('\u00a0' + (f.t === 'u' ? UNITS[f.u][uIdx(f.k)][0] : '\n')); return `<td data-edit="${esc(f.k)}" style="width:${100/kpi.length}%;padding:5px 3px;text-align:center;vertical-align:top;${i ? 'border-left:1px solid #c8ccd1' : ''}"><div style="font-size:${n.length > 13 ? 12 : 16}px;font-weight:bold;line-height:1.25">${n}${u.length ? ` <span style="font-size:11px;font-weight:normal">${UNITS[f.u][uIdx(f.k)][0]}</span>` : ''}</div><div style="font-size:11px;color:#54595d">${esc(f.l)}</div></td>`; }).join('')}</tr>`,'background:#fff;border:1px solid #c8ccd1;')) : '';
  // grupos por sección
  const groups = [{fields:[]}];
  list.forEach((f,i) => { if(f.sec) groups.push({sec:f,i,fields:[]}); else groups.at(-1).fields.push(f); });
  const inNav = new Set(list.filter(f => f.of && f.t !== 'bars').flatMap(f => f.of));
  groups.forEach((g,gi) => {
    if(g.sec?.off) return;
    let rows = '', real = false;
    for(let i = 0; i < g.fields.length; i++){
      const f = g.fields[i];
      if(top.includes(f.k) || inNav.has(f.k) || f.t === 'oculto') continue;
      if(f.t === 'i'){
        const set = [f]; while(f.m !== 'dot' && /_flag|_coat|_shield|symbol|image[12]$/.test(f.k) && g.fields[i+1]?.t === 'i' && /_flag|_coat|_shield|symbol|image[12]$/.test(g.fields[i+1].k)) set.push(g.fields[++i]);
        const some = set.some(aHas); real ||= some;
        rows += some && set.length > 1 ? full(inner(`<tr>${set.map(x => `<td class="${aHas(x) ? '' : 'noexp'}" style="width:${100/set.length}%;text-align:center;vertical-align:middle;padding:3px">${aImage(x,set.length)}</td>`).join('')}</tr>`)) : full(set.map(x => aImage(x,1)).join(''), some ? '' : ' class="noexp"');
        continue;
      }
      const has = aHas(f);
      if(f.t === 'c'){ const prev = g.fields.slice(0,i).reverse().find(x => x.t === 'i'), cap = !f.k.startsWith('x_bio'); if(has && (!cap || !prev || aHas(prev))){ real = true; rows += full(`<div style="font-size:12px;${cap ? '' : 'text-align:left;'}">${mark(f.k,rich(v[f.k]))}</div>`); } continue; }
      if(!has && (s.hide || f.t === 'l' || f.of)) continue;
      real = true;
      rows += f.t === 'l' ? aList(f,bg) : f.t === 'nav' ? aNav(f) : f.t === 'bars' ? aBars(f) : f.t === 'vs' ? aVs(f) : ['ed','loc','crono'].includes(f.t) ? aJunto(f)
        : `<tr>${th(esc(f.l)).replace('<th ',`<th data-flabel="${list.indexOf(f)}" `)}${td(has ? aText(f) : '—').replace('<td',`<td data-edit="${esc(f.k)}"`)}</tr>`;
    }
    if(g.sec && g.sec.sec !== 'none' && (real || !s.hide)) h += (g.sec.sec === 'bar' ? band(esc(g.sec.l),2,'#000','#fff') : band(esc(g.sec.l),2,bg,'#202122')).replace('<th ',`<th data-flabel="${g.i}" `);
    if(!g.sec || real || !s.hide) h += rows;
    if(!gi) h += strip;
  });
  let off = false; const free = list.filter(f => { if(f.sec) off = !!f.off; return !off && f.t !== 'oculto'; }).filter(f => !f.sec && f.t !== 'i' && !f.of && f.k !== a.key && !(f.t === 'l' ? aRows(f.k).some(aFull) : String(v[f.k] || '').trim()));
  return table(h + addMenu(free.map(f => [f.k,f.l]),2));
}

// wikitexto
const wKey = (w,n) => w.replace(/#([01]?)/, (m,z) => z === '1' ? (n ? n+1 : '') : z ? (n || '') : n+1);
function advPairs(){
  const v = vals(), out = [], pipe = x => String(x).replace(/\|(?![^\[{]*(\]\]|\}\}))/g,'{{!}}').trim();
  for(const f of flist()){
    if(f.sec || f.k.startsWith('x_')) continue;
    if(f.t === 'l'){
      const rows = aRows(f.k).filter(aFull).map(r => r.map(pipe));
      if(f.w) rows.forEach((r,n) => f.w.forEach((w,j) => { if(w) out.push([wKey(w,n), r[j] || '']); }));
      else { const t = rows.map(r => r[1] ? `${r[0]} (${r[1]})` : r[0]); out.push([f.k, t.length > 1 ? `{{ubl|${t.join('|')}}}` : t[0] || '']); }
      continue;
    }
    let x = String(v[f.k] || '').trim();
    if(x && (f.t === 'n' || f.t === 'u')){
      const n = toNum(x);
      if(!isNaN(n) && f.t === 'n') x = /pop|_total|estimate/.test(f.k) ? String(n) : n.toLocaleString('en-US');
      if(!isNaN(n) && f.t === 'u'){ const us = UNITS[f.u], i = uIdx(f.k); x = f.raw ? String(+(n/us[i][2]).toFixed(3)) : `{{convert|${n}|${us[i][1]}|${us[1-i][1]}|abbr=on}}`; }
    }
    else if(x && f.t === 'a' && /^(https?:|www\.)/i.test(x)) x = `{{URL|${x}}}`;
    else x = pipe(x);
    if(f.t === 'f'){ const m = x.match(/^(\d{1,2}) de ([a-z]+) de (\d{4})$/i), i = m ? MESES.indexOf(m[2].toLowerCase()) : -1; if(i >= 0) x = `{{Fecha|${m[1]}|${String(i+1).padStart(2,'0')}|${m[3]}}}`; }
    if(f.u === 'dens' && !x && !isNaN(densidad())) x = state.tpl === 'a:ciudad' ? 'auto' : String(+densidad().toFixed(1));
    if(x || state.style.wikiEmpty) out.push([f.k,x]);
  }
  // rótulos que la plantilla pide junto a un dato
  for(const [k,[dato,x]] of Object.entries(adv().fijo || {})){ const i = out.findIndex(([q,y]) => q === dato && y); if(i >= 0) out.splice(i,0,[k,x]); }
  return out.filter(([,x]) => x || state.style.wikiEmpty);
}
const NO_WIKI = 'Esta plantilla no existe en Wikipedia. Usa «Guardar imagen» o «Copiar HTML».';
function advWiki(){
  const a = adv(), p = advPairs(), lines = l => l.map(([k,x]) => `| ${k} = ${x}`);
  if(!a.name) return NO_WIKI;
  if(!a.ship) return ['{{'+(a.full || 'Infobox '+a.name), ...lines(p), '}}'].join('\n');
  // los buques llevan tres plantillas dentro de una
  const img = ['image','image_caption'], car = ['name','country','operator','builder','laid_down','launched','in_service','out_of_service','identification','status'];
  const part = (n,l) => l.length ? [[n, l]] : [];
  const secs = [...part('image',p.filter(([k]) => img.includes(k))), ...part('career',p.filter(([k]) => car.includes(k))), ...part('characteristics',p.filter(([k]) => !img.includes(k) && !car.includes(k)))];
  return ['{{Infobox ship', ...secs.flatMap(([n,l],i) => [`| section${i+1} = {{Infobox ship/${n}`, ...lines(l), '}}']), '}}'].join('\n');
}
function advParse(text){
  let src = {}; const v = {}, u = {};
  for(const line of String(text).split(/\r?\n/)){ const m = line.match(/^\s*\|\s*(\p{L}[\p{L}\w \-]*?)\s*=(.*)$/u); if(m && m[2].trim()) src[m[1]] = m[2].trim(); }
  if(adv().ship) for(const k of Object.keys(src)) if(/^section\d+$/.test(k)) delete src[k];
  src = nombresDeHoy(state.tpl, src, true);
  for(const k of Object.keys(adv().fijo || {})) delete src[k];
  const n = Object.keys(src).length, used = new Set();
  const split = x => { const m = x.match(/^\{\{\s*(?:ubl|unbulleted list|plainlist|hlist)\s*\|([\s\S]*)\}\}$/i); return (m ? m[1].split(/\|(?![^\[{]*(?:\]\]|\}\}))/) : x.split(/<br\s*\/?>/i)).map(t => t.replace(/\{\{!\}\}/g,'|').trim()).filter(Boolean); };
  for(const f of flist()){
    if(f.sec) continue;
    if(f.w){
      const rows = [];
      for(let i = 0; i < 40; i++){ const r = f.w.map(w => { const k = w && wKey(w,i); if(src[k]) used.add(k); return src[k] || ''; }); if(aFull(r)) rows.push(r); }
      if(rows.length) v[f.k] = rows;
      continue;
    }
    let x = src[f.k]; if(!x) continue; used.add(f.k);
    if(f.t === 'l') v[f.k] = split(x).map(t => { const m = f.c.length > 1 && t.match(/^(.*\S)\s*\(([^()]*)\)$/); return m ? [m[1],m[2]] : [t]; });
    else if(f.t === 'u'){ const m = x.match(/\{\{\s*(?:convert|cvt)\s*\|\s*([\d.,]+)\s*\|\s*([^|}]+)/i); if(m){ const i = UNITS[f.u].findIndex(y => y[1] === m[2].trim()); if(i >= 0){ x = m[1]; if(i) u[f.k] = i; } } v[f.k] = x === 'auto' ? '' : x; }
    else if(f.t === 'a') v[f.k] = x.replace(/^\{\{\s*URL\s*\|\s*([^|}]+).*\}\}$/i,'$1');
    else v[f.k] = x.replace(/\{\{!\}\}/g,'|');
  }
  for(const k of Object.keys(src)) if(!used.has(k)){ v[k] = src[k]; if(!aField(k)) flist().push({k,l:k}); }
  if(Object.keys(u).length) v._u = u;
  return {n, v};
}

// formulario
function advEditor(){
  const v = vals();
  let h = '', open = false;
  for(const [i,f] of flist().entries()){
    if(f.sec){ h += (open ? '</div>' : '') + `<div class="asec"><h3>${esc(f.l)}</h3><label><input type="checkbox" data-aoff="${i}" ${f.off ? '' : 'checked'}> Mostrar</label></div><div ${f.off ? 'hidden' : ''}>`; open = true; continue; }
    if(f.of) continue;
    if(f.t === 'o'){ h += `<div class="row"><label for="f_${esc(f.k)}">${esc(f.l)}</label><select id="f_${esc(f.k)}" data-k="${esc(f.k)}"><option value="">Elegir…</option>${OPC[f.op].map(([x,l]) => `<option value="${x}" ${x === v[f.k] ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`; continue; }
    if(f.t === 'u'){
      const auto = f.u === 'dens' && !v[f.k] && !isNaN(densidad());
      h += `<div class="row"><label for="f_${esc(f.k)}">${esc(f.l)}</label><div class="aunit">${inp(f.k,f.l,auto ? `placeholder="${fmt(densidad()*UNITS.dens[uIdx(f.k)][2])} (calculada)"` : 'inputmode="decimal"')}<select data-aunit="${esc(f.k)}" aria-label="Unidad de ${esc(f.l)}">${UNITS[f.u].map((u,j) => `<option value="${j}" ${j === uIdx(f.k) ? 'selected' : ''}>${u[0]}</option>`).join('')}</select></div></div>`;
    }
    else if(f.t === 'i') h += `<div class="row"><label for="f_${esc(f.k)}">${esc(f.l)}</label><div class="aunit">${inp(f.k,f.l,'placeholder="Nombre del archivo en Wikipedia"')}<span><button data-aup="${esc(f.k)}">Subir</button>${v._i?.[f.k] ? ` <button data-anoimg="${esc(f.k)}">Quitar</button>` : ''}</span></div></div>`;
    else if(f.t === 'l') h += `<fieldset class="alist" data-al="${esc(f.k)}"><legend>${esc(f.l)}</legend>${aRows(f.k).map((r,n) => `<div class="arow" data-n="${n}"><div style="grid-template-columns:${f.c.map((c,j) => f.c[j] === 'Color' ? '50px' : f.c.length > 1 && /^(Año|N\.º|PJ|G|E|P|GF|GC)$/.test(c) ? 'minmax(0,70px)' : 'minmax(0,1fr)').join(' ')}">${f.c.map((c,j) => `<input data-lc="${j}" data-lk="${esc(f.k)}|${n}|${j}" value="${esc(f.c[j] === 'Color' ? (/^#[0-9a-f]{6}$/i.test(r[j]) ? r[j] : '#cccccc') : r[j])}" ${f.c[j] === 'Color' ? 'type="color"' : `placeholder="${esc(c)}"`} aria-label="${esc(f.l)} ${n+1}: ${esc(c)}">`).join('')}</div><span class="b"><button data-aact="up" aria-label="Subir">↑</button><button data-aact="down" aria-label="Bajar">↓</button><button data-aact="del" aria-label="Quitar">×</button></span></div>`).join('')}<button data-aact="add">＋ Añadir</button></fieldset>`;
    else h += row(f.k,f.l);
  }
  return h + (open ? '</div>' : '');
}
const newRow = f => f.c.map((c,j) => f.c[j] === 'Color' ? '#cccccc' : '');
function readImage(file, done){
  const r = new FileReader();
  r.onerror = () => say('No pude leer esa imagen.');
  r.onload = () => {
    const im = new Image();
    im.onerror = () => say('No pude leer esa imagen.');
    im.onload = () => {
      const w = im.width || 600, h = im.height || 600, k = Math.min(1, 900/Math.max(w,h)), c = document.createElement('canvas');
      c.width = Math.max(1,Math.round(w*k)); c.height = Math.max(1,Math.round(h*k)); c.getContext('2d').drawImage(im,0,0,c.width,c.height);
      done(file.type === 'image/jpeg' ? c.toDataURL('image/jpeg',.86) : c.toDataURL('image/png'));
    };
    im.src = r.result;
  };
  r.readAsDataURL(file);
}
const aFile = Object.assign(document.createElement('input'), {type:'file', accept:'image/*'});
let aFileKey = '';
aFile.onchange = () => {
  const file = aFile.files[0], target = vals(), k = aFileKey; if(!file) return;
  readImage(file, url => { remember(); (target._i ||= {})[k] = url; editor(); change(); say('Imagen añadida.'); });
  aFile.value = '';
};
const pickFor = k => { aFileKey = k; aFile.click(); };

$('editor').addEventListener('input', e => {
  const d = e.target.dataset; if(d.lk === undefined) return;
  const [k,n,j] = d.lk.split('|'); aRows(k)[+n][+j] = e.target.value; change();
});
$('editor').addEventListener('change', e => {
  const d = e.target.dataset;
  if(d.aunit){ remember(); (vals()._u ||= {})[d.aunit] = +e.target.value; change(); }
  if(d.aoff){ remember(); flist()[+d.aoff].off = !e.target.checked; e.target.closest('.asec').nextElementSibling.hidden = !e.target.checked; change(); }
});
$('editor').addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  if(b.dataset.aup) return pickFor(b.dataset.aup);
  if(b.dataset.anoimg){ remember(); delete vals()._i[b.dataset.anoimg]; editor(); return change(); }
  const act = b.dataset.aact; if(!act) return;
  const k = b.closest('[data-al]').dataset.al, f = aField(k), n = +(b.closest('.arow')?.dataset.n ?? -1);
  remember(); const l = Array.isArray(vals()[k]) ? vals()[k] : (vals()[k] = []);
  if(act === 'add') l.push(newRow(f));
  if(act === 'del') l.splice(n,1);
  if(act === 'up' && n > 0) [l[n-1],l[n]] = [l[n],l[n-1]];
  if(act === 'down' && n < l.length-1) [l[n+1],l[n]] = [l[n],l[n+1]];
  editor(); change();
  if(act === 'add') [...$('editor').querySelectorAll('[data-al]')].find(x => x.dataset.al === k)?.querySelector('.arow:last-of-type input:not([type=color])')?.focus();
});

// edición sobre la caja
function openRow(k,n,el){
  const f = aField(k), r = aRows(k)[n]; if(!r) return;
  openInline(el, f.c.map((c,j) => ({label:c, value:r[j] || '', type:f.c[j] === 'Color' ? 'color' : '', set:x => { r[j] = x; }})), () => { const l = aRows(k), i = l.indexOf(r); if(i >= 0) l.splice(i,1); });
}
function advValue(k){
  const f = aField(k), out = [f?.t === 'o' ? {...valueField(k), options:[['','Elegir…'],...OPC[f.op]]} : valueField(k)];
  if(f?.t === 'u') out.push({label:'Unidad', value:String(uIdx(k)), options:UNITS[f.u].map((u,i) => [String(i),u[0]]), set:x => { (vals()._u ||= {})[k] = +x; }});
  return out;
}
function advAdd(k, el){
  const f = aField(k);
  if(f.t !== 'l') return openInline(el, advValue(k));
  // la fila se crea al escribir, para que un clic sin datos no deje renglones vacíos
  const r = newRow(f), put = () => { if(!Array.isArray(vals()[k])) vals()[k] = []; if(!vals()[k].includes(r)) vals()[k].push(r); };
  openInline(el, f.c.map((c,j) => ({label:c, value:r[j], type:f.c[j] === 'Color' ? 'color' : '', set:x => { r[j] = x; put(); }})));
}
$('preview').addEventListener('click', e => {
  if(!isA()) return;
  const a = e.target.closest('a[href]'); if(a) e.preventDefault();
  const add = e.target.closest('[data-aadd]'); if(add) return advAdd(add.dataset.aadd, add);
  const im = e.target.closest('[data-aimg]'); if(im) return pickFor(im.dataset.aimg);
  const c = e.target.closest('[data-acell]'); if(c){ const p = c.dataset.acell.split('|'); return openRow(p[0],+p[1],c); }
});
$('preview').addEventListener('pointerdown', e => {
  const m = e.target.closest('[data-adot]'); if(!m) return;
  e.preventDefault(); remember();
  const r = m.getBoundingClientRect(), dot = m.querySelector('span'), k = m.dataset.adot, pct = (p,a,b) => Math.round(Math.max(0,Math.min(100,(p-a)/b*100)));
  const move = ev => { const p = (vals()._d ||= {})[k] = {x:pct(ev.clientX,r.left,r.width), y:pct(ev.clientY,r.top,r.height)}; dot.style.left = p.x+'%'; dot.style.top = p.y+'%'; };
  const up = () => { removeEventListener('pointermove',move); removeEventListener('pointerup',up); change(); };
  move(e); addEventListener('pointermove',move); addEventListener('pointerup',up);
});
$('catalog').addEventListener('click', e => { const b = e.target.closest('[data-adv]'); if(b) choose(b.dataset.adv); });
