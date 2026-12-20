'use strict';
const $=s=>document.querySelector(s);
const papers=[...document.querySelectorAll('article')];
const box=$('input[type=search]'),area=$('select'),zip=$('input[type=checkbox]');
const normalize=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const index=papers.map(p=>normalize([p.id.slice(1),p.querySelector('h3').innerText,p.querySelector('p').innerText,p.querySelector('.meta').innerText,p.querySelector('h3 a').href].join(' ')));
function filter(){
 const terms=normalize(box.value.trim()).split(/\s+/);
 let n=0;
 papers.forEach((p,i)=>{
  p.hidden=!!((area.value && area.value!==p.dataset.area)||(zip.checked && p.dataset.zip==='0')||terms.some(t=>!index[i].includes(t)));
  if(!p.hidden)n++;
 });
 $('output').textContent=n?n+' preprint'+(n===1?'':'s')+' · newest first':'No matching papers';
 $('#reset').hidden=!(box.value||area.value||zip.checked);
}
function clearFilters(){box.value=area.value='';zip.checked=false;filter()}
$('#reset').onclick=clearFilters;
[box,area,zip].forEach(el=>el.addEventListener('input',filter));
function reveal(hash){
 if(!/^#p\d+$/.test(hash))return;
 const p=$(hash);
 if(p?.hidden){clearFilters();p.scrollIntoView()}
}
document.querySelectorAll('a[href^="#p"]').forEach(a=>a.onclick=()=>reveal(a.hash));
window.onhashchange=()=>reveal(location.hash);
filter();reveal(location.hash);
document.querySelectorAll('.toggle').forEach(b=>b.onclick=()=>{
 const d=document.getElementById(b.getAttribute('aria-controls'));
 d.hidden=!d.hidden;b.setAttribute('aria-expanded',String(!d.hidden));
});
document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{
 const pre=b.nextElementSibling;
 try{await navigator.clipboard.writeText(pre.textContent);b.textContent='Copied'}
 catch{const range=document.createRange();range.selectNodeContents(pre);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);b.textContent='Selected'}
 setTimeout(()=>b.textContent='Copy',2000);
});
const levels=[...document.querySelectorAll('.levels button')];
levels.forEach((b,i)=>b.onclick=()=>{
 levels.forEach((btn,j)=>{btn.setAttribute('aria-pressed',String(j===i));$('#g'+(j+1)).classList.toggle('active',j===i)});
 $('figcaption a').textContent=Array(i+1).fill('C₅').join(' □ ')+' · '+5**(i+1)+' vertices';
});
