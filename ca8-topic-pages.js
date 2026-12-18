// Ontario Grade 8 approved course runtime.
if(window.vmCa8Topic?.province==='ontario')import('./on8-topic-pages.js?v=onb1').catch(e=>{console.error(e);const n=document.createElement('p');n.textContent='Unable to load this lesson. Please reload the page.';document.querySelector('main')?.prepend(n)});
