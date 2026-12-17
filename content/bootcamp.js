window.HS = window.HS || {};

window.HS.bootcamp = {
  title: "易错动作营 · 16 个动作",
  subtitle: "这些都是“知道但会写错”的地方。每一式给识别信号 + 动作清单 + 限时练习，做完标记“已过”。",
  units: [
    {
      id: "u1", no: 1, name: "数操作：先写次数，再化简",
      trigger: "题目问“复杂度 / 操作次数 / 比较次数”，或者你看到一段有循环的代码。",
      why: "复杂度的定义就是“操作次数随规模的增长”，不是运行时间。先把次数数成一个关于 $n$ 的式子，化简是下一步的事。跳过“数”直接报答案，是这类题最常见的失分点。",
      steps: [
        "找出循环变量与它跑多少轮：<code>range(n)</code> 是 $n$ 轮，<code>range(n-1)</code> 是 $n-1$ 轮，<code>while i&lt;n: i*=2</code> 是 $\\log_2 n$ 轮。",
        "看循环体里做几次常数操作（比较、加法、赋值各算一次）。",
        "嵌套就把内外层次数相乘；先后执行就分别数完再取大。",
        "写出未化简的式子（如 $\\frac{n(n-1)}{2}$、$n+1$、$2n^2+5$）。",
        "再化简（下一步动作）。"
      ],
      formula: [
        { q: "单层 <code>for i in range(n)</code>", a: "次数 $n$" },
        { q: "双层都 <code>range(n)</code>", a: "$n^2$" },
        { q: "内层 <code>range(i)</code>", a: "$\\frac{n(n-1)}{2}$" },
        { q: "每轮减半", a: "$\\log_2 n$" },
        { q: "n=10 的冒泡比较", a: "$1+\\cdots+9=45$" }
      ],
      check: "能不看答案写出 $1+2+\\cdots+(n-1)=\\frac{n(n-1)}{2}$ 的推导。",
      example: {
        q: "数出 <code>for i in range(n): for j in range(i): s += 1</code> 的加法次数。",
        a: "$i=0$ 时 0 次，$i=1$ 时 1 次，……，$i=n-1$ 时 $n-1$ 次。总次数 $0+1+\\cdots+(n-1)=\\frac{n(n-1)}{2}$。"
      },
      trap: "不要一看到两层循环就写 $n^2$：内层若是 <code>range(i)</code> 或 <code>range(10)</code>，结果不同。",
      problems: [
        { id: "u1-1", level: 1, type: "num", q: "<code>for i in range(100): s += 1</code> 执行多少次加法？", answer: 100, tol: 0,
          hint: "range(100) 有几个数？", sol: "0 到 99 共 100 个数 → 100 次加法，复杂度 $O(n)$（这里 $n=100$）。" },
        { id: "u1-2", level: 2, type: "num", q: "<code>for i in range(n): for j in range(i): ...</code>，当 $n=5$ 时内层合计执行几次？", answer: 10, tol: 0,
          hint: "$0+1+2+3+4$。", sol: "$0+1+2+3+4=10=\\frac{5\\times4}{2}$。" },
        { id: "u1-3", level: 2, type: "num", q: "<code>while i &lt; n: i *= 2</code>，$n=64$ 时循环体执行几次？", answer: 6, tol: 0,
          hint: "$1,2,4,\\dots$ 什么时候到 64？", sol: "$i$ 依次 $1,2,4,8,16,32$ 时满足 $i&lt;64$，到 64 退出 → 6 次，即 $\\log_2 64$。" },
        { id: "u1-4", level: 3, type: "num", q: "冒泡排序处理 $n=6$ 的数组，最坏比较次数？", answer: 15, tol: 0,
          hint: "$\\frac{6\\times5}{2}$。", sol: "$5+4+3+2+1=15$。" }
      ]
    },
    {
      id: "u2", no: 2, name: "化简：去常数、留最大项",
      trigger: "拿到一个次数式子，要写成 $O(\\cdot)$ 的最终答案。",
      why: "大 $O$ 只描述“$n$ 很大时怎么长”。系数和低阶项在 $n$ 大时不起作用，所以定义里允许乘常数 $c$ 并只看 $n&gt;N$ 的部分。这就是“去常数、留最大项”的依据。",
      steps: [
        "把式子按项展开：最高次项、低次项、常数项。",
        "丢掉所有低次项和常数项。",
        "丢掉最高次项的系数。",
        "特殊项保留形状：$\\log n$、$n\\log n$、$n^2$、$2^n$。",
        "写答案时括号里只留一项，例如 $O(n^2)$，不写 $O(3n^2+2n)$。"
      ],
      formula: [
        { q: "$O(3n^2+5n+7)$", a: "$O(n^2)$" },
        { q: "$O(\\frac{n(n-1)}{2})$", a: "$O(n^2)$" },
        { q: "$O(n+100)$", a: "$O(n)$" },
        { q: "$O(2\\log n + 5)$", a: "$O(\\log n)$" },
        { q: "$O(n)+O(n^2)$", a: "$O(n^2)$（相加取大）" }
      ],
      check: "看到 $\\frac{n(n-1)}{2}$ 能立刻说出 $O(n^2)$，而不是纠结系数 $\\frac12$。",
      example: { q: "化简 $T(n)=2n^2+100n+5000$。", a: "最高次 $n^2$；$n=1000$ 时 $2n^2=2\\times10^6$，$100n=10^5$，常数 5000，二次项主导 → $O(n^2)$。" },
      trap: "不要把“先扫描再排序”写成 $O(n^3)$：先后执行是相加，$O(n)+O(n^2)=O(n^2)$。",
      problems: [
        { id: "u2-1", level: 1, type: "fill", q: "$O(5n+3)=$ ?", answerAny: ["o(n)", "O(n)", "n"], hint: "去常数、留最大项。", sol: "最高次是 $n$，系数 5、常数 3 都丢掉 → $O(n)$。" },
        { id: "u2-2", level: 1, type: "fill", q: "$O(\\frac{n(n-1)}{2})=$ ?", answerAny: ["o(n^2)", "O(n^2)", "n^2", "O(n²)"], hint: "展开是 $\\frac{n^2}{2}-\\frac{n}{2}$。", sol: "展开后最高次 $n^2$，系数丢掉 → $O(n^2)$。" },
        { id: "u2-3", level: 2, type: "mcq", q: "$O(n)+O(n\\log n)$ 等于：", options: ["$O(n)$", "$O(n\\log n)$", "$O(n^2\\log n)$", "$O(\\log n)$"], answerIndex: 1,
          hint: "取较大的那一项。", sol: "顺序相加取大者：$n\\log n$ 增长快于 $n$ → $O(n\\log n)$。" },
        { id: "u2-4", level: 3, type: "mcq", q: "下面哪个化简<b>错误</b>？", options: ["$O(2n^2)=O(n^2)$", "$O(n+\\log n)=O(n)$", "$O(3n+100)=O(3n)$", "$O(n^2+n)=O(n^2)$"], answerIndex: 2,
          hint: "大 O 里不留系数。", sol: "$O(3n+100)$ 应写成 $O(n)$；保留系数 3 不符合大 O 的写法。" }
      ]
    },
    {
      id: "u3", no: 3, name: "循环边界：三个数字的来历",
      trigger: "写选择/冒泡/插入排序，或任何“倒着遍历”“相邻访问”的循环。",
      why: "边界写错通常<b>不报错</b>，只是结果错或白算——所以必须知道每个数字在防什么。<code>range(n-1)</code> 防的是“最后一趟只剩一个元素”；<code>-1-i</code> 的 $-1$ 防 <code>a[j+1]</code> 越界，$-i$ 是末尾已排好的 $i$ 个；<code>j &gt;= 0</code> 防 <code>a[-1]</code> 取值错。",
      steps: [
        "先问：循环体访问的最大下标是多少？让它 $\\le n-1$。",
        "选择排序外层 <code>range(len(a)-1)</code>：第 $i$ 趟处理 $[i,n-1]$，最后一趟只剩 1 个元素不用比。",
        "冒泡内层 <code>range(len(a)-1-i)</code>：访问 $a[j+1]$，$j$ 最大 $n-2-i$。",
        "插入内层 <code>while j &gt;= 0 and a[j] &gt; key</code>：先判边界再取值。",
        "倒着删：<code>range(len(a)-1, -1, -1)</code>，终点必须写 $-1$ 才能取到 0。"
      ],
      formula: [
        { q: "选择外层", a: "<code>range(n-1)</code>" },
        { q: "冒泡内层", a: "<code>range(n-1-i)</code>" },
        { q: "插入 while", a: "<code>while j &gt;= 0 and a[j] &gt; key</code>" },
        { q: "倒序", a: "<code>range(n-1, -1, -1)</code>" },
        { q: "访问 <code>a[j+1]</code>", a: "$j\\le n-2$" }
      ],
      check: "能说出 <code>range(n-1-i)</code> 里两个减号各防什么。",
      example: { q: "把冒泡内层写成 <code>range(len(a)-1)</code> 会怎样？", a: "不报错，但每趟都比到末尾：末尾已排好的元素被白比，比较次数从 $\\frac{n(n-1)}{2}$ 变成 $(n-1)^2$，复杂度仍 $O(n^2)$ 但常数变大。" },
      trap: "<code>range(n, -1, -1)</code> 会访问 $a[n]$ 越界；<code>range(n-1, 0, -1)</code> 会漏掉下标 0。",
      problems: [
        { id: "u3-1", level: 1, type: "num", q: "选择排序处理 $n=7$ 的数组，外层循环执行几次？", answer: 6, tol: 0,
          hint: "<code>range(n-1)</code>。", sol: "$i=0..5$ 共 6 次（$n-1$）。" },
        { id: "u3-2", level: 2, type: "mcq", q: "冒泡排序第 $i=2$ 趟（从 0 数），<code>len(a)=10</code>，内层范围是：", options: ["<code>range(9)</code>", "<code>range(7)</code>", "<code>range(10)</code>", "<code>range(8)</code>"], answerIndex: 1,
          hint: "$n-1-i=10-1-2$。", sol: "$10-1-2=7$ → <code>range(7)</code>，末尾 2 个已排好。" },
        { id: "u3-3", level: 2, type: "mcq", q: "倒着删除列表元素，正确的循环是：", options: ["<code>for i in range(len(a))</code>", "<code>for i in range(len(a)-1, -1, -1)</code>", "<code>for i in range(len(a)-1, 0, -1)</code>", "<code>for i in range(len(a), -1, -1)</code>"], answerIndex: 1,
          hint: "终点要包含 0。", sol: "B 从 $n-1$ 到 0 全部覆盖；C 漏掉 0；D 从 $n$ 开始越界。" },
        { id: "u3-4", level: 3, type: "mcq", q: "插入排序内层写成 <code>while a[j] &gt; key and j &gt;= 0:</code>，问题是什么？", options: ["没问题", "当 $j=-1$ 时会访问 $a[-1]$，取到最后一个元素，逻辑错", "会死循环", "会少比较一次"], answerIndex: 1,
          hint: "<code>and</code> 从左往右短路。", sol: "左边先执行：$j=-1$ 时访问 $a[-1]$ 得到最后一个元素（Python 不报错），比较结果无意义，排序错乱。" }
      ]
    },
    {
      id: "u4", no: 4, name: "原地修改 vs 返回新值：看返回值",
      trigger: "题目要求“原地（in-place）”、或者你写了 <code>a = a.sort()</code>、<code>b = a</code>。",
      why: "Python 用返回值区分两类操作：原地修改的返回 <code>None</code>（<code>sort</code>、<code>append</code>、<code>reverse</code>、<code>remove</code>），生成新对象的返回新值（<code>sorted</code>、<code>reversed</code>、切片、<code>replace</code>）。把返回 <code>None</code> 的结果赋给变量，是“排序后列表变成 None”这类 bug 的根因。",
      steps: [
        "先问：这个操作是改原对象，还是造新对象？",
        "改原对象的方法：<code>append/insert/pop/remove/sort/reverse</code> → 返回 <code>None</code>，不要接返回值。",
        "造新对象：<code>sorted/sorted(reverse=)/s[::-1]/s.replace/s.strip/split/join</code> → 原对象不动。",
        "题目要“原地”，函数里直接改参数，不要 <code>return</code> 新列表（除非题面要求）。",
        "<code>b = a</code> 是别名；要副本用 <code>a[:]</code>、<code>list(a)</code>、<code>a.copy()</code>。"
      ],
      formula: [
        { q: "<code>a.sort()</code>", a: "原地，返回 <code>None</code>" },
        { q: "<code>sorted(a)</code>", a: "新列表，$O(n\\log n)$，稳定" },
        { q: "<code>a.reverse()</code>", a: "原地，返回 <code>None</code>" },
        { q: "<code>a[::-1]</code>", a: "新列表" },
        { q: "<code>s.strip()</code>", a: "新字符串" }
      ],
      check: "能说出“哪些操作返回 None”，并解释 <code>a = a.sort()</code> 为什么把列表变成 <code>None</code>。",
      example: { q: "<code>a=[3,1,2]; b=a.sort()</code> 后 <code>a</code>、<code>b</code> 各是什么？", a: "<code>a</code> 变成 <code>[1,2,3]</code>（原地排序），<code>b</code> 是 <code>None</code>（sort 不返回列表）。" },
      trap: "函数里 <code>a = a[:]</code> 只是让局部名字指向新列表，外面原列表不变——要原地改就直接操作参数。",
      problems: [
        { id: "u4-1", level: 1, type: "mcq", q: "<code>a = [3,1,2]; a = a.sort()</code> 之后 <code>a</code> 是什么？", options: ["<code>[1,2,3]</code>", "<code>None</code>", "<code>[3,1,2]</code>", "报错"], answerIndex: 1,
          hint: "sort 返回什么？", sol: "<code>sort()</code> 原地排序并返回 <code>None</code>，所以 <code>a</code> 被赋成 <code>None</code>（原列表其实已排好，但名字丢了）。" },
        { id: "u4-2", level: 1, type: "mcq", q: "下面哪个操作会返回新列表（原列表不变）？", options: ["<code>a.append(0)</code>", "<code>a.sort()</code>", "<code>sorted(a)</code>", "<code>a.reverse()</code>"], answerIndex: 2,
          hint: "内置函数 vs 方法。", sol: "<code>sorted</code> 是内置函数，返回新列表；其余三个都是原地方法，返回 <code>None</code>。" },
        { id: "u4-3", level: 2, type: "mcq", q: "题目要求“原地删除所有等于 $t$ 的元素”，下面哪个符合？", options: ["<code>return [x for x in a if x != t]</code>", "倒着遍历并 <code>a.pop(i)</code>，最后不 <code>return</code> 新列表", "<code>a = [x for x in a if x != t]</code>", "<code>b = a[:]; return b</code>"], answerIndex: 1,
          hint: "原地 = 改传进来的那个列表对象。", sol: "倒着 <code>pop</code> 直接修改参数对象；其它三个都造了新列表（A 返回新列表、C 只改局部名字、D 返回副本）。" },
        { id: "u4-4", level: 3, type: "mcq", q: "<code>b = a</code> 之后对 <code>b</code> 做 <code>b.append(9)</code>，<code>a</code> 会变吗？", options: ["不会，b 是副本", "会，两个名字指向同一对象", "取决于元素类型", "会报错"], answerIndex: 1,
          hint: "赋值复制的是“引用”。", sol: "会：<code>b = a</code> 只复制引用，两个名字指向同一个列表，通过 $b$ 修改就是修改 $a$。" }
      ]
    },
    {
      id: "u5", no: 5, name: "稳定性：看“谁跟谁比、跨不跨等号”",
      trigger: "题目问“稳定 / 不稳定”，或者要比较两种排序谁更好。",
      why: "稳定 = 值相等的元素排序后相对次序不变。判据只有一条：<b>比较时遇到相等元素，会不会把它挪到另一边</b>。相邻比较 + 严格大于才交换 → 稳定；远距离交换可能跨过相等元素 → 不稳定。",
      steps: [
        "找到算法里“交换/移动”发生的位置。",
        "问：两个相等元素会不会被交换？只有当比较用严格不等号、且只与相邻元素换时，才不会。",
        "选择排序：把后面的最小元素换到前面，会跨过相等的元素 → 不稳定。",
        "冒泡：<code>a[j] &gt; a[j+1]</code> 才换，相等不动 → 稳定。",
        "插入：<code>a[j] &gt; key</code> 才挪，相等就停 → 稳定。"
      ],
      formula: [
        { q: "选择排序", a: "不稳定（远距离交换跨等号）" },
        { q: "冒泡排序", a: "稳定（相邻 + 严格大于）" },
        { q: "插入排序", a: "稳定（shift + 严格大于）" },
        { q: "判定口诀", a: "远距离换 → 不稳；相邻比、严大于 → 稳" }
      ],
      check: "能用 $[2_a,2_b,1]$ 说明选择排序为什么不稳定。",
      example: { q: "$[2_a,2_b,1]$ 做选择排序，第 1 趟后两个 2 的次序？", a: "最小是 1（下标 2），与 $a[0]=2_a$ 交换 → $[1,2_b,2_a]$，两个 2 的次序反了 → 不稳定。" },
      trap: "别把“比较次数少”当成稳定；也别因为插入排序用了 while 就以为不稳定——判断依据是“相等时停不停”。",
      problems: [
        { id: "u5-1", level: 1, type: "mcq", q: "三种排序中<b>不稳定</b>的是：", options: ["选择排序", "冒泡排序", "插入排序", "三者都稳定"], answerIndex: 0,
          hint: "谁做远距离交换？", sol: "选择排序把最小值从后面换到前面，可能跨过相等的元素 → 不稳定。" },
        { id: "u5-2", level: 2, type: "mcq", q: "把插入排序的条件 <code>a[j] &gt; key</code> 改成 <code>a[j] &gt;= key</code>，会怎样？", options: ["结果不变，仍稳定", "变成不稳定（相等的元素会被挪到右边）", "排序结果错误", "变成 $O(n)$"], answerIndex: 1,
          hint: "相等时还挪，等于让后来的元素越过前面的。", sol: "<code>&gt;=</code> 时相等也继续左移，<code>key</code> 被放到相等元素左边，相对次序反转 → 不稳定（结果仍有序，但稳定性破坏）。" },
        { id: "u5-3", level: 2, type: "num", q: "$[1,1,2]$ 用选择排序，第 1 趟最多交换几次？（答案是 0 或 1）", answer: 0, tol: 0,
          hint: "最小元素已经在 $a[0]$。", sol: "最小是 1 且已在 $a[0]$，<code>smallest == i</code>，不交换 → 0 次。" },
        { id: "u5-4", level: 3, type: "mcq", q: "为什么“稳定性”在真实场景重要？", options: ["让排序更快", "让相同键的记录保持原来的先后（如先按姓名排、再按分数排）", "让内存更省", "让代码更短"], answerIndex: 1,
          hint: "想想多关键字排序。", sol: "多关键字排序依赖稳定：先按次要关键字排，再按主要关键字稳定排序，相同主要关键字内部仍保持次要顺序。不稳定排序会打乱这一步。" }
      ]
    },
    {
      id: "u6", no: 6, name: "把 $O(n^2)$ 的拼串/切片改成 $O(n)$",
      trigger: "看到循环里有 <code>s += x</code>、<code>s = s[1:]</code>、<code>a = a[1:]</code>、<code>in</code> 查子串。",
      why: "Python 的字符串和切片都<b>复制</b>：<code>s += c</code> 每次造一个更长的串，<code>s[1:]</code> 每次复制剩下的全部。循环里做 $n$ 次复制，总代价 $1+2+\\cdots+n=O(n^2)$。改成“先收集、最后一次拼”就把复制次数降到 1。",
      steps: [
        "先找循环体里的复制型操作：<code>+=</code>、<code>s = s[...]</code>、<code>list[:]</code>、<code>in</code> 长串。",
        "把片段收进列表：<code>parts.append(x)</code>。",
        "循环结束后一次拼：<code>\"\".join(parts)</code>（或 <code>\"sep\".join(...)</code>）。",
        "若需要反复从头部取，改用下标 <code>i</code> 移动而不是 <code>s = s[1:]</code>。",
        "判断是否真省了：总复制量从 $O(n^2)$ 降到 $O(n)$。"
      ],
      formula: [
        { q: "<code>s += c</code> 循环 n 次", a: "$O(n^2)$（总复制 $\\frac{n(n+1)}{2}$）" },
        { q: "<code>\"\".join(parts)</code>", a: "$O(n)$" },
        { q: "<code>s = s[1:]</code> 循环 n 次", a: "$O(n^2)$" },
        { q: "<code>s[i]</code> 按下标", a: "$O(1)$" },
        { q: "<code>c in \"aeiou\"</code>", a: "$O(1)$（短常量）" }
      ],
      check: "能把“循环 += 拼字符串”改写为 join 版本，并说明为什么是 $O(n)$。",
      example: { q: "把 <code>out = \"\"</code> 后循环 <code>out += ch</code> 改成 $O(n)$。", a: "<code>parts = []</code> → 循环 <code>parts.append(ch)</code> → <code>out = \"\".join(parts)</code>。join 先求总长、一次分配、一次写满。" },
      trap: "<code>parts.append(ch)</code> 本身摊销 $O(1)$；<code>\"\".join(parts)</code> 只做一次复制，所以整体 $O(n)$。别在循环里又写 <code>out += x</code>。",
      problems: [
        { id: "u6-1", level: 1, type: "mcq", q: "循环里 <code>s += c</code>（$n$ 次，每次一个字符）的复杂度是：", options: ["$O(1)$", "$O(n)$", "$O(n^2)$", "$O(\\log n)$"], answerIndex: 2,
          hint: "每次都要复制整串。", sol: "总复制 $1+2+\\cdots+n=O(n^2)$。" },
        { id: "u6-2", level: 2, type: "num", q: "用 <code>+=</code> 逐字符拼出 100 字符的串，共复制约多少个字符？", answer: 5050, tol: 0,
          hint: "$1+2+\\cdots+100$。", sol: "$\\frac{100\\times101}{2}=5050$。" },
        { id: "u6-3", level: 2, type: "mcq", q: "下面的改写哪个是 $O(n)$？", options: ["<code>for c in s: out = out + c</code>", "<code>out = \"\".join([c for c in s])</code>", "<code>for c in s: out = out + c; out = out.strip()</code>", "<code>for c in s: out = c + out</code>（每次前插）"], answerIndex: 1,
          hint: "先收集，最后一次拼。", sol: "B 用列表推导收集再 join，总 $O(n)$；A、C、D 都在循环里复制整串 → $O(n^2)$。" },
        { id: "u6-4", level: 3, type: "mcq", q: "为什么 <code>s = s[1:]</code> 在循环里是 $O(n^2)$？", options: ["切片本身很慢", "每次切片都复制剩下的所有字符", "因为它创建了列表", "因为 Python 字符串不可变"], answerIndex: 1,
          hint: "切片返回新串，代价是复制的长度。", sol: "第 1 次复制 $n-1$ 个，第 2 次 $n-2$ 个……总和 $O(n^2)$。改用下标 <code>i</code> 前进，避免复制。" }
      ]
    }
    ,
    {
      id: "u7", no: 7, name: "插入排序：挪一格，再落位",
      trigger: "题目问“插入排序每一趟做了什么 / 移动次数是多少 / 为什么稳定”。",
      why: "插入排序与选择、冒泡最大的区别是“挪（shift）”而不是“换（swap）”：大的元素整体右移一格，空出的位置放 key。移动次数恰好等于逆序对数量，所以近有序数据特别快。",
      steps: [
        "先存 <code>key = a[i]</code>：不存住，第一次右移就把它覆盖了。",
        "j 从 <code>i-1</code> 往左走；条件写 <code>j &gt;= 0 and a[j] &gt; key</code>，两边的顺序不能反。",
        "满足条件就 <code>a[j+1] = a[j]</code>（挪），然后 <code>j -= 1</code>。",
        "循环结束时 <code>a[j+1]</code> 就是空位，把 key 放回去。",
        "比较用严格 <code>&gt;</code>：相等就停，保证稳定。"
      ],
      formula: [
        { q: "最好（已有序）比较次数", a: "$n-1$" },
        { q: "最坏（逆序）比较次数", a: "$\\frac{n(n-1)}{2}$" },
        { q: "移动次数", a: "等于逆序对数量" },
        { q: "稳定吗", a: "稳定（严格 &gt; 才挪）" },
        { q: "复杂度", a: "$O(n^2)$ 时间，$O(1)$ 额外空间" }
      ],
      check: "能对 <code>[5,2,4,1]</code> 手推出 5 次移动，并说出 5 就是逆序对数量。",
      example: {
        q: "<code>[5,2,4,1]</code> 做插入排序，写出每轮数组与移动次数。",
        a: "<code>[5]</code> → 插 2，挪 1 次 → <code>[2,5,4,1]</code> → 插 4，挪 1 次 → <code>[2,4,5,1]</code> → 插 1，挪 3 次 → <code>[1,2,4,5]</code>。共 5 次移动，正好等于 5 个逆序对。"
      },
      trap: "把 <code>&gt;</code> 写成 <code>&gt;=</code>：相等元素也会被挪，相对次序被打乱 → 不稳定；把 <code>j &gt;= 0</code> 写到右边：<code>a[-1]</code> 不报错，却取到最后一个元素，结果莫名其妙。",
      problems: [
        { id: "u7-1", level: 1, type: "num", q: "<code>[5,2,4,1]</code> 用插入排序，一共挪几次？", answer: 5, tol: 0,
          hint: "数逆序对：有几对前面的数比后面的大？", sol: "逆序对 (5,2)(5,4)(5,1)(2,1)(4,1) 共 5 个 → 挪 5 次。" },
        { id: "u7-2", level: 2, type: "num", q: "已排好序的 8 个元素做插入排序，一共比较多少次？", answer: 7, tol: 0,
          hint: "每个元素只需和前一个比一次就停。", sol: "第一个不用比，后面 7 个各比 1 次 → $n-1=7$。" },
        { id: "u7-3", level: 2, type: "mcq", q: "为什么 <code>while j &gt;= 0 and a[j] &gt; key</code> 里要把 <code>j &gt;= 0</code> 写在左边？", options: ["Python 要求这样写", "短路求值：左边为假时右边不再算，避免 a[-1]", "这样比较更快", "为了稳定"], answerIndex: 1,
          hint: "and 从左到右算。", sol: "左边为假直接停；写在右边的话，$j=-1$ 时会先算 <code>a[-1] &gt; key</code>，取到最后一个元素，结果错误。" },
        { id: "u7-4", level: 3, type: "mcq", q: "把插入排序的比较从 <code>a[j] &gt; key</code> 改成 <code>a[j] &gt;= key</code>，会怎样？", options: ["结果和原来一样", "排序结果变错", "排序不再稳定", "死循环"], answerIndex: 2,
          hint: "相等的元素会不会被挪？", sol: "相等也挪，key 被放到相等元素左边，相对次序反转 → 不稳定。排序结果仍有序。" }
      ]
    },
    {
      id: "u8", no: 8, name: "二分：三条规则一个都不能少",
      trigger: "题目里出现“有序”“找位置 / 插入点 / 最小可行速度”这类词。",
      why: "二分每轮把候选区间砍一半，靠的是闭区间不变式：target 若存在，一定还在 [low, high] 里。三条规则——区间条件、中点、移动方式——缺一条就会漏元素或死循环。",
      steps: [
        "<code>low, high = 0, len(a)-1</code>：闭区间，两端都可能是答案。",
        "<code>while low &lt;= high</code>：<code>low == high</code> 时还剩一个元素没比。",
        "<code>mid = (low + high) // 2</code>：整除保证是合法下标。",
        "比完把 mid 排除：<code>low = mid + 1</code> 或 <code>high = mid - 1</code>。",
        "找不到时 <code>low</code> 就是插入位置；找第一个出现要记 result 再往左收。"
      ],
      formula: [
        { q: "最多比较次数", a: "$\\lceil\\log_2(n+1)\\rceil$" },
        { q: "$n=10$", a: "4 次" },
        { q: "$n=1\\,000$", a: "10 次" },
        { q: "$n=10^6$", a: "20 次" },
        { q: "前提", a: "数组必须有序" }
      ],
      check: "能说清 <code>low &lt; high</code> 为什么漏元素、<code>low = mid</code> 为什么会死循环。",
      example: {
        q: "在 <code>[2,5,8,12,16,23,38,56,72,91]</code> 里查 23，写每轮的 low/high/mid。",
        a: "low=0,high=9 → mid=4，16&lt;23 → low=5；low=5,high=9 → mid=7，56&gt;23 → high=6；low=5,high=6 → mid=5，23==23 命中，返回 5。3 次比较。"
      },
      trap: "把 <code>mid</code> 留在区间里（<code>low = mid</code>）：区间不变，循环永远退不出去，测试会报 TIMEOUT；写 <code>low &lt; high</code>：长度为 1 的区间被跳过，漏掉最后一个元素。",
      problems: [
        { id: "u8-1", level: 1, type: "num", q: "有序的 1024 个元素，二分最坏比较多少次？", answer: 10, tol: 0,
          hint: "1024 是 2 的几次方？", sol: "$2^{10}=1024$，最多 10 次。" },
        { id: "u8-2", level: 2, type: "mcq", q: "把循环写成 <code>while low &lt; high</code> 会怎样？", options: ["多比较一次", "漏掉最后一个元素", "死循环", "结果不变"], answerIndex: 1,
          hint: "low==high 时区间里还有元素吗？", sol: "闭区间下 low==high 还剩下标为 low 的元素，不进循环就永远不比它，可能把“找到”误判成没找到。" },
        { id: "u8-3", level: 2, type: "num", q: "<code>[1,3,5,7]</code> 里找 4 的插入位置（保持有序），插入后下标是几？", answer: 2, tol: 0,
          hint: "4 应排在 3 和 5 之间。", sol: "插入后为 <code>[1,3,4,5,7]</code>，4 的下标是 2；二分结束 <code>low=2</code>。" },
        { id: "u8-4", level: 3, type: "mcq", q: "下面哪种写法会导致死循环？", options: ["<code>low = mid + 1</code>", "<code>high = mid - 1</code>", "<code>low = mid</code>", "<code>return mid</code>"], answerIndex: 2,
          hint: "区间长度会不会变？", sol: "<code>low = mid</code> 时新区间可能还是 [low, high]，长度不减 → 永远循环；必须 mid±1 把 mid 排除。" }
      ]
    },
    {
      "id": "u9",
      "no": 9,
      "name": "双指针：两端淘汰，慢快写入",
      "trigger": "题目里出现“回文 / 反转 / 有序配对 / 原地删除 / 去重 / 合并”这类词。",
      "why": "双指针用两个下标代替两层循环：两端向中间每轮至少排除一个候选；慢快指针把“读”和“写”分开，只扫一遍就完成原地修改。",
      "steps": [
        "两端：<code>left = 0</code>、<code>right = len(a) - 1</code>，<code>while left &lt; right</code>。",
        "跳字符与比较必须 <code>if / elif / else</code> 互斥，一轮只走一条路。",
        "有序配对：和偏小抬 <code>left</code>，偏大降 <code>right</code>，一轮淘汰一个。",
        "慢快：<code>slow</code> 是写入口，<code>fast</code> 读；满足条件才写，写后 <code>slow += 1</code>。",
        "返回 <code>slow</code> 当保留长度；列表长度不变，尾部旧值留着。"
      ],
      "formula": [
        {
          "q": "两端循环上界",
          "a": "$n$ 轮，$O(n)$"
        },
        {
          "q": "回文比较 / 反转交换",
          "a": "$\\lfloor n/2 \\rfloor$ 次"
        },
        {
          "q": "慢快去零",
          "a": "$O(n)$ 时间 / $O(1)$ 空间"
        },
        {
          "q": "合并两表",
          "a": "$O(n+m)$，尾部各补 while"
        }
      ],
      "check": "能说清 slow 是“写入口”不是“删除计数”，并解释两端配对为什么一轮只能动一个指针。",
      "example": {
        "q": "<code>[5,12,3,8]</code> 找和 20 的一对。",
        "a": "排序 <code>[3,5,8,12]</code>；3+12=15&lt;20 抬 left；5+12=17&lt;20 再抬；8+12=20 → 返回 (8,12)。"
      },
      "trap": "两个 <code>if</code> 并列（同时动两个指针、或跳字符与比较同时发生）→ 跳过答案或越界；把 <code>slow</code> 当“删掉了几个” → 返回长度错。",
      "problems": [
        {
          "id": "u9-1",
          "level": 1,
          "type": "num",
          "q": "长度 10 的列表两端原地反转，交换几次？",
          "answer": 5,
          "tol": 0,
          "hint": "每轮交换一对。",
          "sol": "$\\lfloor 10/2 \\rfloor = 5$ 次。"
        },
        {
          "id": "u9-2",
          "level": 1,
          "type": "mcq",
          "q": "慢快指针里 <code>slow</code> 的含义是？",
          "options": [
            "删掉的个数",
            "下一个写入位置",
            "当前读位置",
            "原长度"
          ],
          "answerIndex": 1,
          "hint": "写一个就 +1。",
          "sol": "slow 指向下一个写入口，值也等于已保留个数。"
        },
        {
          "id": "u9-3",
          "level": 2,
          "type": "num",
          "q": "<code>[0,3,0,5]</code> 原地去零后返回几？",
          "answer": 2,
          "tol": 0,
          "hint": "只保留 3 和 5。",
          "sol": "3 写到 0、5 写到 1，返回 2；列表变成 <code>[3,5,0,5]</code>。"
        },
        {
          "id": "u9-4",
          "level": 2,
          "type": "mcq",
          "q": "有序配对时和<b>偏小</b>，应该？",
          "options": [
            "抬 <code>left</code>",
            "降 <code>right</code>",
            "两边一起动",
            "放弃"
          ],
          "answerIndex": 0,
          "hint": "最小的数配最大的都不够。",
          "sol": "最小的配最大的都不够，它和谁都到不了 target，整体淘汰 → 抬 left。"
        }
      ]
    },
    {
      "id": "u10",
      "no": 10,
      "name": "Stacks: top, pop and the call stack",
      "trigger": "The question says last-in first-out, undo, brackets, or a traceback / function frames.",
      "why": "A stack is a Python list whose top is the END. <code>append</code> and <code>pop</code> at the end are O(1); the top without removing is <code>items[-1]</code>. A function call pushes a frame and a return pops it — the most recent call returns first.",
      "steps": [
        "Push: <code>items.append(x)</code>. Pop: <code>items.pop()</code>. Peek: <code>items[-1]</code>.",
        "Never pop or peek on an empty stack: test <code>len(items) &gt; 0</code> first.",
        "Balanced brackets: push each opener; on a closer the stack must be non-empty and its top must match, then pop.",
        "After the scan the stack must be empty; a leftover opener means unbalanced.",
        "Traceback: the deepest (current) call is at the top; the first call is at the bottom."
      ],
      "formula": [
        {
          "q": "push / pop / peek",
          "a": "all O(1)"
        },
        {
          "q": "pop on an empty stack",
          "a": "IndexError: pop from empty list"
        },
        {
          "q": "balanced brackets",
          "a": "O(n) time, O(n) stack"
        },
        {
          "q": "call stack order",
          "a": "LIFO — last called, first returned"
        }
      ],
      "check": "Can you say why you must test the length before a pop, and what the bottom of a traceback is?",
      "example": {
        "q": "What does <code>balanced(\"([()])\")</code> return when the top of the stack is checked before every pop?",
        "a": "True: every closer matches the top, and after the scan the stack is empty."
      },
      "trap": "Using index 0 as the top; forgetting the empty-stack test; or declaring a result True without checking that the final stack is empty.",
      "problems": [
        {
          "id": "u10-1",
          "level": 1,
          "type": "mcq",
          "q": "A stack is <code>items = [3, 8, 5]</code>. After <code>items.append(7)</code> and <code>items.pop()</code>, what is <code>items[-1]</code>?",
          "options": [
            "3",
            "8",
            "5",
            "7"
          ],
          "answerIndex": 2,
          "hint": "The top is the end of the list.",
          "sol": "append(7) gives [3,8,5,7]; pop() removes 7; items[-1] is 5."
        },
        {
          "id": "u10-2",
          "level": 1,
          "type": "mcq",
          "q": "Which line reads the top of a stack WITHOUT removing it?",
          "options": [
            "<code>items.pop()</code>",
            "<code>items.append(x)</code>",
            "<code>items[-1]</code>",
            "<code>items[0]</code>"
          ],
          "answerIndex": 2,
          "hint": "Read the end, do not remove.",
          "sol": "items[-1] returns the last item; pop() removes it, and items[0] would be the bottom."
        },
        {
          "id": "u10-3",
          "level": 2,
          "type": "mcq",
          "q": "A stack is empty. What happens on <code>items.pop()</code>?",
          "options": [
            "It returns None",
            "It returns []",
            "It raises IndexError",
            "It returns 0"
          ],
          "answerIndex": 2,
          "hint": "Python cannot remove an item that is not there.",
          "sol": "pop() on an empty list raises IndexError: pop from empty list; test len(items) &gt; 0 first."
        },
        {
          "id": "u10-4",
          "level": 2,
          "type": "mcq",
          "q": "In a call stack, f() calls g() and g() calls h(). Which call returns first?",
          "options": [
            "f()",
            "g()",
            "h()",
            "They return together"
          ],
          "answerIndex": 2,
          "hint": "Think LIFO.",
          "sol": "h() was called last, so its frame is on top and it returns first; then g(), then f()."
        }
      ]
    },
    {
      "id": "u11",
      "no": 11,
      "name": "Queues and deque: FIFO and the right end",
      "trigger": "First come, first served, a line, enqueue/dequeue, or a service counter.",
      "why": "A queue removes from the FRONT. For a Python list, <code>pop(0)</code> shifts every remaining item, so it is O(n). <code>collections.deque</code> supports O(1) at both ends — use it for queues.",
      "steps": [
        "<code>from collections import deque</code>; <code>q = deque()</code>.",
        "Enqueue at the back: <code>q.append(x)</code>. Dequeue from the front: <code>q.popleft()</code>.",
        "Peek the front: <code>q[0]</code>. Do not use <code>q.pop()</code> for the front — that removes the back.",
        "Test <code>len(q) == 0</code> before <code>popleft()</code>.",
        "A list queue is O(n²) for n dequeues: each pop(0) shifts the rest."
      ],
      "formula": [
        {
          "q": "deque append / popleft",
          "a": "both O(1)"
        },
        {
          "q": "front of the queue",
          "a": "<code>q[0]</code>"
        },
        {
          "q": "list pop(0) n times",
          "a": "O(n²)"
        },
        {
          "q": "empty queue popleft",
          "a": "IndexError"
        }
      ],
      "check": "Can you say which end is the front of a deque queue and what pop(0) costs?",
      "example": {
        "q": "After <code>q = deque(); q.append('a'); q.append('b'); x = q.popleft()</code>, what are x and q?",
        "a": "x is 'a'; q is <code>deque(['b'])</code>."
      },
      "trap": "Using <code>list.pop(0)</code> in a loop; calling <code>pop()</code> and thinking it is the front; forgetting to import deque.",
      "problems": [
        {
          "id": "u11-1",
          "level": 1,
          "type": "mcq",
          "q": "A queue is <code>q = deque([\"A\", \"B\", \"C\"])</code>. What does <code>q.popleft()</code> return?",
          "options": [
            "A",
            "C",
            "B",
            "None"
          ],
          "answerIndex": 0,
          "hint": "FIFO removes the front.",
          "sol": "popleft() removes and returns the front item, 'A'; the queue becomes deque(['B','C'])."
        },
        {
          "id": "u11-2",
          "level": 2,
          "type": "mcq",
          "q": "With a Python list, what is the time cost of <code>pop(0)</code>?",
          "options": [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n²)"
          ],
          "answerIndex": 2,
          "hint": "All other items shift left.",
          "sol": "pop(0) removes the first item, then shifts the remaining n - 1 items one place: O(n)."
        },
        {
          "id": "u11-3",
          "level": 2,
          "type": "mcq",
          "q": "Why is <code>deque</code> preferred over a list for a FIFO queue?",
          "options": [
            "It keeps items sorted",
            "Its popleft is O(1)",
            "It forbids append",
            "It can store only strings"
          ],
          "answerIndex": 1,
          "hint": "Which end does a queue remove from?",
          "sol": "deque.popleft() removes the front in O(1); list.pop(0) is O(n)."
        },
        {
          "id": "u11-4",
          "level": 2,
          "type": "mcq",
          "q": "A queue is empty. What happens on <code>q.popleft()</code>?",
          "options": [
            "It returns None",
            "It returns []",
            "It raises IndexError",
            "It returns 0"
          ],
          "answerIndex": 2,
          "hint": "You cannot remove an item that does not exist.",
          "sol": "popleft() on an empty deque raises IndexError: pop from an empty deque. Check len(q) first."
        }
      ]
    },
    {
      "id": "u12",
      "no": 12,
      "name": "Dictionaries and sets: count, seen, group",
      "trigger": "The question says count, look up by name or key, seen before, duplicates, or group by key.",
      "why": "A dictionary maps a key to a value with average O(1) lookup. Keys must be immutable (str, int, tuple): a list key raises TypeError: unhashable type. A set keeps unique items and answers 'in' in O(1). An empty dict is <code>{}</code>; an empty set is <code>set()</code>.",
      "steps": [
        "Count: <code>d[k] = d.get(k, 0) + 1</code>; <code>d[k] += 1</code> fails on a missing key.",
        "Seen: <code>if x in seen:</code> then <code>seen.add(x)</code>.",
        "Look up: <code>d.get(k)</code> gives None when missing; <code>d[k]</code> raises KeyError.",
        "Group: <code>d.setdefault(key, []).append(value)</code>.",
        "Dicts keep insertion order; sets are unordered and have no duplicates."
      ],
      "formula": [
        {
          "q": "<code>d.get(k, 0) + 1</code>",
          "a": "count in average O(1)"
        },
        {
          "q": "list as a key",
          "a": "TypeError: unhashable type: 'list'"
        },
        {
          "q": "<code>{}</code> vs <code>set()</code>",
          "a": "empty dict vs empty set"
        },
        {
          "q": "<code>x in seen</code>",
          "a": "average O(1)"
        }
      ],
      "check": "Can you say the difference between d[k] and d.get(k), and how to create an empty dict and an empty set?",
      "example": {
        "q": "What is <code>d</code> after <code>d = {}; d['a'] = d.get('a', 0) + 1; d['a'] = d.get('a', 0) + 1</code>?",
        "a": "<code>{'a': 2}</code>."
      },
      "trap": "Using d[k] for a key that may be missing; using {} for an empty set; using a list as a key; assuming a set has an order.",
      "problems": [
        {
          "id": "u12-1",
          "level": 1,
          "type": "mcq",
          "q": "Given <code>d = {'a': 1}</code>, what does <code>d.get('b', 0)</code> return?",
          "options": [
            "None",
            "0",
            "KeyError",
            "'b'"
          ],
          "answerIndex": 1,
          "hint": "get has a default value.",
          "sol": "get returns the default 0 when the key is missing; d['b'] would raise KeyError."
        },
        {
          "id": "u12-2",
          "level": 2,
          "type": "mcq",
          "q": "Which value can be used as a dictionary key?",
          "options": [
            "<code>[1, 2]</code>",
            "<code>(1, 2)</code>",
            "<code>{'a': 1}</code>",
            "<code>{1, 2}</code>"
          ],
          "answerIndex": 1,
          "hint": "Which type is immutable?",
          "sol": "A tuple is immutable, so it is hashable; lists, dicts and sets are not hashable."
        },
        {
          "id": "u12-3",
          "level": 1,
          "type": "mcq",
          "q": "Which line creates an empty set?",
          "options": [
            "<code>s = {}</code>",
            "<code>s = set()</code>",
            "<code>s = []</code>",
            "<code>s = ()</code>"
          ],
          "answerIndex": 1,
          "hint": "Braces alone make a dictionary.",
          "sol": "{} is an empty dict; set() is an empty set; [] is a list and () a tuple."
        },
        {
          "id": "u12-4",
          "level": 2,
          "type": "mcq",
          "q": "Given <code>values = [1, 1, 2, 3]</code>, what is <code>len(set(values))</code>?",
          "options": [
            "2",
            "3",
            "4",
            "1"
          ],
          "answerIndex": 1,
          "hint": "A set keeps each value once.",
          "sol": "set(values) is {1, 2, 3}; its length is 3."
        }
      ]
    },
    {
      "id": "u13",
      "no": 13,
      "name": "Linked lists: walk with current, keep the head",
      "trigger": "The question shows a Node with .value/.next, a head variable, and asks for length, index or the list of values.",
      "why": "A linked list has no indexing: reaching position i means following .next i times, so it is O(n). Traversal starts at head, stops at None, and head is the only entry point — do not overwrite it.",
      "steps": [
        "<code>current = head; while current: ...; current = current.next</code> — move current, not head.",
        "Test current is not None before reading current.value.",
        "to_list: empty head returns []. index_of: absent value returns -1.",
        "<code>count</code> returns 0 for an empty list.",
        "Head insertion touches one link: <code>new.next = head; return new</code>."
      ],
      "formula": [
        {
          "q": "walk all n nodes",
          "a": "O(n) time, O(1) space"
        },
        {
          "q": "reach position i",
          "a": "O(n) — must walk"
        },
        {
          "q": "insert at head",
          "a": "O(1)"
        },
        {
          "q": "empty list",
          "a": "head is None"
        }
      ],
      "check": "Can you explain why the loop moves current and why index_of returns -1 instead of 0?",
      "example": {
        "q": "The list is 3 → 8 → 1. What are <code>to_list(head)</code> and <code>index_of(head, 8)</code>?",
        "a": "<code>[3, 8, 1]</code>; index_of returns 1 (0-based)."
      },
      "trap": "Forgetting current = current.next (infinite loop); reading .value on None (AttributeError); using head = head.next and losing the list; assuming index access is O(1).",
      "problems": [
        {
          "id": "u13-1",
          "level": 1,
          "type": "mcq",
          "q": "What is the time cost of reaching position i in a linked list of n nodes?",
          "options": [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n²)"
          ],
          "answerIndex": 2,
          "hint": "There is no index — you must follow .next.",
          "sol": "You start at head and follow .next i times: O(n) in the worst case."
        },
        {
          "id": "u13-2",
          "level": 1,
          "type": "mcq",
          "q": "A list has <code>head = None</code>. What should <code>to_list(head)</code> return?",
          "options": [
            "[None]",
            "[]",
            "0",
            "None"
          ],
          "answerIndex": 1,
          "hint": "What does an empty list look like?",
          "sol": "There are no nodes, so the collected values list is empty: []."
        },
        {
          "id": "u13-3",
          "level": 2,
          "type": "mcq",
          "q": "A traversal is <code>while node: node = node.next</code>. When does the loop stop?",
          "options": [
            "After n - 1 moves",
            "When node is None",
            "When node.next is None",
            "Never"
          ],
          "answerIndex": 1,
          "hint": "The condition tests node itself.",
          "sol": "after the last node, node = node.next stores None, so the while condition becomes False."
        },
        {
          "id": "u13-4",
          "level": 2,
          "type": "mcq",
          "q": "What is the cost of inserting a new node at the head of a linked list?",
          "options": [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n²)"
          ],
          "answerIndex": 0,
          "hint": "Only one pointer needs to change.",
          "sol": "new.next = head and return new: one link change, independent of n → O(1)."
        }
      ]
    },
    {
      "id": "u14",
      "no": 14,
      "name": "Changing a list: return head, previous, reverse, fast/slow",
      "trigger": "The question asks to insert, delete, reverse, find the middle or detect a cycle in a linked list.",
      "why": "A middle operation needs the PREVIOUS node. Deleting the head changes which node is head, so the function returns the new head and the caller assigns it. Reversal rewires one link at a time; fast/slow inspect at most one node per step.",
      "steps": [
        "If the head can change, return it: <code>head = delete_head(head)</code>.",
        "Delete the head separately: if head is None return None; return head.next.",
        "Middle: keep previous; when found, <code>previous.next = current.next</code>.",
        "Reverse: save next, flip current.next to previous, advance previous and current; return previous.",
        "Fast/slow: <code>while fast and fast.next: slow = slow.next; fast = fast.next.next</code>. For a cycle, move first, then compare slow == fast."
      ],
      "formula": [
        {
          "q": "insert at head",
          "a": "<code>new.next = head; return new</code>"
        },
        {
          "q": "delete value",
          "a": "O(n) walk + O(1) rewire"
        },
        {
          "q": "reverse",
          "a": "O(n) time, O(1) space"
        },
        {
          "q": "cycle check",
          "a": "Floyd's slow/fast, O(n)"
        }
      ],
      "check": "Can you say which variable the caller must keep after changing the head, and why reverse returns previous rather than head?",
      "example": {
        "q": "What does <code>reverse()</code> return for the list 1 → 2 → 3?",
        "a": "The node holding 3, now the head of 3 → 2 → 1 → None."
      },
      "trap": "Forgetting to return the new head; using previous.next when previous is None (deleting the head); overwriting .next before saving it; comparing slow == fast before moving them in cycle detection.",
      "problems": [
        {
          "id": "u14-1",
          "level": 1,
          "type": "mcq",
          "q": "Which two lines insert <code>new</code> at the head of the list whose head is <code>head</code>?",
          "options": [
            "<code>new.next = head; return new</code>",
            "<code>head.next = new; return head</code>",
            "<code>new.next = None; head.next = new</code>",
            "<code>return new; new.next = head</code>"
          ],
          "answerIndex": 0,
          "hint": "new must point to the old head.",
          "sol": "Point new.next at the old head, then return new so the caller gets the new head."
        },
        {
          "id": "u14-2",
          "level": 2,
          "type": "mcq",
          "q": "A delete_head function without a None check does <code>return head.next</code>. What happens on <code>delete_head(None)</code>?",
          "options": [
            "It returns None",
            "It raises AttributeError: 'NoneType' object has no attribute 'next'",
            "It deletes the list",
            "It loops forever"
          ],
          "answerIndex": 1,
          "hint": "What can None.next do?",
          "sol": "None has no attribute next, so Python raises AttributeError; check head is None first."
        },
        {
          "id": "u14-3",
          "level": 2,
          "type": "mcq",
          "q": "After reversing 1 → 2 → 3, which node does the reverse function return?",
          "options": [
            "The node with value 1",
            "The node with value 2",
            "The node with value 3",
            "None"
          ],
          "answerIndex": 2,
          "hint": "The return value is the new head.",
          "sol": "After the loop previous points to the old last node (value 3), which is the new head."
        },
        {
          "id": "u14-4",
          "level": 3,
          "type": "mcq",
          "q": "In Floyd's cycle check, slow and fast both start at head. Why move them before checking <code>slow == fast</code>?",
          "options": [
            "Otherwise every non-empty list would look like a cycle",
            "The pointers must have different types",
            "It makes the code O(log n)",
            "head is always None"
          ],
          "answerIndex": 0,
          "hint": "They start equal by construction.",
          "sol": "At the start slow == fast == head is true; comparing before any move would report a cycle for any non-empty list."
        }
      ]
    },
    {
      "id": "u15",
      "no": 15,
      "name": "Recursion: base case, frames and return",
      "trigger": "A function calls itself, or the question asks you to trace a recursive function.",
      "why": "Every recursive function has a base case (answers directly) and a recursive case (calls on a smaller input). Each call adds a frame to the call stack; Python stops at about 1000 frames. A recursive call used as a value must be returned, otherwise the function returns None.",
      "steps": [
        "Write the base case first and test the smallest inputs (0, 1, empty).",
        "Make the argument shrink every call: n - 1, numbers[1:], exponent - 1.",
        "Return the recursive value: <code>return n * factorial(n - 1)</code>; a bare call gives None.",
        "Trace with a frame table; trust the recursive call once its contract is clear.",
        "Recursion uses one frame per level: countdown(n) has n + 1 frames; factorial uses O(n) time and O(n) frames."
      ],
      "formula": [
        {
          "q": "countdown(n)",
          "a": "n + 1 calls/frames, O(n)"
        },
        {
          "q": "factorial(n)",
          "a": "O(n) time, O(n) frames"
        },
        {
          "q": "factorial_loop(n)",
          "a": "O(n) time, O(1) space"
        },
        {
          "q": "sum_list with slicing",
          "a": "O(n²) time and space"
        }
      ],
      "check": "Can you write factorial and say what goes wrong if you forget the base case or the return?",
      "example": {
        "q": "What does <code>factorial(4)</code> return, and how many multiplications does it do?",
        "a": "24; it computes 4 × 3 × 2 × 1 with three multiplications."
      },
      "trap": "No base case or an argument that does not shrink (<code>RecursionError: maximum recursion depth exceeded</code>); forgetting return; making n = 0 the only base when n = 1 arrives.",
      "problems": [
        {
          "id": "u15-1",
          "level": 1,
          "type": "mcq",
          "q": "Which is a correct base case for <code>factorial(n)</code> with n ≥ 0?",
          "options": [
            "<code>if n == 0: return 0</code>",
            "<code>if n &lt;= 1: return 1</code>",
            "<code>if n == 1: return 0</code>",
            "<code>if n == 2: return 2</code>"
          ],
          "answerIndex": 1,
          "hint": "0! and 1! are both 1.",
          "sol": "if n &lt;= 1: return 1 covers n = 0 and n = 1; the recursive case is n * factorial(n - 1)."
        },
        {
          "id": "u15-2",
          "level": 1,
          "type": "mcq",
          "q": "What does <code>factorial(3)</code> return?",
          "options": [
            "3",
            "6",
            "9",
            "None"
          ],
          "answerIndex": 1,
          "hint": "3 × 2 × 1.",
          "sol": "factorial(3) = 3 * factorial(2) = 3 * 2 * 1 = 6."
        },
        {
          "id": "u15-3",
          "level": 2,
          "type": "mcq",
          "q": "<pre class=\"code\">def countdown(n):\n    if n == 0:\n        print(\"Go!\")\n        return\n    print(n)\n    countdown(n - 1)</pre>What does <code>countdown(2)</code> print?",
          "options": [
            "Go! 1 2",
            "2 1 Go!",
            "2 Go! 1",
            "Go! 2 1"
          ],
          "answerIndex": 1,
          "hint": "print(n) comes before the recursive call.",
          "sol": "The call prints 2, then calls countdown(1) which prints 1, then countdown(0) prints Go!: 2 1 Go!."
        },
        {
          "id": "u15-4",
          "level": 2,
          "type": "mcq",
          "q": "Why does a recursive function with no base case end in <code>RecursionError</code>?",
          "options": [
            "Every call adds a frame until Python's stack limit stops it",
            "The argument turns into a string",
            "The loop runs zero times",
            "Python sorts the calls"
          ],
          "answerIndex": 0,
          "hint": "What grows on every call?",
          "sol": "Each call pushes a new frame and never reaches a return; Python raises RecursionError after about 1000 frames."
        }
      ]
    },
    {
      "id": "u16",
      "no": 16,
      "name": "Recursion on structures: nodes, binary search, memo",
      "trigger": "The question recurses on a linked list, on a sorted list with low/high, or on overlapping subproblems like fib.",
      "why": "A linked list is 'one node plus a smaller list': length(head) = 0 if head is None else 1 + length(head.next) (same template for total). Binary search shrinks low..high each call and recurses only into the half that can contain the target (O(log n) calls). Without memoisation fib(n) recomputes the same values exponentially; a memo dictionary cuts it to O(n).",
      "steps": [
        "Linked-list base case: <code>if head is None: return 0</code> — not head.next, which fails on a one-node list.",
        "For backwards printing, print AFTER the recursive call.",
        "Binary search: if low &gt; high return False / -1; mid = (low + high) // 2; compare target with numbers[mid]; recurse with mid - 1 or mid + 1.",
        "Memo fib: check the cache first; compute only on a miss; store and return.",
        "State the cost: length/total O(n) time, O(n) frames; binary search O(log n) calls; fib with memo O(n) time and space."
      ],
      "formula": [
        {
          "q": "length / total",
          "a": "O(n) time, O(n) frames"
        },
        {
          "q": "binary_search_rec",
          "a": "O(log n) calls, O(log n) space"
        },
        {
          "q": "fib without memo",
          "a": "O(2^n)"
        },
        {
          "q": "fib with memo",
          "a": "O(n) time, O(n) space"
        }
      ],
      "check": "Can you write length(head) and say why the base case checks head is None?",
      "example": {
        "q": "For the list 3 → 7 → 1, what is <code>length(head)</code>?",
        "a": "3: 1 + (1 + (1 + 0)) = 3."
      },
      "trap": "Only checking head.next is None (drops the single-node case); forgetting a return; not narrowing low/high (infinite recursion); fib without memo; sum_list slicing copies O(n²).",
      "problems": [
        {
          "id": "u16-1",
          "level": 1,
          "type": "mcq",
          "q": "Which base case is correct for <code>length(head)</code> on a linked list?",
          "options": [
            "<code>if head.next is None: return 1</code>",
            "<code>if head is None: return 0</code>",
            "<code>if head is None: return 1</code>",
            "<code>if head: return 0</code>"
          ],
          "answerIndex": 1,
          "hint": "What is the smallest list?",
          "sol": "The smallest list is empty and has length 0, so the base case is head is None: return 0."
        },
        {
          "id": "u16-2",
          "level": 2,
          "type": "mcq",
          "q": "<pre class=\"code\">def total(head):\n    if head is None:\n        return 0\n    return head.value + total(head.next)</pre>For the list 2 → 5 → 4, what does <code>total(head)</code> return?",
          "options": [
            "11",
            "9",
            "7",
            "None"
          ],
          "answerIndex": 0,
          "hint": "Add each value.",
          "sol": "total = 2 + total(5 → 4) = 2 + (5 + (4 + 0)) = 11."
        },
        {
          "id": "u16-3",
          "level": 2,
          "type": "mcq",
          "q": "For the sorted list <code>[2, 5, 9, 14, 22]</code>, how many recursive binary-search calls (including the one that finds it) does it take to find 22?",
          "options": [
            "2",
            "3",
            "4",
            "5"
          ],
          "answerIndex": 1,
          "hint": "mid = (low + high) // 2.",
          "sol": "Call 1: mid 9; 22 > 9. Call 2: mid 14; 22 > 14. Call 3: mid 22 found → 3 calls."
        },
        {
          "id": "u16-4",
          "level": 3,
          "type": "mcq",
          "q": "Why is the naive recursive <code>fib(n) = fib(n - 1) + fib(n - 2)</code> slow?",
          "options": [
            "It is O(log n)",
            "It recomputes the same subproblems exponentially often",
            "It needs a loop",
            "It has no base case"
          ],
          "answerIndex": 1,
          "hint": "Count the calls for fib(5).",
          "sol": "The two branches overlap: fib(n - 2) is recomputed by both sides, giving about 2^n calls; memoising makes it O(n)."
        }
      ]
    }
  ]
};
