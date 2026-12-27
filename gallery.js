const viewer=document.querySelector('dialog'),links=[...document.querySelectorAll('.gallery a')],pic=viewer.querySelector('img'),caption=viewer.querySelector('span');let index=0;
function show(n){index=(n+links.length)%links.length;pic.src=links[index].href;pic.alt=links[index].textContent;caption.textContent=(index+1)+' / '+links.length+' · '+pic.alt}
links.forEach((a,i)=>a.onclick=e=>{if(!viewer.showModal||e.ctrlKey||e.metaKey)return;e.preventDefault();show(i);viewer.showModal()});
viewer.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>i===2?viewer.close():show(index+(i?1:-1)));
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)};viewer.onclick=e=>{if(e.target===viewer)viewer.close()};