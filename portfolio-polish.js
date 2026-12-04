/* Portfolio-inspired materials and motion, using this project's own content. */
document.addEventListener('DOMContentLoaded', () => {
  const bi = (zh,en) => `<span class="zh">${zh}</span><span class="en">${en}</span>`;
  document.body.classList.add('portfolio-polished');
  const chapters = [
    ['culture','01','文化，从相识开始','CULTURE'],
    ['curriculum','02','脚下有根，动作有神','FOUNDATIONS'],
    ['watch','03','每一个细节，都值得看见','FILM ROOM'],
    ['service','04','让课堂连接更多人','CONNECT']
  ];
  chapters.forEach(([id,num,zh,en]) => {
    const wrap=document.querySelector(`#${id} > .wrap`);
    wrap.insertAdjacentHTML('afterbegin',`<div class="chapter-head" aria-hidden="true"><span class="chapter-number">${num} / LINGNAN</span><div class="chapter-mask"><span class="chapter-text">${en}</span></div><span class="chapter-caption">${bi(zh,'LION DANCE · LEARN & CONNECT')}</span></div>`);
  });
  document.querySelectorAll('.scene-decoration').forEach(scene => scene.insertAdjacentHTML('beforeend','<div class="ambient-veil"><i></i><i></i><span></span></div>'));
  document.querySelectorAll('.learning-links a > span,.hero .nav a > span,[data-service] > span,.practice-print > span').forEach(label => {
    const text=label.textContent;
    const wrap=document.createElement('span');wrap.className='roll-label';
    const first=document.createElement('span');first.textContent=text;
    const second=document.createElement('span');second.textContent=text;second.setAttribute('aria-hidden','true');
    wrap.append(first,second);label.replaceChildren(wrap);
  });
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const cards=document.querySelectorAll('.entry,.course-card,.culture-pieces article,.move-tile,.lesson-video,.service-feature,.review-card,.flow-card');
  cards.forEach(card => {
    card.classList.add('material-card');
    const light=document.createElement('span');light.className='material-light';light.setAttribute('aria-hidden','true');card.append(light);
    let frame=0, x=0, y=0;
    card.addEventListener('pointermove',event => {
      if(!fine.matches||reduced.matches)return;
      x=event.clientX;y=event.clientY;
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        frame=0;const r=card.getBoundingClientRect();
        card.style.setProperty('--light-x',`${x-r.left}px`);card.style.setProperty('--light-y',`${y-r.top}px`);
      });
    },{passive:true});
    card.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);frame=0;});
  });
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('chapter-visible');observer.unobserve(entry.target);}
    }),{threshold:.15});
    document.querySelectorAll('.chapter-head').forEach(el=>observer.observe(el));
  }
  document.addEventListener('visibilitychange',()=>document.body.classList.toggle('ambient-paused',document.hidden));
});
