// Estado de la página, deshacer y utilidades

const DEF = {header:'#ffffff',text:'#000000',width:300,font:'sans',hide:true,wikiEmpty:false,art:false,noFlags:false};
const state = {tpl:'gp',fields:{},values:{gp:gpSample()},style:{...DEF},tab:'',cls:'MotoGP',icons:{}};
const history = [];
const hot = window.claude?.hot;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isGP = () => state.tpl === 'gp';
const vals = () => state.values[state.tpl];
const flist = () => state.fields[state.tpl];
const IMG = ['image','image_skyline','photo','cover','logo'];

function ensure(){
  const id = state.tpl;
  if(!state.values[id]) state.values[id] = {};
  const v = state.values[id], name = TEMPLATES[id].name.slice(8);
  if(id !== 'gp' && !id.startsWith('a:') && typeof DETAIL !== 'undefined' && DETAIL[name] && !(state.detailed ||= {})[id]){
    const old = state.fields[id], fresh = TEMPLATES[id].fields.map(f => ({...f}));
    if(old){
      const renamed = name === 'settlement' ? {image:'image_skyline',caption:'image_caption',country:'subdivision_name'} : name === 'building' ? {style:'architectural_style',completed:'completion_date'} : {};
      for(const [a,b] of Object.entries(renamed)) if(v[a] && !v[b]){ v[b] = v[a]; delete v[a]; }
      fresh.push(...old.filter(f => !f.sec && v[f.k] && !fresh.some(g => g.k === f.k)));
    }
    state.fields[id] = fresh; state.detailed[id] = true;
  }
  if(id !== 'gp' && !state.fields[id]) state.fields[id] = TEMPLATES[id].fields.map(f => ({...f}));
  if(id === 'gp' && ('pole_rider' in state.values.gp || 'subtitle' in state.values.gp)) state.values.gp = gpSample();
}
function remember(){
  history.push(JSON.stringify({tpl:state.tpl,fields:state.fields,values:state.values,style:state.style,icons:state.icons,labels:state.labels || {},detailed:state.detailed || {}}));
  if(history.length > 20) history.shift();
  $('undo').disabled = false;
}
const say = t => $('hint').textContent = t;
