(() => {
  const bi = (zh,en) => `<span class="zh">${zh}</span><span class="en">${en}</span>`;
  const resources = {
    stance: {id:'BV1oS4y1z7E7',zh:'步形（上）：马步、虚步、弓步',en:'Stances: horse, empty and bow',episode:'03',duration:'02:57'},
    grip: {id:'BV1sZ4y1d7jf',zh:'手法（上）：双阳、双阴、阴阳手',en:'Handwork: three foundational grips',episode:'01',duration:'03:04'},
    grip2: {id:'BV1tL4y1G7vq',zh:'手法（下）：单扣手、双扣手',en:'Handwork: single and double hook',episode:'02',duration:'03:04'},
    travel: {id:'BV1HM4y1F7hU',zh:'跟着传承人学舞狮：开合步、前弓步等',en:'Learn with a practitioner: opening and bow steps',author:'岭南非遗文化'},
    expression: {id:'BV1VT4y1Y76j',zh:'形神（二）：睡、醒、静、动',en:'Expression: sleep, wake, stillness and movement',episode:'09',duration:'02:28'},
    explore: {id:'BV18Y4y1Y7iv',zh:'形神（四）：寻见、探、望、戏',en:'Expression: searching, probing, looking and play',episode:'11',duration:'03:00'},
    face: {id:'BV1TZ4y1m7Hh',zh:'形神（三）：惊、疑、怕',en:'Expression: surprise, suspicion and fear',episode:'10',duration:'02:58'},
    frames: {id:'BV1KA4y1f7Rp',zh:'套路（上）：高架狮、中架狮、低架狮',en:'Routines: high, middle and low frames',episode:'16',duration:'03:08'},
    bows: {id:'BV1SY4y1V7ZE',zh:'套路（下）：三拜狮、麒麟步、三抛狮',en:'Routines: three bows, qilin steps and three tosses',episode:'17',duration:'03:53'},
    blink: {id:'DB9KgAXGtpw',platform:'youtube',zh:'狮头持握与眨眼基础（英语讲解）',en:'How to hold the lion head and blink',author:'5elementsld'}
  };
  const moves = {
    ready:{zh:'并步预备',en:'Ready position',videos:['grip'],cueZh:'共用握持准备参考：先观察示范者如何站稳、放松肩膀，再拿狮头。本片并非独立的并步预备专项课。',cueEn:'Shared preparation reference: watch the stable starting position and relaxed shoulders before handling the head. This is a grip lesson, not a standalone ready-position tutorial.'},
    horse:{zh:'四平马',en:'Horse stance',videos:['stance'],cueZh:'本集共讲三个步型；重点观察马步段的双脚间距、屈膝方向与重心居中。',cueEn:'This episode covers three stances. Focus on foot spacing, knee direction and centered weight in the horse-stance demonstration.'},
    bow:{zh:'弓步',en:'Bow stance',videos:['stance'],cueZh:'在同集的弓步示范中，看清前后腿分工，先徒手慢移，不模仿视频中的速度或深度。',cueEn:'In the bow-stance demonstration, distinguish the front and back legs. Rehearse slowly with empty hands, without copying depth or speed.'},
    empty:{zh:'虚步',en:'Empty stance',videos:['stance'],cueZh:'在同集的虚步示范中，先找承重的后腿，再看前脚如何轻点；不要把虚步做成前扑。',cueEn:'In the empty-stance section, find the supporting back leg and the light front-foot touch. Avoid leaning forward.'},
    travel:{zh:'进退步',en:'Forward and back steps',videos:['stance','travel'],cueZh:'先用步型课理解重心，再参考开合步、前弓步部分。第二段还含仆步、碎步、跃步，入门只观察地面小步，不练跃步。',cueEn:'Use the stance lesson for weight shifts, then observe opening and front-bow steps. The second clip also contains low and jumping steps; beginners should only observe small grounded steps, not rehearse jumps.'},
    grip:{zh:'基本握法',en:'Basic holds',videos:['grip','grip2','blink'],cueZh:'先看前三种基础手法，再看单扣、双扣。狮头结构与师承不同，握法名称和受力请以现场教练为准。',cueEn:'Start with the three foundational grips, then single and double hook. Head construction and school conventions vary; follow your instructor for hand position and load.'},
    face:{zh:'眨眼、张嘴、摆头',en:'Blink, mouth and head turn',videos:['face','blink'],cueZh:'中文神态课用于观察口、眼、头部的小变化；英语课补充持握与眨眼。先暂停看清，再一次只模仿一个小动作。',cueEn:'The Chinese expression lesson illustrates small mouth, eye and head changes. The English lesson adds grip and blinking cues. Pause first, then isolate one small action at a time.'},
    wake:{zh:'静看探采闻睡醒',en:'Still, look, test, gather, smell, sleep, wake',videos:['expression','explore'],cueZh:'两集分别观察静与醒、探与望。本课的“采、闻”是课堂神态编排，不等同于进阶采青；视频与课堂动作并非逐项同名。',cueEn:'Use these two episodes for stillness and awakening, then probing and looking. Gathering and smelling are classroom expression prompts, not advanced greens picking; the video terminology does not match every classroom word.'},
    bows:{zh:'三拜狮',en:'Three bows',videos:['bows'],cueZh:'只对照三拜狮部分，观察每次拜礼的起止和停顿。本集另含三抛狮，涉及抛举的内容不纳入入门练习。',cueEn:'Focus only on the three-bow section, especially starts, stops and pauses. This episode also covers tossing; lifting and tossing are outside this beginner lesson.'},
    high:{zh:'高狮',en:'High lion',videos:['frames'],cueZh:'对照高架狮段，观察上扬视线与伸展。本课程只做双脚着地的高位神态；视频中的其他架势仅供观察。',cueEn:'Focus on the high-frame section for lifted gaze and extension. Our beginner adaptation keeps both feet grounded; other postures are for observation only.'},
    low:{zh:'低狮',en:'Low lion',videos:['frames'],cueZh:'对照低架狮段，观察下降与回收的控制。课堂不照搬最低幅度，保持舒适下沉和顺畅呼吸。',cueEn:'Focus on the low-frame section for controlled lowering and recovery. Use a comfortable depth and steady breathing rather than copying the deepest posture.'}
  };
  const urlFor=r=>r.platform==='youtube'?`https://www.youtube.com/watch?v=${r.id}`:`https://www.bilibili.com/video/${r.id}/`;
  function render(key){
    const move=moves[key]; if(!move)return '';
    return `<section class="move-media" data-media-move="${key}"><div class="move-media-heading"><span class="eyebrow">WATCH & LEARN</span><h3>${bi(move.zh+' · 对应视频',move.en+' · Video guide')}</h3></div><p class="move-watch-cue">${bi(move.cueZh,move.cueEn)}</p><div class="move-media-list">${move.videos.map(ref=>{
      const r=resources[ref]; const author=r.author||'传艺佛山 · 佛山侨联出品';
      return `<article class="lesson-video"><div class="lesson-video-screen" data-resource="${ref}"><button class="lesson-load" type="button" data-load-video="${ref}" aria-label="${r.zh} / ${r.en}"><span class="lesson-play" aria-hidden="true">▶</span><span>${bi('加载教学视频','Load teaching video')}</span><small>${r.duration||bi('动作讲解','Movement lesson')}</small></button></div><div class="lesson-video-meta"><span class="lesson-source">${r.platform==='youtube'?'YouTube · English audio':bi('哔哩哔哩 · 中文讲解','Bilibili · Chinese audio')}</span><h4>${bi(r.zh,r.en)}</h4><p>${author}${r.episode?' · '+bi('第 '+r.episode+' 集','Episode '+r.episode):''}</p><a href="${urlFor(r)}" target="_blank" rel="noopener noreferrer">${bi('在原平台观看','Watch on original platform')}</a></div></article>`;
    }).join('')}</div><p class="media-platform-note">${bi('视频由原平台提供，点击后加载；若无法播放，请使用原平台链接。英文提示为本网站辅助说明，不代表原视频已有英文字幕。','Videos are provided by their original platforms and load on request. If playback is unavailable, use the source link. Our English notes are reading aids, not a claim that the original has English subtitles.')}</p></section>`;
  }
  function wire(root){
    root.querySelectorAll('[data-load-video]').forEach(button=>button.addEventListener('click',()=>{
      const r=resources[button.dataset.loadVideo]; const frame=document.createElement('iframe');
      frame.src=r.platform==='youtube'?`https://www.youtube-nocookie.com/embed/${r.id}?autoplay=0&rel=0`:`https://player.bilibili.com/player.html?bvid=${r.id}&autoplay=0&danmaku=0&high_quality=1`;
      frame.title=document.body.dataset.lang==='en'?r.en:r.zh; frame.allowFullscreen=true; frame.allow='fullscreen; picture-in-picture'; frame.referrerPolicy='strict-origin-when-cross-origin';
      button.parentElement.replaceChildren(frame); frame.focus();
    }));
  }
  function resetFrames(root){
    root.querySelectorAll('.lesson-video-screen iframe').forEach(frame=>{
      const screen=frame.parentElement, ref=screen.dataset.resource;
      screen.innerHTML=`<button class="lesson-load" type="button" data-load-video="${ref}"><span class="lesson-play" aria-hidden="true">▶</span><span>${bi('加载教学视频','Load teaching video')}</span></button>`;wire(screen);
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{
    const observer=new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{
      if(!(node instanceof HTMLElement)||!node.matches('.move-modal'))return;
      const dialog=node.querySelector('.move-dialog');
      dialog.insertAdjacentHTML('beforeend',render(node.dataset.move)); wire(dialog);
    })));
    observer.observe(document.body,{childList:true});
    document.querySelectorAll('.showcase-breakdowns details').forEach((details,index)=>{
      details.insertAdjacentHTML('beforeend',render(['bows','high','low'][index])); wire(details);
      details.addEventListener('toggle',()=>{if(!details.open)resetFrames(details);});
    });
    const section=document.querySelector('#watch .wrap');
    section.querySelector('.videos').remove();
    section.insertAdjacentHTML('beforeend',`<div class="lesson-library"><div class="lesson-library-menu" role="group" aria-label="${document.body.dataset.lang==='en'?'Choose a movement':'选择教学动作'}">${Object.entries(moves).map(([key,m],i)=>`<button type="button" data-select-lesson="${key}" aria-pressed="${i===0}">${bi(m.zh,m.en)}</button>`).join('')}</div><div class="lesson-library-view">${render('ready')}</div></div>`);
    wire(section);
    section.querySelectorAll('[data-select-lesson]').forEach(button=>button.addEventListener('click',()=>{
      section.querySelectorAll('[data-select-lesson]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      const view=section.querySelector('.lesson-library-view');view.innerHTML=render(button.dataset.selectLesson);wire(view);
    }));
    document.querySelectorAll('.teach-card,.move-tile').forEach(card=>card.setAttribute('aria-description',document.body.dataset.lang==='en'?'Open movement breakdown and matched video guide':'打开动作分解与对应教学视频'));
    const bodyObserver=new MutationObserver(()=>{
      if(!document.body.classList.contains('home-mode'))return;
      resetFrames(document);
    });bodyObserver.observe(document.body,{attributes:true,attributeFilter:['class']});
  });
})();
