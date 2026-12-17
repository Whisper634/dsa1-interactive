# 数据结构与算法 1 · 互动学习站

> A zero-build, offline-first interactive study site for Data Structures & Algorithms 1 — 13 chapters, 38 lessons, 319 auto-graded exercises, plus a wrong-answer book, drill camp, timed mock exams and progress stats.

一个纯静态、双击即可离线使用的学习站：章节讲义 + 自动判分练习 + 错题本 + 易错动作营 + 限时模拟卷 + 学习统计。全部内容改动都在 `content/*.js`，没有后端、没有构建依赖。

**在线预览**：<https://whisper634.github.io/dsa1-interactive/> · **GitHub**：<https://github.com/Whisper634/dsa1-interactive> · **Gitee 镜像**：<https://gitee.com/Whisper634/dsa1-interactive-course>

![首页](docs/screenshot-home.jpg)
![小节页面](docs/screenshot-section.jpg)
![讲义页面](docs/screenshot-lecture.jpg)
![模拟卷](docs/screenshot-exams.jpg)

## 功能

- **学 → 练 → 错题闭环**：每节有本节目标、要点清单、典型例题（展开看解答）和至少 6 道练习（单选 / 数值 / 填空）。答错自动进错题本，答对自动移除；可导出错题 JSON。
- **讲义**：13 章共 13 份配套讲义，每节五段式（本节问题、完整代码、逐行讲解、代价与边界、易错点 + 自测）。
- **易错动作营**：16 式共 64 题，专练「知道但会写错」的细节。
- **限时模拟卷**：9 套共 167 题（0、A–E、F、H、I），计时、交卷自动判分，错题可只重做错题。
- **复盘与工具**：6 周计划、16 组可搜索速查表、期中 / MCQ2 复习卡片、错题精讲、多选模拟卷（33 题）、学习统计与答卷记录。
- **离线可用**：KaTeX、字体和所有数据都在仓库内；进度存在浏览器 `localStorage`（键 `ds_pg_v1`），换浏览器不同步。

## 打开方式

- 双击 `index.html`（推荐 Chrome / Safari）。
- 或起一个本地服务：`python3 -m http.server 8000`，打开 <http://127.0.0.1:8000/>。
- 单文件版：`python3 tools/build_single.py`，产物在 `dist/dsa1-interactive-course.html`（KaTeX 字体已 base64 内联，约 1.5 MB）。

## 页面

| 路由 | 内容 |
| --- | --- |
| `#/home` | 总览：进度、今日任务、继续上次 |
| `#/plan` | 6 周计划 |
| `#/s/<id>` | 小节：目标、要点、例题、练习（如 `#/s/9.1`） |
| `#/boot`、`#/boot/<u>` | 易错动作营 |
| `#/lect`、`#/lect/<ch>/<sec>` | 讲义列表与讲义页 |
| `#/formulas` | 可搜索速查表 |
| `#/review`、`#/review2` | 期中复习（MCQ1）、MCQ2 复习 |
| `#/mistakes` | 错题精讲（10 道模拟卷错题） |
| `#/multi` | 多选模拟卷（33 题，勾选判分） |
| `#/exams`、`#/exam/<id>` | 模拟卷列表与答题页 |
| `#/wrong` | 错题本 |
| `#/stats` | 学习统计与答卷记录 |

## 内容

