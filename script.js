const b=document.getElementById('menu'),n=document.getElementById('nav');
const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>set(!n.classList.contains('open'));
n.onclick=e=>{if(e.target.tagName==='A')set(false)};
