import {catalog} from './curriculum-catalog.js';
const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
export function revisionStats(questions,grouped,completed){
 const skills=new Map();for(const q of questions){const name=q.skill||'Unclassified';const r=grouped.get(q.id)||[];const v=skills.get(name)||{name,questions:0,answered:0,correct:0};v.questions++;v.answered+=r.length;v.correct+=r.filter(x=>x.is_correct).length;skills.set(name,v);}
 return [...skills.values()].map(v=>({...v,possible:v.questions*completed,accuracy:v.answered?v.correct/v.answered:null})).sort((a,b)=>(a.accuracy??2)-(b.accuracy??2));
}
export function renderRevision(db,classroom,assessment,questions,grouped,completed){
 const root=el('details');root.className='revision-panel';root.append(el('summary','Revision priorities & follow-up assignments'));
 if(!completed){root.append(el('p','Recommendations will appear after students complete this assessment.'));return root;}
 root.append(el('p','Review skills below 70% accuracy among answered questions. Unanswered questions are shown separately. Small samples are preliminary; these are suggestions, not diagnoses.'));
 const stats=revisionStats(questions,grouped,completed);const weak=stats.filter(v=>v.accuracy!==null&&v.accuracy<.7);
 if(!weak.length)root.append(el('p','No answered skill is below the 70% review threshold. Check unanswered questions before deciding what to revise.'));
 for(const v of stats){const p=el('p',`${v.name}: ${v.correct}/${v.answered} correct · ${v.accuracy===null?'No answers':Math.round(v.accuracy*100)+'% accuracy'} · ${v.possible-v.answered} unanswered${v.accuracy!==null&&v.accuracy<.7?' · Review suggested':''}${completed<5||v.answered<5?' · Small sample':''}`);root.append(p);}
 const topic=catalog.find(t=>t.region==='Ontario'&&Number(t.grade)===7&&t.file===`${assessment?.topic_id}_hub.html`);
 if(!topic){root.append(el('p','No verified lesson mapping for this assessment yet. Use the regular Assignments section to choose revision.'));return root;}
 root.append(el('h3',`Revision lessons — ${topic.topic}`),el('p','These are topic-level matches, not automatic skill-level matches. Choose the lessons that address the gaps you observed. Assignments go to the whole class. Previously completed lessons remain complete.'));
 const form=el('form'), checks=[];for(const l of topic.lessons){const label=el('label'),c=el('input');c.type='checkbox';c.disabled=!classroom.is_active;checks.push([c,l]);const link=el('a','Preview lesson');link.href='../'+l.id;link.target='_blank';link.rel='noopener noreferrer';label.append(c,document.createTextNode(l.title),link);form.append(label);}
 const date=el('input');date.type='date';date.disabled=!classroom.is_active;const dl=el('label','Optional due date ');dl.append(date);form.append(dl);const button=el('button','Assign selected revision lessons');button.type='submit';button.disabled=!classroom.is_active;const status=el('p');status.setAttribute('role','status');form.append(button,status);root.append(form);
 if(!classroom.is_active)root.append(el('p','Reactivate the class before assigning revision.'));
 form.onsubmit=async e=>{e.preventDefault();if(button.disabled)return;const chosen=checks.filter(([c])=>c.checked).map(([,l])=>l);if(!chosen.length){status.textContent='Choose at least one lesson.';return;}if(!confirm(`Assign ${chosen.length} revision lesson(s) to the whole class? Existing assignments for the same lessons will be skipped.`))return;button.disabled=true;try{const {data,error}=await db.from('assignments').select('lesson_id').eq('class_id',classroom.id).in('lesson_id',chosen.map(l=>l.id));if(error)throw error;const existing=new Set(data.map(x=>x.lesson_id));const rows=chosen.filter(l=>!existing.has(l.id)).map(l=>({class_id:classroom.id,title:l.title,lesson_id:l.id,due_date:date.value?new Date(date.value+'T23:59:59').toISOString():null}));if(rows.length){const result=await db.from('assignments').insert(rows);if(result.error)throw result.error;}status.textContent=`${rows.length} revision lesson(s) assigned; ${chosen.length-rows.length} already assigned. Reload the dashboard to see updated assignment totals.`;checks.forEach(([c])=>c.checked=false);}catch{status.textContent='Could not assign revision. Please retry.';}finally{button.disabled=!classroom.is_active;}};
 return root;
}
