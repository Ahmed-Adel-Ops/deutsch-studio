/* Deutsch Studio — Grammar section (A1–B2). Original content in grammar-data.js. */
(function () {
  "use strict";
  const LEVELS = ["A1", "A2", "B1", "B2"];
  const PASS_RULE = 5;          // of 6 questions
  const GATE_QUESTIONS = 40;    // sampled from rule questions + dedicated gate questions
  const GATE_PASS = 0.85;       // 85% to unlock next level
  let screen = { kind: "levels" };
  let quiz = null;

  const data = () => window.GRAMMAR_DATA || { levels: {}, gateQuestions: {} };
  const rulesOf = (level) => (data().levels[level] || []).slice().sort((a, b) => a.order - b.order);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function progress() {
    if (typeof state !== "undefined") {
      if (!state.grammarProgress || typeof state.grammarProgress !== "object") {
        state.grammarProgress = { completedRules: {}, bestScores: {}, gatesPassed: {}, gateBest: {}, mistakes: [] };
      }
      const p = state.grammarProgress;
      p.completedRules ||= {}; p.bestScores ||= {}; p.gatesPassed ||= {}; p.gateBest ||= {};
      if (!Array.isArray(p.mistakes)) p.mistakes = [];
      return p;
    }
    return { completedRules: {}, bestScores: {}, gatesPassed: {}, gateBest: {}, mistakes: [] };
  }
  function persist() { if (typeof saveState === "function") saveState(); }
  function levelUnlocked(level) {
    const i = LEVELS.indexOf(level);
    return i <= 0 || !!progress().gatesPassed[LEVELS[i - 1]];
  }
  function normalize(s) {
    return String(s || "").trim().toLowerCase()
      .replace(/[.!?]+$/g, "").replace(/\s+/g, " ")
      .replace(/ß/g, "ss");
  }
  function isCorrect(input, q) {
    const n = normalize(input);
    return [q.answer, ...(q.accept || [])].some((a) => normalize(a) === n);
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function ensureSection() {
    if (document.getElementById("view-grammar")) return;
    const sec = document.createElement("section");
    sec.id = "view-grammar"; sec.className = "world-view hidden";
    sec.innerHTML = `<div class="world-container"><div class="panel">
      <div class="panel-header"><div>
        <span class="tag input-tag">القواعد • A1 إلى B2</span>
        <h2>🧱 قسم القواعد</h2>
        <p>قواعد مرتبة على ترتيب دروس Nicos Weg، وكل مستوى مقفول لحد ما تعدي اختبار المستوى اللي قبله بنسبة 85% على الأقل.</p>
      </div></div>
      <div id="grammar-wrap"></div>
    </div></div>`;
    const lesson = document.getElementById("view-lesson");
    if (lesson && lesson.parentNode) lesson.parentNode.insertBefore(sec, lesson);
    else document.body.appendChild(sec);
  }

  function replaceHomeCard() {
    const card = document.querySelector('.world-card[data-world="lesson"]');
    if (!card) return;
    card.setAttribute("data-world", "grammar");
    const num = card.querySelector(".world-num"); if (num) num.textContent = "01 • القواعد A1–B2";
    const h = card.querySelector("h3"); if (h) h.textContent = "قسم القواعد";
    const p = card.querySelector("p");
    if (p) p.textContent = "كل قواعد الألمانية مرتبة على دروس Nicos Weg من A1 إلى B2، باختبارات كتابة قوية وبوابة لكل مستوى.";
    const cta = card.querySelector(".world-cta");
    if (cta) { cta.removeAttribute("id"); cta.textContent = "ادخل قسم القواعد ←"; }
  }

  function btn(label, attrs, primary) {
    return `<button type="button" ${attrs} style="padding:10px 16px;border-radius:10px;border:1px solid rgba(56,189,248,.45);cursor:pointer;font-weight:800;${primary ? "background:linear-gradient(135deg,#38bdf8,#34d399);color:#020617;" : "background:rgba(15,23,42,.75);color:#e2e8f0;"}">${label}</button>`;
  }

  function renderLevels(wrap) {
    const p = progress();
    wrap.innerHTML = `<div style="display:grid;gap:14px;">` + LEVELS.map((level) => {
      const rules = rulesOf(level);
      const done = rules.filter((r) => p.completedRules[r.id]).length;
      const unlocked = levelUnlocked(level);
      const gate = p.gatesPassed[level] ? "✅ عدّيت بوابة المستوى" : (p.gateBest[level] ? `أفضل نتيجة بوابة: ${p.gateBest[level]}%` : "بوابة المستوى لسه ما اتعدتش");
      return `<div style="padding:18px;border-radius:16px;border:1px solid rgba(56,189,248,.35);background:rgba(15,23,42,.72);opacity:${unlocked ? 1 : .55}">
        <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center;">
          <div><strong style="font-size:22px;">${level}</strong>
          <div style="color:#cbd5e1;margin-top:6px;">${rules.length} قاعدة • خلصت ${done} • ${gate}</div>
          ${unlocked ? "" : `<div style="color:#fbbf24;margin-top:6px;">🔒 مقفول لحد ما تعدي بوابة ${LEVELS[LEVELS.indexOf(level) - 1]} بنسبة 85%</div>`}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${unlocked ? btn("فتح القواعد", `data-g-open="${level}"`, true) : ""}
            ${unlocked ? btn("🔥 اختبار بوابة المستوى", `data-g-gate="${level}"`) : ""}
          </div>
        </div></div>`;
    }).join("") + `
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${btn(`↩️ مراجعة غلطاتي (${progress().mistakes.length})`, `data-g-mistakes="1"`)}
      </div></div>`;
  }

  function renderRules(wrap, level) {
    const p = progress();
    wrap.innerHTML = `<div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
      ${btn("← كل المستويات", `data-g-levels="1"`)}
      ${btn("🔥 اختبار بوابة المستوى", `data-g-gate="${level}"`, true)}
    </div>
    <h3 style="margin:0 0 12px;">قواعد ${level} بالترتيب</h3>
    <div style="display:grid;gap:10px;">` + rulesOf(level).map((r) => `
      <div style="padding:14px;border-radius:14px;border:1px solid rgba(148,163,184,.3);background:rgba(15,23,42,.65);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center;">
        <div><strong>${r.order}. ${esc(r.title)}</strong>
          <div style="color:#94a3b8;font-size:12px;margin-top:4px;">${esc(r.source || "")}</div>
          <div style="color:#cbd5e1;font-size:13px;margin-top:4px;">${p.completedRules[r.id] ? "✅ ثابتة" : "لسه ما ثبتتش"}${p.bestScores[r.id] ? ` • أفضل نتيجة ${p.bestScores[r.id]}/6` : ""}</div>
        </div>
        ${btn("ادرس واختبر", `data-g-rule="${esc(r.id)}" data-g-level="${level}"`)}
      </div>`).join("") + `</div>`;
  }

  function renderRule(wrap, level, rule) {
    const steps = String(rule.explanation || "").split(/(?<=[.!؟])\s+/).map((x) => x.trim()).filter(Boolean);
    const de = (text) => esc(text).replace(/([A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9]*(?:[\s\/+\-–—][A-Za-zÄÖÜäöüß0-9]+)*)/g,
      '<bdi dir="ltr" style="display:inline-block;padding:1px 7px;margin:2px 1px;border-radius:7px;background:rgba(56,189,248,.14);color:#bae6fd;font-weight:800;text-align:left;">$1</bdi>');
    const seinRows = [
      ["ich", "أنا", "bin", "Ich bin Ahmed."],
      ["du", "إنت / إنتِ", "bist", "Du bist mein Freund."],
      ["er", "هو", "ist", "Er ist Lehrer."],
      ["sie", "هي", "ist", "Sie ist müde."],
      ["es", "هو / هي لغير العاقل", "ist", "Es ist gut."],
      ["wir", "إحنا", "sind", "Wir sind bereit."],
      ["ihr", "إنتو", "seid", "Ihr seid hier."],
      ["sie", "هما / هم", "sind", "Sie sind in Berlin."],
      ["Sie", "حضرتك / حضراتكم (رسمي)", "sind", "Sind Sie müde?"]
    ];
    const seinTable = rule.id === "a1-01" ? `
    <h4 style="margin:22px 0 10px;font-size:18px;">جدول الضماير مع sein</h4>
    <div style="overflow-x:auto;border-radius:14px;border:1px solid rgba(56,189,248,.35);">
      <table style="width:100%;border-collapse:collapse;min-width:560px;background:rgba(15,23,42,.72);">
        <thead><tr>
          <th style="padding:12px;text-align:right;background:rgba(56,189,248,.14);color:#bae6fd;">الضمير</th>
          <th style="padding:12px;text-align:right;background:rgba(56,189,248,.14);color:#bae6fd;">معناه</th>
          <th style="padding:12px;text-align:right;background:rgba(56,189,248,.14);color:#bae6fd;">sein</th>
          <th style="padding:12px;text-align:right;background:rgba(56,189,248,.14);color:#bae6fd;">مثال</th>
        </tr></thead>
        <tbody>${seinRows.map((r) => `<tr>
          <td dir="ltr" style="padding:12px;border-bottom:1px solid rgba(148,163,184,.18);text-align:left;font-weight:900;">${esc(r[0])}</td>
          <td style="padding:12px;border-bottom:1px solid rgba(148,163,184,.18);">${esc(r[1])}</td>
          <td dir="ltr" style="padding:12px;border-bottom:1px solid rgba(148,163,184,.18);text-align:left;font-weight:900;">${esc(r[2])}</td>
          <td dir="ltr" style="padding:12px;border-bottom:1px solid rgba(148,163,184,.18);text-align:left;font-weight:800;">${esc(r[3])}</td>
        </tr>`).join("")}</tbody>
      </table>
    </div>
    <p style="line-height:1.95;">خلي بالك: <bdi dir="ltr">sie</bdi> الصغيرة ممكن تبقى «هي» أو «هما» حسب الفعل والسياق، أما <bdi dir="ltr">Sie</bdi> بحرف كبير فهي «حضرتك / حضراتكم» وبتاخد <bdi dir="ltr">sind</bdi>.</p>` : "";
    wrap.innerHTML = `<div style="display:flex;gap:8px;margin-bottom:14px;">${btn(`← قواعد ${level}`, `data-g-open="${level}"`)}</div>
    <h3 style="margin:0 0 6px;">${rule.order}. ${esc(rule.title)}</h3>
    <div style="color:#94a3b8;font-size:12px;margin-bottom:12px;">${esc(rule.source || "")}</div>
    <h4 style="margin:22px 0 10px;font-size:18px;">الشرح خطوة خطوة</h4>
    <div style="display:grid;gap:10px;">${steps.map((step, i) => `
      <div style="display:flex;gap:12px;align-items:flex-start;padding:14px;border-radius:12px;background:rgba(30,41,59,.72);border:1px solid rgba(148,163,184,.22);line-height:1.95;">
        <span style="flex:0 0 30px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:rgba(56,189,248,.18);color:#7dd3fc;font-weight:900;">${i + 1}</span>
        <div>${de(step)}</div>
      </div>`).join("")}</div>
    ${seinTable}
    <h4 style="margin:22px 0 10px;font-size:18px;">أمثلة</h4>
    <div style="display:grid;gap:10px;">${(rule.examples || []).map((e, i) => `
      <div style="padding:15px;border-radius:13px;background:rgba(30,41,59,.75);border:1px solid rgba(148,163,184,.2);">
        <div style="color:#7dd3fc;font-weight:800;margin-bottom:5px;">مثال ${i + 1}</div>
        <div dir="ltr" style="text-align:left;font-size:18px;font-weight:800;line-height:1.7;">${esc(e.de)}</div>
        <div style="color:#cbd5e1;margin-top:7px;line-height:1.8;">${esc(e.ar)}</div>
      </div>`).join("")}</div>
    <div style="margin-top:16px;">${btn("🔥 ابدأ اختبار القاعدة (6 أسئلة كتابة)", `data-g-quiz="${esc(rule.id)}" data-g-level="${level}"`, true)}</div>
    <p style="color:#94a3b8;">القاعدة تتسجل ثابتة لو جبت ${PASS_RULE} من 6 على الأقل. الغلطات بتتسجل وترجع لك في المراجعة.</p>`;
  }

  function startQuiz(kind, level, rule) {
    let questions;
    if (kind === "gate") {
      const pool = rulesOf(level).flatMap((r) => r.questions.map((q) => ({ ...q, ruleId: r.id, ruleTitle: r.title })));
      const dedicated = (data().gateQuestions[level] || []).map((q) => ({ ...q, ruleId: "gate-" + level, ruleTitle: "بوابة " + level }));
      questions = shuffle([...shuffle(pool).slice(0, GATE_QUESTIONS - dedicated.length), ...dedicated]).slice(0, GATE_QUESTIONS);
    } else if (kind === "mistakes") {
      questions = shuffle(progress().mistakes).slice(0, 30);
    } else {
      questions = shuffle(rule.questions.map((q) => ({ ...q, ruleId: rule.id, ruleTitle: rule.title })));
    }
    quiz = { kind, level, ruleId: rule ? rule.id : null, questions, idx: 0, correct: 0, answered: false };
    screen = { kind: "quiz" };
    renderGrammar();
  }

  function renderQuiz(wrap) {
    if (!quiz || quiz.idx >= quiz.questions.length) return finishQuiz(wrap);
    const q = quiz.questions[quiz.idx];
    const title = quiz.kind === "gate" ? `🔥 بوابة ${quiz.level}` : quiz.kind === "mistakes" ? "↩️ مراجعة الغلطات" : "اختبار القاعدة";
    wrap.innerHTML = `<h3 style="margin:0 0 6px;">${title}</h3>
      <div style="color:#94a3b8;margin-bottom:12px;">سؤال ${quiz.idx + 1} من ${quiz.questions.length} • صح لحد دلوقتي: ${quiz.correct}</div>
      <div style="padding:16px;border-radius:14px;background:rgba(15,23,42,.72);border:1px solid rgba(56,189,248,.35);">
        <div style="color:#38bdf8;font-weight:800;margin-bottom:8px;">${esc(q.ruleTitle || "")}</div>
        <div style="line-height:1.9;white-space:pre-wrap;">${esc(q.prompt)}</div>
       <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:14px;direction:ltr;">
  ${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((c) => `<button type="button" data-g-char="${c}" style="min-width:44px;height:42px;padding:0 10px;border-radius:10px;border:1px solid rgba(56,189,248,.5);background:rgba(15,23,42,.9);color:#e0f2fe;font-size:19px;font-weight:900;cursor:pointer;">${c}</button>`).join("")}
</div>
        <input id="grammar-answer" dir="ltr" autocomplete="off" placeholder="اكتب إجابتك بالألماني هنا"
          style="width:100%;box-sizing:border-box;margin-top:14px;padding:13px;border-radius:10px;border:1px solid rgba(148,163,184,.5);background:#020617;color:#f8fafc;font-size:16px;text-align:left;">
        <div id="grammar-feedback" style="margin-top:12px;line-height:1.9;"></div>
        <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;">
          ${btn("صحح إجابتي", `data-g-check="1"`, true)}
          ${btn("السؤال اللي بعده ←", `data-g-next="1"`)}
        </div>
      </div>`;
    const input = document.getElementById("grammar-answer");
    if (input) { input.focus(); input.addEventListener("keydown", (e) => { if (e.key === "Enter") checkAnswer(); }); }
  }

  function checkAnswer() {
    if (!quiz || quiz.answered) return;
    const q = quiz.questions[quiz.idx];
    const input = document.getElementById("grammar-answer");
    const fb = document.getElementById("grammar-feedback");
    const ok = isCorrect(input ? input.value : "", q);
    quiz.answered = true;
    const p = progress();
    if (ok) {
      quiz.correct++;
      p.mistakes = p.mistakes.filter((m) => m.id !== q.id);
      if (fb) fb.innerHTML = `<span style="color:#34d399;font-weight:800;">✅ صح.</span> ${esc(q.why || "")}`;
    } else {
      if (!p.mistakes.some((m) => m.id === q.id)) p.mistakes.push(q);
      if (fb) fb.innerHTML = `<span style="color:#f87171;font-weight:800;">❌ غلط.</span>
        <div>الصح: <strong dir="ltr">${esc(q.answer)}</strong></div><div>${esc(q.why || "")}</div>`;
    }
    persist();
  }

  function finishQuiz(wrap) {
    const total = quiz.questions.length;
    const pct = total ? Math.round((quiz.correct / total) * 100) : 0;
    const p = progress();
    let message = "";
    if (quiz.kind === "rule") {
      p.bestScores[quiz.ruleId] = Math.max(p.bestScores[quiz.ruleId] || 0, quiz.correct);
      if (quiz.correct >= PASS_RULE) { p.completedRules[quiz.ruleId] = true; message = "✅ القاعدة اتسجلت ثابتة."; }
      else message = `لسه ما ثبتتش. محتاج ${PASS_RULE} من ${total} على الأقل، راجع الشرح وغلطاتك وارجع اختبر.`;
    } else if (quiz.kind === "gate") {
      p.gateBest[quiz.level] = Math.max(p.gateBest[quiz.level] || 0, pct);
      if (pct >= GATE_PASS * 100) { p.gatesPassed[quiz.level] = true; message = `🏆 عدّيت بوابة ${quiz.level}، والمستوى اللي بعده اتفتح.`; }
      else message = `ما عدّيتش البوابة. محتاج 85% على الأقل، وغلطاتك اتسجلت للمراجعة.`;
    } else {
      message = "خلصت مراجعة الغلطات. اللي جاوبته صح اتشال من قائمة الغلطات.";
    }
    persist();
    const level = quiz.level;
    wrap.innerHTML = `<div style="padding:22px;border-radius:16px;background:rgba(15,23,42,.8);border:1px solid rgba(52,211,153,.45);text-align:center;">
      <div style="font-size:34px;font-weight:900;">${quiz.correct} / ${total} (${pct}%)</div>
      <p style="line-height:1.9;">${message}</p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
        ${level ? btn(`← قواعد ${level}`, `data-g-open="${level}"`, true) : ""}
        ${btn("كل المستويات", `data-g-levels="1"`)}
      </div></div>`;
    quiz = null;
  }

  function renderGrammar() {
    ensureSection();
    const wrap = document.getElementById("grammar-wrap");
    if (!wrap) return;
    if (screen.kind === "levels") renderLevels(wrap);
    else if (screen.kind === "rules") renderRules(wrap, screen.level);
    else if (screen.kind === "rule") renderRule(wrap, screen.level, screen.rule);
    else if (screen.kind === "quiz") renderQuiz(wrap);
  }
  window.renderGrammar = renderGrammar;

  document.addEventListener("click", (ev) => {
    const el = ev.target instanceof Element ? ev.target : null;
    if (!el) return;
    const charBtn = el.closest("[data-g-char]");
    if (charBtn) {
      ev.preventDefault();
      const input = document.getElementById("grammar-answer");
      if (input) {
        const start = typeof input.selectionStart === "number" ? input.selectionStart : input.value.length;
        const end = typeof input.selectionEnd === "number" ? input.selectionEnd : start;
        input.value = input.value.slice(0, start) + charBtn.getAttribute("data-g-char") + input.value.slice(end);
        input.focus();
        input.setSelectionRange(start + 1, start + 1);
      }
      return;
    }
    const card = el.closest('.world-card[data-world="grammar"]');
    if (card) {
      ev.preventDefault(); ev.stopPropagation();
      screen = { kind: "levels" };
      if (typeof showView === "function") showView("view-grammar"); else renderGrammar();
      renderGrammar();
      return;
    }
    const open = el.closest("[data-g-open]");
    if (open) { screen = { kind: "rules", level: open.getAttribute("data-g-open") }; renderGrammar(); return; }
    if (el.closest("[data-g-levels]")) { screen = { kind: "levels" }; renderGrammar(); return; }
    const ruleBtn = el.closest("[data-g-rule]");
    if (ruleBtn) {
      const level = ruleBtn.getAttribute("data-g-level");
      const rule = rulesOf(level).find((r) => r.id === ruleBtn.getAttribute("data-g-rule"));
      if (rule) { screen = { kind: "rule", level, rule }; renderGrammar(); }
      return;
    }
    const quizBtn = el.closest("[data-g-quiz]");
    if (quizBtn) {
      const level = quizBtn.getAttribute("data-g-level");
      const rule = rulesOf(level).find((r) => r.id === quizBtn.getAttribute("data-g-quiz"));
      if (rule) startQuiz("rule", level, rule);
      return;
    }
    const gateBtn = el.closest("[data-g-gate]");
    if (gateBtn) { startQuiz("gate", gateBtn.getAttribute("data-g-gate"), null); return; }
    if (el.closest("[data-g-mistakes]")) {
      if (!progress().mistakes.length) { alert("مفيش غلطات متسجلة لسه."); return; }
      startQuiz("mistakes", null, null); return;
    }
    if (el.closest("[data-g-check]")) { checkAnswer(); return; }
    if (el.closest("[data-g-next]")) {
      if (quiz && !quiz.answered) checkAnswer();
      if (quiz) { quiz.idx++; quiz.answered = false; renderGrammar(); }
    }
  }, true);

  function init() { ensureSection(); replaceHomeCard(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
