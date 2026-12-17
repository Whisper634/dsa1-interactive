window.HS = window.HS || {};

window.HS.ch7 = {
 "id": "ch7",
 "title": "第七章 队列",
 "sections": [
  {
   "id": "7.1",
   "title": "队列与 FIFO：一端进、另一端出",
   "goal": "说清队列与栈的差别，能手推入队出队，能算 list 队列的 $O(n^2)$",
   "brief": "本节定位：L10 的栈只用一个口，队列用两个口。口一换，代价全变——list 的 <code>pop(0)</code> 要搬整条队伍，所以「用 list 做队列」是看起来对、代价错的写法。",
   "points": [
    "队列：一端（队尾）加入、另一端（队首）取出，先来先出（FIFO）；栈在同一端进出，反转顺序。",
    "五个操作：enqueue=<code>append</code>、dequeue=<code>popleft</code>、front=<code>q[0]</code>、is_empty=<code>len(q)==0</code>、size=<code>len(q)</code>。",
    "list 队列：<code>append</code> 便宜，<code>pop(0)</code> 是 $O(n)$——后面每个人左移一格。",
    "服务整条队伍：$1+2+\\cdots+(n-1)=\\frac{n(n-1)}{2}$，即 $O(n^2)$；$n=1000$ 搬 499500 次。",
    "公平性是队列的用途：柜台排队、打印队列、任务队列、消息缓冲，都要求「最早的先处理」。"
   ],
   "examples": [
    {
     "q": "三个人 <code>['Wei','Li','Ana']</code> 依次入队再全部出队，顺序是什么？",
     "a": "Wei → Li → Ana。队列保留到达顺序；换栈则是 Ana → Li → Wei。"
    },
    {
     "q": "用 list 做队列，服务 1000 人，量级多大？",
     "a": "$O(n^2)$：总搬移 $\\frac{1000\\times999}{2}=499500$ 次，实测约 0.04 s；deque 只要 0.001 s 级。"
    }
   ],
   "problems": [
    {
     "id": "7.1-01",
     "level": 1,
     "type": "mcq",
     "q": "队列（queue）与栈（stack）最根本的差别是：",
     "hint": "看两端：谁和谁在同一端。",
     "sol": "<p><b>例子</b>：同一组人 <code>['Wei','Li','Ana']</code>，分别用栈和队列取出：</p><table class=\"tbl\"><tr><th>结构</th><th>取出顺序</th></tr><tr><td>栈</td><td>Ana → Li → Wei（反转）</td></tr><tr><td>队列</td><td>Wei → Li → Ana（保留）</td></tr></table><p><b>规则</b>：栈在一端进出、反转顺序；队列一端进另一端出、保留到达顺序（FIFO）。</p>",
     "options": [
      "队列只能存数字，栈什么都能存",
      "队列从一端加入、从另一端取出；栈在同一端进出",
      "队列比栈快",
      "队列不能遍历"
     ],
     "answerIndex": 1
    },
    {
     "id": "7.1-02",
     "level": 2,
     "type": "num",
     "q": "用 list 做队列（<code>append</code> 入队、<code>pop(0)</code> 出队），服务完 1000 人一共搬移多少个元素？",
     "hint": "先算 n=4：3+2+1=6，再套 n(n-1)/2。",
     "sol": "<p><b>例子</b>：$n=4$ 时每次出队要搬的人数：</p><table class=\"tbl\"><tr><th>第几次出队</th><th>剩余人数</th><th>搬移</th></tr><tr><td>1</td><td>3</td><td>3</td></tr><tr><td>2</td><td>2</td><td>2</td></tr><tr><td>3</td><td>1</td><td>1</td></tr><tr><td>合计</td><td>—</td><td>6</td></tr></table><p><b>规则</b>：总搬移 $=1+2+\\cdots+(n-1)=\\frac{n(n-1)}{2}$；$n=1000$ 时 $\\frac{1000\\times999}{2}=499500$。</p>",
     "answer": 499500
    },
    {
     "id": "7.1-03",
     "level": 1,
     "type": "mcq",
     "q": "用 list 实现的队列，连续服务 $n$ 个人，总代价是：",
     "hint": "单次 $O(n)$，做 $n$ 次。",
     "sol": "<p><b>例子</b>：同机实测（清空整个队列）：</p><table class=\"tbl\"><tr><th>$n$</th><th>list 的 <code>pop(0)</code></th><th>deque 的 <code>popleft</code></th></tr><tr><td>10 000</td><td>3.90 ms</td><td>0.109 ms</td></tr><tr><td>100 000</td><td>586.7 ms</td><td>1.14 ms</td></tr></table><p><b>规则</b>：每次 <code>pop(0)</code> 是 $O(n)$，共 $n$ 次 → $O(n^2)$；$n$ 翻 10 倍，耗时约翻 100 倍以上。</p>",
     "options": [
      "$O(1)$",
      "$O(n)$",
      "$O(n^2)$",
      "$O(\\log n)$"
     ],
     "answerIndex": 2
    },
    {
     "id": "7.1-04",
     "level": 2,
     "type": "mcq",
     "q": "<code>q = deque([3, 1, 2])</code>，依次执行 <code>append(4)</code>、<code>popleft()</code>、<code>append(5)</code>、<code>popleft()</code>，最后内容是：",
     "hint": "逐条写状态，左边是队首。",
     "sol": "<p><b>例子</b>：四条语句逐步走：</p><table class=\"tbl\"><tr><th>语句</th><th>队列内容</th></tr><tr><td>初始</td><td>$[3,1,2]$</td></tr><tr><td><code>append(4)</code></td><td>$[3,1,2,4]$</td></tr><tr><td><code>popleft()</code> → 3</td><td>$[1,2,4]$</td></tr><tr><td><code>append(5)</code></td><td>$[1,2,4,5]$</td></tr><tr><td><code>popleft()</code> → 1</td><td>$[2,4,5]$</td></tr></table><p><b>规则</b>：左端出、右端进；出队的是最左边那个。</p>",
     "options": [
      "$[2,4,5]$",
      "$[1,2,4,5]$",
      "$[3,1,2,4,5]$",
      "$[2,5]$"
     ],
     "answerIndex": 0
    },
    {
     "id": "7.1-05",
     "level": 1,
     "type": "num",
     "q": "空队列 <code>append</code> 5 次、<code>popleft</code> 2 次之后，<code>len(q)</code> 是多少？",
     "hint": "加入加 1，取出减 1。",
     "sol": "<p><b>例子</b>：5 进 2 出：</p><table class=\"tbl\"><tr><th>动作</th><th>长度</th></tr><tr><td>初始</td><td>0</td></tr><tr><td>append × 5</td><td>5</td></tr><tr><td>popleft × 2</td><td>3</td></tr></table><p><b>规则</b>：长度 $=5-2=3$；队列长度与取出顺序无关。</p>",
     "answer": 3
    },
    {
     "id": "7.1-06",
     "level": 1,
     "type": "mcq",
     "q": "从 <b>队首</b>取出一个元素，应该写：",
     "hint": "两个名字只差一个词，取的方向相反。",
     "sol": "<p><b>例子</b>：<code>deque(['a','b','c'])</code> 两种取法：</p><table class=\"tbl\"><tr><th>写法</th><th>取到</th><th>剩余</th></tr><tr><td><code>popleft()</code></td><td>a（队首）</td><td>$['b','c']$</td></tr><tr><td><code>pop()</code></td><td>c（队尾）</td><td>$['a','b']$</td></tr></table><p><b>规则</b>：队列出队用 <code>popleft()</code>；误用 <code>pop()</code> 会把队列变成栈，顺序全反且不报错。</p>",
     "options": [
      "<code>q.pop()</code>",
      "<code>q.popleft()</code>",
      "<code>q[0]</code>",
      "<code>q.remove(0)</code>"
     ],
     "answerIndex": 1
    },
    {
     "id": "7.1-07",
     "level": 2,
     "type": "num",
     "q": "$n=10$ 的 list 队列，逐个 <code>pop(0)</code> 直到清空，一共搬移多少个元素？",
     "hint": "$1+2+\\cdots+9$。",
     "sol": "<p><b>例子</b>：搬移量就是每个人出队时后面还剩多少人：</p><table class=\"tbl\"><tr><th>出队次序</th><th>后面人数</th></tr><tr><td>第 1 个</td><td>9</td></tr><tr><td>第 2 个</td><td>8</td></tr><tr><td>…</td><td>…</td></tr><tr><td>第 9 个</td><td>1</td></tr><tr><td>合计</td><td>45</td></tr></table><p><b>规则</b>：$1+\\cdots+9=\\frac{10\\times9}{2}=45$；$O(n^2)$ 的量级在 $n=10$ 时就已可见。</p>",
     "answer": 45
    },
    {
     "id": "7.1-08",
     "level": 1,
     "type": "mcq",
     "q": "下面哪一句是正确的：",
     "hint": "队列与栈的差别只有“进出是不是同一端”。",
     "sol": "<p><b>例子</b>：同一组人分别入栈、入队：</p><table class=\"tbl\"><tr><th>结构</th><th>取出顺序</th><th>结果</th></tr><tr><td>栈</td><td>后进先出</td><td>反转到达顺序</td></tr><tr><td>队列</td><td>先进先出</td><td>保留到达顺序</td></tr></table><p><b>规则</b>：栈反转顺序、队列保留顺序；要“先来先服务”就用队列。</p>",
     "options": [
      "栈保留到达顺序",
      "队列反转到达顺序",
      "队列保留到达顺序、先来先服务",
      "队列会按元素大小排序"
     ],
     "answerIndex": 2
    }
   ]
  },
  {
   "id": "7.2",
   "title": "deque：两端便宜、中段变贵",
   "goal": "会用 <code>collections.deque</code> 的四个操作，能按主操作选 list 还是 deque，知道索引变成 $O(n)$",
   "brief": "本节定位：把队首也变便宜，代价是丢掉 $O(1)$ 索引。<code>deque</code> 是块状双向链表（CPython 每块 64 个槽），两端只改指针，中间要沿链走。",
   "points": [
    "<code>from collections import deque</code>；<code>deque()</code> 不是内置名字，忘 import 是 <code>NameError</code>。",
    "四个操作全 $O(1)$：<code>append</code> / <code>popleft</code>（队尾、队首）、<code>appendleft</code> / <code>pop</code>（反向）。",
    "块状双向链表：每块 64 个指针槽，两端只改 <code>leftindex</code> / <code>rightindex</code>，不搬元素。",
    "代价：<code>q[i]</code> 要沿链走，$O(\\min(i,n-i))=O(n)$；按下标循环会退化成 $O(n^2)$，用 <code>for x in q</code>。",
    "选型：只动尾部或按下标读用 list；要动队首或一端进另一端出用 deque。空队列 <code>popleft()</code> 抛 <code>IndexError</code>。"
   ],
   "examples": [
    {
     "q": "<code>deque([1,2,3])</code> 先 <code>appendleft(0)</code> 再 <code>pop()</code>，内容？",
     "a": "先变 <code>[0,1,2,3]</code>，<code>pop()</code> 取右端 3，剩 <code>[0,1,2]</code>。"
    },
    {
     "q": "要按下标随机读一万次，用哪个？",
     "a": "list。deque 的索引是 $O(n)$，一万次按下标在 deque 上是 $O(n^2)$ 级。"
    }
   ],
   "problems": [
    {
     "id": "7.2-01",
     "level": 2,
     "type": "mcq",
     "q": "<code>deque</code> 读取中间元素 <code>q[n//2]</code> 的代价是：",
     "hint": "没有统一起点，只能沿块链走。",
     "sol": "<p><b>例子</b>：同机实测（$n=100000$，读中间 20000 次）：</p><table class=\"tbl\"><tr><th>容器</th><th>耗时</th></tr><tr><td><code>deque</code></td><td>43.9 ms</td></tr><tr><td><code>list</code></td><td>0.63 ms</td></tr></table><p><b>规则</b>：<code>deque</code> 是块链，按下标要沿链走，$O(\\min(i,n-i))=O(n)$；列表是连续块，一步算地址 $O(1)$。</p>",
     "options": [
      "$O(1)$",
      "$O(\\log n)$",
      "$O(n)$",
      "$O(n^2)$"
     ],
     "answerIndex": 2
    },
    {
     "id": "7.2-02",
     "level": 1,
     "type": "num",
     "q": "<code>q = deque([1,2,3,4,5,6,7])</code>，执行 3 次 <code>popleft()</code> 后 <code>len(q)</code> 是多少？",
     "hint": "长度只减不增。",
     "sol": "<p><b>例子</b>：三次数一下：</p><table class=\"tbl\"><tr><th>次数</th><th>剩余</th></tr><tr><td>初始</td><td>7</td></tr><tr><td>1 次</td><td>6</td></tr><tr><td>2 次</td><td>5</td></tr><tr><td>3 次</td><td>4</td></tr></table><p><b>规则</b>：$7-3=4$；<code>popleft</code> 每次 $O(1)$，不搬移。</p>",
     "answer": 4
    },
    {
     "id": "7.2-03",
     "level": 1,
     "type": "mcq",
     "q": "<code>deque</code> 的正确导入写法是：",
     "hint": "它不是内置的，住在 <code>collections</code> 模块里。",
     "sol": "<p><b>例子</b>：两种等价写法：</p><table class=\"tbl\"><tr><th>写法</th><th>之后可写</th></tr><tr><td><code>import collections</code></td><td><code>collections.deque()</code></td></tr><tr><td><code>from collections import deque</code></td><td><code>deque()</code></td></tr></table><p><b>规则</b>：本课用第二种；不导入直接 <code>deque()</code> 会得到 <code>NameError</code>。</p>",
     "options": [
      "<code>import deque</code>",
      "<code>from collections import deque</code>",
      "<code>from deque import collections</code>",
      "<code>import collections.deque</code>"
     ],
     "answerIndex": 1
    },
    {
     "id": "7.2-04",
     "level": 3,
     "type": "num",
     "q": "CPython 的 <code>deque</code> 每块放 64 个元素，130 个元素至少占几块？",
     "hint": "$\\lceil 130/64\\rceil$。",
     "sol": "<p><b>例子</b>：按 64 切块：</p><table class=\"tbl\"><tr><th>块</th><th>元素</th></tr><tr><td>第 1 块</td><td>1–64</td></tr><tr><td>第 2 块</td><td>65–128</td></tr><tr><td>第 3 块</td><td>129–130</td></tr></table><p><b>规则</b>：块数 $=\\lceil n/64\\rceil=\\lceil130/64\\rceil=3$；块数只影响内存，不影响两端 $O(1)$。</p>",
     "answer": 3
    },
    {
     "id": "7.2-05",
     "level": 1,
     "type": "mcq",
     "q": "需要频繁按编号随机读取（<code>items[i]</code>），应该用：",
     "hint": "谁在“中段”便宜？",
     "sol": "<p><b>例子</b>：同一个下标 $i$ 在两种容器里：</p><table class=\"tbl\"><tr><th>容器</th><th>取 <code>items[i]</code></th></tr><tr><td><code>list</code></td><td>一次地址计算，$O(1)$</td></tr><tr><td><code>deque</code></td><td>沿块链走，$O(n)$</td></tr></table><p><b>规则</b>：按下标读用 list；需要动队首才用 deque——两者的便宜端不同。</p>",
     "options": [
      "<code>deque</code>",
      "<code>list</code>",
      "两者一样",
      "字典"
     ],
     "answerIndex": 1
    },
    {
     "id": "7.2-06",
     "level": 2,
     "type": "mcq",
     "q": "<code>for i in range(len(q)): q[i]</code> 在长度为 $n$ 的 <code>deque</code> 上的复杂度是：",
     "hint": "每次下标都要沿链走。",
     "sol": "<p><b>例子</b>：$n=1000$ 时，循环体内每次 <code>q[i]</code> 平均走 $n/2$ 步：</p><table class=\"tbl\"><tr><th>项</th><th>量级</th></tr><tr><td>单次 <code>q[i]</code></td><td>$O(n)$</td></tr><tr><td>循环 $n$ 次</td><td>$O(n^2)$</td></tr><tr><td>改成 <code>for x in q</code></td><td>$O(n)$</td></tr></table><p><b>规则</b>：迭代直接沿链走一遍；按下标访问在循环里会退化成 $O(n^2)$。</p>",
     "options": [
      "$O(n)$",
      "$O(n\\log n)$",
      "$O(n^2)$",
      "$O(1)$"
     ],
     "answerIndex": 2
    },
    {
     "id": "7.2-07",
     "level": 2,
     "type": "num",
     "q": "4 个人排成一队，把队首换到队尾“旋转”10 次，等价于最少旋转几次？",
     "hint": "$10\\bmod 4$。",
     "sol": "<p><b>例子</b>：4 人转 4 次回到原位：</p><table class=\"tbl\"><tr><th>旋转次数</th><th>队首</th></tr><tr><td>0</td><td>Ana</td></tr><tr><td>1</td><td>Bo</td></tr><tr><td>2</td><td>Cal</td></tr><tr><td>4</td><td>Ana（回到原位）</td></tr></table><p><b>规则</b>：只需 $k \\bmod n=10\\bmod4=2$ 次；$k$ 再大也先取余。</p>",
     "answer": 2
    },
    {
     "id": "7.2-08",
     "level": 2,
     "type": "mcq",
     "q": "对空的 <code>deque</code> 调用 <code>popleft()</code> 会：",
     "hint": "与 L10 空栈 <code>pop()</code> 同一类错误。",
     "sol": "<p><b>例子</b>：空容器取元素：</p><table class=\"tbl\"><tr><th>容器</th><th>调用</th><th>结果</th></tr><tr><td>空 <code>deque</code></td><td><code>popleft()</code></td><td><code>IndexError</code></td></tr><tr><td>空 <code>list</code></td><td><code>pop()</code></td><td><code>IndexError</code></td></tr></table><p><b>规则</b>：抛 <code>IndexError</code>；取之前先判 <code>len(q) &gt; 0</code>。</p>",
     "options": [
      "返回 <code>None</code>",
      "返回 0",
      "抛 <code>IndexError</code>",
      "什么都不做"
     ],
     "answerIndex": 2
    }
   ]
  }
 ]
};
