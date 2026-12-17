// Classroom storage is scoped to the verified membership. Guest history is
// never read into an account, including when Daily Bloom is opened from Home.
import {DAILY,PREVIEW,parseState,mergeClassroomState,sameState,previewFromDays} from './daily-bloom-sync.js?v=audit1';
import {cloudEvidence,studiedTopics} from './year7-bloom-evidence-map.js?v=audit1';
const note=document.querySelector('.db-note');
const params=new URLSearchParams(location.search),keys=[DAILY,PREVIEW];
let db,membership,prefix,userId,queue=Promise.resolve(),pending=0,durable=true,evidenceWarning='';
const cache=new Map(),lastQueued=new Map(),failed=new Set();
function readRaw(k){if(cache.has(k))return cache.get(k);try{return localStorage.getItem(prefix+k);}catch{durable=false;return null;}}
function cacheRaw(k,v){cache.set(k,v);try{localStorage.setItem(prefix+k,v);}catch{durable=false;}}
function status(){
 const tail=evidenceWarning?' '+evidenceWarning:'';
 note.textContent=pending?'Saving your classroom Daily Bloom…':failed.size?(durable?'Saved on this device. Classroom sync unavailable; reload to retry.':'Classroom sync unavailable and browser storage is disabled. Keep this page open and retry.')+tail:'Your classroom Daily Bloom progress is saved.'+tail;
}
const adapter={getItem(k){return k===PREVIEW?JSON.stringify(previewFromDays(parseState(readRaw(k)),parseState(readRaw(DAILY)))):readRaw(k);},setItem(k,v){const old=readRaw(k);if(old!==v){cacheRaw(k,v);if(keys.includes(k))sync(k,v);}},get length(){return 0},key(){return null}};
function sync(k,v){
 if(lastQueued.get(k)===v&&!failed.has(k))return;
 lastQueued.set(k,v);pending++;status();
 queue=queue.catch(()=>{}).then(async()=>{
  const {data,error}=await db.rpc('student_save_daily_bloom',{p_student_id:membership,p_storage_key:k,p_payload:parseState(v)});
  if(error||!data||typeof data!=='object')throw error||Error('Invalid save response');
  // Server is authoritative for a completed day. If another local answer was
  // entered while this save was in flight, keep it pending rather than silently losing it.
  const latest=parseState(readRaw(k)),merged=mergeClassroomState(k,data,latest);
  if(!sameState(latest,merged)){
   cacheRaw(k,JSON.stringify(merged));
   window.dispatchEvent(new Event('vm:classroom-bloom-updated'));
   window.dispatchEvent(new Event('storage'));
  }
  failed.delete(k);
 }).catch(()=>{failed.add(k);}).finally(()=>{pending--;status();});
}
const eligible=c=>c?.is_active&&/^(NSW|New South Wales)$/i.test(c.curriculum)&&/^(year\s*)?7$/i.test(String(c.grade));
async function init(){
 // Do not create a Supabase session for ordinary guest visitors.
 let cached=false;try{cached=!!localStorage.getItem('sb-jggvbmlifpyksgxjhpcb-auth-token');}catch{}
 if(!params.has('classroom')&&!cached)return;
 const {stagingConfig}=await import('./staging-supabase.js');const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
 db=createClient(stagingConfig().url,stagingConfig().key);
 const {data,error}=await db.auth.getUser();
 if(error||!data.user?.is_anonymous){if(params.has('classroom'))throw Error('Open Daily Bloom from your signed-in student dashboard.');return;}
 userId=data.user.id;
 if(params.has('classroom')){
  membership=params.get('classroom');
  const m=await db.from('students').select('id,class_id').eq('id',membership).maybeSingle();if(m.error||!m.data)throw Error('Classroom profile unavailable. Sign in again.');
  const c=await db.from('classes').select('curriculum,grade,is_active').eq('id',m.data.class_id).single();if(c.error||!eligible(c.data))throw Error('Daily Bloom is currently available for NSW Year 7 only.');
 }else{
  // An already signed-in student arriving via the public homepage should not
  // accidentally grow an unrelated guest flower.
  const m=await db.from('students').select('id,class_id');if(m.error)throw Error('Your classroom profile could not be checked.');
  if(!m.data?.length)throw Error('Sign in again to open your classroom Daily Bloom.');
  const c=await db.from('classes').select('id,curriculum,grade,is_active').in('id',m.data.map(x=>x.class_id));if(c.error)throw Error('Your classroom could not be checked.');
  const ids=new Set((c.data||[]).filter(eligible).map(x=>x.id));
  const options=m.data.filter(x=>ids.has(x.class_id));
  if(!options.length)throw Error('Classroom Daily Bloom is currently available for NSW Year 7 only.');
  if(options.length>1)throw Error('Choose your classroom in My learning to open Daily Bloom.');
  membership=options[0].id;params.set('classroom',membership);history.replaceState(null,'',location.pathname+'?'+params.toString()+location.hash);
 }
 prefix='vm.classroom.'+userId+'.'+membership+'.';
 const r=await db.from('daily_bloom_state').select('storage_key,payload').eq('student_id',membership);if(r.error)throw Error('Classroom sync is not available yet.');
 for(const k of keys){
  const remote=r.data.find(x=>x.storage_key===k)?.payload||{};
  const local=parseState(readRaw(k)),merged=mergeClassroomState(k,remote,local);
  cacheRaw(k,JSON.stringify(merged));
  if(!sameState(remote,merged))sync(k,JSON.stringify(merged));
 }
 // Real learning evidence: only the student's own completed assessment
 // items and newly captured course answers. Completed lessons are exposure,
 // not assumed mathematical mastery.
 const [e,p]=await Promise.allSettled([db.rpc('student_bloom_learning_evidence',{p_student_id:membership}),db.from('progress').select('topic_id,completed').eq('student_id',membership).eq('completed',true).limit(500)]);
 if(e.status==='fulfilled'&&!e.value.error)window.vmBloomClassroomEvidence=cloudEvidence(e.value.data);else evidenceWarning='Course-answer personalisation is temporarily unavailable.';
 if(p.status==='fulfilled'&&!p.value.error)window.vmBloomStudiedTopics=studiedTopics(p.value.data);else evidenceWarning='Course personalisation is temporarily unavailable.';
 window.vmBloomStorage=adapter;
 const back=document.getElementById('classroom-bloom-return');if(back){back.href='classroom/student.html?membership='+encodeURIComponent(membership)+'#student-overview';back.hidden=false;}
 window.addEventListener('pageshow',event=>{if(event.persisted){document.getElementById('v-adaptive-bloom').hidden=true;location.reload();}});
 db.auth.onAuthStateChange?.((event,session)=>{if(event==='SIGNED_OUT'||(session?.user?.id&&session.user.id!==userId)){document.getElementById('v-adaptive-bloom').hidden=true;location.href='classroom/join.html';}});
 status();
}
try{await init();await import('./daily-bloom-garden.js?v=account1');await import('./year7-daily-ui.js?v=audit1');}catch(e){note.textContent=e.message||'Unable to load classroom Daily Bloom.';const a=document.createElement('a');a.href='classroom/student.html';a.textContent='Return to student dashboard';document.getElementById('v-adaptive-bloom').append(a);}
