/* Editorial composition. Existing lesson and booking controls retain their handlers. */
document.addEventListener('DOMContentLoaded', () => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const bi = (zh, en) => `<span class="zh">${zh}</span><span class="en">${en}</span>`;

  $('.hero-wordmark').innerHTML = '<span>Lion</span> <span>dance.</span>';
  $('.hero-title').innerHTML = bi('让传统，<br>在你手中醒来。', 'A living tradition.<br>A shared beginning.');
  $('.hero .kicker').innerHTML = bi('岭南醒狮传习 · 从这里开始', 'LINGNAN LION DANCE · START HERE');
  $('.hero-core > div:first-child').classList.add('hero-story');
  $('.hero').insertAdjacentHTML('afterbegin', '<div class="hero-registration" aria-hidden="true"><span>23°N / LINGNAN</span><span>文化 · 身体 · 联结</span></div>');
  document.querySelectorAll('.entry .round').forEach(arrow => arrow.textContent = '↗');
  $('.entry-note.zh').textContent = '选择入口，开启第一课';
  $('.entry-note.en').textContent = 'Choose your classroom';

  // Scenery sits behind the reading surface; the homepage film has no image overlay.
  document.querySelectorAll('main > .section, .service-hub').forEach(section => {
    section.insertAdjacentHTML('afterbegin', '<div class="scene-decoration" aria-hidden="true"></div>');
  });

  const culture = $('#culture .wrap');
  culture.insertAdjacentHTML('afterbegin', `<figure class="culture-art"><div class="culture-art-window"><img src="assets/lion-dance-hero.png" alt="${document.body.dataset.lang === 'en' ? 'A red Southern lion in a dramatic visual study' : '红色醒狮的视觉创作'}" loading="lazy"><span class="art-seal" aria-hidden="true">醒<br>狮</span></div><figcaption><span>01 / THE SPIRIT OF LINGNAN</span><span>${bi('一眼，一息，一只狮。', 'A gaze. A breath. A lion.')}</span></figcaption></figure>`);
  $('.culture-heading .eyebrow').innerHTML = bi('文化入门 / LIVING HERITAGE', 'LIVING HERITAGE / CULTURAL NOTES');
  $('.culture-heading h2').innerHTML = bi('一只狮子，<br>不止一种语言。', 'One lion.<br>Many ways to connect.');
  $('.culture-pieces').insertAdjacentHTML('beforebegin', `<div class="culture-divider"><span>${bi('读懂醒狮的三个关键词', 'THREE WAYS TO READ THE LION')}</span><span>FORM / SPIRIT / TOGETHER</span></div>`);
  $('.culture-heading').insertAdjacentHTML('beforeend', `<dl class="learning-facts"><div><dt>${bi('课堂时长','CLASS LENGTH')}</dt><dd>45–60 <small>${bi('分钟','min')}</small></dd></div><div><dt>${bi('学习语言','LANGUAGES')}</dt><dd>${bi('中文 / English','中文 / English')}</dd></div><div><dt>${bi('起点','STARTING POINT')}</dt><dd>${bi('地面入门','Grounded basics')}</dd></div></dl>`);
  $('.showcase').id = 'showcase';
  $('.course-grid').insertAdjacentHTML('beforebegin', `<nav class="course-route" aria-label="${document.body.dataset.lang === 'en' ? 'Course learning stages' : '课程学习阶段'}"><a href="#curriculum"><span>01 / FOUNDATION</span><strong>${bi('站稳脚下','Find your stance')}</strong><small>${bi('四平马 · 弓步 · 虚步','Horse · Bow · Empty stance')}</small><i aria-hidden="true">↗</i></a><a href="#lesson"><span>02 / EXPRESSION</span><strong>${bi('赋予神态','Give it expression')}</strong><small>${bi('基本握法 · 眼口头配合','Grip · Eyes · Mouth · Head')}</small><i aria-hidden="true">↗</i></a><a href="#showcase"><span>03 / SHARE-OUT</span><strong>${bi('一起完成展示','Share a short sequence')}</strong><small>${bi('三拜狮 · 高狮 · 低狮','Three bows · High · Low')}</small><i aria-hidden="true">↗</i></a></nav>`);

  // These diagrams explain weight and direction; they are not anatomical instructions.
  const stances = {
    horse: '<circle cx="140" cy="33" r="13"/><path d="M140 49v49m0-35-35 12-24-13m59 1 35 12 24-13M140 98l-37 29-15 40m52-69 37 29 15 40M72 168h31m74 0h31"/><path class="study-accent" d="M140 90v63m-7-9 7 9 7-9"/><circle class="study-foot" cx="88" cy="174" r="5"/><circle class="study-foot" cx="192" cy="174" r="5"/>',
    bow: '<circle cx="152" cy="31" r="13"/><path d="m151 47-17 51m13-37 37 6 23-18m-60 12-30 5-20-16m37 48 41 27 2 42m-43-69-39 29-35 40m-15 1h31m83 0h31"/><path class="study-accent" d="M146 104h38m-9-7 9 7-9 7"/><circle class="study-foot" cx="177" cy="174" r="6"/><circle class="study-foot" cx="60" cy="174" r="4"/>',
    empty: '<circle cx="121" cy="32" r="13"/><path d="m121 48 5 50m-3-34-29 15-23-17m52 2 35 9 22-19m-54 44-28 30 3 39m25-69 27 30 35 39m-102 1h29m61 0h25"/><path class="study-accent" d="M106 93v59m-7-9 7 9 7-9"/><circle class="study-foot" cx="101" cy="174" r="7"/><circle class="study-foot study-light" cx="188" cy="174" r="4"/>'
  };
  document.querySelectorAll('.course-card').forEach(card => {
    const key = card.dataset.move;
    if (!stances[key]) return;
    card.insertAdjacentHTML('afterbegin', `<figure class="stance-study" aria-hidden="true"><svg viewBox="0 0 280 190" fill="none" xmlns="http://www.w3.org/2000/svg"><path class="study-ground" d="M35 175h210"/>${stances[key]}</svg></figure>`);
  });
  $('.course-grid').insertAdjacentHTML('afterend', `<p class="diagram-note">${bi('步型示意用于认识重心与方向，动作幅度以现场教练示范为准。', 'Diagrams show weight and direction. Follow the instructor for your stance and range.')}</p>`);
  $('#curriculum .section-title.zh').textContent = '从脚下，找到力量。';
  $('#curriculum .section-title.en').textContent = 'Find your ground.';
  $('#curriculum .intro p.zh').textContent = '先练站稳，再学移动。用三个基础步型认识重心，把每一次进退交给有控制的身体。点开动作，即可查看分解与对应视频。';
  $('#curriculum .intro p.en').textContent = 'Stand first, then move. Explore balance through three foundational stances. Open a movement for its breakdown, observation cues and matched teaching video.';
  $('.library-head h3').innerHTML = bi('从步型，到神态。', 'From stance to expression.');
  $('#watch .section-title.zh').textContent = '看见细节，学会表达。';
  $('#watch .section-title.en').textContent = 'Watch closely. Move with meaning.';

  const services = $('#service .service-grid');
  const articles = [...services.children];
  const booking = articles[1];
  services.classList.add('service-directory');
  booking.classList.add('service-feature');
  services.prepend(booking);
  $('h3', booking).innerHTML = bi('来，一起醒狮。', 'Come.<br>Wake the lion.');
  $('p', booking).innerHTML = bi('把一堂文化与身体的体验课，带进你的校园与社区。留下人数、时段和场地需求，由项目组与你联系确认。', 'Bring a lesson in culture and movement to your campus or community. Share your group, preferred time and venue; the team will contact you to confirm.');
  $('button', booking).innerHTML = bi('预约一堂体验课 ↗', 'Book an introductory class ↗');
  booking.insertAdjacentHTML('beforeend', `<span class="booking-mark" aria-hidden="true">舞</span>`);
  const list = document.createElement('div'); list.className = 'service-list';
  articles.filter(article => article !== booking).forEach(article => list.append(article));
  services.append(list);
  // Reading order follows the new composition, including its visible numbering.
  [booking, ...list.children].forEach((article, index) => {
    const label = article.querySelector(':scope > span:first-child');
    if (label) label.textContent = label.textContent.replace(/^\d{2}/, String(index + 1).padStart(2, '0'));
  });
  $('#service .service-intro h2').innerHTML = bi('课堂之外，<br>连接仍在发生。', 'Beyond the class.<br>Keep the connection.');
  services.insertAdjacentHTML('afterend', `<div class="service-contact"><span>${bi('志愿加入 / 课程合作 / 活动反馈', 'VOLUNTEER / PARTNER / SHARE FEEDBACK')}</span><a href="tel:13713914901">137 1391 4901 <span aria-hidden="true">↗</span></a></div>`);
  const flow = $('.service-flow');
  flow.insertAdjacentHTML('afterbegin', `<div class="record-heading"><span class="eyebrow">THE LEARNING CONTINUES</span><h3>${bi('每一堂课，<br>都有回响。', 'Every class.<br>A new beginning.')}</h3><p>${bi('从课前相识，到课后回访，让需求与建议成为下一次课程的起点。', 'From first contact to follow-up, let needs and suggestions shape the next class.')}</p></div><svg class="record-ribbon" viewBox="0 0 1200 440" fill="none" aria-hidden="true" preserveAspectRatio="none"><path class="ribbon-shadow" d="M-40 350C200 30 375 445 630 220S1050 50 1260 240"/><path class="ribbon-body" d="M-40 350C200 30 375 445 630 220S1050 50 1260 240"/><path class="ribbon-light" d="M-40 338C200 18 375 433 630 208S1050 38 1260 228"/></svg>`);

  const syncAccessibleLanguage = () => {
    const en = document.body.dataset.lang === 'en';
    $('.learning-links').setAttribute('aria-label', en ? 'Learning sections' : '学习导航');
    $('.lesson-library-menu').setAttribute('aria-label', en ? 'Choose a movement' : '选择教学动作');
    $('.course-route').setAttribute('aria-label', en ? 'Course learning stages' : '课程学习阶段');
    $('.culture-art img').alt = en ? 'A red Southern lion in a dramatic visual study' : '红色醒狮的视觉创作';
    document.querySelectorAll('.teach-card,.move-tile').forEach(card => card.setAttribute('aria-description', en ? 'Open movement breakdown and matched video guide' : '打开动作分解与对应教学视频'));
  };
  syncAccessibleLanguage();
  new MutationObserver(syncAccessibleLanguage).observe(document.body, {attributes:true,attributeFilter:['data-lang']});

  // A restrained entrance reveals the next spread while respecting motion preferences.
  if ('IntersectionObserver' in window) {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); reveal.unobserve(entry.target); }
    }), {threshold: .08});
    if (!motion.matches) document.querySelectorAll('.culture-art,.culture-heading,.course-grid,.lesson-layout,.video-head,.service-directory,.record-heading').forEach(el => {
      el.classList.add('editorial-reveal'); reveal.observe(el);
    });
    const links = [...document.querySelectorAll('.learning-links a')];
    const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        const current = link.hash === '#' + entry.target.id;
        if (current) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
      });
    }), {rootMargin:'-15% 0px -65% 0px',threshold:0});
    links.forEach(link => { const section = $(link.hash); if (section) sectionObserver.observe(section); });
  }
});