| 文件 | 内容 | 节数 / 题数 |
| --- | --- | --- |
| `content/meta.js` | 6 周计划 + 速查表 16 组 | — |
| `content/ch1.js` | 第一章 算法基础与复杂度 | 2 / 17 |
| `content/ch2.js` | 第二章 列表与字符串 | 2 / 18 |
| `content/ch3.js` | 第三章 三种基础排序 | 2 / 17 |
| `content/ch4.js` | 第四章 查找 | 2 / 17 |
| `content/ch5.js` | 第五章 双指针 | 2 / 16 |
| `content/ch6.js` | 第六章 栈 | 2 / 16 |
| `content/ch7.js` | 第七章 队列 | 2 / 16 |
| `content/ch8.js` | 第八章 字典与集合 | 2 / 16 |
| `content/ch9.js` | 第九章 链表 | 4 / 34 |
| `content/ch10.js` | 第十章 项目：Part 1–3 与 Bonus 知识点 | 6 / 56 |
| `content/ch11.js` | 第十一章 递归：调用栈 | 4 / 32 |
| `content/ch12.js` | 第十二章 递归进阶 | 4 / 32 |
| `content/ch13.js` | 第十三章 滑动窗口 | 4 / 32 |
| `content/sprint.js`、`sprint2.js`、`cheatmulti.js` | 考前冲刺手册（11 张卡）、MCQ2 Sprint Handbook（13 张卡）、多选复习速记 | — |
| `content/review.js`、`review2.js` | 期中复习（MCQ1）、MCQ2 复习 | — |
| `content/mistakes.js`、`mockmulti.js` | 错题精讲、多选模拟卷 33 题 | 33 |
| `content/exams.js` 等 | 9 套模拟卷（0、A–E、F、H、I） | 167 |
| `content/bootcamp.js` | 易错动作营 16 式 | 64 |
| `content/lect1.js`–`lect13.js` | 13 份讲义（五段式） | — |

合计 **38 节 / 319 道章习题**，另有 64 道动作营题与 167 道模拟卷题，全部本地数据与自动判分。

## 目录结构

```
index.html            页面壳（加载顺序：content/*.js → app.js）
assets/app.js         单页应用：hash 路由 + 各视图 + 判分/错题本/计时
assets/app.css        全站样式
assets/katex/         KaTeX 与字体（本地化）
content/*.js          全部内容数据（window.HS.*，纯 JS，无构建）
tools/selftest.html   数据完整性自检（字段、option 数、答案、重复 id…）
tools/syntax-check.html  加载全部脚本并报告 JS 语法错误
tools/build_single.py 打包单文件 HTML（内联 CSS/JS/字体）
docs/                 README 截图
```

数据约定：章节文件导出 `window.HS.chN = {id,title,sections:[…]}`；每节含 `id/title/goal/brief/points[]/examples[]/problems[]`。题目类型 `mcq`（4 个选项 + `answerIndex`）、`num`（`answer`/`tol`）或 `fill`（`answerAny[]`），每题带 `hint` 与 `sol`。改内容后先跑两个自检页，再跑 `build_single.py`。

## 自检

```bash
python3 -m http.server 8000
# 浏览器打开：
#   http://127.0.0.1:8000/tools/selftest.html    → errors: []
#   http://127.0.0.1:8000/tools/syntax-check.html → E=[]
python3 tools/build_single.py
```

当前基线：`errors=[]`；38 节、550 题（319 章题 + 64 动作营 + 167 模拟卷题）、语法 `E=[]`。

## 部署

纯静态，无服务端依赖、无构建步骤，任何静态托管都能直接放：

- **GitHub Pages**：推送到 GitHub 后，仓库 Settings → Pages → Deploy from branch → `main` / `(root)`。
- **Gitee Pages**：仓库「服务」→ Gitee Pages → 部署 `master` 分支根目录。
- 路由使用 hash（`#/s/9.1`），不需要服务器 rewrite。

## 许可

代码与原创内容采用 MIT License，详见 [LICENSE](LICENSE)。KaTeX 及其字体为 MIT 许可，见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

本仓库为个人学习整理，与任何学校或课程机构无关。

## 复用为其他课程的模板

本站是「引擎与内容分离」的：`assets/app.js` + `assets/app.css` + `assets/katex/` 是通用引擎，`content/*.js` 是纯数据。要改成另一门课：

1. 复制整个仓库，删除不需要的 `content/ch*.js`、`lect*.js`、`review*.js` 等；
2. 按同样的数据结构写新的 `content/chN.js`（或从 `examples` 参考 `ch1.js`），并同步 `index.html` 的脚本加载列表；
3. 调整 `tools/selftest.html` 里的章节数组、节数/题数断言，以及 `README.md` 的统计；
4. 跑 `tools/selftest.html`、`tools/syntax-check.html`、`tools/build_single.py` 三步自检。

更轻量的单文件小测页（单选/数值/填空）可以用姐妹项目 [`study-web-scaffold`](https://github.com/Whisper634/dsh-study-skills/tree/main/study-web-scaffold)；学科出题/校验工具见 [`discrete-math-bank`](https://github.com/Whisper634/dsh-study-skills/tree/main/discrete-math-bank)。
