// Classroom storage is isolated from guest storage. Never upload guest history.
const note=document.querySelector('.db-note');
const params=new URLSearchParams(location.search);
const keys=['vm.daily.nsw7.v1','viorosa.y7.preview.v1'];
let db, membership, prefix, queue=Promise.resolve();
const adapter={getItem(k){return localStorage.getItem(prefix+k)},setItem(k,v){localStorage.setItem(prefix+k,v);if(keys.includes(k))sync(k,v)},get length(){return 0},key(){return null}};
function sync(k,v){queue=queue.catch(()=>{}).then(async()=>{const {error}=await db.rpc('student_save_daily_bloom',{p_student_id:membership,p_storage_key:k,p_payload:JSON.parse(v)});if(error)throw error;note.textContent='Your classroom Daily Bloom progress is saved.'}).catch(()=>{note.textContent='Saved on this device. Classroom sync unavailable; reload to retry.'});}
async function init(){
 if(!params.has('classroom'))return;
 const {stagingConfig}=await import('./staging-supabase.js');const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
 db=createClient(stagingConfig().url,stagingConfig().key);
 const {data,error}=await db.auth.getUser();if(error||!data.user?.is_anonymous)throw Error('Open Daily Bloom from your student dashboard.');
 membership=params.get('classroom');
 const m=await db.from('students').select('id,class_id').eq('id',membership).maybeSingle();if(m.error||!m.data)throw Error('Classroom profile unavailable.');
 const c=await db.from('classes').select('country,curriculum,grade,is_active').eq('id',m.data.class_id).single();if(c.error||!c.data.is_active||! /^(NSW|New South Wales)$/i.test(c.data.curriculum)||! /^(year\s*)?7$/i.test(String(c.data.grade)))throw Error('Daily Bloom is currently available for NSW Year 7 only.');
 prefix='vm.classroom.'+data.user.id+'.'+membership+'.';
 const r=await db.from('daily_bloom_state').select('storage_key,payload').eq('student_id',membership);if(r.error)throw Error('Classroom sync is not available yet.');
 for(const k of keys){const remote=r.data.find(x=>x.storage_key===k)?.payload;const local=JSON.parse(adapter.getItem(k)||'{}');if(remote){const merged={...local,...remote};if(k===keys[0]){merged.days={...local.days,...remote.days};for(const [date,d] of Object.entries(local.days||{})){const other=remote.days?.[date];if(!other||(!other.finished&&(d.finished||(d.answers?.length||0)>(other.answers?.length||0))))merged.days[date]=d;}}else{merged.visits={...local.visits,...remote.visits};merged.blooms={...local.blooms,...remote.blooms};}adapter.setItem(k,JSON.stringify(merged));}else if(adapter.getItem(k))sync(k,adapter.getItem(k));}
 window.vmBloomStorage=adapter;const back=document.getElementById('classroom-bloom-return');if(back){back.href='classroom/student.html?membership='+encodeURIComponent(membership)+'#student-overview';back.hidden=false;}note.textContent='Your classroom Daily Bloom progress is linked to your student profile.';
}
try{await init();await import('./daily-bloom-garden.js?v=account1');await import('./year7-daily-ui.js?v=account1');}catch(e){note.textContent=e.message||'Unable to load classroom Daily Bloom.';const a=document.createElement('a');a.href='classroom/student.html';a.textContent='Return to student dashboard';document.getElementById('v-adaptive-bloom').append(a);}
