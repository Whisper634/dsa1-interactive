/* 数据结构与算法 1 · 互动课程引擎（数据结构来自 content/*.js） */
(function () {
  "use strict";

  var HS = window.HS = window.HS || {};
  var KEY = "ds_pg_v1";
  var CHS = ["ch1", "ch2", "ch3", "ch4", "ch5", "ch6", "ch7", "ch8", "ch9", "ch10", "ch11", "ch12", "ch13"].map(function (k) { return HS[k]; }).filter(Boolean);
  var SEC = {};            // id -> {ch, chTitle, s}
  CHS.forEach(function (ch) {
    (ch.sections || []).forEach(function (s) { SEC[s.id] = { ch: ch, chTitle: ch.title, s: s }; });
  });
  var ORDER = Object.keys(SEC).sort(function (a, b) {
    function n(x) { return x.split(".").map(Number); }
    var p = n(a), q = n(b);
    return p[0] - q[0] || p[1] - q[1];
  });
  var TOTAL_PROB = ORDER.reduce(function (a, id) { return a + (SEC[id].s.problems || []).length; }, 0);

  var BOOT = HS.bootcamp || null;
  var UNITS = BOOT ? (BOOT.units || []) : [];
  var UNIT = {};
  UNITS.forEach(function (u) { UNIT[u.id] = u; });
  var NB = UNITS.reduce(function (a, u) { return a + (u.problems || []).length; }, 0);

  /* ---------------- 状态 ---------------- */
  var ST = load();
  var OPEN = {};   // 侧栏章节折叠状态
  function load() {
    var d = {};
    try { d = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { d = {}; }
    d.answers = d.answers || {};
    d.wrong = d.wrong || [];
    d.mastered = d.mastered || {};
    d.last = d.last || null;
    d.exams = d.exams || {};
    d.multi = d.multi || { picks: {}, submitted: null };
    d.attempts = d.attempts || [];
    if (!d.multi.picks) d.multi.picks = {};
    return d;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }
  function wrongExport() {
    var ex = {};
    Object.keys(ST.exams || {}).forEach(function (k) {
      var r = ST.exams[k] || {};
      if (r.wrong && r.wrong.length) ex[k] = r.wrong.slice();
    });
    return { exportedAt: new Date().toISOString(), wrong: (ST.wrong || []).slice(),
             exams: ex, attempts: (ST.attempts || []).slice() };
  }
  function b64utf8(str) { return btoa(unescape(encodeURIComponent(str))); }
  function downloadWrong() {
    var blob = new Blob([JSON.stringify(wrongExport(), null, 1)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "dsa1-wrongbook-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a); a.click(); a.remove();
  }
  function exportViaHash() {
    try {
      var payload = b64utf8(JSON.stringify(wrongExport()));
      history.replaceState(null, "", location.pathname + location.search + "#/exportdata=" + payload);
      document.title = "EXPORT:" + payload;
    } catch (e) {}
  }
  function showSheet(text) {
    var old = document.getElementById("sheetbox");
    if (old) old.remove();
    var box = el("div", "card");
    box.id = "sheetbox";
    box.style.margin = "12px 0";
    box.innerHTML = '<div class="h-sub" style="margin:0 0 6px">答卷文本（已全选，按 ⌘C 复制）</div>';
    var ta = el("textarea");
    ta.style.width = "100%"; ta.style.height = "84px"; ta.style.fontFamily = "ui-monospace, Menlo, monospace";
    ta.style.fontSize = "13px"; ta.style.padding = "8px"; ta.value = text;
    box.appendChild(ta);
    view.insertBefore(box, view.firstChild);
    ta.focus(); ta.select();
  }
  function ansOf(id) { return ST.answers[id]; }
  function isWrong(id) { return ST.wrong.indexOf(id) !== -1; }
  function markWrong(id) { if (!isWrong(id)) { ST.wrong.push(id); } }
  function unmarkWrong(id) { var i = ST.wrong.indexOf(id); if (i >= 0) ST.wrong.splice(i, 1); }
  function secStat(sid) {
    var p = SEC[sid].s.problems || [], ok = 0, done = 0;
    p.forEach(function (q) {
      var a = ansOf(q.id);
      if (a) { done++; if (a.ok) ok++; }
    });
    return { total: p.length, done: done, ok: ok, mastered: !!ST.mastered[sid] };
  }
  function overall() {
    var done = 0, ok = 0, mastered = 0;
    ORDER.forEach(function (sid) {
      var s = secStat(sid);
      done += s.done; ok += s.ok; if (s.mastered) mastered++;
    });
    return { done: done, ok: ok, mastered: mastered, totalSec: ORDER.length, totalProb: TOTAL_PROB };
  }

  /* ---------------- 工具 ---------------- */
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function $(sel) { return document.querySelector(sel); }
  function toast(msg) {
    var t = $(".toast");
    if (!t) { t = el("div", "toast"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 1900);
  }
  function math(root) {
    if (!window.renderMathInElement) return;
    try {
      renderMathInElement(root, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false, errorColor: "#c00", ignoredTags: ["script", "noscript", "style", "textarea"]
      });
    } catch (e) {}
  }
  function pad2(n) { return n < 10 ? "0" + n : "" + n; }
  function ymd(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function daysBetween(a, b) { return Math.round((b - a) / 86400000); }
  function parseNum(s) {
    if (s == null) return NaN;
    s = String(s).trim().replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/，/g, "");
    var m = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
    if (m) { var den = parseFloat(m[2]); return den ? parseFloat(m[1]) / den : NaN; }
    if (/^-?\d+(?:\.\d+)?$/.test(s)) return parseFloat(s);
    return NaN;
  }
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/\s+/g, "")
      .replace(/[（）]/g, function (c) { return c === "（" ? "(" : ")"; })
      .replace(/[，,。．.]/g, ".").replace(/＝/g, "=");
  }
  function judge(p, val) {
    if (p.type === "mcq") return val === p.answerIndex;
    if (p.type === "num") {
      var v = parseNum(val), a = parseNum(p.answer);
      if (!isFinite(v) || !isFinite(a)) return false;
      var tol = p.tol == null ? 0.01 : parseFloat(p.tol);
      if (Math.abs(v - a) <= tol) return true;
      return Math.abs(v - a) <= Math.max(Math.abs(a), 1e-9) * 1e-3;
    }
    var list = p.answerAny || [p.answer];
    var nv = norm(val);
    return list.some(function (x) { return norm(x) === nv; });
  }

  /* ---------------- 路由 ---------------- */
  var view = null, topbar = null;
  function go(hash) {
    if (location.hash === hash) { route(); window.scrollTo(0, 0); return; }
    location.hash = hash;
    window.scrollTo(0, 0);
  }
  function route() {
    window.scrollTo(0, 0);
    var h = (location.hash || "#/home").replace(/^#/, "");
    var seg = h.split("/").filter(Boolean);
    renderNav();
    var root = $("#view");
    root.innerHTML = "";
    view = root;
    if (seg[0] === "s" && seg[1]) return viewSection(decodeURIComponent(seg[1]));
    if (seg[0] === "boot") return seg[1] ? viewBootUnit(decodeURIComponent(seg[1])) : viewBootList();
    if (seg[0] === "lect") return seg[1] ? viewLect(seg[1], seg[2] ? decodeURIComponent(seg[2]) : "") : viewLectList();
    if (seg[0] === "plan") return viewPlan();
    if (seg[0] === "formulas") return viewFormulas();
    if (seg[0] === "sprint") return viewSprint();
      if (seg[0] === "sprint2") return viewSprint2();
    if (seg[0] === "review2") return viewReview2();
    if (seg[0] === "review") return viewReview();
    if (seg[0] === "mistakes") return viewMistakes();
    if (seg[0] === "multi") return viewMulti();
    if (seg[0] === "wrong") return viewWrong();
    if (seg[0] === "exams") return viewExams();
    if (seg[0] === "exam" && seg[1]) return viewExam(seg[1], seg[2] === "wrong");
    if (seg[0] === "stats") return viewStats();
    return viewHome();
  }
  window.addEventListener("hashchange", route);

  /* ---------------- 侧栏 ---------------- */
  function renderNav() {
    var nav = $("#nav");
    nav.innerHTML = "";
    function item(ico, text, hash, active) {
      var d = el("div", "nav-item" + (active ? " active" : ""));
      d.innerHTML = '<span class="ico">' + ico + "</span>" + text;
      d.onclick = function () { go(hash); };
      nav.appendChild(d);
      return d;
    }
    var h = (location.hash || "").replace(/^#/, "");
    var activeCh = h.indexOf("/s/") === 0 ? "ch" + h.split("/")[2].split(".")[0] : null;
    item("◎", "总览", "#/home", h === "/home" || h === "");
    item("◷", "6 周计划", "#/plan", h.indexOf("/plan") === 0);
    item("▸", "易错动作营", "#/boot", h.indexOf("/boot") === 0);
    item("✍", "讲义", "#/lect", h.indexOf("/lect") === 0);
    item("∑", "速查表", "#/formulas", h.indexOf("/formulas") === 0);
    item("🏁", "MCQ2 冲刺", "#/sprint2", h.indexOf("/sprint2") === 0);
    item("📘", "MCQ2 复习", "#/review2", h.indexOf("/review2") === 0);
    item("✓", "错题本", "#/wrong", h.indexOf("/wrong") === 0);
    item("✎", "模拟卷", "#/exams", h.indexOf("/exam") === 0);
    item("▤", "学习统计", "#/stats", h.indexOf("/stats") === 0);

    var ARC = [
      ["⏱", "冲刺手册", "#/sprint", h.indexOf("/sprint") === 0],
      ["🎯", "期中复习", "#/review", h === "/review" || h.indexOf("/review/") === 0],
      ["📝", "错题精讲", "#/mistakes", h.indexOf("/mistakes") === 0],
      ["☑", "多选模拟卷", "#/multi", h.indexOf("/multi") === 0]
    ];
    var arc = el("div", "grp arc");
    if (OPEN.__arc === undefined) OPEN.__arc = !ARC.some(function (a) { return a[3]; });
    if (OPEN.__arc) arc.classList.add("closed");
    var arcTitle = el("div", "grp-title");
    arcTitle.innerHTML = '<span>📦 往期归档</span><span class="caret">▼</span>';
    var arcBody = el("div", "grp-body");
    ARC.forEach(function (a) {
      var d = el("div", "nav-item" + (a[3] ? " active" : ""));
      d.innerHTML = '<span class="ico">' + a[0] + "</span>" + a[1];
      d.onclick = function () { go(a[2]); };
      arcBody.appendChild(d);
    });
    arcTitle.onclick = function () { arc.classList.toggle("closed"); OPEN.__arc = arc.classList.contains("closed"); };
    arc.appendChild(arcTitle);
    arc.appendChild(arcBody);
    nav.appendChild(arc);

    CHS.forEach(function (ch, i) {
      var grp = el("div", "grp");
      var st = 0, tot = (ch.sections || []).length;
      (ch.sections || []).forEach(function (s) { if (secStat(s.id).mastered) st++; });
      var title = el("div", "grp-title");
      title.innerHTML = '<span>' + ch.title + '</span><span class="caret">▼</span>';
      var closed = OPEN[ch.id];
      if (closed === undefined) closed = activeCh ? (ch.id !== activeCh) : (i > 0 && st === 0);
      if (closed) grp.classList.add("closed");
      var body = el("div", "grp-body");
      (ch.sections || []).forEach(function (s) {
        var ss = secStat(s.id);
        var d = el("div", "sec-link" + (h === "/s/" + s.id ? " active" : ""));
        var dot = ss.mastered ? "done" : (ss.done ? "part" : "");
        d.innerHTML = '<span class="dot ' + dot + '"></span><span class="no">§' + s.id + "</span>" +
          '<span class="nm">' + s.title + "</span>";
        d.onclick = function () { go("#/s/" + s.id); };
        body.appendChild(d);
      });
      title.onclick = function () {
        grp.classList.toggle("closed");
        OPEN[ch.id] = grp.classList.contains("closed");
      };
      grp.appendChild(title);
      grp.appendChild(body);
      nav.appendChild(grp);
    });
  }

  function setCrumb(html) { $("#crumb").innerHTML = html; }

  /* ---------------- 总览 ---------------- */
  function viewHome() {
    setCrumb("<b>总览</b>");
    var o = overall();
    var goalStr = HS.plan && HS.plan.weeks && HS.plan.weeks.length ? HS.plan.weeks[HS.plan.weeks.length - 1].end : (HS.plan && HS.plan.examStart);
    var exam = goalStr ? new Date(goalStr + "T09:00:00") : null;
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var left = exam ? daysBetween(today, new Date(exam.getFullYear(), exam.getMonth(), exam.getDate())) : null;

    var w = el("div");
    w.innerHTML =
      '<div class="hero">' +
        '<div class="hero-kicker">DATA STRUCTURES &amp; ALGORITHMS · INTERACTIVE</div>' +
        '<h2>数据结构与算法 · L01–L18 <span>互动学习站</span></h2>' +
        '<div class="h-sub">导论 / 复杂度 / 列表 / 字符串 / 排序 / 查找 / 双指针 / 栈 / 队列 / 字典 / 链表 / 递归 / 滑动窗口 · 项目 Part 1–3 + Bonus</div>' +
        '<div class="hero-chips">' +
          '<span><b>' + ORDER.length + '</b> 节精讲</span>' +
          '<span><b>' + TOTAL_PROB + '</b> 道练习</span>' +
          '<span><b>' + (HS.exams || []).length + '</b> 套模拟卷</span>' +
          '<span><b>' + NB + '</b> 道易错动作营</span>' +
          '<span>离线可用 · 进度自动保存</span>' +
        '</div>' +
      "</div>";

    var stats = el("div", "grid g4");
    stats.innerHTML =
      '<div class="stat"><div class="k">距目标日</div><div class="v">' + (left != null ? left : "—") + ' <small>天</small></div></div>' +
      '<div class="stat"><div class="k">已掌握小节</div><div class="v">' + o.mastered + ' <small>/ ' + o.totalSec + '</small></div></div>' +
      '<div class="stat"><div class="k">累计答题</div><div class="v">' + o.done + ' <small>/ ' + o.totalProb + '</small></div></div>' +
      '<div class="stat"><div class="k">正确率</div><div class="v">' + (o.done ? Math.round(o.ok / o.done * 100) : 0) + ' <small>%</small></div></div>';
    w.appendChild(stats);

    var prog = el("div", "card");
    prog.style.marginTop = "18px";
    var pr = o.totalProb ? Math.round(o.done / o.totalProb * 100) : 0;
    prog.innerHTML = '<h3 style="margin-top:0">总体进度</h3>' +
      '<div class="bar"><i style="width:' + pr + '%"></i></div>' +
      '<div class="h-sub" style="margin:8px 0 0">完成 ' + o.done + ' / ' + o.totalProb + ' 题 · ' + pr + '%</div>';
    w.appendChild(prog);

    // 今日
    var t = todayInfo();
    var todayCard = el("div", "card");
    todayCard.style.marginTop = "18px";
    var th = '<h3 style="margin-top:0">今天 · ' + (today.getMonth() + 1) + " 月 " + today.getDate() + " 日 · 周" + "日一二三四五六".charAt(today.getDay()) + "</h3>";
    if (t && t.day) {
      th += '<div style="font-size:15px">' + t.day.t + "</div>";
      if (t.day.sec && t.day.sec.length) {
        th += '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">';
        t.day.sec.forEach(function (sid) {
          var s = SEC[sid];
          th += '<button class="btn sm" onclick="location.hash=\'#/s/' + sid + '\'">§' + sid + " " + (s ? s.s.title : "") + "</button>";
        });
        th += "</div>";
      }
      th += '<div class="h-sub" style="margin:14px 0 0">本周：' + t.week.title + ' · ' + t.week.range + "</div>";
    } else {
      th += '<div class="h-sub">' + (HS.plan && HS.plan.weeks && HS.plan.weeks[0] && new Date(HS.plan.weeks[0].start + "T00:00:00") > today ? "计划从 " + HS.plan.weeks[0].start.slice(5).replace("-", "/") + " 开始，今天先看「6 周计划」把材料备好。" : "不在计划周内 —— 打开「6 周计划」看全表。") + "</div>";
    }
    todayCard.innerHTML = th;
    w.appendChild(todayCard);

    // W11 重建入口
    if (UNITS.length) {
      var bo = bootOverall();
      var nextU = UNITS.filter(function (u) { return !unitStat(u.id).mastered; })[0] || UNITS[0];
      var bc = el("div", "card");
      bc.style.marginTop = "18px";
      bc.innerHTML = '<h3 style="margin-top:0">易错动作营 · ' + UNITS.length + ' 个动作</h3>' +
        '<div style="font-size:15px">已完成 ' + bo.done + " / " + bo.total + " 题 · 正确率 " +
        (bo.done ? Math.round(bo.ok / bo.done * 100) : 0) + '%</div>' +
        '<div class="h-sub" style="margin:8px 0 12px">下一步：第 ' + nextU.no + " 式 · " + nextU.name + "</div>";
      var b1 = el("button", "btn primary", "开始第 " + nextU.no + " 式 →");
      b1.onclick = function () { go("#/boot/" + nextU.id); };
      bc.appendChild(b1);
      var b2 = el("button", "btn", "看全部 " + UNITS.length + " 式");
      b2.style.marginLeft = "8px";
      b2.onclick = function () { go("#/boot"); };
      bc.appendChild(b2);
      w.appendChild(bc);
    }

    // 继续上次
    if (ST.last && SEC[ST.last]) {
      var c = el("div", "card");
      c.style.marginTop = "18px";
      c.innerHTML = '<h3 style="margin-top:0">继续上次</h3><div style="font-size:15px">§' + ST.last + " " + SEC[ST.last].s.title + "</div>" +
        '<div style="margin-top:12px"><button class="btn primary" onclick="location.hash=\'#/s/' + ST.last + '\'">接着学 →</button></div>';
      w.appendChild(c);
    }

    var note = el("div", "footnote");
    note.innerHTML = "内容覆盖：L01 导论 · L02 复杂度 · L03 列表 · L04 字符串 · L05 选择与冒泡 · L06 插入与比较 · L07 查找 · L08 双指针 · L10 栈 · L11 队列 · L12 字典与集合 · L13 链表 · L14 改链作业 · L15 递归 · L16 递归进阶 · L17 MCQ2 复习 · L18 滑动窗口 · 项目知识点 Part 1–3 + Bonus（共 " + ORDER.length + " 节 / " + TOTAL_PROB + " 题，另加易错动作营 " + NB + " 题与 " + (HS.exams || []).length + " 套模拟卷）。<br>" +
      "公式渲染与数据全部本地运行，断网可用。学习记录存在浏览器 localStorage，换浏览器不会同步。";
    w.appendChild(note);
    view.appendChild(w);
  }

  function todayInfo() {
    if (!HS.plan || !HS.plan.weeks) return null;
    var now = new Date(); now.setHours(0, 0, 0, 0);
    for (var i = 0; i < HS.plan.weeks.length; i++) {
      var wk = HS.plan.weeks[i];
      var s = new Date(wk.start + "T00:00:00"), e = new Date(wk.end + "T00:00:00");
      if (now >= s && now <= e) {
        var idx = daysBetween(s, now);
        var day = (wk.days || [])[idx];
        if (typeof day === "string") day = { t: day, sec: [] };
        return { week: wk, day: day, idx: idx };
      }
    }
    return null;
  }

  /* ---------------- 计划 ---------------- */
  function viewPlan() {
    setCrumb("<b>6 周计划</b>");
    var PL = HS.plan || { weeks: [] };
    var w = el("div");
    var __ws = HS.plan.weeks, __n = __ws.length, __f = __ws[0].start.slice(5).replace("-", "/"), __l = __ws[__n-1].end.slice(5).replace("-", "/");
    w.innerHTML = '<h2>' + __n + ' 周冲刺安排</h2><div class="h-sub">W1–W' + __n + '（' + __f + ' → ' + __l + '），每天 1–2 个动作。' +
      "每周先看「本周目标」，再按天推进；周末跑验收。</div>";
    var today = new Date(); today.setHours(0, 0, 0, 0);
    (PL.weeks || []).forEach(function (wk) {
      var s = new Date(wk.start + "T00:00:00"), e = new Date(wk.end + "T00:00:00");
      var now = today >= s && today <= e;
      var box = el("div", "wk" + (now ? " now" : ""));
      var hd = el("div", "hd");
      hd.innerHTML = '<span class="wkid">' + wk.id + '</span><span class="t">' + wk.title + '</span><span class="r">' +
        (wk.start.slice(5).replace("-", "/") + " – " + wk.end.slice(5).replace("-", "/")) + "</span>";
      var bd = el("div", "bd");
      if (wk.goal) bd.appendChild(el("div", "chk", "<b>本周目标：</b>" + wk.goal));
      (wk.days || []).forEach(function (d, i) {
        var dd = typeof d === "string" ? { t: d, sec: [] } : d;
        var row = el("div", "day" + (now && i === daysBetween(s, today) ? " today" : ""));
        var chips = "";
        (dd.sec || []).forEach(function (sid) {
          if (!SEC[sid]) return;
          chips += '<button class="btn sm" style="padding:1px 8px;font-size:12px;margin-left:6px" onclick="location.hash=\'#/s/' + sid + '\'">§' + sid + "</button>";
        });
        row.innerHTML = '<div class="d">周' + "一二三四五六日".charAt(i) + "</div><div class=\"x\">" + dd.t + chips + "</div>";
        bd.appendChild(row);
      });
      if (wk.check) bd.appendChild(el("div", "chk", "<b>周末验收：</b>" + wk.check));
      hd.onclick = function () { box.classList.toggle("closed"); };
      box.appendChild(hd); box.appendChild(bd);
      w.appendChild(box);
    });
    math(w);
    view.appendChild(w);
  }

  /* ---------------- 小节页 ---------------- */
  function viewSection(sid) {
    var rec = SEC[sid];
    if (!rec) { view.innerHTML = '<div class="empty">没有这一节（' + sid + "）</div>"; return; }
    var s = rec.s;
    setCrumb('<a href="#/home">总览</a> / ' + rec.chTitle + " / <b>§" + sid + " " + s.title + "</b>");
    ST.last = sid; save();

    var head = el("div");
    head.innerHTML = '<div style="font-size:12.5px;color:var(--ink3);font-weight:700;letter-spacing:1px">' +
      rec.chTitle + '</div><h2 style="margin:6px 0 4px">§' + sid + " " + s.title + "</h2>";
    view.appendChild(head);
    if (s.goal) view.appendChild(el("div", "goal", "<b>本节目标：</b>" + s.goal));

    var brief = el("div", "card brief");
    brief.innerHTML = s.brief || "";
    view.appendChild(brief);

    if (s.points && s.points.length) {
      var pc = el("div", "card");
      pc.style.marginTop = "16px";
      var ul = '<h3 style="margin-top:0">要点清单</h3><ol class="pts">';
      s.points.forEach(function (p) { ul += "<li>" + p + "</li>"; });
      ul += "</ol>";
      pc.innerHTML = ul;
      view.appendChild(pc);
    }

    if (s.examples && s.examples.length) {
      var ec = el("div", "card");
      ec.style.marginTop = "16px";
      ec.innerHTML = '<h3 style="margin-top:0">典型例题（先自己做，再展开）</h3>';
      s.examples.forEach(function (ex, i) {
        var d = el("div", "example");
        d.innerHTML = '<div class="q"><b>例 ' + (i + 1) + '</b>　' + ex.q + "</div>" +
          '<div class="toggle">展开解答 ▾</div><div class="a">' + ex.a + "</div>";
        d.querySelector(".toggle").onclick = function () {
          d.classList.toggle("open");
          this.textContent = d.classList.contains("open") ? "收起解答 ▴" : "展开解答 ▾";
          math(d);
        };
        ec.appendChild(d);
      });
      view.appendChild(ec);
    }

    // 练习
    var pc2 = el("div");
    pc2.style.marginTop = "20px";
    var st0 = secStat(sid);
    pc2.innerHTML = '<div class="row" style="align-items:center">' +
      '<h2 style="flex:1;margin:0">练习　<span style="font-size:13px;color:var(--ink3);font-weight:400">' +
      st0.ok + " / " + st0.total + ' 已答对</span></h2>' +
      '<button class="btn sm" id="btn-reset">清空本节记录</button></div>';
    view.appendChild(pc2);
    (s.problems || []).forEach(function (p, i) { view.appendChild(probCard(sid, p, i)); });
    pc2.querySelector("#btn-reset").onclick = function () {
      (s.problems || []).forEach(function (p) { delete ST.answers[p.id]; unmarkWrong(p.id); });
      save(); toast("本节记录已清空"); route();
    };

    // 底部导航
    var idx = ORDER.indexOf(sid);
    var navRow = el("div");
    navRow.style.cssText = "margin-top:26px;display:flex;gap:10px;align-items:center";
    var prev = ORDER[idx - 1], next = ORDER[idx + 1];
    navRow.innerHTML = (prev ? '<button class="btn" onclick="location.hash=\'#/s/' + prev + '\'">← §' + prev + " " + SEC[prev].s.title + "</button>" : "<span></span>") +
      '<div style="flex:1"></div>' +
      '<button class="btn ' + (st0.mastered ? "" : "primary") + '" id="btn-master">' + (st0.mastered ? "✓ 已标记掌握" : "标记本节已掌握") + "</button>" +
      (next ? " " : "");
    view.appendChild(navRow);
    if (next) {
      var nb = el("button", "btn");
      nb.textContent = "§" + next + " " + SEC[next].s.title + " →";
      nb.onclick = function () { go("#/s/" + next); };
      navRow.appendChild(nb);
    }
    navRow.querySelector("#btn-master").onclick = function () {
      ST.mastered[sid] = !ST.mastered[sid];
      save(); renderNav(); toast(ST.mastered[sid] ? "已标记掌握" : "已取消掌握");
      this.className = "btn " + (ST.mastered[sid] ? "" : "primary");
      this.textContent = ST.mastered[sid] ? "✓ 已标记掌握" : "标记本节已掌握";
    };
    math(view);
  }

  function probCard(sid, p, i) {
    var prev = ansOf(p.id);
    var card = el("div", "prob");
    var lv = p.level || 1;
    card.innerHTML = '<div class="head"><span class="num">' + (i + 1) + '.</span>' +
      '<span class="tag lv' + lv + '">' + ({ 1: "基础", 2: "中档", 3: "拔高" }[lv] || "基础") + '</span>' +
      '<span style="flex:1"></span></div><div class="q">' + p.q + "</div>";
    var bar = el("div", "ansbar");
    var verdict = el("div", "verdict");
    var hint = el("div", "hintbox", "提示：" + (p.hint || ""));
    var sol = el("div", "sol", '<div class="lbl">解析</div>' + (p.sol || ""));

    function finish(ok) {
      var rec = ST.answers[p.id] || { n: 0 };
      rec.ok = ok; rec.n = (rec.n || 0) + 1; rec.ts = Date.now();
      ST.answers[p.id] = rec;
      if (ok) unmarkWrong(p.id); else markWrong(p.id);
      save();
      verdict.className = "verdict " + (ok ? "right" : "wrong");
      verdict.textContent = ok ? "✓ 正确" : "✗ 不对，看解析重新做一遍";
      sol.classList.add("show"); math(sol);
      renderNav();
    }

    if (p.type === "mcq") {
      card.appendChild(bar);
      var opts = el("div");
      (p.options || []).forEach(function (o, k) {
        var b = el("button", "opt", '<span class="lab">' + "ABCD".charAt(k) + "</span>" + o);
        b.dataset.k = k;
        if (prev && prev.ok && k === p.answerIndex) b.classList.add("right");
        b.onclick = function () {
          Array.prototype.forEach.call(opts.children, function (c) { c.classList.remove("sel"); });
          b.classList.add("sel");
          var ok = judge(p, k);
          Array.prototype.forEach.call(opts.children, function (c) {
            if (c.dataset.k == p.answerIndex) c.classList.add("right");
            else if (c === b && !ok) c.classList.add("wrong");
          });
          finish(ok);
          math(card);
        };
        opts.appendChild(b);
      });
      card.appendChild(opts);
    } else {
      var inp = el("input");
      inp.type = "text";
      inp.placeholder = p.type === "num" ? "填数值，如 1/2 或 0.5" : "填答案";
      if (prev) inp.value = prev.given == null ? "" : prev.given;
      var btn = el("button", "btn primary", "提交");
      var hbtn = el("button", "btn ghost", "看提示");
      btn.onclick = function () {
        var ok = judge(p, inp.value);
        var rec = ST.answers[p.id] || {};
        rec.given = inp.value;
        ST.answers[p.id] = rec;
        finish(ok);
      };
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") btn.click(); });
      hbtn.onclick = function () { hint.classList.toggle("show"); };
      bar.appendChild(inp); bar.appendChild(btn); bar.appendChild(hbtn);
      card.appendChild(bar);
      if (prev && prev.ok) {
        var done = el("div", "verdict right", "✓ 上次已做对，可以再做一遍巩固");
        card.appendChild(done);
      }
    }
    card.appendChild(verdict);
    card.appendChild(hint);
    card.appendChild(sol);
    if (prev && prev.ok) { sol.classList.add("show"); }
    return card;
  }

  /* ---------------- W11 重建训练营 ---------------- */
  function unitStat(uid) {
    var u = UNIT[uid], ps = (u && u.problems) || [], ok = 0, done = 0;
    ps.forEach(function (q) { var a = ansOf(q.id); if (a) { done++; if (a.ok) ok++; } });
    return { total: ps.length, done: done, ok: ok, mastered: !!ST.mastered[uid] };
  }
  function bootOverall() {
    var done = 0, ok = 0, total = 0, mast = 0;
    UNITS.forEach(function (u) {
      var s2 = unitStat(u.id);
      done += s2.done; ok += s2.ok; total += s2.total; if (s2.mastered) mast++;
    });
    return { done: done, ok: ok, total: total, mastered: mast };
  }

  function viewBootList() {
    setCrumb("<b>易错动作营</b>");
    var w = el("div");
    var b = bootOverall();
    w.innerHTML = "<h2>" + (BOOT ? BOOT.title : "训练营") + "</h2><div class=\"h-sub\">" +
      (BOOT ? BOOT.subtitle : "") + "</div>";

    var top = el("div", "grid g3");
    var pr = b.total ? Math.round(b.done / b.total * 100) : 0;
    top.innerHTML =
      '<div class="stat"><div class="k">完成题数</div><div class="v">' + b.done + " <small>/ " + b.total + "</small></div></div>" +
      '<div class="stat"><div class="k">正确率</div><div class="v">' + (b.done ? Math.round(b.ok / b.done * 100) : 0) + " <small>%</small></div></div>" +
      '<div class="stat"><div class="k">已过动作</div><div class="v">' + b.mastered + " <small>/ " + UNITS.length + "</small></div></div>";
    w.appendChild(top);

    var bar = el("div", "card");
    bar.style.marginTop = "14px";
    bar.innerHTML = '<div class="h-sub" style="margin:0 0 6px">总进度 ' + pr + "%</div><div class=\"bar\"><i style=\"width:" + pr + '%"></i></div>';
    w.appendChild(bar);

    UNITS.forEach(function (u) {
      var st = unitStat(u.id);
      var rate = st.done ? Math.round(st.ok / st.done * 100) : null;
      var c = el("div", "card");
      c.style.marginTop = "12px";
      c.innerHTML =
        '<div class="row" style="align-items:flex-start;gap:12px">' +
        '<div style="flex:1"><div style="font-size:12px;color:var(--ink3);letter-spacing:1px">第 ' + u.no + " 式</div>" +
        '<div style="font-size:16px;font-weight:700;margin:2px 0 4px">' + u.name + "</div>" +
        '<div class="h-sub" style="margin:0">识别：' + u.trigger + "</div></div>" +
        '<div style="text-align:right;min-width:96px"><div class="pill">' + st.ok + " / " + st.total +
        (rate == null ? "" : " · " + rate + "%") + "</div></div></div>";
      var btn = el("button", "btn " + (st.done ? "" : "primary"), st.done ? "继续 →" : "开始 →");
      btn.style.marginTop = "10px";
      btn.onclick = function () { go("#/boot/" + u.id); };
      c.appendChild(btn);
      w.appendChild(c);
    });
    view.appendChild(w);
    math(view);
  }

  function viewBootUnit(uid) {
    var u = UNIT[uid];
    if (!u) { view.innerHTML = '<div class="empty">没有这一式</div>'; return; }
    setCrumb('<a href="#/boot">易错动作营</a> / <b>第 ' + u.no + " 式 · " + u.name + "</b>");
    math(document.getElementById("crumb"));
    var st0 = unitStat(uid);
    var w = el("div");
    w.innerHTML = '<div style="font-size:12.5px;color:var(--ink3);font-weight:700;letter-spacing:1px">第 ' + u.no +
      ' 式</div><h2 style="margin:6px 0 4px">' + u.name + "</h2>";
    view.appendChild(w);
    view.appendChild(el("div", "goal", "<b>什么时候用这一式：</b>" + u.trigger));

    if (u.why) {
      var wc = el("div", "card whycard");
      wc.innerHTML = '<h3 style="margin-top:0">为什么是这样（机制）</h3><div class="brief"><p>' + u.why + "</p></div>";
      view.appendChild(wc);
    }

    var sc = el("div", "card");
    sc.innerHTML = '<h3 style="margin-top:0">讲解 · 动作清单（照着做，不要跳步）</h3><ol class="pts">' +
      (u.steps || []).map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>";
    view.appendChild(sc);

    if (u.formula && u.formula.length) {
      var fc = el("div", "fm");
      var fh = '<h3>速记卡 · 看到什么 → 写什么</h3>';
      u.formula.forEach(function (r) {
        fh += '<div class="fm-row"><div class="fm-q">' + r.q + '</div><div class="fm-a">' + r.a + "</div></div>";
      });
      if (u.check) fh += '<div class="fm-check"><b>自检一句：</b>' + u.check + "</div>";
      fc.innerHTML = fh;
      view.appendChild(fc);
    }

    if (u.example) {
      var ec = el("div", "card");
      ec.style.marginTop = "14px";
      ec.innerHTML = '<h3 style="margin-top:0">例题（先自己算，再展开）</h3>';
      var d = el("div", "example");
      d.innerHTML = '<div class="q">' + u.example.q + '</div><div class="toggle">展开分步解答 ▾</div><div class="a">' + u.example.a + "</div>";
      d.querySelector(".toggle").onclick = function () {
        d.classList.toggle("open");
        this.textContent = d.classList.contains("open") ? "收起解答 ▴" : "展开分步解答 ▾";
        math(d);
      };
      ec.appendChild(d);
      view.appendChild(ec);
    }
    if (u.trap) {
      var tc = el("div", "card");
      tc.style.marginTop = "14px";
      tc.innerHTML = '<div class="brief"><div class="warn"><b>常见错法</b>　' + u.trap + "</div></div>";
      view.appendChild(tc);
    }

    var ph = el("div");
    ph.style.marginTop = "20px";
    ph.innerHTML = '<div class="row" style="align-items:center"><h2 style="flex:1;margin:0">限时练习　' +
      '<span style="font-size:13px;color:var(--ink3);font-weight:400">' + st0.ok + " / " + st0.total +
      ' 已答对</span></h2><button class="btn sm" id="btn-boot-reset">清空本式记录</button></div>';
    view.appendChild(ph);
    (u.problems || []).forEach(function (p, i) { view.appendChild(probCard(uid, p, i)); });
    ph.querySelector("#btn-boot-reset").onclick = function () {
      (u.problems || []).forEach(function (p) { delete ST.answers[p.id]; unmarkWrong(p.id); });
      save(); toast("本式记录已清空"); route();
    };

    var idx = UNITS.indexOf(u);
    var nav = el("div");
    nav.style.cssText = "margin-top:24px;display:flex;gap:10px;align-items:center";
    var prev = UNITS[idx - 1], next = UNITS[idx + 1];
    if (prev) {
      var pb = el("button", "btn", "← 第 " + prev.no + " 式 " + prev.name);
      pb.onclick = function () { go("#/boot/" + prev.id); };
      nav.appendChild(pb);
    }
    var sp = el("div"); sp.style.flex = "1";
    nav.appendChild(sp);
    var mb = el("button", "btn " + (st0.mastered ? "" : "primary"), st0.mastered ? "✓ 已过这一式" : "标记这一式已过");
    mb.onclick = function () {
      ST.mastered[uid] = !ST.mastered[uid]; save(); renderNav();
      toast(ST.mastered[uid] ? "已过这一式" : "已取消");
      this.className = "btn " + (ST.mastered[uid] ? "" : "primary");
      this.textContent = ST.mastered[uid] ? "✓ 已过这一式" : "标记这一式已过";
    };
    nav.appendChild(mb);
    if (next) {
      var nb = el("button", "btn", "第 " + next.no + " 式 " + next.name + " →");
      nb.onclick = function () { go("#/boot/" + next.id); };
      nav.appendChild(nb);
    }
    view.appendChild(nav);
    math(view);
  }

  /* ---------------- 公式速查 ---------------- */

  /* ---------------- 讲义 ---------------- */
  function lectChapters() {
    return [HS.lect1, HS.lect2, HS.lect3, HS.lect4, HS.lect5, HS.lect6, HS.lect7, HS.lect8, HS.lect9, HS.lect10, HS.lect11, HS.lect12, HS.lect13].filter(Boolean);
  }

  function viewLectList() {
    setCrumb("<b>讲义</b>");
    var head = el("div");
    head.innerHTML = '<div style="font-size:12.5px;color:var(--ink3);font-weight:700;letter-spacing:1px">教材正文级讲解</div>' +
      '<h2 style="margin:6px 0 4px">讲义 · 每节都从零讲到会做</h2>';
    view.appendChild(head);
    view.appendChild(el("div", "goal", "每节顺序：直觉 → 定义定理 → 操作步骤 → 两道例题 → 易错与自检。没听过课也能看懂；看完点「去做本节练习」。"));
    var chs = lectChapters();
    if (!chs.length) {
      view.appendChild(el("div", "card", '<div class="empty">讲义正在生成，稍后刷新页面。</div>'));
      return;
    }
    chs.forEach(function (ch) {
      var c = el("div", "card");
      c.style.marginTop = "16px";
      var h = '<h3 style="margin-top:0">' + ch.title + '（' + (ch.sections || []).length + ' 节）</h3><ul class="lect-toc">';
      (ch.sections || []).forEach(function (s) {
        h += '<li><a href="#/lect/' + ch.id + "/" + encodeURIComponent(s.id) + '"><b>' + s.num +
          "</b>　" + s.title + "</a></li>";
      });
      h += "</ul>";
      c.innerHTML = h;
      view.appendChild(c);
    });
  }

  function viewLect(cid, sid) {
    var ch = null;
    lectChapters().forEach(function (c) { if (c.id === cid) ch = c; });
    if (!ch) { view.innerHTML = '<div class="empty">没有这一章（' + cid + "）</div>"; return; }
    var idx = -1, secs = ch.sections || [];
    secs.forEach(function (s, i) { if (s.id === sid) idx = i; });
    if (idx < 0) { view.innerHTML = '<div class="empty">没有这一节（' + sid + "）</div>"; return; }
    var s = secs[idx];
    setCrumb('<a href="#/lect">讲义</a> / ' + ch.title + " / <b>" + s.num + " " + s.title + "</b>");

    var head = el("div");
    head.innerHTML = '<div style="font-size:12.5px;color:var(--ink3);font-weight:700;letter-spacing:1px">' +
      ch.title + '</div><h2 style="margin:6px 0 4px">' + s.num + " " + s.title + "</h2>";
    view.appendChild(head);
    if (s.oneLine) view.appendChild(el("div", "goal", s.oneLine));

    var body = el("div", "card brief lect-body");
    body.innerHTML = s.body || "";
    view.appendChild(body);

    if (s.selfcheck && s.selfcheck.length) {
      var sc = el("div", "card");
      sc.style.marginTop = "16px";
      var h = '<h3 style="margin-top:0">自检 · 能不看讲义答出来，才算看过</h3><ol class="pts">';
      s.selfcheck.forEach(function (q, qi) {
        var a = (s.answers && s.answers[qi]) ? s.answers[qi] : "";
        h += "<li>" + q + (a ? '<details class="sca"><summary>展开答案</summary><div class="sca-body">' + a + "</div></details>" : "") + "</li>";
      });
      sc.innerHTML = h + "</ol>";
      view.appendChild(sc);
    }

    var nav = el("div", "row");
    nav.style.marginTop = "18px";
    nav.style.alignItems = "center";
    if (idx > 0) {
      var b0 = el("button", "btn", "← " + secs[idx - 1].num);
      b0.onclick = function () { go("#/lect/" + ch.id + "/" + encodeURIComponent(secs[idx - 1].id)); };
      nav.appendChild(b0);
    }
    var b1 = el("button", "btn primary", "去做本节练习 →");
    b1.onclick = function () { go("#/s/" + s.id); };
    nav.appendChild(b1);
    if (idx < secs.length - 1) {
      var b2 = el("button", "btn", secs[idx + 1].num + " →");
      b2.onclick = function () { go("#/lect/" + ch.id + "/" + encodeURIComponent(secs[idx + 1].id)); };
      nav.appendChild(b2);
    }
    view.appendChild(nav);
    math(view);
  }

  /* ---------------- 期中复习 ---------------- */
  function viewReview() {
    var R = HS.review || {};
    setCrumb("<b>期中复习 · MCQ1</b>");
    var w = el("div");
    w.innerHTML = '<div style="font-size:12.5px;color:var(--ink3);font-weight:700;letter-spacing:1px">MCQ1 · 33 题 / 45 分钟 / 纸笔</div>' +
      '<h2 style="margin:6px 0 4px">' + (R.title || "期中复习") + '</h2>' +
      '<div class="h-sub">' + (R.subtitle || "") + '</div>';
    view.appendChild(w);

    if ((R.paper || []).length) {
      var c0 = el("div", "card");
      c0.style.marginTop = "14px";
      c0.innerHTML = '<h3 style="margin-top:0">试卷长什么样</h3><table class="tbl"><tbody>' +
        R.paper.map(function (r) { return '<tr><td style="width:90px"><b>' + r[0] + '</b></td><td>' + r[1] + '</td></tr>'; }).join("") +
        "</tbody></table>";
      view.appendChild(c0);
    }

    if ((R.types || []).length) {
      var c1 = el("div", "card");
      c1.innerHTML = '<h3 style="margin-top:0">三类题怎么答</h3><table class="tbl"><tbody>' +
        R.types.map(function (t) {
          return '<tr><td style="width:110px"><b>' + t.k + '</b></td><td>' + t.what + '<br><span class="h-sub">做法：' + t.how + "</span></td></tr>";
        }).join("") + "</tbody></table>";
      view.appendChild(c1);
    }

    var lessons = R.lessons || [];
    if (!lessons.length) { view.appendChild(el("div", "card", '<div class="empty">复习卡片未加载</div>')); return; }
    var g = el("div", "grid g2");
    g.style.marginTop = "6px";
    lessons.forEach(function (L) {
      var c = el("div", "card");
      var h = '<div style="font-size:12.5px;color:var(--ink3);font-weight:700">' + L.tag + '</div>' +
        '<h3 style="margin:5px 0 8px">' + L.title + '</h3>' +
        '<ul class="pts" style="margin:0 0 10px">' + (L.points || []).map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>";
      if (L.exam) h += '<div class="h-sub" style="margin-bottom:8px">考法：' + L.exam + "</div>";
      if (L.traps) h += '<div class="warn" style="margin:0">易错：' + L.traps + "</div>";
      c.innerHTML = h;
      g.appendChild(c);
    });
    view.appendChild(g);

    var c2 = el("div", "card");
    c2.style.marginTop = "18px";
    c2.innerHTML = '<h3 style="margin-top:0">下一步：做一遍全真模拟</h3>' +
      '<div class="h-sub" style="margin-bottom:10px">F 卷 33 题、45 分钟，按正式卷口径计分（对一题 3 分 + 1 分白送）。做完自动判分，错的进错题清单。</div>' +
      '<div class="row" style="align-items:center">' +
      '<button class="btn primary" id="btn-mock">开始 F 卷 · 33 题 →</button></div>' +
      '<div class="h-sub" id="wrong-hint" style="margin-top:10px"></div>';
    view.appendChild(c2);
    view.querySelector("#btn-mock").onclick = function () { go("#/exam/" + (R.mockExamId || "F")); };
    var fw = (ST.exams["F"] || {}).wrong || [];
    if (fw.length) {
      var h = view.querySelector("#wrong-hint");
      h.innerHTML = 'F 卷还有 <b>' + fw.length + '</b> 道错题没消掉：<a href="#/exam/F/wrong">只做错题 →</a>';
    }

    if ((R.schedule || []).length) {
      var c3 = el("div", "card");
      c3.style.marginTop = "18px";
      c3.innerHTML = '<h3 style="margin-top:0">考前 3 天</h3><table class="tbl"><tbody>' +
        R.schedule.map(function (d) { return '<tr><td style="width:110px"><b>' + d.d + '</b></td><td>' + d.t + '</td></tr>'; }).join("") +
        "</tbody></table>";
      view.appendChild(c3);
    }
    math(view);
  }

  /* ---------------- MCQ2 复习 ---------------- */
  function viewReview2() {
    var R = HS.review2 || {};
    setCrumb("<b>MCQ2 复习 · L10–L16</b>");
    var w = el("div");
    w.innerHTML = '<div style="font-size:12.5px;color:var(--ink3);font-weight:700;letter-spacing:1px">MCQ2 · 33 题 / 45 分钟 / 纸笔</div>' +
      '<h2 style="margin:6px 0 4px">' + (R.title || "MCQ2 复习") + '</h2>' +
      '<div class="h-sub">' + (R.subtitle || "") + '</div>';
    view.appendChild(w);

    if ((R.paper || []).length) {
      var c0 = el("div", "card");
      c0.style.marginTop = "14px";
      c0.innerHTML = '<h3 style="margin-top:0">试卷长什么样</h3><table class="tbl"><tbody>' +
        R.paper.map(function (r) { return '<tr><td style="width:90px"><b>' + r[0] + '</b></td><td>' + r[1] + '</td></tr>'; }).join("") +
        "</tbody></table>";
      view.appendChild(c0);
    }

    var lessons = (R.lessons || []).concat(R.strategy ? [R.strategy] : []);
    if (!lessons.length) { view.appendChild(el("div", "card", '<div class="empty">复习卡片未加载</div>')); return; }
    var g = el("div", "grid g2");
    g.style.marginTop = "6px";
    lessons.forEach(function (L) {
      var c = el("div", "card");
      var h = '<div style="font-size:12.5px;color:var(--ink3);font-weight:700">' + L.tag + '</div>' +
        '<h3 style="margin:5px 0 8px">' + L.title + '</h3>' +
        '<ul class="pts" style="margin:0 0 10px">' + (L.points || []).map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>";
      if (L.exam) h += '<div class="h-sub" style="margin-bottom:8px">考法：' + L.exam + "</div>";
      if (L.traps) h += '<div class="warn" style="margin:0">易错：' + L.traps + "</div>";
      c.innerHTML = h;
      g.appendChild(c);
    });
    view.appendChild(g);

    var c2 = el("div", "card");
    c2.style.marginTop = "18px";
    c2.innerHTML = '<h3 style="margin-top:0">下一步：把错题本清一遍</h3>' +
      '<div class="h-sub" style="margin-bottom:10px">按卡片过完后面试做章节题；做错的题会自动进错题本，再回来把错题重做一遍。</div>' +
      '<div class="row" style="align-items:center">' +
      '<button class="btn primary" id="btn-q2">打开错题本 →</button>' +
      '<button class="btn" id="btn-q2b">查看模拟卷 →</button></div>';
    view.appendChild(c2);
    view.querySelector("#btn-q2").onclick = function () { go("#/wrong"); };
    view.querySelector("#btn-q2b").onclick = function () { go("#/exams"); };

    if ((R.schedule || []).length) {
      var c3 = el("div", "card");
      c3.style.marginTop = "18px";
      c3.innerHTML = '<h3 style="margin-top:0">考前 3 天</h3><table class="tbl"><tbody>' +
        R.schedule.map(function (d) { return '<tr><td style="width:110px"><b>' + d[0] + '</b></td><td>' + d[1] + '</td></tr>'; }).join("") +
        "</tbody></table>";
      view.appendChild(c3);
    }
    math(view);
  }

  function viewMistakes() {
    var M = HS.mistakes || {};
    setCrumb("<b>错题精讲</b>");
    var w = el("div");
    w.innerHTML = '<h2>' + (M.title || "错题精讲") + '</h2>' +
      '<div class="h-sub">' + (M.subtitle || "") + '</div>';
    view.appendChild(w);

    if (M.note) {
      var c0 = el("div", "card");
      c0.style.marginTop = "14px";
      c0.innerHTML = '<div class="h-sub" style="margin:0">' + M.note + '</div>';
      view.appendChild(c0);
    }

    (M.groups || []).forEach(function (g) {
      var c = el("div", "card");
      c.style.marginTop = "14px";
      var h = '<h3 style="margin-top:0">' + g.k + '</h3>' +
        '<div class="h-sub" style="margin-bottom:0">' + (g.why || "") + '</div>';
      (g.items || []).forEach(function (it) {
        h += '<div style="border-top:1px solid var(--line);margin-top:14px;padding-top:12px">' +
          '<div style="font-weight:700;margin-bottom:8px">第 ' + it.no + ' 题　<span class="h-sub" style="font-weight:400;margin:0">你选 ' + it.you + ' · 正确答案 ' + it.right + '</span></div>' +
          it.q + it.body +
          '<div style="border:1px solid #f6e0b8;border-left:3px solid #e0a83a;background:#fffaf0;border-radius:10px;padding:12px 15px;margin:10px 0 0">' + it.rule + '</div></div>';
      });
      c.innerHTML = h;
      view.appendChild(c);
    });

    if ((M.summary || []).length) {
      var c2 = el("div", "card");
      c2.style.marginTop = "18px";
      c2.innerHTML = '<h3 style="margin-top:0">小结：先补哪两块</h3><ul class="pts" style="margin:0">' +
        M.summary.map(function (p) { return "<li>" + p + "</li>"; }).join("") + '</ul>';
      view.appendChild(c2);
    }

    var c3 = el("div", "card");
    c3.style.marginTop = "14px";
    c3.innerHTML = '<div class="row" style="align-items:center;gap:12px;flex-wrap:wrap">' +
      '<b>练一遍多选版模拟卷</b><span class="h-sub" style="margin:0">33 题，勾选判分</span>' +
      '<button class="btn primary" id="go-multi">去做多选卷 →</button></div>';
    view.appendChild(c3);
    view.querySelector("#go-multi").onclick = function () { go("#/multi"); };
    math(view);
  }

  /* ---------------- 多选模拟卷 ---------------- */
  function viewMulti() {
    var M = HS.mockmulti || {};
    setCrumb("<b>多选模拟卷</b>");
    view.innerHTML = "";
    var w = el("div");
    w.innerHTML = '<h2>' + (M.title || "多选模拟卷") + '</h2>' +
      '<div class="h-sub">' + (M.subtitle || "") + '</div>';
    view.appendChild(w);

    var top = el("div", "card");
    top.style.marginTop = "14px";
    top.innerHTML = '<div class="row" style="align-items:center;gap:10px;flex-wrap:wrap">' +
      '<button class="btn primary" id="msq-submit">交卷并判分</button>' +
      '<button class="btn" id="msq-copy">导出答卷</button>' +
      '<button class="btn" id="msq-reset">重做</button>' +
      '<span class="h-sub" id="msq-progress" style="margin:0">已选 0 / ' + (M.questions || []).length + ' 题</span></div>' +
      '<div id="msq-result" class="h-sub" style="margin:10px 0 0">' + (M.note || "") + '</div>';
    view.appendChild(top);

    var list = el("div");
    (M.questions || []).forEach(function (q) {
      var c = el("div", "card msq");
      c.setAttribute("data-q", q.no);
      c.style.marginTop = "14px";
      var h = '<div class="msq-no">第 ' + q.no + ' 题</div>' + q.stem +
        '<div class="msq-opts">' + q.options.map(function (txt, i) {
          return '<label class="mopt" data-i="' + i + '"><input type="checkbox" value="' + i + '">' +
            '<span class="lab">' + "ABCD".charAt(i) + '</span><span class="txt">' + txt + '</span></label>';
        }).join("") + '</div><div class="msq-exp" style="display:none"></div>';
      c.innerHTML = h;
      list.appendChild(c);
    });
    view.appendChild(list);
    math(view);

    var mp = ST.multi.picks || {};
    Object.keys(mp).forEach(function (no) {
      var card = view.querySelector('.msq[data-q="' + no + '"]');
      if (!card) return;
      (mp[no] || []).forEach(function (i) {
        var box = card.querySelector('input[value="' + i + '"]');
        if (!box) return;
        box.checked = true;
        var lab = box.closest ? box.closest(".mopt") : null;
        if (lab) lab.classList.add("sel");
      });
    });

    var progress = view.querySelector("#msq-progress");
    function refreshCount() {
      var n = 0;
      view.querySelectorAll(".msq").forEach(function (card) {
        if (card.querySelector("input:checked")) n++;
      });
      progress.textContent = "已选 " + n + " / " + (M.questions || []).length + " 题";
    }
    refreshCount();
    list.addEventListener("change", function (e) {
      var lab = e.target.closest ? e.target.closest(".mopt") : null;
      if (lab) lab.classList.toggle("sel", e.target.checked);
      var card = e.target.closest ? e.target.closest(".msq") : null;
      if (card) {
        var no = card.getAttribute("data-q"), arr = [];
        card.querySelectorAll("input").forEach(function (b) { if (b.checked) arr.push(+b.value); });
        ST.multi.picks[no] = arr;
        save();
      }
      refreshCount();
    });
    view.querySelector("#msq-copy").onclick = function () {
      var ps = ST.multi.picks || {}, parts = [];
      (M.questions || []).forEach(function (q) {
        var arr = ps[q.no] || [];
        parts.push(q.no + "." + (arr.length ? arr.slice().sort().map(function (i) { return "ABCD".charAt(i); }).join("") : "-"));
      });
      showSheet(parts.join("  "));
    };
    view.querySelector("#msq-submit").onclick = function () {
      var right = 0, score = 1;
      (M.questions || []).forEach(function (q) {
        var card = view.querySelector('.msq[data-q="' + q.no + '"]');
        var sel = [];
        card.querySelectorAll("input").forEach(function (b) {
          if (b.checked) sel.push(+b.value);
          b.disabled = true;
        });
        var ok = sel.length === q.answers.length && q.answers.every(function (i) { return sel.indexOf(i) >= 0; });
        if (ok) { right++; score += 3; }
        card.classList.add(ok ? "q-ok" : "q-bad");
        card.querySelectorAll(".mopt").forEach(function (lab) {
          var i = +lab.getAttribute("data-i");
          if (q.answers.indexOf(i) >= 0) lab.classList.add("ok");
          else if (sel.indexOf(i) >= 0) lab.classList.add("bad");
        });
        var exp = card.querySelector(".msq-exp");
        exp.style.display = "block";
        exp.innerHTML = '<div class="h-sub" style="margin:0 0 6px">正确答案 <b>' +
          q.answers.map(function (i) { return "ABCD".charAt(i); }).join("") +
          '</b>　你选 ' + (sel.length ? sel.map(function (i) { return "ABCD".charAt(i); }).join("") : "（空）") + '</div>' + q.exp;
        math(exp);
      });
      var res = view.querySelector("#msq-result");
      res.innerHTML = '<b style="font-size:16px">' + right + ' / ' + (M.questions || []).length + ' 题全对 · 得分 ' + score + ' / 100</b>';
      res.style.color = score >= 60 ? "var(--green)" : "#c0392b";
      progress.textContent = "已交卷";
      ST.multi.submitted = { right: right, score: score, at: Date.now() };
      ST.attempts.push({ kind: "multi", id: "multi", name: M.title || "多选模拟卷", at: Date.now(), score: score, ok: right, total: (M.questions || []).length, answers: JSON.parse(JSON.stringify(ST.multi.picks)) });
      if (ST.attempts.length > 60) ST.attempts = ST.attempts.slice(-60);
      save();
      window.scrollTo(0, 0);
    };
    view.querySelector("#msq-reset").onclick = function () {
      ST.multi = { picks: {}, submitted: null };
      save();
      viewMulti();
    };
  }

  function viewFormulas() {
    setCrumb("<b>速查表</b>");
    var w = el("div");
    w.innerHTML = '<h2>速查表</h2><div class="h-sub">考前反复默写的表；点搜索框可过滤。</div>' +
      '<input class="fsearch" id="fq" placeholder="搜索：复杂度 / 列表代价 / 拼串 / 排序三兄弟 / 循环边界 / 查找 …">';
    var box = el("div", "card");
    box.id = "fbox";
    w.appendChild(box);
    view.appendChild(w);
    var groups = HS.formulas || [];
    function draw(q) {
      q = (q || "").trim();
      box.innerHTML = "";
      groups.forEach(function (g) {
        var items = g.items.filter(function (it) {
          return !q || (it.n + " " + it.tex).toLowerCase().indexOf(q.toLowerCase()) >= 0;
        });
        if (!items.length) return;
        var gd = el("div", "fgrp");
        gd.innerHTML = "<h3>" + g.g + "</h3>" + items.map(function (it) {
          return '<div class="fitem"><div class="n">' + it.n + '</div><div class="f">' + it.tex + "</div></div>";
        }).join("");
        box.appendChild(gd);
      });
      if (!box.children.length) box.innerHTML = '<div class="empty">没有匹配的公式</div>';
      math(box);
    }
    draw("");
    $("#fq").oninput = function () { draw(this.value); };
  }

  /* ---------------- 冲刺手册 ---------------- */
  function viewSprintDoc(sp, crumbText, fallbackTitle) {
    sp = sp || { title: fallbackTitle, sub: "", blocks: [] };
    setCrumb("<b>" + crumbText + "</b>");
    var w = el("div");
    w.innerHTML = '<h2>' + sp.title + '</h2><div class="h-sub">' + sp.sub + "</div>";
    (sp.blocks || []).forEach(function (b) {
      var c = el("div", "card");
      c.innerHTML = "<h3>" + b.title + "</h3>" + b.html;
      w.appendChild(c);
    });
    view.appendChild(w);
    math(view);
  }
  function viewSprint() { viewSprintDoc(HS.sprint, "冲刺手册", "考前冲刺手册"); }
  function viewSprint2() { viewSprintDoc(HS.sprint2, "MCQ2 冲刺", "MCQ2 Sprint Handbook"); }

  /* ---------------- 错题本 ---------------- */
  function viewWrong() {
    setCrumb("<b>错题本</b>");
    var w = el("div");
    var ids = ST.wrong.filter(function (id) { return probById(id); });
    w.innerHTML = '<h2>错题本</h2><div class="h-sub">答错自动入册，答对自动移除。共 ' + ids.length + " 题。</div>";
    if (!ids.length) w.innerHTML += '<div class="empty">还没有错题 —— 去练习里走一轮。</div>';
    ids.forEach(function (id) {
      var r = probById(id);
      var c = probCard(r.sid, r.p, r.i);
      w.appendChild(c);
    });
    if (ids.length) {
      var bx = el("button", "btn", "导出错题（JSON）");
      bx.onclick = downloadWrong;
      var b = el("button", "btn", "清空错题本");
      b.onclick = function () { ST.wrong = []; save(); toast("已清空"); route(); };
      w.appendChild(bx);
      w.appendChild(b);
    }
    view.appendChild(w);
    math(view);
  }
  function probById(id) {
    for (var b = 0; b < UNITS.length; b++) {
      var ps0 = UNITS[b].problems || [];
      for (var k0 = 0; k0 < ps0.length; k0++) if (ps0[k0].id === id) return { sid: UNITS[b].id, p: ps0[k0], i: k0 };
    }
    for (var i = 0; i < ORDER.length; i++) {
      var sid = ORDER[i], ps = SEC[sid].s.problems || [];
      for (var k = 0; k < ps.length; k++) if (ps[k].id === id) return { sid: sid, p: ps[k], i: k };
    }
    return null;
  }

  /* ---------------- 模拟卷 ---------------- */
  function examStatusHtml(ex) {
    var seen = ST.exams && ST.exams[ex.id];
    if (seen && seen.scores && seen.scores.length) {
      var best = Math.max.apply(null, seen.scores);
      return '<span class="badge done">✓ 已做</span><span class="badge-note">最高 ' + best + ' 分 · 做过 ' + seen.scores.length + ' 次</span>';
    }
    return '<span class="badge none">未做</span>';
  }

  function viewExams() {
    setCrumb("<b>模拟卷</b>");
    var w = el("div");
    w.innerHTML = '<h2>限时模拟卷</h2><div class="h-sub">做完再对答案；计时结束自动交卷。</div>' +
      '<div class="h-sub" style="margin-top:-6px">「✓ 已做」来自本机的交卷记录。</div>';
    var list = el("div", "grid g2");
    var lastGroup = "";
    (HS.exams || []).forEach(function (ex) {
      if (ex.group && ex.group !== lastGroup) {
        var gh = el("div", "exam-group");
        gh.textContent = ex.group;
        list.appendChild(gh);
        lastGroup = ex.group;
      } else if (!ex.group) {
        lastGroup = "";
      }
      var seen = ST.exams[ex.id];
      var best = 0;
      if (seen && seen.scores) best = Math.max.apply(null, seen.scores);
      var c = el("div", "card");
      c.innerHTML = '<div style="font-size:12.5px;color:var(--ink3)">' + ex.scope + "</div>" +
        '<h3 style="margin:6px 0 6px">' + ex.name + "</h3>" +
        '<div class="h-sub" style="margin-bottom:6px">' + ex.problems.length + " 题 · 限时 " + ex.minutes + " 分钟" + "</div>" +
        '<div class="exam-status">' + examStatusHtml(ex) + "</div>" +
        '<button class="btn primary">开始 →</button>';
      c.querySelector("button").onclick = function () { go("#/exam/" + ex.id); };
      list.appendChild(c);
    });
    if (!(HS.exams || []).length) list.innerHTML = '<div class="empty">模拟卷数据未加载</div>';
    w.appendChild(list);
    view.appendChild(w);
  }

  function viewExam(exid, onlyWrong) {
    var ex = (HS.exams || []).filter(function (e) { return e.id === exid; })[0];
    if (!ex) { view.innerHTML = '<div class="empty">没有这套卷子</div>'; return; }
    var rec = ST.exams[exid] = ST.exams[exid] || { scores: [], wrong: [] };
    if (!rec.wrong) rec.wrong = [];
    var all = ex.problems || [];
    var problems = onlyWrong ? all.filter(function (p) { return rec.wrong.indexOf(p.id) >= 0; }) : all;
    setCrumb('<a href="#/exams">模拟卷</a> / <b>' + (onlyWrong ? "只做错题 · " : "") + ex.name + "</b>");
    if (onlyWrong && !problems.length) {
      view.innerHTML = '<div class="card"><div class="empty">这套卷暂时没有错题记录。先完整做一遍，错题会自动收进来。</div>' +
        '<button class="btn primary" id="back">返回整卷</button></div>';
      view.querySelector("#back").onclick = function () { go("#/exam/" + exid); };
      return;
    }
    var w = el("div");
    var left = ex.minutes * 60;
    var started = false;
    w.innerHTML = '<h2>' + (onlyWrong ? "只做错题 · " : "") + ex.name + '</h2>' +
      '<div class="h-sub">' + ex.scope + " · " + problems.length + " 题" + (onlyWrong ? "（错题重做，不计入成绩）" : " · 限时 " + ex.minutes + " 分钟") + "</div>" +
      (rec.submitted && !onlyWrong ? '<div class="h-sub" style="color:var(--green);margin-top:-6px">上次已交卷：<b>' + rec.submitted.score + ' / 100</b>　答对 ' + rec.submitted.ok + ' / ' + rec.submitted.total + ' 题　' + new Date(rec.submitted.at).toLocaleString() + '（答案已回填，刷新不丢）</div>' : '') +
      '<div class="row" style="align-items:center;margin-bottom:16px">' +
      '<button class="btn primary" id="start">开始计时</button>' +
      '<div class="pill" id="clock">⏱ <b>' + fmt(left) + "</b></div>" +
      '<div style="flex:1"></div><button class="btn" id="copyans">导出答卷</button><button class="btn" id="submit" title="没点开始计时也能交卷">交卷</button></div>';
    if (onlyWrong) w.querySelector("#start").textContent = "开始重做";
    var area = el("div");
    w.appendChild(area);
    view.appendChild(w);

    var saved = rec.picks || {};
    var picks = {};
    Object.keys(saved).forEach(function (id) { picks[id] = saved[id]; });
    problems.forEach(function (p, i) {
      var c = el("div", "prob");
      var no = all.indexOf(p) + 1;
      c.innerHTML = '<div class="head"><span class="num">' + no + ".</span></div><div class=\"q\">" + p.q + "</div>";
      var bar = el("div", "ansbar");
      if (p.type === "mcq") {
        (p.options || []).forEach(function (o, k) {
          var b = el("button", "opt", '<span class="lab">' + "ABCD".charAt(k) + "</span>" + o);
          if (saved[p.id] === k) b.classList.add("sel");
          b.onclick = function () {
            picks[p.id] = k;
            rec.picks = picks;
            save();
            Array.prototype.forEach.call(c.querySelectorAll(".opt"), function (x) { x.classList.remove("sel"); });
            b.classList.add("sel");
          };
          bar.appendChild(b);
        });
      } else {
        var inp = el("input");
        inp.type = "text";
        inp.placeholder = p.type === "num" ? "填数值" : "填答案";
        if (saved[p.id] != null && saved[p.id] !== "") inp.value = saved[p.id];
        inp.oninput = function () { picks[p.id] = this.value; rec.picks = picks; save(); };
        bar.appendChild(inp);
      }
      c.appendChild(bar);
      area.appendChild(c);
    });
    math(view);

    w.querySelector("#copyans").onclick = function () {
      var parts = [];
      problems.forEach(function (p) {
        var v = picks[p.id];
        if (v == null || v === "") return;
        var no = all.indexOf(p) + 1;
        parts.push(no + "." + (p.type === "mcq" ? "ABCD".charAt(v) : v));
      });
      showSheet(parts.length ? parts.join("  ") : "（还没有作答）");
    };

    var timer = null;
    $("#start").onclick = function () {
      if (started) return;
      started = true;
      this.disabled = true; this.textContent = onlyWrong ? "计时中…" : "计时中…";
      $("#submit").disabled = false;
      timer = setInterval(function () {
        left--;
        $("#clock").innerHTML = "⏱ <b>" + fmt(left) + "</b>";
        if (left <= 0) { clearInterval(timer); submit(true); }
      }, 1000);
    };
    $("#submit").onclick = function () { submit(false); };

    function tagOf(p) { return p.tag || "未标"; }
    function tagStats() {
      var tags = [], byTag = {};
      all.forEach(function (p, i) {
        var t = tagOf(p);
        if (!byTag[t]) { byTag[t] = { total: 0, wrong: [] }; tags.push(t); }
        byTag[t].total++;
        if (rec.wrong.indexOf(p.id) >= 0) byTag[t].wrong.push(i + 1);
      });
      return { tags: tags, byTag: byTag };
    }

    function submit(auto) {
      if (timer) clearInterval(timer);
      var res = el("div");
      view.insertBefore(res, view.firstChild);
      var ok = 0, fixed = [], wrongNow = [];
      problems.forEach(function (p) {
        if (judge(p, picks[p.id])) { ok++; fixed.push(p.id); } else { wrongNow.push(p.id); }
      });
      var score = onlyWrong
        ? Math.round(ok / problems.length * 100)
        : (ex.scoreMode === "mcq1" ? Math.min(100, ok * 3 + 1) : Math.round(ok / problems.length * 100));
      if (!onlyWrong) rec.scores.push(score);
      rec.submitted = { score: score, ok: ok, total: problems.length, at: Date.now() };
      ST.attempts.push({ kind: "exam", id: exid, name: ex.name, at: Date.now(), score: score, ok: ok, total: problems.length, answers: JSON.parse(JSON.stringify(picks)) });
      if (ST.attempts.length > 60) ST.attempts = ST.attempts.slice(-60);
      if (onlyWrong) {
        rec.wrong = rec.wrong.filter(function (id) { return fixed.indexOf(id) < 0; });
        wrongNow.forEach(function (id) { if (rec.wrong.indexOf(id) < 0) rec.wrong.push(id); });
      } else {
        rec.wrong = wrongNow.slice();
      }
      save();

      var box = el("div", "card");
      box.style.marginTop = "18px";
      var extra = onlyWrong
        ? "这轮做对 " + ok + " / " + problems.length + " 题；做对的已从错题清单移出。"
        : "答对 " + ok + " / " + problems.length + " 题" + (ex.scoreMode === "mcq1" ? "（每题 3 分 + 1 分白送）" : "") + "。错的已自动收进错题清单。";
      box.innerHTML = "<h3 style='margin-top:0'>" + (auto ? "时间到，自动交卷" : "已交卷") + "</h3>" +
        '<div style="font-size:30px;font-weight:800;font-variant-numeric:tabular-nums">' + score + ' <small style="font-size:14px;font-weight:500;color:var(--ink3)">/ 100</small></div>' +
        '<div class="h-sub">' + extra + "</div>";
      res.appendChild(box);

      if (all.some(function (p) { return p.tag; })) {
        var ts = tagStats();
        var tb = el("div", "card");
        tb.style.marginTop = "12px";
        var rows = ts.tags.map(function (t) {
          var d = ts.byTag[t];
          var wn = d.wrong.length;
          return "<tr><td><b>" + t + "</b></td><td>" + wn + " / " + d.total + "</td><td class='h-sub'>" +
            (wn ? "第 " + d.wrong.join("、") + " 题" : "—") + "</td></tr>";
        }).join("");
        tb.innerHTML = '<h3 style="margin-top:0">错题统计（按课）</h3>' +
          '<table class="tbl"><thead><tr><th>课次</th><th>错 / 总</th><th>错题号</th></tr></thead><tbody>' + rows + "</tbody></table>";
        res.appendChild(tb);
      }

      var actions = el("div", "row");
      actions.style.margin = "12px 0";
      if (!onlyWrong && rec.wrong.length) {
        var bw = el("button", "btn primary", "只做错题（" + rec.wrong.length + " 题）");
        bw.onclick = function () { go("#/exam/" + exid + "/wrong"); };
        actions.appendChild(bw);
      }
      var ba = el("button", "btn", onlyWrong ? "返回整卷" : "重做整套");
      ba.onclick = function () { go("#/exam/" + exid); };
      actions.appendChild(ba);
      res.appendChild(actions);

      problems.forEach(function (p) {
        var mine = picks[p.id];
        var good = judge(p, mine);
        var c = el("div", "card");
        c.style.marginTop = "10px";
        var no = all.indexOf(p) + 1;
        c.innerHTML = '<div style="font-size:12.5px;color:var(--ink3)">第 ' + no + " 题" + (p.tag ? " · " + p.tag : "") + " " +
          (good ? '<span style="color:var(--green);font-weight:700">✓</span>' : '<span style="color:var(--red);font-weight:700">✗</span>') +
          "</div><div class='q'>" + p.q + "</div>" +
          (p.type === "mcq" ? "<div style='margin-top:8px'>正确答案：" + "ABCD".charAt(p.answerIndex) + "</div>" : "<div style='margin-top:8px'>正确答案：" + p.answer + "</div>") +
          '<div class="sol show" style="margin-top:10px">' + p.sol + "</div>";
        res.appendChild(c);
      });
      math(view);
      Array.prototype.forEach.call(view.querySelectorAll(".opt, .ansbar input"), function (x) {
        x.disabled = true; x.classList.add("locked");
      });
      res.scrollIntoView({ behavior: "smooth", block: "start" });
      $("#submit").disabled = true;
    }
  }
  function fmt(sec) {
    var m = Math.floor(Math.max(sec, 0) / 60), s = Math.max(sec, 0) % 60;
    return m + ":" + pad2(s);
  }

  /* ---------------- 统计 ---------------- */
  function viewStats() {
    setCrumb("<b>学习统计</b>");
    var w = el("div");
    w.innerHTML = "<h2>学习统计</h2><div class=\"h-sub\">按章看完成度与正确率；正确率低于 70% 的节标红，优先回炉。</div>";
    CHS.forEach(function (ch) {
      var rows = "", tot = 0, ok = 0, done = 0, mast = 0;
      (ch.sections || []).forEach(function (s) {
        var st = secStat(s.id);
        tot += st.total; ok += st.ok; done += st.done; if (st.mastered) mast++;
        var rate = st.done ? Math.round(st.ok / st.done * 100) : null;
        var bad = rate != null && rate < 70;
        rows += "<tr><td>§" + s.id + " " + s.title + "</td><td class='center'>" + st.ok + "/" + st.total +
          "</td><td class='center' style='color:" + (bad ? "var(--red)" : "inherit") + ";font-weight:" + (bad ? 700 : 400) + "'>" +
          (rate == null ? "—" : rate + "%") + "</td><td class='center'>" + (st.mastered ? "✓" : "") + "</td></tr>";
      });
      var c = el("div", "card");
      c.style.marginBottom = "16px";
      c.innerHTML = "<h3 style='margin-top:0'>" + ch.title + "　<span style='font-size:12.5px;color:var(--ink3);font-weight:400'>掌握 " + mast + " / " + (ch.sections || []).length +
        " 节 · 正确率 " + (done ? Math.round(ok / done * 100) : 0) + "%</span></h3>" +
        "<table class='tbl'><tr><th>小节</th><th class='center'>答对</th><th class='center'>正确率</th><th class='center'>掌握</th></tr>" + rows + "</table>";
      w.appendChild(c);
    });
    if (ST.attempts && ST.attempts.length) {
      var ac = el("div", "card");
      ac.style.marginBottom = "16px";
      var rows = ST.attempts.slice().reverse().map(function (a) {
        var t = new Date(a.at).toLocaleString();
        var kind = a.kind === "multi" ? "多选卷" : "模拟卷";
        return "<tr><td class='h-sub'>" + t + "</td><td>" + kind + " · " + (a.name || a.id) + "</td><td class='center'>" + a.score + "</td><td class='center'>" + a.ok + " / " + a.total + "</td></tr>";
      }).join("");
      ac.innerHTML = "<h3 style='margin-top:0'>答卷记录 <span style='font-size:12.5px;color:var(--ink3);font-weight:400'>最近 " + ST.attempts.length + " 次交卷</span></h3>" +
        "<table class='tbl'><tr><th>时间</th><th>卷子</th><th class='center'>得分</th><th class='center'>答对</th></tr>" + rows + "</table>";
      var dl = el("button", "btn", "下载答卷记录（JSON）");
      dl.style.marginTop = "10px";
      dl.onclick = function () {
        var blob = new Blob([JSON.stringify(ST.attempts, null, 1)], { type: "application/json" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "dsa-attempts-" + new Date().toISOString().slice(0, 10) + ".json";
        document.body.appendChild(a); a.click(); a.remove();
      };
      ac.appendChild(dl);
      w.appendChild(ac);
    }
    view.appendChild(w);
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    if (location.hash === "#/export-wrong") exportViaHash();
    $("#view").innerHTML = "";
    route();
  }
  if (!CHS.length) {
    document.addEventListener("DOMContentLoaded", function () {
      document.getElementById("view").innerHTML =
        '<div class="empty">内容文件没加载。请确认 content/ch1.js 等文件存在，并且用 index.html 打开。</div>';
    });
    return;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* ===== 阅读进度 & 回到顶部 ===== */
(function () {
  var bar = document.createElement("div"); bar.id = "readbar"; document.body.appendChild(bar);
  var top = document.createElement("button"); top.id = "toTop";
  top.setAttribute("aria-label", "回到顶部"); top.type = "button"; top.innerHTML = "↑";
  document.body.appendChild(top);
  top.onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }); };
  function upd() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? window.scrollY / h : 0;
    bar.style.width = Math.min(100, Math.max(0, p * 100)) + "%";
    top.classList.toggle("show", window.scrollY > 520);
  }
  window.addEventListener("scroll", upd, { passive: true });
  window.addEventListener("resize", upd);
  upd();
})();

/* ===== 手机端目录抽屉 ===== */
(function () {
  var app = document.querySelector(".app");
  if (!app) return;
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest && t.closest(".navbtn")) { app.classList.toggle("nav-open"); return; }
    if (!app.classList.contains("nav-open")) return;
    var side = document.querySelector(".side");
    if (side && side.contains(t)) return;
    app.classList.remove("nav-open");
  });
  window.addEventListener("hashchange", function () { app.classList.remove("nav-open"); });
})();
