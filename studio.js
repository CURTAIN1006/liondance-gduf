document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, r = document) => r.querySelector(s);
  const bi = (zh, en) => `<span class="zh">${zh}</span><span class="en">${en}</span>`;
  const savedLang = new URLSearchParams(location.search).get('lang');
  if (savedLang === 'en' || savedLang === 'zh') setLang(savedLang);
  const title = $('.hero-title');
  title.innerHTML = bi('狮醒岭南<span class="hero-title-note">让传统，在你手中醒来。</span>', 'Awaken<br>the lion.<span class="hero-title-note">A living tradition. A shared beginning.</span>');
  $('.hero').insertAdjacentHTML('beforeend', '<div class="hero-wordmark" aria-hidden="true">Lion dance.</div>');
  $('.hero-copy.zh').textContent = '从一次眨眼、一声鼓点，到两个人的默契。与社区青少年和来华留学生一起，走近岭南醒狮的文化与身体语言。';
  $('.hero-copy.en').textContent = 'A blink, a drumbeat, a shared step. Discover the culture and movement of Lingnan lion dance with community youth and international learners.';
  $('.entry-note.zh').textContent = '从这里，加入我们的课堂';
  $('.entry-note.en').textContent = 'Your first step starts here';
  $('.entry[data-path="zh"] strong').innerHTML = '社区青少年<span>中文课堂 · 文化与基础动作</span>';
  $('.entry[data-path="en"] strong').innerHTML = 'International learners<span>English classroom · Culture & movement</span>';
  document.querySelectorAll('.entry .round').forEach(e => e.textContent = '+');
  $('.hero-footer').innerHTML = `<span>${bi('地面入门 · 双语学习 · 45–60 分钟', 'Ground-based foundations · Bilingual · 45–60 min')}</span><button id="filmToggle" type="button" aria-pressed="false">${bi('播放背景影像', 'Play background film')}</button><details class="film-credit"><summary>${bi('影像来源', 'Film credit')}</summary><p>FeaturingDallas, <a href="https://commons.wikimedia.org/wiki/File:Lion_Dance_2025.webm" target="_blank" rel="noopener noreferrer">Lion Dance 2025</a>. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. ${bi('节选、静音、压缩与裁切；为海外节庆舞狮影像，非本项目活动记录。', 'Excerpted, muted, compressed and cropped. Overseas festival footage; not a record of this project.')}</p></details>`;
  const film = $('#heroFilm'), filmToggle = $('#filmToggle');
  // Start muted without a gesture; only an explicit pause stops playback on home.
  film.muted = true;
  film.defaultMuted = true;
  film.volume = 0;
  film.playsInline = true;
  let userPaused = false;
  const syncFilm = () => {
    const shouldPlay = document.body.classList.contains('home-mode') && !document.hidden && !userPaused;
    film.autoplay = shouldPlay;
    if (shouldPlay) {
      film.play().then(() => {
        film.classList.add('is-playing');
        updateFilmControl();
      }).catch(updateFilmControl);
    } else film.pause();
  };
  const updateFilmControl = () => {
    filmToggle.innerHTML = film.paused ? bi('播放背景影像', 'Play background film') : bi('暂停背景影像', 'Pause background film');
    filmToggle.setAttribute('aria-pressed', String(!film.paused));
  };
  film.addEventListener('playing', () => { film.classList.add('is-playing'); updateFilmControl(); });
  film.addEventListener('canplay', syncFilm);
  film.addEventListener('pause', updateFilmControl);
  film.addEventListener('error', () => { film.classList.remove('is-playing'); filmToggle.hidden = true; });
  filmToggle.addEventListener('click', () => { userPaused = !film.paused; syncFilm(); });
  document.addEventListener('visibilitychange', syncFilm);
  window.addEventListener('pageshow', syncFilm);
  window.addEventListener('hashchange', () => { syncFilm(); if (location.hash === '#learn') window.scrollTo({top:0,behavior:'instant'}); });
  document.querySelectorAll('[data-path]').forEach(button => button.addEventListener('click', () => {
    const url = new URL(location.href); url.searchParams.set('lang', button.dataset.path); url.hash = 'learn'; history.replaceState(null, '', url); syncFilm();
  }));
  document.querySelectorAll('[data-language-toggle]').forEach(button => button.addEventListener('click', () => {
    const url = new URL(location.href); url.searchParams.set('lang', document.body.dataset.lang); history.replaceState(null, '', url);
  }));
  $('.learning-topbar > span').outerHTML = `<nav class="learning-links" aria-label="${document.body.dataset.lang === 'en' ? 'Learning sections' : '学习导航'}"><a href="#culture">${bi('文化', 'Culture')}</a><a href="#curriculum">${bi('动作', 'Moves')}</a><a href="#watch">${bi('视频', 'Videos')}</a><a href="#practice">${bi('复习', 'Practice')}</a><a href="#service">${bi('预约与联系', 'Connect')}</a></nav>`;

  const culture = document.createElement('section'); culture.id='culture'; culture.className='culture-section section';
  culture.innerHTML = `<div class="wrap"><div class="culture-heading"><p class="eyebrow">LIVING HERITAGE / 岭南醒狮</p><h2>${bi('先认识狮子，<br>再走进它的故事。', 'Meet the lion.<br>Step into its story.')}</h2><p>${bi('醒狮是中国狮舞中的南狮，将武术、舞蹈与锣鼓音乐融在一起。我们从文化观察和地面动作出发，把一次观看，变成一次亲身参与。', 'Part of the Southern Chinese lion dance tradition, xingshi brings martial arts, dance and percussion together. Start with cultural observation and grounded movement, then turn watching into participating.')}</p><a class="editorial-link" href="https://www.ihchina.cn/project_details/12871" target="_blank" rel="noopener noreferrer">${bi('阅读国家级非遗项目介绍', 'Read the national heritage introduction')}</a></div><div class="culture-pieces"><article><span class="culture-glyph" aria-hidden="true">形</span><div><h3>${bi('不只是一个狮头', 'More than a lion head')}</h3><p>${bi('先找眼帘、嘴部和狮须。观察哪些部位能够活动，再说说一个小动作怎样传达情绪。不同师承与狮头结构会有差异。', 'Find the eyelids, mouth and beard. Watch what moves and how one small action communicates emotion. Head construction and school conventions vary.')}</p></div></article><article><span class="culture-glyph" aria-hidden="true">神</span><div><h3>${bi('让观众读懂它', 'Make character readable')}</h3><p>${bi('好奇、试探、安静、醒来：先有意图，再有动作。一次停顿和一次眨眼，也能讲清楚一小段故事。', 'Curiosity, hesitation, stillness, awakening: intention comes before movement. A pause and a blink can tell a small story.')}</p></div></article><article><span class="culture-glyph" aria-hidden="true">合</span><div><h3>${bi('两个人，一只狮', 'Two people, one lion')}</h3><p>${bi('搭档先约好方向与停止信号。先分开练，再同步走；头尾配合的第一课，是看见彼此、留出空间。', 'Agree on direction and a stop signal. Rehearse separately before moving together. Coordination begins with awareness and shared space.')}</p></div></article></div></div>`;
  $('main').prepend(culture);

  const extras = [
    {key:'bows',zh:'三拜狮',en:'Three bows',stepsZh:['从稳定站姿开始，与搭档确认面向和距离。','以小幅屈膝和点头表达拜礼，动作之间停住。','连续完成三次，最后回到预备位；不追求深蹲。'],stepsEn:['Start from a stable stance and agree on direction and distance.','Use a small knee bend and head nod for each bow; pause between bows.','Complete three bows and return to ready; do not force a deep squat.'],lookZh:'这是地面体验版本；拜礼节奏和礼仪细节由现场教练示范。',lookEn:'This is a ground-based introduction. Follow the instructor for local ritual and rhythm.'},
    {key:'high',zh:'高狮',en:'High lion',stepsZh:['双脚稳定支撑，先徒手向上延伸。','自然伸展身体，以抬高视线表现发现和好奇。','肩颈放松后回到中位；有狮头时先确认重量可控。'],stepsEn:['Ground both feet and rehearse an upward reach without a head.','Lengthen naturally and raise the gaze to express discovery.','Release shoulders and return to neutral; add a head only when its weight is manageable.'],lookZh:'这里指站立伸展的高位神态。双脚保持着地，不做托举、踩肩或跳跃。',lookEn:'Here, high means an extended standing expression. Keep both feet grounded; no lifts, shoulder stands or jumps.'},
    {key:'low',zh:'低狮',en:'Low lion',stepsZh:['从舒适马步开始，膝盖朝脚尖方向。','在能平稳呼吸的高度略微下沉，以小幅摆头表现观察。','慢慢起身回到预备位，和搭档一起结束。'],stepsEn:['Begin in a comfortable horse stance with knees tracking toward toes.','Lower only as far as you can breathe comfortably; use a small head turn to observe.','Rise slowly to ready and finish together.'],lookZh:'低位不等于蹲得越深越好。膝盖或腰背不适时立即停止并告诉老师。',lookEn:'Low does not mean the deepest squat. Stop and tell the instructor if knees or back feel uncomfortable.'}
  ];
  $('.sequence').insertAdjacentHTML('afterend', `<div class="showcase-breakdowns">${extras.map(m=>`<details><summary>${bi(m.zh+' · 查看分解',m.en+' · Breakdown')}</summary><ol class="zh">${m.stepsZh.map(s=>`<li>${s}</li>`).join('')}</ol><ol class="en">${m.stepsEn.map(s=>`<li>${s}</li>`).join('')}</ol><p>${bi(m.lookZh,m.lookEn)}</p></details>`).join('')}</div>`);
  $('.show-grid').classList.add('expanded-showcase');

  const practice=document.createElement('section'); practice.id='practice'; practice.className='practice-section section';
  const qs=[['没有狮头，可以练习吗？','Can I practise without a lion head?','可以。先徒手练步型、目光、停顿和同步走位。课后不自行拿重物代替狮头。','Yes. Rehearse stances, gaze, pauses and synchronized steps with empty hands. Do not substitute heavy objects for a lion head.'],['零基础需要准备什么？','What should beginners bring?','穿便于活动的衣服和防滑运动鞋，带饮用水。活动前告知老师身体不适或运动限制，未成年人由家长或组织者协助预约。','Wear comfortable clothing and non-slip sports shoes, and bring water. Tell the instructor about discomfort or movement restrictions. A parent or organizer should help book for minors.'],['留学生需要先会中文吗？','Do international learners need Chinese?','不需要。英文入口提供双语动作名称、分解与观察提示；现场语言支持请在预约时备注，由项目组确认。','No. The English path includes movement names, breakdowns and observation prompts. Request on-site language support when booking; the project team will confirm availability.'],['视频打不开怎么办？','What if an embedded video will not play?','使用视频下方的原平台链接；部分平台因网络环境或自身规则限制播放。仍无法打开时，可以先使用文字动作卡复习。','Use the source link below each video. Network conditions and platform rules can limit playback. The written movement cards remain available.']];
  practice.innerHTML=`<div class="wrap"><div class="practice-header"><p class="eyebrow">AFTER THE CLASS</p><h2>${bi('把今天的收获，<br>带回日常。','Take the learning<br>home with you.')}</h2><p>${bi('课后以观察、回忆和表达为主；带器材的动作与搭档合练，请回到有指导的课堂。','After class, focus on observation, recall and expression. Return to supervised sessions for equipment and partner practice.')}</p><button type="button" class="practice-print">${bi('打印课后复习卡','Print your practice card')}</button></div><div class="practice-content"><div class="review-card"><span class="eyebrow">YOUR TAKEAWAY</span><h3>${bi('今天，我学会了什么？','What did I learn today?')}</h3><ul><li>${bi('说出四平马、弓步、虚步的重心区别。','Describe how weight differs in horse, bow and empty stance.')}</li><li>${bi('用一个停顿和一个小动作，表现“好奇”。','Express curiosity with a pause and one small movement.')}</li><li>${bi('和搭档说清楚一个停止信号。','Agree on a clear stop signal with a partner.')}</li><li>${bi('讲出一条醒狮文化知识，并说明来源。','Share one cultural observation and name its source.')}</li></ul><a href="tel:13713914901">${bi('把你的发现反馈给项目组','Share your observations with the team')} · 13713914901</a></div><div class="course-faq">${qs.map(q=>`<details><summary>${bi(q[0],q[1])}</summary><p>${bi(q[2],q[3])}</p></details>`).join('')}</div></div></div>`;
  $('main').append(practice);
  $('.practice-print').addEventListener('click',()=>window.print());

  const videoNotes = [
    ['中文教学 / 基础步型', 'Chinese lesson / Basic stances', '跟着传承人学舞狮：四平马', 'Learning with a practitioner: horse stance', '观察两脚支撑、膝盖方向与重心。先看再练，不跟随视频追求下蹲深度。', 'Watch foot support, knee direction and weight. Observe first; do not copy squat depth. Chinese audio; use the bilingual stance cards alongside this clip.'],
    ['中文教学 / 持握与平步', 'Chinese lesson / Grip & footwork', '传统狮：握法与平步', 'Traditional lion: grip and level steps', '先辨认手与狮头的位置关系，再观察脚步如何保持平稳。', 'Identify the hands in relation to the lion head, then observe steady steps. Chinese audio; use the English grip breakdown for key cues.']
  ];
  document.querySelectorAll('.video-card').forEach((card,index)=>{
    const iframe=$('iframe',card);
    if(iframe.src.includes('bilibili')) {
      const source=new URL(iframe.src); source.searchParams.set('autoplay','0'); iframe.src=source;
    }
    if(index<2){
      const n=videoNotes[index]; const meta=$('.video-meta',card);
      $('small',meta).innerHTML=bi(n[0],n[1]); $('h3',meta).innerHTML=bi(n[2],n[3]); $('p',meta).innerHTML=bi(n[4],n[5]);
      $('.source-link',meta).innerHTML=bi('在哔哩哔哩观看','Watch on Bilibili');
    }
  });

  const hub=$('#service');
  $('.service-intro h2',hub).innerHTML=bi('让一次相遇，<br>成为持续的连接。','One encounter.<br>A lasting connection.');
  $('.service-intro > p',hub).innerHTML=bi('预约一堂课，回看一次练习，留下一条建议。这里连接线下课堂、参与家庭与项目团队，让每次服务都有回响。','Book a class, revisit a practice, share a suggestion. Connect the classroom, families and project team, and help shape the next session.');
  $('footer').insertAdjacentHTML('beforeend',`<a href="tel:13713914901">${bi('项目联系','Project contact')} · 13713914901</a>`);
  // Focus belongs to the opened dialog and returns to its trigger on close.
  const modalObserver=new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{
    if(!(node instanceof HTMLElement)||!node.matches('.move-modal,.service-modal'))return;
    const trigger=document.activeElement, dialog=$('[role="dialog"]',node); dialog.tabIndex=-1;
    requestAnimationFrame(()=>dialog.focus());
    node.addEventListener('keydown',e=>{
      if(e.key==='Escape') $('.modal-close',node).click();
      if(e.key==='Tab'){
        const items=[...node.querySelectorAll('a[href],button,[tabindex="0"]')]; const first=items[0],last=items.at(-1);
        if(e.shiftKey&&(document.activeElement===first||document.activeElement===dialog)){e.preventDefault();last?.focus();}
        else if(!e.shiftKey&&(document.activeElement===last||document.activeElement===dialog)){e.preventDefault();first?.focus();}
      }
    });
    const returnFocus=()=>{ if(trigger instanceof HTMLElement)trigger.focus(); };
    $('.modal-close',node).addEventListener('click',returnFocus); node.addEventListener('click',e=>{if(e.target===node)returnFocus();});
  })));
  modalObserver.observe(document.body,{childList:true});
  syncFilm();
});
