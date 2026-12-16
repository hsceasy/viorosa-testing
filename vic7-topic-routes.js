(() => {
 const p=new URLSearchParams(location.search);
 if(p.get('level')!=='7')return;
 const routes={"hub-1": {"topic": "indices", "lessons": ["vic7-vc2m7n01", "embedded:7:year8_indices_hub.html:4", "vic7-vc2m7n02", "embedded:7:year8_indices_hub.html:1", "embedded:7:year8_indices_hub.html:2", "embedded:7:year8_indices_hub.html:3"], "slugs": ["squares-cubes-and-roots", "square-roots-and-perfect-squares", "powers-and-prime-factorisation", "index-notation", "powers-of-ten", "divisibility-and-prime-factors"]}, "hub-2": {"topic": "fdp", "lessons": ["vic7-vc2m7n03", "embedded:7:year7_fdp_hub.html:1", "embedded:7:year7_fdp_hub.html:2", "embedded:7:year7_fdp_hub.html:5", "embedded:7:year7_fdp_hub.html:6", "vic7-vc2m7n04", "embedded:7:year7_fdp_hub.html:3", "vic7-vc2m7n05", "embedded:7:year7_fdp_hub.html:8", "embedded:7:year7_fdp_hub.html:9", "vic7-vc2m7n06", "embedded:7:year7_fdp_hub.html:7", "vic7-vc2m7n07", "embedded:7:year7_fdp_hub.html:10"], "slugs": ["equivalent-rational-numbers", "equivalent-fractions-and-hcf", "comparing-fractions-and-mixed-numbers", "conversions", "ordering-signed-numbers", "rounding-and-estimation", "decimal-place-value-and-rounding", "multiplying-and-dividing-fractions-and-decimals", "multiplying-and-dividing-fractions", "decimal-operations", "four-operations-with-rational-numbers", "adding-and-subtracting-fractions", "percentages-of-quantities", "fractions-and-percentages-of-quantities"]}};
 const route=routes[p.get('topic')];if(!route)return;
 let hash;try{hash=decodeURIComponent(location.hash.slice(1))}catch{hash=''}
 const i=route.lessons.indexOf(hash), sections={notes:'notes',learn:'notes',practice:'practice',test:'exam',prep:'exam',diagnostic:'diagnostic',results:'results'};
 const num=/^vm-(?:explore-)?lesson-(\d+)$/.exec(hash), n=i>=0?i:num?Number(num[1])-1:-1;
 const slug=n>=0&&n<route.slugs.length?route.slugs[n]:sections[hash]||'hub';
 const classroom=p.get('classroom'), query=classroom?'?classroom='+encodeURIComponent(classroom):'';
 location.replace('vic7_'+route.topic+'_'+slug+'.html'+query+(n>=0&&n<route.slugs.length?'#vm-lesson-'+(n+1):''));
})();
