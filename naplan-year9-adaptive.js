const Y9Adaptive=(()=>{
 const shuffle=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const levels=['foundation','intermediate','advanced'];
 function pick(bank,used,calc,n,level){const pool=shuffle(bank.filter(q=>q.calculator===calc&&!used.includes(q.id)));const rank=q=>Math.abs(levels.indexOf(q.difficulty)-levels.indexOf(level));pool.sort((a,b)=>rank(a)-rank(b));if(pool.length<n)throw Error('Insufficient question pool');return pool.slice(0,n).map(q=>q.id)}
 function initial(bank){const a=pick(bank,[],false,8,'intermediate');return a.concat(pick(bank,a,true,8,'intermediate'))}
 function extend(bank,ids,answers,mark){if(![16,32].includes(ids.length))throw Error('Invalid stage');const recent=ids.slice(-16).map(id=>bank.find(q=>q.id===id));const score=recent.filter(q=>mark(q,answers[q.id])).length;const level=score<7?'foundation':score>=12?'advanced':'intermediate';return ids.concat(pick(bank,ids,true,16,level))}
 return {initial,extend};
})();
