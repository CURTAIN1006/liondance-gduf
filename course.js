(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const both = (zh, en) =>
    `<span class="zh">${zh}</span><span class="en">${en}</span>`;
  const moves = {
    ready: {
      n: "00",
      zh: "并步预备",
      en: "Ready position",
      subZh: "先安静下来，再让狮子出现。",
      subEn: "Become still before the lion appears.",
      stepsZh: [
        "双脚自然并拢，脚掌稳稳落地。",
        "膝盖微松，肩膀放下，眼睛看向前方。",
        "和搭档对齐方向，再开始第一拍。",
      ],
      stepsEn: [
        "Stand naturally with both feet together and grounded.",
        "Soften the knees, release the shoulders, look forward.",
        "Match your partner’s direction before the first beat.",
      ],
      lookZh: "身体不抢拍；预备不是“站死”，而是随时可以出发。",
      lookEn: "Do not rush the beat. Ready is not frozen—it is prepared.",
      cueZh: "30 秒练习：安静站 4 拍，吸气；再站 4 拍，吐气。",
      cueEn:
        "30-second drill: still for four counts, breathe in; four more, breathe out.",
    },
    horse: {
      n: "01",
      zh: "四平马",
      en: "Square horse stance",
      subZh: "醒狮的下盘：稳，而不僵。",
      subEn: "The lion’s base: grounded, not rigid.",
      stepsZh: [
        "双脚平行开立，脚尖朝前。",
        "屈膝下沉，让重心落在两脚之间。",
        "背部自然拉长，膝盖始终朝脚尖方向。",
      ],
      stepsEn: [
        "Place feet parallel and comfortably open.",
        "Bend the knees and settle weight between both feet.",
        "Lengthen the spine; keep knees tracking toward toes.",
      ],
      lookZh: "大腿不必硬压到最低；稳定和呼吸比“蹲得低”更重要。",
      lookEn:
        "Do not force the lowest squat. Stability and breathing matter more than depth.",
      cueZh: "8 拍静马：每 2 拍检查一次肩、腰、膝。",
      cueEn:
        "Eight-count hold: every two counts check shoulders, waist and knees.",
    },
    bow: {
      n: "02",
      zh: "弓步",
      en: "Bow stance",
      subZh: "把狮子的注意力送向一个方向。",
      subEn: "Send the lion’s attention in one clear direction.",
      stepsZh: [
        "一脚向前，前脚稳稳踩实。",
        "前膝弯曲，后腿舒展支撑。",
        "胸口和眼神随狮头朝前，不扭腰抢先。",
      ],
      stepsEn: [
        "Step one foot forward and ground the front foot.",
        "Bend the front knee; let the back leg support you.",
        "Let chest and gaze follow the lion head forward; do not twist ahead.",
      ],
      lookZh: "前膝不要内扣；两脚都要有触地感。",
      lookEn:
        "Do not let the front knee collapse inward; feel both feet on the floor.",
      cueZh: "从马步慢移到弓步，再慢慢回马步；左右各 4 次。",
      cueEn:
        "Move slowly from horse stance to bow stance and back; four times each side.",
    },
    empty: {
      n: "03",
      zh: "虚步",
      en: "Empty stance",
      subZh: "轻轻地试探，随时收回。",
      subEn: "Test lightly, ready to return.",
      stepsZh: [
        "重心先留在后腿，后脚踩稳。",
        "前脚向前轻点，脚跟自然抬起。",
        "狮头小幅向前“看一眼”，身体不前扑。",
      ],
      stepsEn: [
        "Keep weight on the back leg and ground it firmly.",
        "Touch the front foot lightly; let the heel lift naturally.",
        "Let the lion head look forward a little without lunging.",
      ],
      lookZh: "虚步的前脚不承担主要重量；重心清楚，动作才会灵。",
      lookEn:
        "The front foot does not carry the main weight. Clear weight makes movement agile.",
      cueZh: "“点—看—收”连续做 6 次，每次都回到稳的后腿。",
      cueEn:
        "Repeat “touch—look—return” six times, always coming back to a steady back leg.",
    },
    travel: {
      n: "04",
      zh: "进退步",
      en: "Forward & back step",
      subZh: "把三个步型连成一条安全的路。",
      subEn: "Link the three stances along a safe pathway.",
      stepsZh: [
        "从四平马开始，向前成小弓步。",
        "轻收前脚，过渡到虚步。",
        "回到马步后再换方向；全程步幅小而清楚。",
      ],
      stepsEn: [
        "Start in horse stance, then move into a small bow stance.",
        "Gather lightly into empty stance.",
        "Return to horse stance before changing direction; keep steps small and clear.",
      ],
      lookZh: "先走直线、避开同伴；不跳、不冲。",
      lookEn:
        "Travel in a straight line with room around you; no jumping or rushing.",
      cueZh: "两人相距一臂，轮流走一遍，搭档只观察“有没有撞线”。",
      cueEn:
        "Stand an arm’s length apart. Take turns while a partner watches the shared pathway.",
    },
    grip: {
      n: "05",
      zh: "基本握法",
      en: "Basic holds",
      subZh: "手给方向，身体给重量。",
      subEn: "Hands set direction; the body supplies weight.",
      stepsZh: [
        "先用轻狮头或徒手认识双阴、双阳、阴阳、单扣、双扣的方向感。",
        "转动前，先确认手腕自然、肘部有余量。",
        "每一次持握只配一个小幅摆头，不急着加速度。",
      ],
      stepsEn: [
        "Use a light head or empty hands to orient double-under, double-over, mixed, single-hook and double-hook holds.",
        "Before turning, check that wrists are relaxed and elbows have room.",
        "Pair each hold with only a small head turn before adding speed.",
      ],
      lookZh: "不同队伍的手法名称和方向会有差异，以现场师傅的规范为准。",
      lookEn:
        "Names and directions vary by troupe; follow your instructor’s school conventions.",
      cueZh: "先徒手比方向，再拿狮头；觉得手腕紧就停下调整。",
      cueEn:
        "Map the direction with empty hands before lifting the head; stop and adjust if wrists feel strained.",
    },
    face: {
      n: "06",
      zh: "眨眼 · 张嘴 · 摆头",
      en: "Blink · mouth · head turn",
      subZh: "小动作，才更像真的在看。",
      subEn: "Small movements make the lion feel as if it is truly looking.",
      stepsZh: [
        "眨眼：先停住，再给一次清楚的眼神变化。",
        "张嘴：开合不贪大，和呼吸、鼓点留出空隙。",
        "摆头：由身体带动，头部不甩出去。",
      ],
      stepsEn: [
        "Blink: pause first, then make one clear eye change.",
        "Mouth: do not over-open; leave space for breath and beat.",
        "Head turn: let the body lead; never throw the head.",
      ],
      lookZh: "一次只讲一个表情。观众能读懂，比动作多更重要。",
      lookEn:
        "Communicate one expression at a time. Readability matters more than quantity.",
      cueZh: "搭档喊“看”“闻”“醒”，表演者只用一次小动作回答。",
      cueEn:
        "A partner calls “look,” “smell,” or “wake”; answer each with one small movement.",
    },
    wake: {
      n: "07",
      zh: "静看探采闻睡醒",
      en: "Still · look · test · gather · smell · sleep · wake",
      subZh: "把神态串成一个有开头和结尾的小故事。",
      subEn: "Turn expressions into a short story with a beginning and end.",
      stepsZh: [
        "静：在预备姿势中停住。",
        "看、探、采、闻：用虚步与细小头部动作靠近，轻点表现“采”的意图，不做真实采青或跳跃。",
        "睡、醒：先收回低处，再用一次抬头和眨眼完成醒来。",
      ],
      stepsEn: [
        "Still: pause in ready position.",
        "Look, test, gather, smell: approach with empty stance and small head movement; suggest gathering with a small nod, without greens picking or jumping.",
        "Sleep, wake: settle low, then lift once and blink to awaken.",
      ],
      lookZh: "这里的“采”是神态里的取意，不是进阶的“采青”技法。",
      lookEn:
        "“Gather” here is an expressive quality, not the advanced greens-picking technique.",
      cueZh: "以 8 拍讲完一个小故事；结束后回到安静的预备姿势。",
      cueEn:
        "Tell one small story in eight counts, then return to a quiet ready position.",
    },
  };

  function renderModal(key) {
    const move = moves[key];
    if (!move) return;
    const old = $(".move-modal");
    if (old) old.remove();
    const modal = document.createElement("div");
    modal.className = "move-modal";
    modal.dataset.move = key;
    modal.innerHTML = `<article class="move-dialog" role="dialog" aria-modal="true" aria-label="${move.zh} ${move.en}"><button class="modal-close" type="button" aria-label="Close">×</button><div class="modal-top"><span class="modal-index">MOVE / ${move.n}</span><div><h2 class="modal-title">${both(move.zh, move.en)}</h2><p class="modal-sub">${both(move.subZh, move.subEn)}</p></div></div><div class="modal-grid"><section><h4>${both("动作分解", "BREAK IT DOWN")}</h4><ol class="zh">${move.stepsZh.map((s) => `<li>${s}</li>`).join("")}</ol><ol class="en">${move.stepsEn.map((s) => `<li>${s}</li>`).join("")}</ol></section><section><h4>${both("观察点", "WHAT TO WATCH")}</h4><p class="zh">${move.lookZh}</p><p class="en">${move.lookEn}</p></section></div><div class="modal-cue"><b>${both("课堂练习", "CLASS DRILL")}</b><span class="zh">${move.cueZh}</span><span class="en">${move.cueEn}</span></div></article>`;
    document.body.append(modal);
    requestAnimationFrame(() => modal.classList.add("open"));
    const close = () => {
      modal.classList.remove("open");
      setTimeout(() => modal.remove(), 200);
    };
    $(".modal-close", modal).addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", function esc(e) {
      if (e.key === "Escape") {
        close();
        document.removeEventListener("keydown", esc);
      }
    });
  }

  function buildCampusLayer() {
    document.title = "广东金融学院 · 岭南醒狮传习";
    const brand = $("header .brand");
    if (brand)
      brand.innerHTML = `<div class="brand-campus"><span class="campus-emblem"><img src="assets/gduf-mark.png" alt="广东金融学院校徽"></span><span class="campus-name">广东金融学院<small>GUANGDONG UNIVERSITY OF FINANCE</small></span><span class="project">岭南醒狮传习<br>LION DANCE PRACTICE</span></div>`;
    const heroKicker = $(".hero .kicker");
    if (heroKicker)
      heroKicker.innerHTML = both(
        "广东金融学院 · 社区文化传习",
        "GDUF · COMMUNITY CULTURE PRACTICE",
      );
    const heroCopyZh = $(".hero-copy.zh"),
      heroCopyEn = $(".hero-copy.en");
    if (heroCopyZh)
      heroCopyZh.textContent =
        "一堂把岭南醒狮带进校园与社区的入门课。先学会站稳、观察和配合，再让狮子在眼神与呼吸里慢慢醒来。";
    if (heroCopyEn)
      heroCopyEn.textContent =
        "A grounded introduction to Lingnan lion dance for campus and community learners. First learn to stand, observe and work together; then let the lion wake through breath and gaze.";
    const footer = $("footer");
    if (footer)
      footer.innerHTML =
        "<span>广东金融学院 · 岭南醒狮传习</span><span>GUANGDONG UNIVERSITY OF FINANCE</span>";
  }

  function buildMoveLibrary() {
    const cards = [...document.querySelectorAll(".course-card")];
    ["horse", "bow", "empty"].forEach((key, index) => {
      const card = cards[index];
      if (!card) return;
      card.classList.add("teach-card");
      card.dataset.move = key;
      card.setAttribute("role", "button");
      card.tabIndex = 0;
      card.setAttribute("aria-label", `${moves[key].zh} ${moves[key].en}`);
      card.addEventListener("click", () => renderModal(key));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          renderModal(key);
        }
      });
    });
    const library = document.createElement("section");
    library.className = "move-library";
    library.innerHTML = `<div class="library-head"><div><span class="course-number">STARTER TOOLKIT</span><h3>${both("入门动作补全", "Complete beginner toolkit")}</h3></div><p class="library-note">${both("点开任何动作，查看分解、观察点与课堂练习。先在地面、无跳跃状态下学习。", "Open a move for breakdowns, observation cues and a classroom drill. Begin on the floor with no jumping.")}</p></div><div class="move-grid">${["ready", "travel", "grip", "face", "wake"].map((key) => `<button class="move-tile" type="button" data-move="${key}"><span class="tile-n">MOVE / ${moves[key].n}</span><strong>${both(moves[key].zh, moves[key].en)}</strong><small>${both("点开动作分解", "Open breakdown")}</small></button>`).join("")}</div><div class="source-strip"><span>${both("内容结构参考：基础手法、步形、步法与神态练习；具体门派与发力规范以现场教练为准。", "Structure references foundational handwork, stances, footwork and expression; follow the instructor for school-specific technique.")}</span><a href="https://www.gdql.org.cn/dsdt/content/post_1116204.html" target="_blank" rel="noopener">${both("了解《佛山醒狮十八式》教学资源", "About the Foshan Lion Dance 18 Forms")}</a></div>`;
    const grid = $(".course-grid");
    if (grid) grid.insertAdjacentElement("afterend", library);
    library
      .querySelectorAll(".move-tile")
      .forEach((tile) =>
        tile.addEventListener("click", () => renderModal(tile.dataset.move)),
      );
  }

  function addEnglishVideoNote() {
    const english = $(".video-card:last-child .video-meta");
    if (!english) return;
    const note = document.createElement("p");
    note.className = "english-note";
    note.innerHTML =
      "<b>LEARNER NOTE</b>Watch once without moving. Then replay and name three things: the grip, the pause before the blink, and the head direction. Do not copy speed—copy control.";
    english.append(note);
  }

  function openServiceDialog(key) {
    const content = {
      booking: {
        zh: "课程预约现已开放。提交人数、年龄段、期望时段与场地情况后，项目团队会以电话确认并发送活动通知。",
        en: "Course booking is now open. Share group size, age range, preferred time and venue notes; the project team will confirm by phone and send activity updates.",
        url: "https://v.wjx.cn/vm/exZAW0d.aspx",
        actionZh: "打开课程预约表",
        actionEn: "Open booking form",
      },
      feedback: {
        zh: "线下课程结束后，参与者和家长可获取延伸学习资料，并通过公开联系方式提交学习感受、需求与建议；项目团队据此优化课程并形成服务记录。",
        en: "After an in-person class, learners and parents can access extension materials and share outcomes, needs and suggestions through the public project contact. The team uses these insights to improve the course and retain service records.",
        actionZh: "电话提交反馈",
        actionEn: "Call to share feedback",
      },
      volunteer: {
        zh: "欢迎对社区教育、传统文化传播、影像记录或活动支持有兴趣的志愿者与合作单位。可通过项目公开联系方式进行登记与合作沟通。",
        en: "Volunteers and partners interested in community education, traditional culture, documentation or event support are welcome. Use the public project contact to register interest or discuss collaboration.",
        actionZh: "电话联系项目组",
        actionEn: "Call the project team",
      },
    }[key];
    if (!content) return;
    const old = $(".service-modal");
    if (old) old.remove();
    const modal = document.createElement("div");
    modal.className = "service-modal";
    const action = content.url
      ? `<a class="service-action" href="${content.url}" target="_blank" rel="noopener noreferrer">${both(content.actionZh, content.actionEn)} <span aria-hidden="true">↗</span></a>`
      : `<a class="service-action" href="tel:13713914901">${both(content.actionZh, content.actionEn)} <span aria-hidden="true">↗</span></a>`;
    modal.innerHTML = `<article class="service-dialog" role="dialog" aria-modal="true"><button class="modal-close" type="button" aria-label="Close">×</button><span class="course-number">SERVICE DESK</span><h2>${both(key === "booking" ? "课程预约与活动通知" : key === "feedback" ? "活动反馈与延伸学习" : "志愿者招募与合作联系", key === "booking" ? "Course booking & notices" : key === "feedback" ? "Feedback & follow-up learning" : "Volunteer & partnership")}</h2><p>${both(content.zh, content.en)}</p>${action}<div class="service-dialog-note">${both("公开项目联系：13713914901。请由成年参与者、家长/监护人、教师或组织者沟通；请勿在公开渠道提交未成年人的姓名、证件号或住址。", "Public project contact: 13713914901. Please contact us as an adult participant, parent/guardian, teacher or organizer; do not share a minor’s name, ID or home address in public channels.")}</div></article>`;
    document.body.append(modal);
    requestAnimationFrame(() => modal.classList.add("open"));
    const close = () => {
      modal.classList.remove("open");
      setTimeout(() => modal.remove(), 180);
    };
    $(".modal-close", modal).addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
  }

  function buildServiceHub() {
    const footer = $("footer");
    if (!footer) return;
    const hub = document.createElement("section");
    hub.id = "service";
    hub.className = "service-hub";
    hub.innerHTML = `<div class="wrap"><div class="service-intro"><div><span class="kicker">${both("项目服务平台", "PROJECT SERVICE HUB")}</span><h2>${both("课程包的线上入口，也是服务记录的沉淀处。", "An online front door for the course package—and a place to build its service record.")}</h2></div><p>${both("网站围绕项目介绍、课程预约与活动通知、醒狮文化学习资源、教学视频与安全提示、活动反馈、志愿者招募及合作联系展开。线下课结束后，参与者和家长可以回到这里继续学习；项目团队则据此汇总需求、优化课程并留下服务记录。", "The site brings together project information, booking and activity notices, lion-dance learning resources, teaching videos and safety guidance, feedback, volunteer calls and partnership contact. After class, learners and parents return for extension materials; the project team uses the insights to improve the course and document service.")}</p></div><div class="service-grid"><article><span>01 / PROJECT</span><h3>${both("项目介绍", "Project overview")}</h3><p>${both("了解服务对象、课程包结构与一节展示课的学习目标。", "Understand audiences, course-package structure and the learning goal of a demonstration class.")}</p><a href="#curriculum">${both("查看课程结构", "View curriculum")}</a></article><article><span>02 / BOOKING</span><h3>${both("课程预约 · 活动通知", "Booking · notices")}</h3><p>${both("按学校、社区与班次获取课程预约与活动提醒。", "Access booking and activity updates by school, community and cohort.")}</p><button type="button" data-service="booking">${both("了解预约流程", "Booking process")}</button></article><article><span>03 / LEARN</span><h3>${both("醒狮文化学习资源", "Lion-dance resources")}</h3><p>${both("从基础步型、神态到观察方法，课后继续复习。", "Continue after class with stances, expression and observation guides.")}</p><a href="#curriculum">${both("进入学习资源", "Open resources")}</a></article><article><span>04 / WATCH</span><h3>${both("教学视频 · 安全提示", "Videos · safety")}</h3><p>${both("用公开视频做观察卡，并把安全边界放在每次练习之前。", "Use public videos as observation cards and put safety before every practice.")}</p><a href="#watch">${both("观看与安全提示", "Watch safely")}</a></article><article><span>05 / FEEDBACK</span><h3>${both("活动反馈 · 延伸学习", "Feedback · follow-up")}</h3><p>${both("参与者和家长的收获、建议与后续需求，会成为课程优化的依据。", "Learner and parent outcomes, suggestions and needs guide future improvements.")}</p><button type="button" data-service="feedback">${both("了解反馈方式", "Feedback pathway")}</button></article><article><span>06 / CONNECT</span><h3>${both("志愿者招募 · 合作联系", "Volunteers · partners")}</h3><p>${both("连接社区教育、文化传播、场地与活动支持的协作力量。", "Connect support for community education, cultural communication, venues and events.")}</p><button type="button" data-service="volunteer">${both("了解参与方式", "Get involved")}</button></article></div><div class="service-loop"><span class="course-number">SERVICE LOOP</span><div><b>${both("课前", "Before class")}</b><p>${both("项目介绍、预约与活动通知", "Project info, booking and notices")}</p></div><div><b>${both("课中", "In class")}</b><p>${both("文化资源、视频观察与安全提示", "Resources, video observation and safety")}</p></div><div><b>${both("课后", "After class")}</b><p>${both("延伸学习、家长参与与活动反馈", "Extension learning, parent participation and feedback")}</p></div><div><b>${both("沉淀", "Improve")}</b><p>${both("汇总需求、优化课程、形成服务记录", "Aggregate needs, improve the course, retain service records")}</p></div></div></div>`;
    const flow = $(".service-loop", hub);
    if (flow) {
      flow.classList.add("service-flow");
      flow.innerHTML = `<span class="course-number">SERVICE LOOP / 01—04</span><article class="flow-card"><small>01 / BEFORE</small><b>${both("课前", "Before class")}</b><p>${both("项目介绍、预约与活动通知", "Project info, booking and notices")}</p></article><article class="flow-card"><small>02 / IN CLASS</small><b>${both("课中", "In class")}</b><p>${both("文化资源、视频观察与安全提示", "Resources, video observation and safety")}</p></article><article class="flow-card"><small>03 / AFTER</small><b>${both("课后", "After class")}</b><p>${both("延伸学习、家长参与与活动反馈", "Extension learning, parent participation and feedback")}</p></article><article class="flow-card"><small>04 / RECORD</small><b>${both("沉淀", "Improve")}</b><p>${both("汇总需求、优化课程、形成服务记录", "Aggregate needs, improve the course, retain service records")}</p></article>`;
    }
    footer.insertAdjacentElement("beforebegin", hub);
    hub
      .querySelectorAll("[data-service]")
      .forEach((button) =>
        button.addEventListener("click", () =>
          openServiceDialog(button.dataset.service),
        ),
      );
  }

  document.addEventListener("DOMContentLoaded", () => {
    buildCampusLayer();
    buildMoveLibrary();
    addEnglishVideoNote();
    buildServiceHub();
  });
})();
