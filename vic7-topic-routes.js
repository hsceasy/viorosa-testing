(() => {
 const p=new URLSearchParams(location.search);
 if(p.get('level')!=='7')return;
 const routes={"hub-1":{"topic": "indices", "lessons": ["vic7-vc2m7n01", "embedded:7:year8_indices_hub.html:4", "vic7-vc2m7n02", "embedded:7:year8_indices_hub.html:1", "embedded:7:year8_indices_hub.html:2", "embedded:7:year8_indices_hub.html:3"], "slugs": ["squares-cubes-and-roots", "square-roots-and-perfect-squares", "powers-and-prime-factorisation", "index-notation", "powers-of-ten", "divisibility-and-prime-factors"]}};
 const route=routes[p.get('topic')];if(!route)return;
 let hash;try{hash=decodeURIComponent(location.hash.slice(1))}catch{hash=''}
 const i=route.lessons.indexOf(hash), sections={notes:'notes',learn:'notes',practice:'practice',test:'exam',prep:'exam',diagnostic:'diagnostic',results:'results'};
 const num=/^vm-(?:explore-)?lesson-(\d+)$/.exec(hash), n=i>=0?i:num?Number(num[1])-1:-1;
 const slug=n>=0&&n<route.slugs.length?route.slugs[n]:sections[hash]||'hub';
 const classroom=p.get('classroom'), query=classroom?'?classroom='+encodeURIComponent(classroom):'';
 location.replace('vic7_'+route.topic+'_'+slug+'.html'+query+(n>=0&&n<route.slugs.length?'#vm-lesson-'+(n+1):''));
})();
