{
  // inheritance explorer
  document.querySelectorAll('.explorer').forEach(ex=>{
    const tabs=[...ex.querySelectorAll('[role=tab]')], panels=[...ex.querySelectorAll('[role=tabpanel]')];
    const show=i=>{tabs.forEach((t,j)=>{t.setAttribute('aria-selected',i===j);t.tabIndex=i===j?0:-1});panels.forEach((p,j)=>p.hidden=i!==j)};
    tabs.forEach((t,i)=>{t.addEventListener('click',()=>show(i));t.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();const n=(i+k+tabs.length)%tabs.length;show(n);tabs[n].focus()}})});
    show(0);
  });
  // carousels
  document.querySelectorAll('.carousel').forEach(c=>{
    const tr=c.querySelector('.track');
    const step=d=>{const w=tr.firstElementChild.getBoundingClientRect().width+24;tr.scrollBy({left:d*w,behavior:'smooth'})};
    c.querySelector('.prev')?.addEventListener('click',()=>step(-1));
    c.querySelector('.next')?.addEventListener('click',()=>step(1));
    tr.tabIndex=0;tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
  });
}
