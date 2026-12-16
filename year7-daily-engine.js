(function(g){
const key=q=>q.topic+'|'+q.skill;
function choose(bank, evidence, history, day, random=Math.random){
 const stats={}; for(const e of evidence){if(!e.skill)continue;const k=key(e);(stats[k]??=[]).push(e)}
 const status=q=>{const a=stats[key(q)]||[];if(!a.length)return 'explore';const recent=a.slice(-5),n=recent.filter(x=>x.correct).length;return recent.length>=3&&n/recent.length>=.8?'secure':n/recent.length<.65?'revise':'develop'};
 const used=new Set(history.slice(-7).flatMap(x=>x.questions.map(q=>q.id))), chosen=[],skills=new Set(),topics=new Set();
 function pick(role){let pool=bank.filter(q=>!chosen.some(x=>x.id===q.id));const foundation=q=>q.level==='foundation';let eligible=pool.filter(q=>role==='retrieve'?status(q)==='secure':role==='revise'?status(q)==='revise':role==='stretch'?['secure','develop'].includes(status(q))&&!foundation(q):role==='develop'?status(q)==='develop':status(q)==='explore'&&foundation(q));if(!eligible.length)return false;
 eligible=eligible.map(q=>({q,s:random()+(!used.has(q.id)?5:0)+(!skills.has(key(q))?2:0)+(!topics.has(q.topic)?1:0)+(role==='revise'&&foundation(q)?3:0)})).sort((a,b)=>b.s-a.s);const q=eligible[0].q;chosen.push({...q,role});skills.add(key(q));topics.add(q.topic);return true}
 const roles=['retrieve','revise','retrieve','revise','stretch'];for(const role of roles){if(!pick(role))for(const fallback of ['develop','explore','retrieve','revise','stretch'])if(pick(fallback))break;}
 return chosen;
}
g.vmDailyEngine={choose,key};if(typeof module!=='undefined')module.exports=g.vmDailyEngine;
})(typeof window!=='undefined'?window:globalThis);
