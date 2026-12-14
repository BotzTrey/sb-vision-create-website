{
// mobile menu
const m=document.querySelector('.menu'),n=document.querySelector('nav.main');
if(m&&n)m.addEventListener('click',()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});

// tap a clip to play or pause it
document.querySelectorAll('.tile video').forEach(v=>{const t=v.closest('.tile');const link=t.tagName==='A';if(!link){t.style.cursor='pointer';t.setAttribute('role','button');t.tabIndex=0;t.setAttribute('aria-label','Play video')}
const tog=()=>{if(v.paused){document.querySelectorAll('.tile video').forEach(o=>{if(o!==v)o.pause()});v.play().catch(()=>{});t.classList.add('on')}else{v.pause();t.classList.remove('on')}};
if(!link)t.addEventListener('click',tog);if(matchMedia('(hover:hover)').matches){t.addEventListener('mouseenter',()=>{if(v.paused)tog()});t.addEventListener('mouseleave',()=>{if(!v.paused)tog()})}if(!link)t.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tog()}})});
// phones and tablets have no hover: play each clip while it is on screen, pause when it scrolls away
if(!matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target,t=v.closest('.tile');if(e.isIntersecting&&e.intersectionRatio>=.6){v.play().then(()=>t.classList.add('on')).catch(()=>{})}else{v.pause();t.classList.remove('on')}}),{threshold:[0,.6]});
document.querySelectorAll('.tile video').forEach(v=>io.observe(v))}
// pause the hero clip for people who prefer less motion
if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('video[autoplay]').forEach(v=>v.pause());

// portfolio filter
const fl=document.querySelectorAll('.filters button');
fl.forEach(b=>b.addEventListener('click',()=>{fl.forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;document.querySelectorAll('.work .tile').forEach(t=>{t.hidden=f!=='all'&&t.dataset.cat!==f})}));

// quote form → FormSubmit (set Shawn's email below)
const SB_EMAIL='REPLACE_WITH_SHAWNS_EMAIL';
const form=document.getElementById('quote');
if(form){
  const msg=document.getElementById('formMsg');
  const params=new URLSearchParams(location.search);const pre=params.get('type');
  if(pre){const s=form.querySelector('[name=shoot]');if(s)s.value=pre}
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(SB_EMAIL.startsWith('REPLACE')){msg.textContent='The booking form isn’t connected yet. Please call or message SB Visions directly for now.';msg.className='fmsg warn';return}
    const btn=form.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='Sending…';
    try{
      const r=await fetch('https://formsubmit.co/ajax/'+SB_EMAIL,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});
      if(!r.ok)throw 0;form.reset();msg.textContent='Got it! Shawn will get back to you within a day with a quote.';msg.className='fmsg ok';
    }catch{msg.textContent='Something went wrong sending that. Please try again or call instead.';msg.className='fmsg warn'}
    btn.disabled=false;btn.textContent='Send my request';
  });
}
document.querySelectorAll('.yr').forEach(y=>y.textContent=new Date().getFullYear());
}
