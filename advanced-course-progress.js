(()=>{
'use strict';
const totals={"year11_advanced_exponential-and-logarithmic-functions_hub.html": 2, "year11_advanced_graph-transformations_hub.html": 4, "year11_advanced_introduction-to-differentiation_hub.html": 5, "year11_advanced_probability-and-data_hub.html": 4, "year11_advanced_trigonometric-identities-and-equations_hub.html": 4, "year11_advanced_trigonometry-and-measure-of-angles_hub.html": 3, "year11_advanced_working-with-functions_hub.html": 11, "year12_advanced_applications-of-calculus_hub.html": 13, "year12_advanced_differential-calculus_hub.html": 12, "year12_advanced_financial-mathematics_hub.html": 10, "year12_advanced_further-graph-transformations-and-modelling_hub.html": 13, "year12_advanced_integral-calculus_hub.html": 12, "year12_advanced_random-variables_hub.html": 12, "year12_advanced_sequences-and-series_hub.html": 12};
const prefix='viorosa-advanced-topic-summary-v1:';
const file=location.pathname.split('/').pop();
function read(name){try{return JSON.parse(localStorage.getItem(prefix+name)||'null')}catch{return null}}
function write(name,value){try{localStorage.setItem(prefix+name,JSON.stringify(value))}catch{}}
function groups(){return [...document.querySelectorAll('details')].filter(d=>d.querySelector('input[type=checkbox]')&&![...d.querySelectorAll('details')].some(x=>x.querySelector('input[type=checkbox]')));}
function update(){const lessons=groups();if(!lessons.length)return;const done=lessons.filter(d=>[...d.querySelectorAll('input[type=checkbox]')].every(c=>c.checked)).length;write(file,{done,total:lessons.length});}
if(Object.hasOwn(totals,file)){
 // Existing topic scripts remain authoritative; publish only a derived summary.
 // Classroom checkboxes may be restored asynchronously, so sample while visible.
 window.addEventListener('pageshow',update);window.addEventListener('pagehide',update);
 document.addEventListener('change',e=>{if(e.target.matches('input[type=checkbox]'))queueMicrotask(update)});
 update();setInterval(()=>{if(!document.hidden)update()},1000);return;
}
const cards=[...document.querySelectorAll('[data-topic]')].filter(c=>Object.hasOwn(totals,c.dataset.topic));if(!cards.length)return;
const section=document.createElement('section');section.className='section vm-advanced-garden';section.innerHTML='<h2>My Learning Garden</h2><p class="muted">Your flowers grow as you complete course notes on this device.</p><div class="vm-advanced-garden-grid"></div>';
const grid=section.lastElementChild;cards[0].closest('section').before(section);
const style=document.createElement('style');style.textContent='.vm-advanced-garden-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px}.vm-advanced-garden-item{text-align:center;background:#f8f0e8;border:1px solid #eadbd3;border-radius:14px;padding:10px;min-width:0}.vm-advanced-garden-item svg{display:block;width:72px;height:112px;margin:auto}.vm-advanced-garden-item a{display:block;font-size:.82rem;overflow-wrap:anywhere}.vm-advanced-garden-item small{display:block}';document.head.append(style);
function render(){grid.replaceChildren();for(const card of cards){const name=card.dataset.topic, saved=read(name),total=totals[name],done=Math.min(total,Math.max(0,Number(saved?.done)||0)),p=total?done/total:0,h=15+65*p,y=105-h;const item=document.createElement('div');item.className='vm-advanced-garden-item';item.innerHTML=`<svg viewBox="0 0 80 120" aria-hidden="true"><ellipse cx="40" cy="108" rx="20" ry="4" fill="#e6dccc"/><path d="M40 105 Q32 ${105-h/2} 40 ${y}" fill="none" stroke="#839b74" stroke-width="2.5"/>${p>0?`<path d="M39 ${105-h/2} q-25 -18 -24 -5 q5 12 24 5" fill="#9fb18b"/>`:''}${p>=.25?`<g transform="translate(40 ${y}) scale(${.35+.65*p})">${Array.from({length:5},(_,i)=>`<ellipse cy="-10" rx="9" ry="13" transform="rotate(${i*72})" fill="#dca0b0" stroke="#b9859b"/>`).join('')}<circle r="5" fill="#e9cb7d"/></g>`:''}</svg>`;const a=document.createElement('a');a.href=name;a.textContent=card.querySelector('h3').textContent;const small=document.createElement('small');small.textContent=`${done} / ${total} mini-lessons`;item.append(a,small);grid.append(item);}}
render();window.addEventListener('pageshow',render);window.addEventListener('storage',e=>{if(e.key?.startsWith(prefix))render()});
})();