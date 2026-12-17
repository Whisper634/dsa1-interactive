window.HS = window.HS || {};

window.HS.ch3 = {
  id: "ch3",
  title: "第三章 三种基础排序",
  sections: [

  /* ======================= 3.1 ======================= */
  {
    id: "3.1",
    title: "选择排序与冒泡排序",
    goal: "能手推每趟、数清比较与交换、说清内层边界的来历",
    brief:
      "<p><b>本节定位</b>：排序是这门课唯一“整段写代码 + 数次数”的题型。选择与冒泡的共同点：都做 $\\frac{n(n-1)}{2}$ 次比较、都是 $O(n^2)$；差别在于“每趟换几次”。</p>" +
      "<p><b>有序的定义</b>：对每个相邻对都有 $a[i]\\le a[i+1]$，就称有序。所以“排好”只需保证<b>每一对相邻</b>都满足关系——这句话解释了两件事：为什么冒泡只比较相邻、为什么可以一趟把最大值“挤”到末尾。</p>" +
      "<p><b>选择排序</b>：第 $i$ 趟在 $a[i..n-1]$ 里找最小，与 $a[i]$ 交换。边界是 $i\\in[0,n-2]$：最后一趟只剩一个元素，不用比。</p>" +
      "<p><b>冒泡排序</b>：相邻两两比较，大的往右挪；内层写 $n-1-i$，第一个减号是“$j+1$ 不越界”，第二个减号是“末尾 $i$ 个已经排好”。</p>",
    points: [
      "<b>选择排序比较恒为</b> $\\frac{n(n-1)}{2}$：没有提前退出，好坏数据一样多；交换最多 $n-1$ 次。",
      "<b>冒泡交换次数 = 逆序对数量</b>：每交换一次，恰好消掉一个逆序对；最坏 $\\frac{n(n-1)}{2}$。带 <code>swapped</code> 时最好 $n-1$ 次比较、0 次交换。",
      "<b>内层边界</b>：选择 <code>range(i, n)</code> 找最小；冒泡 <code>range(n-1-i)</code>，$i$ 是“已经排好的末尾个数”。",
      "<b>exchange 位置</b>：选择排序的交换放在内层循环<b>之后</b>（找到最小才换）；放内层里会每比较一次就换，退化成乱序。",
      "<b>稳定性</b>：冒泡稳定（只在 $a[j]&gt;a[j+1]$ 时换，相等不动）；选择<b>不稳定</b>（把后面的最小值换到前面，可能跨过相等的元素）。",
      "<b>空间</b>：两者都是原地排序，额外空间 $O(1)$。"
    ],
    examples: [
      { q: "$a=[5,2,4,1]$，写出选择排序每一趟。", a: "第 1 趟：$[1,2,4,5]$（把 1 与 5 换）；第 2 趟：$[1,2,4,5]$（2 已在位置）；第 3 趟：$[1,2,4,5]$。比较 $4\\times3/2=6$ 次，交换 1 次。" },
      { q: "$a=[5,2,4,1]$，写出冒泡排序每一趟（带提前退出）。", a: "第 1 趟：$[2,4,1,5]$（5 冒到最后）；第 2 趟：$[2,1,4,5]$；第 3 趟：$[1,2,4,5]$。共 6 次比较、5 次交换（5 正好是逆序对个数）。" }
    ],
    problems: [
      { id: "3.1-01", level: 1, type: "num",
        q: "$n=5$ 的数组，选择排序一共比较多少次？",
        answer: 10, tol: 0,
        hint: "$\\frac{n(n-1)}{2}$。",
        sol: "<p><b>例子</b>：$n=5$，每趟把最小值换到前面，内层比较数逐趟减一：</p><table class=\"tbl\"><tr><th>趟 $i$</th><th>比较范围</th><th>比较次数</th></tr><tr><td>0</td><td>下标 0–4</td><td>4</td></tr><tr><td>1</td><td>下标 1–4</td><td>3</td></tr><tr><td>2</td><td>下标 2–4</td><td>2</td></tr><tr><td>3</td><td>下标 3–4</td><td>1</td></tr><tr><td>4（最后一趟）</td><td>只剩 1 个</td><td>0，不执行</td></tr></table><p><b>规则</b>：$4+3+2+1=10=\\frac{5\\times4}{2}$；选择排序比较次数恒定，与数据好坏无关。</p>"},

      { id: "3.1-02", level: 1, type: "num",
        q: "$n=6$ 的数组，选择排序最多交换几次？",
        answer: 5, tol: 0,
        hint: "每趟最多换一次，最后一趟不用换。",
        sol: "<p><b>例子</b>：$n=6$ 时外层 $i=0,1,2,3,4$ 共 5 趟：</p><table class=\"tbl\"><tr><th>趟</th><th>最多交换</th></tr><tr><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td></tr><tr><td>2</td><td>1</td></tr><tr><td>3</td><td>1</td></tr><tr><td>4</td><td>1</td></tr><tr><td>合计</td><td>5</td></tr></table><p><b>规则</b>：每趟只在找到更小值后交换一次 → 最多 $n-1$ 次，与比较次数 $\\\\frac{n(n-1)}{2}$ 无关。</p>"},

      { id: "3.1-03", level: 1, type: "mcq",
        q: "冒泡内层写成 <code>range(len(a)-1-i)</code>，其中 <code>-1</code> 和 <code>-i</code> 各是什么作用？",
        options: [
          "$-1$ 防越界，$-i$ 跳过末尾已排好的 $i$ 个",
          "$-1$ 跳过首元素，$-i$ 防越界",
          "两者都是为了防越界",
          "$-1$ 和 $-i$ 都可以去掉，结果不变"
        ],
        answerIndex: 0,
        hint: "内层访问 $a[j+1]$；每趟结束后末尾多一个排好的元素。",
        sol: "<p><b>例子</b>：$n=5$：</p><table class=\"tbl\"><tr><th>$i$</th><th>$j$ 最大</th><th>$a[j+1]$ 最大下标</th></tr><tr><td>0</td><td>$4-0-1=3$</td><td>4（最后一个）</td></tr><tr><td>1</td><td>$4-1-1=2$</td><td>3（末尾 1 个已排好）</td></tr></table><p><b>规则</b>：$-1$ 保证 $j+1$ 不越界；$-i$ 跳过末尾已排好的 $i$ 个。少了 $-1$ 会 <code>IndexError</code>，少了 $-i$ 白比。</p>"},

      { id: "3.1-04", level: 2, type: "num",
        q: "对已经有序的 8 元素数组做冒泡排序（带 <code>swapped</code> 提前退出），比较多少次？",
        answer: 7, tol: 0,
        hint: "一趟走完没有交换，直接结束。",
        sol: "<p><b>例子</b>：$[1,2,3,4,5,6,7,8]$ 已经有序：</p><table class=\"tbl\"><tr><th>趟</th><th>比较</th><th>交换</th></tr><tr><td>1</td><td>7</td><td>0</td></tr><tr><td>结束后</td><td>没有交换 → 立即退出</td><td>—</td></tr></table><p><b>规则</b>：最好情况 $n-1=7$ 次比较、0 次交换，$O(n)$；逆序时才是 $28$ 次。</p>"},

      { id: "3.1-05", level: 2, type: "mcq",
        q: "选择排序为什么<b>不稳定</b>？",
        options: [
          "因为它比较次数太多",
          "因为它把后面最小的元素直接换到前面，可能跨过与它相等的元素",
          "因为它没有提前退出",
          "因为它交换次数太少"
        ],
        answerIndex: 1,
        hint: "想想 $[2,2,1]$ 的第一趟。",
        sol: "$[2_a,2_b,1]$：第 1 趟把 1 与 $2_a$ 交换 → $[1,2_b,2_a]$，两个 2 的相对次序反了。远距离交换跨过了相等元素，所以不稳定。" },

      { id: "3.1-06", level: 2, type: "fill",
        q: "$a=[3,1,2]$ 做选择排序，第 1 趟结束后数组是什么？（写成 <code>[..]</code>，元素用逗号分隔）",
        answerAny: ["[1,3,2]", "[1, 3, 2]"],
        hint: "第 1 趟找最小 1，与 $a[0]$ 交换。",
        sol: "<p><b>例子</b>：$a=[3,1,2]$ 第一趟：</p><table class=\"tbl\"><tr><th>步骤</th><th>状态</th></tr><tr><td>初始</td><td>$[3,1,2]$</td></tr><tr><td>扫下标 0–2，最小是 1（下标 1）</td><td>—</td></tr><tr><td>与 $a[0]=3$ 交换</td><td>$[1,3,2]$</td></tr></table><p><b>规则</b>：只换一趟、只换一次；结果 <code>[1,3,2]</code>，不是排好序的 <code>[1,2,3]</code>。</p>"},

      { id: "3.1-07", level: 3, type: "mcq",
        q: "选择排序里，<code>if smallest != i: a[i], a[smallest] = a[smallest], a[i]</code> 应该写在哪里？",
        options: [
          "内层循环里，每次比较后",
          "内层循环结束后（每趟一次）",
          "外层循环之前",
          "写在 <code>range</code> 里"
        ],
        answerIndex: 1,
        hint: "要先确定“这趟最小的是谁”再换。",
        sol: "<p><b>例子</b>：$[3,2,1]$，若把交换写进内层：</p><table class=\"tbl\"><tr><th>比较</th><th>动作</th><th>列表</th></tr><tr><td>3 vs 2</td><td>换</td><td>$[2,3,1]$</td></tr><tr><td>3 vs 1</td><td>换</td><td>$[2,1,3]$</td></tr><tr><td>结果</td><td>只排好末尾一个</td><td>交换次数从 1 变 2</td></tr></table><p><b>规则</b>：内层只找最小值的下标 $smallest$，内层结束后交换一次；提前交换会打乱结果、交换次数爆炸。</p>"},

      { id: "3.1-08", level: 3, type: "num",
        q: "$n=4$ 的逆序数组（如 $[4,3,2,1]$）做冒泡排序，共比较多少次、交换多少次？（填比较次数）",
        answer: 6, tol: 0,
        hint: "逆序时每趟都发生交换，$1+2+3$。",
        sol: "<p><b>例子</b>：$[4,3,2,1]$ 逐趟手推：</p><table class=\"tbl\"><tr><th>趟</th><th>比较</th><th>交换</th><th>列表</th></tr><tr><td>1</td><td>3</td><td>3</td><td>$[3,2,1,4]$</td></tr><tr><td>2</td><td>2</td><td>2</td><td>$[2,1,3,4]$</td></tr><tr><td>3</td><td>1</td><td>1</td><td>$[1,2,3,4]$</td></tr><tr><td>合计</td><td>6</td><td>6</td><td>—</td></tr></table><p><b>规则</b>：逆序时交换次数 = 逆序对数 $=\\frac{n(n-1)}{2}$，与比较次数相同。</p>"}
    ]
  },

  /* ======================= 3.2 ======================= */
  {
    id: "3.2",
    title: "插入排序与三者比较",
    goal: "分清 shift 与 swap，会用逆序对数移动，能选对排序",
    brief:
      "<p><b>本节定位</b>：插入排序是三者里唯一“看数据长什么样”明显更快的一个：数据接近有序时它接近 $O(n)$。它的写法也最容易写错循环条件。</p>" +
      "<p><b>像理牌</b>：手里已有一叠排好的牌，新抽一张，从右往左比，比它大的都往右挪一格，空位放进去。<b>挪（shift）不是换（swap）</b>——交换会做三倍赋值，而且会打乱相对次序。</p>" +
      "<p><b>核心五句</b>：<code>key = a[i]</code>；<code>j = i-1</code>；<code>while j &gt;= 0 and a[j] &gt; key:</code>；<code>a[j+1] = a[j]</code>；<code>j -= 1</code>；最后 <code>a[j+1] = key</code>。</p>" +
      "<p><b>为什么移动次数 = 逆序对个数</b>：每挪一次，恰好把一对逆序（$a[j]&gt;key$ 且 $j&lt;i$）消掉；逆序对数是这个数组“离有序有多远”的度量。</p>",
    points: [
      "<b>短路条件</b>：<code>while j &gt;= 0 and a[j] &gt; key</code> 必须先判 $j\\ge0$，否则 $j=-1$ 时就访问 $a[-1]$（还会取到最后一个元素，逻辑错）。",
      "<b>严格大于才挪</b>：<code>a[j] &gt; key</code> 而不是 <code>&gt;=</code>，相等时停下 → 相等元素不越位 → 稳定。",
      "<b>次数</b>：最坏 $\\frac{n(n-1)}{2}$ 比较（逆序）；最好 $n-1$ 比较（已有序）；移动次数恒等于逆序对数。",
      "<b>三者对比</b>：都 $O(n^2)$ 比较；选择交换 $\\le n-1$ 但不稳定；冒泡/插入稳定；插入在近有序数据上最快。",
      "<b>Python 内置</b>：<code>sorted(a)</code> 返回新列表；<code>a.sort()</code> 原地改、返回 <code>None</code>；都是 Timsort，$O(n\\log n)$、稳定。",
      "<b>min/max 返回的是值</b>：要下标得 <code>a.index(min(a))</code>（$O(n)$）或自己打擂台记录下标。"
    ],
    examples: [
      { q: "对 $[5,2,4,1]$ 做插入排序，写出每次插入。", a: "$[5]$；插入 2 → $[2,5]$；插入 4 → $[2,4,5]$；插入 1 → $[1,2,4,5]$。比较 6 次、移动 5 次（逆序对 5 个）。" },
      { q: "为什么 <code>while j &gt;= 0 and a[j] &gt; key</code> 的顺序不能反？", a: "<code>and</code> 从左到右短路。若先写 <code>a[j] &gt; key</code>，当 $j=-1$ 时先访问 $a[-1]$，Python 会取到最后一个元素，比较结果毫无意义，逻辑直接错（其它语言会越界崩溃）。" }
    ],
    problems: [
      { id: "3.2-01", level: 1, type: "num",
        q: "$[5,2,4,1]$ 有多少个逆序对？（$i&lt;j$ 且 $a[i]&gt;a[j]$ 的对数）",
        answer: 5, tol: 0,
        hint: "逐个数：以 5 开头的有几对？以 2 开头的？",
        sol: "<p><b>例子</b>：$[5,2,4,1]$，逐对检查 $i&lt;j$：</p><table class=\"tbl\"><tr><th>对</th><th>是否逆序</th></tr><tr><td>(5,2)</td><td>是</td></tr><tr><td>(5,4)</td><td>是</td></tr><tr><td>(5,1)</td><td>是</td></tr><tr><td>(2,4)</td><td>否</td></tr><tr><td>(2,1)</td><td>是</td></tr><tr><td>(4,1)</td><td>是</td></tr></table><p><b>规则</b>：共 5 对逆序；插入排序的移动次数正好等于逆序对数。</p>"},

      { id: "3.2-02", level: 1, type: "num",
        q: "接上题，插入排序处理 $[5,2,4,1]$ 时一共移动多少次元素？",
        answer: 5, tol: 0,
        hint: "每次 shift 消掉一个逆序对。",
        sol: "<p><b>例子</b>：$[5,2,4,1]$ 逐个插入（左边是已排好段）：</p><table class=\"tbl\"><tr><th>插入</th><th>比较</th><th>移动</th><th>结果</th></tr><tr><td>2</td><td>1</td><td>1</td><td>$[2,5]$</td></tr><tr><td>4</td><td>2</td><td>1</td><td>$[2,4,5]$</td></tr><tr><td>1</td><td>3</td><td>3</td><td>$[1,2,4,5]$</td></tr><tr><td>合计</td><td>6</td><td>5</td><td>—</td></tr></table><p><b>规则</b>：移动次数 = 逆序对数 = 5；比较次数多出来的部分来自每次“没比过”的收尾判断。</p>"},

      { id: "3.2-03", level: 1, type: "mcq",
        q: "插入排序内层条件 <code>while j &gt;= 0 and a[j] &gt; key:</code>，为什么把 <code>j &gt;= 0</code> 写在前面？",
        options: [
          "写法习惯，顺序无所谓",
          "利用 <code>and</code> 短路：$j&lt;0$ 时不再访问 $a[j]$，避免下标错乱",
          "因为 <code>a[j] &gt; key</code> 一定为真",
          "为了少一次比较"
        ],
        answerIndex: 1,
        hint: "<code>and</code> 从左往右算，左边为假就不算右边。",
        sol: "<p><b>例子</b>：$key=0$，$j$ 递减到 $-1$：</p><table class=\"tbl\"><tr><th>写法</th><th>$j=-1$ 时</th></tr><tr><td><code>j&gt;=0 and a[j]&gt;key</code></td><td>左边假 → 短路，右边不算 → 循环正常结束</td></tr><tr><td><code>a[j]&gt;key and j&gt;=0</code></td><td>先算 <code>a[-1]</code> 取到末尾元素，比较结果错</td></tr></table><p><b>规则</b>：<code>and</code> 从左到右短路，越界检查必须放前面；C/Java 里 <code>a[-1]</code> 直接崩。</p>"},

      { id: "3.2-04", level: 2, type: "mcq",
        q: "下列排序中<b>稳定</b>的是：",
        options: ["选择排序", "快速排序（经典实现）", "插入排序", "堆排序"],
        answerIndex: 2,
        hint: "看它会不会跨越相等元素做远距离移动。",
        sol: "插入排序只在 <code>a[j] &gt; key</code>（严格大于）时移动，相等就停 → 稳定。选择排序远距离交换、快排的分区交换、堆排序的堆顶交换都可能打乱相等元素。" },

      { id: "3.2-05", level: 2, type: "num",
        q: "对已有序的 10 元素数组做插入排序，比较多少次？",
        answer: 9, tol: 0,
        hint: "每个元素只与前一个比一次就停。",
        sol: "<p><b>例子</b>：$[1,2,3,\\dots,10]$ 已经有序，每个新元素只看左边一个：</p><table class=\"tbl\"><tr><th>元素</th><th>比较</th><th>是否移动</th></tr><tr><td>2</td><td>1</td><td>否</td></tr><tr><td>3</td><td>1</td><td>否</td></tr><tr><td>…</td><td>…</td><td>…</td></tr><tr><td>10</td><td>1</td><td>否</td></tr><tr><td>合计</td><td>9</td><td>0</td></tr></table><p><b>规则</b>：每个元素比一次就发现“不用挪” → $n-1=9$ 次，$O(n)$；这是插入排序在近有序数据上的优势。</p>"},

      { id: "3.2-06", level: 2, type: "mcq",
        q: "关于 <code>sorted(a)</code> 与 <code>a.sort()</code>，正确的是：",
        options: [
          "两者都返回新列表",
          "<code>sorted(a)</code> 返回新列表；<code>a.sort()</code> 原地修改并返回 <code>None</code>",
          "<code>sorted(a)</code> 原地修改；<code>a.sort()</code> 返回新列表",
          "两者都原地修改"
        ],
        answerIndex: 1,
        hint: "一个像函数、一个像方法。",
        sol: "<code>sorted()</code> 是内置函数，返回新列表；<code>list.sort()</code> 是原地方法，返回 <code>None</code>（写成 <code>a = a.sort()</code> 会得到 <code>None</code>）。两者都是 Timsort，$O(n\\log n)$ 稳定。" },

      { id: "3.2-07", level: 3, type: "mcq",
        q: "在“数据量很小且基本有序”的场景，三种排序里最合适的是：",
        options: ["选择排序", "冒泡排序（不带提前退出）", "插入排序", "三者一样"],
        answerIndex: 2,
        hint: "谁对“接近有序”最敏感？",
        sol: "插入排序在近有序时每趟只移动很少几次，接近 $O(n)$；选择排序恒定 $O(n^2)$ 比较；不带退出的冒泡也恒定 $O(n^2)$。Timsort 内部对小段也用的是插入排序。" },

      { id: "3.2-08", level: 3, type: "num",
        q: "三种排序对 $n=6$ 的<b>逆序</b>数组，各自的比较次数都是多少？（填这个公共值）",
        answer: 15, tol: 0,
        hint: "$\\frac{6\\times5}{2}$。",
        sol: "<p><b>例子</b>：$[6,5,4,3,2,1]$，$n=6$：</p><table class=\"tbl\"><tr><th>算法</th><th>比较</th><th>交换/移动</th></tr><tr><td>选择</td><td>15</td><td>≤5 次交换</td></tr><tr><td>冒泡（不带退出）</td><td>15</td><td>15 次交换</td></tr><tr><td>插入</td><td>15</td><td>15 次移动</td></tr></table><p><b>规则</b>：逆序是三者最坏情况，比较次数都是 $\\frac{6\\times5}{2}=15$；差别在交换/移动次数。</p>"},

      { id: "3.2-09", level: 3, type: "mcq",
        q: "<code>a = [3,1,4]; b = a.sort()</code> 之后，<code>b</code> 是什么？",
        options: ["<code>[1,3,4]</code>", "<code>None</code>", "<code>[3,1,4]</code>", "报错"],
        answerIndex: 1,
        hint: "sort 原地改，不返回新列表。",
        sol: "<p><b>例子</b>：<code>a=[3,1,4]; b=a.sort()</code>：</p><table class=\"tbl\"><tr><th>语句</th><th>$a$</th><th>$b$</th></tr><tr><td><code>a.sort()</code></td><td>$[1,3,4]$（原地排序）</td><td>返回 <code>None</code></td></tr><tr><td><code>b = a.sort()</code></td><td>$[1,3,4]$</td><td><code>None</code></td></tr></table><p><b>规则</b>：<code>sort()</code> 原地改、返回 <code>None</code>；要新列表用 <code>b = sorted(a)</code>。</p>"}
    ]
  }
  ]
};
