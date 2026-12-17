window.HS = window.HS || {}; window.HS.exams = window.HS.exams || [];

window.HS.exams.push({
 "id": "I",
 "name": "冲刺卷 I · 错题专项 24 题",
 "scope": "按桌面错题出题 · 排序计数 / 返回值 / 边界 / 字符串 · 24 题 · 每题按百分制计分",
 "minutes": 30,
 "problems": [
  {
   "id": "I-01",
   "tag": "L05",
   "type": "num",
   "level": 2,
   "q": "对 $n=12$ 的数组做冒泡排序（不带提前退出），一共比较多少次？",
   "answer": 66,
   "sol": "<p><b>例子</b>：每趟比较数逐趟减一：11、10、…、1。</p><table class=\"tbl\"><tr><th>趟</th><th>比较次数</th></tr><tr><td>1</td><td>11</td></tr><tr><td>2</td><td>10</td></tr><tr><td>11</td><td>1</td></tr><tr><td>合计</td><td>$11+10+\\cdots+1=66$</td></tr></table><p><b>规则</b>：比较总数 $\\frac{n(n-1)}{2}=\\frac{12\\times11}{2}=66$，与数据好坏无关。</p>"
  },
  {
   "id": "I-02",
   "tag": "L05",
   "type": "num",
   "level": 2,
   "q": "对 $n=5$ 的逆序数组（如 $[5,4,3,2,1]$）做冒泡排序，共比较多少次？",
   "answer": 10,
   "sol": "<p><b>例子</b>：$[5,4,3,2,1]$：每趟把当前最大值挤到末尾。</p><table class=\"tbl\"><tr><th>趟</th><th>比较</th></tr><tr><td>1</td><td>4</td></tr><tr><td>2</td><td>3</td></tr><tr><td>3</td><td>2</td></tr><tr><td>4</td><td>1</td></tr><tr><td>合计</td><td>10</td></tr></table><p><b>规则</b>：$\\frac{5\\times4}{2}=10$；逆序是最坏情况，比较次数与交换次数相等。</p>"
  },
  {
   "id": "I-03",
   "tag": "L05",
   "type": "num",
   "level": 2,
   "q": "对 $n=8$ 的数组做选择排序，最多交换多少次？",
   "answer": 7,
   "sol": "<p><b>例子</b>：外层 $i=0..6$ 共 7 趟，每趟最多交换一次。</p><table class=\"tbl\"><tr><th>趟</th><th>最多交换</th></tr><tr><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td></tr><tr><td>…</td><td>…</td></tr><tr><td>6</td><td>1</td></tr><tr><td>合计</td><td>7</td></tr></table><p><b>规则</b>：最多 $n-1$ 次交换；比较次数恒为 $\\frac{n(n-1)}{2}=28$。</p>"
  },
  {
   "id": "I-04",
   "tag": "L05",
   "type": "mcq",
   "level": 2,
   "q": "对 $[4,2,5,1]$ 做选择排序，第 1 趟结束后数组是什么？",
   "options": [
    "$[1,2,4,5]$",
    "$[1,2,5,4]$",
    "$[2,4,5,1]$",
    "$[1,4,2,5]$"
   ],
   "answerIndex": 1,
   "sol": "<p><b>例子</b>：第 1 趟在下标 0–3 里找最小。</p><table class=\"tbl\"><tr><th>步骤</th><th>状态</th></tr><tr><td>初始</td><td>$[4,2,5,1]$</td></tr><tr><td>最小是 1（下标 3），与 $a[0]=4$ 交换</td><td>$[1,2,5,4]$</td></tr></table><p><b>规则</b>：只走一趟、只交换一次；结果不是排好序的 $[1,2,4,5]$。</p>"
  },
  {
   "id": "I-05",
   "tag": "L06",
   "type": "num",
   "level": 2,
   "q": "对 $[4,1,3,2]$ 做插入排序，一共移动多少次元素？",
   "answer": 4,
   "sol": "<p><b>例子</b>：逐个插入，比较与移动分开记。</p><table class=\"tbl\"><tr><th>插入</th><th>比较</th><th>移动</th><th>结果</th></tr><tr><td>1</td><td>1</td><td>1</td><td>$[1,4]$</td></tr><tr><td>3</td><td>2</td><td>1</td><td>$[1,3,4]$</td></tr><tr><td>2</td><td>2</td><td>2</td><td>$[1,2,3,4]$</td></tr></table><p><b>规则</b>：移动次数 = 逆序对数 = 4；比较次数 5，多出的是收尾判断。</p>"
  },
  {
   "id": "I-06",
   "tag": "L06",
   "type": "num",
   "level": 2,
   "q": "三种排序对 $n=5$ 的逆序数组，比较次数分别是多少？（填这个公共值）",
   "answer": 10,
   "sol": "<p><b>例子</b>：逆序输入是三者共同的最坏情况。</p><table class=\"tbl\"><tr><th>算法</th><th>比较次数</th></tr><tr><td>选择</td><td>$\\frac{5\\times4}{2}=10$</td></tr><tr><td>冒泡（不带退出）</td><td>10</td></tr><tr><td>插入</td><td>10</td></tr></table><p><b>规则</b>：逆序下比较次数都是 $\\frac{n(n-1)}{2}$；差别在交换/移动次数与稳定性。</p>"
  },
  {
   "id": "I-07",
   "tag": "L06",
   "type": "num",
   "level": 2,
   "q": "对已经有序的 12 元素数组做插入排序，比较多少次？",
   "answer": 11,
   "sol": "<p><b>例子</b>：有序时每个新元素只与左边一个比较就停。</p><table class=\"tbl\"><tr><th>元素</th><th>比较</th><th>是否移动</th></tr><tr><td>第 2 个</td><td>1</td><td>否</td></tr><tr><td>第 3 个</td><td>1</td><td>否</td></tr><tr><td>…</td><td>…</td><td>…</td></tr><tr><td>第 12 个</td><td>1</td><td>否</td></tr><tr><td>合计</td><td>11</td><td>0</td></tr></table><p><b>规则</b>：有序是最好情况：$n-1=11$ 次比较、0 次移动，$O(n)$。</p>"
  },
  {
   "id": "I-08",
   "tag": "L05",
   "type": "num",
   "level": 2,
   "q": "对已经有序的 9 元素数组做冒泡排序（带 <code>swapped</code> 提前退出），比较多少次？",
   "answer": 8,
   "sol": "<p><b>例子</b>：第一趟相邻比较，发现一次交换都没有。</p><table class=\"tbl\"><tr><th>趟</th><th>比较</th><th>交换</th></tr><tr><td>1</td><td>8</td><td>0</td></tr><tr><td>结束后</td><td>无交换 → 立即退出</td><td>—</td></tr></table><p><b>规则</b>：最好情况 $n-1=8$ 次比较，$O(n)$；不带 swapped 则恒为 36 次。</p>"
  },
  {
   "id": "I-09",
   "tag": "L03",
   "type": "mcq",
   "level": 2,
   "q": "对长度 $n$ 的列表执行 <code>a.pop()</code>，复杂度是：",
   "options": [
    "$O(1)$",
    "$O(\\log n)$",
    "$O(n)$",
    "$O(n^2)$"
   ],
   "answerIndex": 0,
   "sol": "<p><b>例子</b>：删末尾不需要搬动任何元素。</p><table class=\"tbl\"><tr><th>操作</th><th>谁要移动</th><th>代价</th></tr><tr><td><code>a.pop()</code></td><td>没人</td><td>$O(1)$</td></tr><tr><td><code>a.pop(0)</code></td><td>后面 $n-1$ 个全部左移</td><td>$O(n)$</td></tr></table><p><b>规则</b>：删尾部 $O(1)$，删头部 $O(n)$——这是“栈顶放末尾”的原因。</p>"
  },
  {
   "id": "I-10",
   "tag": "L03",
   "type": "mcq",
   "level": 2,
   "q": "$a=[1,2,3]$，执行 <code>x = a.pop()</code> 后，<code>x</code> 与 <code>a</code> 分别是什么？",
   "options": [
    "$x=1$，$a=[2,3]$",
    "$x=3$，$a=[1,2]$",
    "$x=3$，$a=[1,2,3]$",
    "$x=None$，$a=[1,2]$"
   ],
   "answerIndex": 1,
   "sol": "<p><b>例子</b>：<code>pop()</code> 弹的是末尾，并把值交回来。</p><table class=\"tbl\"><tr><th>语句</th><th>$x$</th><th>$a$</th></tr><tr><td>初始</td><td>—</td><td>$[1,2,3]$</td></tr><tr><td><code>x=a.pop()</code></td><td>3</td><td>$[1,2]$</td></tr></table><p><b>规则</b>：<code>pop()</code> 返回被删的值（所以不是 <code>None</code>），同时改原列表。</p>"
  },
  {
   "id": "I-11",
   "tag": "L06",
   "type": "mcq",
   "level": 2,
   "q": "$a=[3,1]$，执行 <code>b = sorted(a)</code> 之后，$a$ 是什么？",
   "options": [
    "$[3,1]$",
    "$[1,3]$",
    "<code>None</code>",
    "<code>TypeError</code>"
   ],
   "answerIndex": 0,
   "sol": "<p><b>例子</b>：<code>sorted</code> 是内置函数，造新列表。</p><table class=\"tbl\"><tr><th>语句</th><th>$a$</th><th>$b$</th></tr><tr><td>初始</td><td>$[3,1]$</td><td>—</td></tr><tr><td><code>b=sorted(a)</code></td><td>$[3,1]$ 不动</td><td>$[1,3]$ 新列表</td></tr></table><p><b>规则</b>：想保留原表用 <code>sorted(a)</code>；要原地改才用 <code>a.sort()</code>。</p>"
  },
  {
   "id": "I-12",
   "tag": "L06",
   "type": "mcq",
   "level": 2,
   "q": "<code>a=[3,1,4]; b = a.sort()</code> 之后，<code>b</code> 是什么？",
   "options": [
    "$[1,3,4]$",
    "<code>None</code>",
    "$[3,1,4]$",
    "<code>True</code>"
   ],
   "answerIndex": 1,
   "sol": "<p><b>例子</b>：<code>a.sort()</code> 原地排序，返回值是 <code>None</code>。</p><table class=\"tbl\"><tr><th>语句</th><th>$a$</th><th>$b$</th></tr><tr><td><code>a.sort()</code> 执行中</td><td>$[1,3,4]$</td><td>—</td></tr><tr><td>赋值给 $b$</td><td>$[1,3,4]$</td><td><code>None</code></td></tr></table><p><b>规则</b>：写成 <code>b = a.sort()</code> 会丢掉结果；要新列表用 <code>b = sorted(a)</code>。</p>"
  },
  {
   "id": "I-13",
   "tag": "L04",
   "type": "mcq",
   "level": 2,
   "q": "判断字符串 $s$ 是否为回文，下面写法<b>正确</b>的是：",
   "options": [
    "<code>s == s[::-1]</code>",
    "<code>for i in range(len(s)): if s[i] != s[len(s)-i]: return False</code>",
    "<code>s == s.reverse()</code>",
    "<code>while s: if s[0] != s[-1]: return False; s = s[1:-1]</code>"
   ],
   "answerIndex": 0,
   "sol": "<p><b>例子</b>：$s=\\text{abba}$ 三种错误写法各自的问题。</p><table class=\"tbl\"><tr><th>写法</th><th>问题</th></tr><tr><td>B</td><td>$i=0$ 时访问 <code>s[len(s)]</code> 越界</td></tr><tr><td>C</td><td>字符串没有 <code>reverse</code>，<code>s[::-1]</code> 才有反转</td></tr><tr><td>D</td><td>每次切片复制，$O(n^2)$（正确但低效）</td></tr></table><p><b>规则</b>：最省事且 $O(n)$：<code>s == s[::-1]</code>；要 $O(1)$ 额外空间就用双指针。</p>"
  },
  {
   "id": "I-14",
   "tag": "L04",
   "type": "mcq",
   "level": 2,
   "q": "双指针判断回文，右指针对应的字符应写成：",
   "options": [
    "<code>s[i]</code>",
    "<code>s[len(s)-i]</code>",
    "<code>s[len(s)-1-i]</code>",
    "<code>s[-i]</code>"
   ],
   "answerIndex": 2,
   "sol": "<p><b>例子</b>：$s=\\text{abba}$，取左右两端。</p><table class=\"tbl\"><tr><th>$i$</th><th>左</th><th>右</th></tr><tr><td>0</td><td><code>s[0]</code>='a'</td><td><code>s[3]</code>='a'</td></tr><tr><td>1</td><td><code>s[1]</code>='b'</td><td><code>s[2]</code>='b'</td></tr></table><p><b>规则</b>：右下标 $=n-1-i$；写 <code>len(s)-i</code> 在 $i=0$ 就越界。</p>"
  },
  {
   "id": "I-15",
   "tag": "L04",
   "type": "mcq",
   "level": 2,
   "q": "<code>\"A\".isalnum()</code> 的值是什么？",
   "options": [
    "<code>True</code>",
    "<code>False</code>",
    "报 <code>TypeError</code>",
    "返回 <code>1</code>"
   ],
   "answerIndex": 0,
   "sol": "<p><b>例子</b>：三种判断各测一个字符。</p><table class=\"tbl\"><tr><th>表达式</th><th>结果</th></tr><tr><td><code>\"A\".isalnum()</code></td><td><code>True</code></td></tr><tr><td><code>\"A\".isdigit()</code></td><td><code>False</code></td></tr><tr><td><code>\"5\".isalnum()</code></td><td><code>True</code></td></tr></table><p><b>规则</b>：<code>isalnum</code> = 字母或数字；只判字母用 <code>isalpha</code>，只判数字用 <code>isdigit</code>。</p>"
  },
  {
   "id": "I-16",
   "tag": "L04",
   "type": "mcq",
   "level": 2,
   "q": "<code>\"5\".isdigit()</code> 的值是什么？",
   "options": [
    "<code>True</code>",
    "<code>False</code>",
    "报错",
    "返回字符 <code>\"5\"</code>"
   ],
   "answerIndex": 0,
   "sol": "<p><b>例子</b>：比较三种判断对数字字符的结果。</p><table class=\"tbl\"><tr><th>字符</th><th>isalpha</th><th>isdigit</th><th>isalnum</th></tr><tr><td>\"5\"</td><td>False</td><td>True</td><td>True</td></tr><tr><td>\"a\"</td><td>True</td><td>False</td><td>True</td></tr></table><p><b>规则</b>：纯数字字符 <code>isdigit()</code> 为真；这三种方法都返回布尔值，不改原串。</p>"
  },
  {
   "id": "I-17",
   "tag": "L01",
   "type": "mcq",
   "level": 2,
   "q": "「求列表最大值：只比较前两个元素，大的那个就是最大值」——用哪个输入能证明它错？",
   "options": [
    "$[5,1]$",
    "$[1,5]$",
    "$[2,9,1]$",
    "$[7]$"
   ],
   "answerIndex": 2,
   "sol": "<p><b>例子</b>：只比前两个，长度 3 就漏。</p><table class=\"tbl\"><tr><th>输入</th><th>算法结果</th><th>真正最大值</th></tr><tr><td>$[5,1]$</td><td>5</td><td>5 ✓</td></tr><tr><td>$[2,9,1]$</td><td>2</td><td>9 ✗</td></tr></table><p><b>规则</b>：合法输入包含任意长度列表；只需一个反例（长度 3 且最大在第三个）就能推翻。</p>"
  },
  {
   "id": "I-18",
   "tag": "L07",
   "type": "num",
   "level": 2,
   "q": "线性查找在长度为 1000 的列表里找不存在的元素，最多比较多少次？",
   "answer": 1000,
   "sol": "<p><b>例子</b>：$[4,7,1,9,3]$ 里找 8：5 个元素全比一遍才知道没有。</p><table class=\"tbl\"><tr><th>比较</th><th>值</th><th>命中</th></tr><tr><td>1</td><td>4</td><td>否</td></tr><tr><td>2</td><td>7</td><td>否</td></tr><tr><td>…</td><td>…</td><td>…</td></tr><tr><td>1000</td><td>—</td><td>否</td></tr></table><p><b>规则</b>：确认“不存在”要看完 $n$ 个 → $O(n)$。</p>"
  },
  {
   "id": "I-19",
   "tag": "L07",
   "type": "num",
   "level": 2,
   "q": "在 $1024$ 个有序数据里做二分查找，最坏比较多少次？",
   "answer": 10,
   "sol": "<p><b>例子</b>：1024 每次砍半：1024→512→…→1。</p><table class=\"tbl\"><tr><th>轮</th><th>剩余</th></tr><tr><td>0</td><td>1024</td></tr><tr><td>1</td><td>512</td></tr><tr><td>5</td><td>32</td></tr><tr><td>10</td><td>1</td></tr></table><p><b>规则</b>：$\\lceil\\log_2 1024\\rceil=10$；$O(\\log n)$。</p>"
  },
  {
   "id": "I-20",
   "tag": "L07",
   "type": "num",
   "level": 2,
   "q": "在 $[1,3,5,7,9]$ 中二分查找 6（不存在），循环结束时 <code>low</code> 是多少？",
   "answer": 3,
   "sol": "<p><b>例子</b>：走一遍：6 比 5 大、比 7 小。</p><table class=\"tbl\"><tr><th>步</th><th>mid</th><th>比较</th><th>区间</th></tr><tr><td>1</td><td>下标 2，值 5</td><td>$5&lt;6$</td><td>右半 $[7,9]$</td></tr><tr><td>2</td><td>下标 3，值 7</td><td>$7&gt;6$</td><td>左半 $[]$</td></tr></table><p><b>规则</b>：<code>low</code> 停在第一个大于目标的下标 3，也就是插入位置。</p>"
  },
  {
   "id": "I-21",
   "tag": "L08",
   "type": "num",
   "level": 2,
   "q": "$[1,1,2,2,3]$ 用慢快指针去重，函数返回的值是多少？",
   "answer": 3,
   "sol": "<p><b>例子</b>：slow 是下一个写入位置，fast 扫全表。</p><table class=\"tbl\"><tr><th>fast</th><th>值</th><th>动作</th><th>数组</th></tr><tr><td>1</td><td>1</td><td>与 slow 相同，跳过</td><td>$[1,1,2,2,3]$</td></tr><tr><td>2</td><td>2</td><td>不同，slow=1 写入</td><td>$[1,2,2,2,3]$</td></tr><tr><td>4</td><td>3</td><td>不同，slow=2 写入</td><td>$[1,2,3,2,3]$</td></tr></table><p><b>规则</b>：返回 <code>slow+1=3</code>（新长度）；列表长度仍是 5，只是前 3 个有效。</p>"
  },
  {
   "id": "I-22",
   "tag": "L02",
   "type": "mcq",
   "level": 2,
   "q": "<code>for i in range(n):</code> 里套 <code>j=1; while j&lt;n: j*=2</code> 的复杂度是：",
   "options": [
    "$O(n)$",
    "$O(\\log n)$",
    "$O(n\\log n)$",
    "$O(n^2)$"
   ],
   "answerIndex": 2,
   "sol": "<p><b>例子</b>：$n=8$ 时内层每轮跑 3 次（$j=1,2,4$）。</p><table class=\"tbl\"><tr><th>外层</th><th>内层次数</th></tr><tr><td>$n$ 次</td><td>$\\log_2 n$ 次</td></tr><tr><td>合计</td><td>$n\\times\\log_2 n$</td></tr></table><p><b>规则</b>：外层 $n$ × 内层 $\\log n$ → $O(n\\log n)$；嵌套循环相乘。</p>"
  },
  {
   "id": "I-23",
   "tag": "L05",
   "type": "mcq",
   "level": 2,
   "q": "对 $[5,3,8,2]$ 做冒泡排序，第 1 趟结束后数组是什么？",
   "options": [
    "$[3,5,2,8]$",
    "$[3,5,8,2]$",
    "$[2,3,5,8]$",
    "$[5,3,8,2]$"
   ],
   "answerIndex": 0,
   "sol": "<p><b>例子</b>：相邻两两比较，大的往右挪。</p><table class=\"tbl\"><tr><th>比较</th><th>动作</th><th>数组</th></tr><tr><td>5 vs 3</td><td>换</td><td>$[3,5,8,2]$</td></tr><tr><td>5 vs 8</td><td>不换</td><td>$[3,5,8,2]$</td></tr><tr><td>8 vs 2</td><td>换</td><td>$[3,5,2,8]$</td></tr></table><p><b>规则</b>：一趟只把当前最大值 8 送到末尾，其余位置未必有序。</p>"
  },
  {
   "id": "I-24",
   "tag": "L06",
   "type": "num",
   "level": 2,
   "q": "$[4,2,3,1]$ 有多少个逆序对？",
   "answer": 5,
   "sol": "<p><b>例子</b>：逐对检查 $i&lt;j$ 且 $a[i]&gt;a[j]$。</p><table class=\"tbl\"><tr><th>对</th><th>逆序</th></tr><tr><td>(4,2)</td><td>是</td></tr><tr><td>(4,3)</td><td>是</td></tr><tr><td>(4,1)</td><td>是</td></tr><tr><td>(2,1)</td><td>是</td></tr><tr><td>(3,1)</td><td>是</td></tr><tr><td>(2,3)</td><td>否</td></tr></table><p><b>规则</b>：共 5 对；这也等于插入排序处理该数组时的移动次数。</p>"
  }
 ]
});
