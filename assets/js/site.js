(function(){
const nav=document.getElementById('nav'),btn=document.getElementById('menu');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded',false)}});
const toTop=document.getElementById('top');
addEventListener('scroll',()=>toTop.classList.toggle('show',scrollY>600),{passive:true});
// typing animation
(function(){
  const el=document.getElementById('typed'),words=['Web Development','Search Engine Optimization (SEO)','Local SEO & Google Business Profile','Facebook & Meta Ads','Google Ads & PPC','Social Media Management'];
  if(!el)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=words.join(', ');document.querySelector('.caret').style.display='none';return}
  let w=0,c=0,del=false;
  (function tick(){
    const word=words[w];
    el.textContent=word.slice(0,c);
    let t=del?45:90;
    if(!del&&c===word.length){del=true;t=1400}
    else if(del&&c===0){del=false;w=(w+1)%words.length;t=350}
    else c+=del?-1:1;
    setTimeout(tick,t);
  })();
})();
// case study filter
const fb=document.querySelectorAll('.filters button'),cards=document.querySelectorAll('.cs');
fb.forEach(b=>b.addEventListener('click',()=>{fb.forEach(x=>x.setAttribute('aria-pressed',x===b));cards.forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f)}));
// portfolio lightbox
const lb=document.getElementById('lb');
document.querySelectorAll('.pc button').forEach(b=>b.addEventListener('click',()=>{lb.querySelector('img').src=b.dataset.src;lb.querySelector('img').alt=b.dataset.cap;lb.querySelector('p').textContent=b.dataset.cap;lb.showModal()}));
lb.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('x'))lb.close()});
// contact form
document.getElementById('contact-form')?.addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target,st=document.getElementById('form-status');st.textContent='Sending...';
  try{const r=await fetch(f.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});const d=await r.json();
    if(d.success){st.textContent='Thank you. Your message was sent.';st.style.color='#7be0b0';f.reset()}else throw 0}
  catch(_){st.textContent='Message not sent. Please try again or contact me on WhatsApp.';st.style.color='#ff9b9b'}
});
})();
