(() => {
 const p=new URLSearchParams(location.search);
 if(p.get('level')!=='8')return;
 const routes={"hub-1": {"topic": "real_rational", "lessons": ["vic8-vc2m8n01", "embedded:8:year8_fdp_hub.html:1", "embedded:8:year8_indices_hub.html:4", "embedded:8:year8_indices_hub.html:6", "embedded:8:year8_circles_hub.html:2", "vic8-vc2m8n03", "embedded:8:year8_fdp_hub.html:2", "embedded:8:year8_fdp_hub.html:7", "vic8-vc2m8n04", "embedded:8:year8_number_hub.html:1", "embedded:8:year8_number_hub.html:2", "embedded:8:year8_number_hub.html:3", "embedded:8:year8_number_hub.html:4", "embedded:8:year8_number_hub.html:5", "embedded:8:year8_number_hub.html:6", "embedded:8:year8_number_hub.html:10", "embedded:8:year8_fdp_hub.html:3", "embedded:8:year8_fdp_hub.html:4", "embedded:8:year8_fdp_hub.html:5", "embedded:8:year8_fdp_hub.html:6"], "slugs": ["classifying-real-numbers", "rational-and-irrational-numbers", "squares-and-square-roots", "estimating-roots", "discovering-pi", "fractions-and-recurring-decimals", "recurring-decimals", "conversions", "operations-with-rational-numbers", "integer-direction-and-magnitude", "adding-integers", "subtracting-integers", "multiplying-integers", "dividing-integers", "order-of-operations", "ordering-rational-numbers", "adding-and-subtracting-fractions", "multiplying-fractions", "dividing-fractions", "decimal-calculations"]}};
 const route=routes[p.get('topic')];if(!route)return;
 let hash;try{hash=decodeURIComponent(location.hash.slice(1))}catch{hash=''}
 const i=route.lessons.indexOf(hash), sections={notes:'notes',learn:'notes',practice:'practice',test:'exam',prep:'exam',diagnostic:'diagnostic',results:'results'};
 const num=/^vm-(?:explore-)?lesson-(\d+)$/.exec(hash), n=i>=0?i:num?Number(num[1])-1:-1;
 const slug=n>=0&&n<route.slugs.length?route.slugs[n]:sections[hash]||'hub';
 const classroom=p.get('classroom'), query=classroom?'?classroom='+encodeURIComponent(classroom):'';
 location.replace('vic8_'+route.topic+'_'+slug+'.html'+query+(n>=0&&n<route.slugs.length?'#vm-lesson-'+(n+1):''));
})();
