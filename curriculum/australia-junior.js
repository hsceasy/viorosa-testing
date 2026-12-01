(() => {
'use strict';
const years=['7','8','9','10'], params=new URLSearchParams(location.search), select=document.getElementById('curriculum'), status=document.getElementById('mapping-status');
const year=years.includes(params.get('year'))?params.get('year'):null;
const panels=[...document.querySelectorAll('.year-panel')];
function showYear(){panels.forEach(p=>p.hidden=!!year&&p.dataset.year!==year);document.querySelectorAll('.year-nav a').forEach(a=>{if(a.hash==='#year-'+year)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
showYear();
fetch('curriculum/australia-junior.json').then(r=>{if(!r.ok)throw Error('Registry unavailable');return r.json();}).then(reg=>{
if(reg.schemaVersion!==2||!reg.curricula.nsw||!reg.resources)throw Error('Invalid registry');
const available=Object.entries(reg.curricula).filter(([k,c])=>c.status==='available');
function render(key){const c=reg.curricula[key];if(!c||c.status!=='available')return;
const lists=panels.map(p=>{const ids=c.years[p.dataset.year];if(!Array.isArray(ids))throw Error('Missing year mapping');return ids.map(id=>{const r=reg.resources[id];if(!r||!r.title||!r.url||!/^[a-zA-Z0-9_/-]+\.html(?:\?level=(?:7|8|9|10|10A))?$/.test(r.url)||r.url.includes('..'))throw Error('Invalid resource');const a=document.createElement('a');a.href=r.url;a.textContent=r.title;return a;});});
panels.forEach((p,i)=>{p.querySelector('.topic-links').replaceChildren(...lists[i]);p.querySelector('.au-card').hidden=key!=='nsw';});select.value=key;status.textContent='Showing '+c.label+' learning hubs.';
document.querySelectorAll('.year-nav a').forEach(a=>{const u=new URL(a.href);u.searchParams.set('curriculum',key);a.href=u.href;});}
render(available.some(([k])=>k===params.get('curriculum'))?params.get('curriculum'):'nsw');
select.replaceChildren(...Object.entries(reg.curricula).map(([k,c])=>{const o=new Option(c.label+(c.status==='available'?'':' — planned'),k);o.disabled=c.status!=='available';return o;}));
select.value=available.some(([k])=>k===params.get('curriculum'))?params.get('curriculum'):'nsw';
select.addEventListener('change',()=>{render(select.value);const u=new URL(location.href);u.searchParams.set('curriculum',select.value);history.replaceState(null,'',u);});
}).catch(()=>{status.textContent='Curriculum registry unavailable. Existing NSW links remain available.';});
})();