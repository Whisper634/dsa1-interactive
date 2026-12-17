window.HS = window.HS || {};

window.HS.ch4 = {
  id: "ch4",
  title: "第四章 查找",
  sections: [
    {
      id: "4.1",
      title: "线性查找：-1 与三种情况",
      goal: "会写线性查找，用 -1 表示未找到，说出最好/最坏/平均",
      brief: "<p><strong>本节定位</strong>：查找是从 L01 就埋下的伏笔——猜数游戏为什么快，今天先把“笨办法”写清楚、把价格标出来，第二节再用二分对比。</p><p>线性查找就是<b>一个循环从头扫</b>：找到一个就 <code>return</code>，扫完没有才 <code>return -1</code>。它简单到不用讲，但“返回值约定、调用前先判 -1、最好/最坏/平均”这三件事是考试和作业的常错点。</p>",
      points: ["<code>return i</code> 在循环内：命中立刻结束；<code>return -1</code> 在循环后：扫完才能说“没有”。", "位置取值是 $0..n-1$，所以 <code>-1</code> 可以当“未找到”的哨兵；<code>0</code> 不行。", "返回的是<b>位置</b>不是值；要值可以直接取 <code>items[i]</code>。", "最好 1 次（首位命中）、最坏 $n$ 次（末尾或不存在）、平均约 $(n+1)/2$，都是 $O(n)$。", "调用方必须先判 <code>!=-1</code> 再用下标，否则 <code>items[-1]</code> 会取到最后一个元素。", "列表的 <code>in</code> 也是线性扫描 $O(n)$；集合/字典才是平均 $O(1)$。"],
      examples: [{"q": "<code>[4, 9, 2, 9]</code> 查 <code>9</code> 返回几？查 <code>7</code> 呢？", "a": "返回 1 和 -1。第一个 9 在下标 1；找不到返回 -1。"}, {"q": "<code>[3, 7, 3, 9]</code> 查 <code>3</code> 返回几？", "a": "返回 0：返回第一次出现的位置，不是最后一个 3 的下标 2。"}],
      problems: [
        { id: "4.1-01", level: 1, type: "num", q: "长度 $n=10$ 的列表做线性查找，最坏比较多少次？", answer: 10, tol: 0, hint: "最坏是目标在末尾或不存在。", sol: "10 次：每个元素都要比一次。线性查找最坏 $n$ 次，$O(n)$。" },
        { id: "4.1-02", level: 1, type: "num", q: "目标恰好是 <code>items[0]</code>，线性查找比较几次？", answer: 1, tol: 0, hint: "第一次比较就命中。", sol: "1 次。这是最好情况 $O(1)$：命中的 <code>return</code> 在循环内，立即结束。" },
        { id: "4.1-03", level: 1, type: "mcq", q: "线性查找找不到时为什么用 <code>-1</code> 而不是 <code>0</code>？", options: ["0 是合法下标，会和“找到第 0 个”混在一起", "0 太常用，容易和别的常量冲突", "-1 的运行速度更快", "Python 规定找不到必须返回 -1"], answerIndex: 0, hint: "想一想：如果返回 0，调用者怎么区分“找到了第一个”和“没找到”？", sol: "位置取值是 $0..n-1$，<code>0</code> 是真实位置。用 <code>-1</code> 当哨兵，因为它永远不是合法下标，两种含义不会重叠。" },
        { id: "4.1-04", level: 2, type: "num", q: "$n=9$ 的列表，目标等概率出现在任一位置（不考虑不存在），平均比较多少次？", answer: 5, tol: 0, hint: "$1+2+\\cdots+9$ 再除以 9。", sol: "$\\frac{1+2+\\cdots+9}{9}=\\frac{45}{9}=5$，即 $(n+1)/2$。仍是 $O(n)$。" },
        { id: "4.1-05", level: 2, type: "mcq", q: "<code>find_index</code> 里 <code>return -1</code> 应该写在哪？", options: ["循环里的 else 分支里", "循环结束之后", "循环之前", "用 break 跳出后再在循环里返回"], answerIndex: 1, hint: "什么时候才有资格说“它不在这里”？", sol: "只有把每个元素都看完、循环正常结束，才能断定不存在，所以 <code>return -1</code> 必须写在循环<b>之后</b>。写进循环里会在第一个不匹配的位置就放弃。" },
        { id: "4.1-06", level: 1, type: "num", q: "<code>[3, 7, 3, 9]</code> 里查找 <code>9</code>，<code>find_index</code> 返回什么？", answer: 3, tol: 0, hint: "返回第一次出现的下标。", sol: "9 在下标 3，返回 3。若查找 3，返回 0（第一个 3），不是 2。" },
        { id: "4.1-07", level: 1, type: "mcq", q: "下面哪种输入是线性查找的<b>最好</b>情况？", options: ["目标在列表末尾", "目标在列表开头", "目标不存在", "列表很长且目标在中间"], answerIndex: 1, hint: "提前结束靠的是命中。", sol: "目标在开头，第一次比较就命中，1 次结束。末尾或不存在都要比 $n$ 次（最坏）。" },
        { id: "4.1-08", level: 2, type: "mcq", q: "<code>5 in [3, 5, 7]</code> 这种 <code>in</code> 判断的代价是？", options: ["$O(1)$", "$O(\\log n)$", "$O(n)$", "$O(n^2)$"], answerIndex: 2, hint: "列表不是集合，没有按值索引。", sol: "列表的 <code>in</code> 是线性扫描，最坏 $O(n)$；集合/字典的 <code>in</code> 才是平均 $O(1)$。" }
      ]
    },
    {
      id: "4.2",
      title: "二分查找：三条规则与 O(log n)",
      goal: "写对闭区间二分，说清三条规则，会算比较次数",
      brief: "<p><strong>本节定位</strong>：L01 的猜数游戏在这里变成算法。每轮把区间砍一半，$10^6$ 个数据最多 20 次——代价是数据必须<b>先有序</b>。</p><p>二分最容易错的不是思想，是边界：<code>while low &lt;= high</code>、<code>low = mid + 1</code>、<code>high = mid - 1</code> 三处必须配套，错一处就是死循环或漏元素。</p>",
      points: ["区间用闭区间 <code>[low, high]</code>，循环条件 <code>while low &lt;= high</code>。", "<code>mid = (low + high) // 2</code>；<code>items[mid]</code> 比较后，比它小的半边整段排除。", "更新必须 <code>low = mid + 1</code> / <code>high = mid - 1</code>：排除已比较的 mid，且保证每轮区间缩短。", "比较次数 $\\lceil\\log_2 n\\rceil$：$10^6\\to20$ 次，$1000\\to10$ 次，$16\\to5$ 次（按 $\\lceil\\log_2(n+1)\\rceil$ 数）。", "前提：数据必须已排序；无序时比较结果无法定位，退化成线性查找。", "find 不到时循环以 <code>low &gt; high</code> 结束，此时 <code>low</code> 正好是“该插入的位置”。", "sort once, search many：排序 $O(n\\log n)$ 付一次，之后每次 $O(\\log n)$；$k$ 大时划算。"],
      examples: [{"q": "<code>[1,3,5,7,9,11]</code> 查 <code>7</code>，写出每轮 mid。", "a": "mid=2（5）→ low=3；mid=4（9）→ high=3；mid=3（7）命中，返回 3。"}, {"q": "<code>[2,5,9]</code> 里 <code>7</code> 该插在哪？", "a": "插在下标 2（9 之前）。二分结束时 low=2，正好是插入位置。"}],
      problems: [
        { id: "4.2-01", level: 1, type: "num", q: "$10^6$ 个<b>已排序</b>数据里二分查找，最坏比较多少次？（取整）", answer: 20, tol: 0, hint: "每次区间减半，$\\lceil\\log_2 n\\rceil$。", sol: "$\\log_2 10^6\\approx19.93$，向上取整 20 次。这正是 L01 猜数游戏的答案。" },
        { id: "4.2-02", level: 1, type: "num", q: "$1000$ 个元素的有序列表，二分查找最多比较几次？", answer: 10, tol: 0, hint: "$2^9=512<1000\\le1024=2^{10}$。", sol: "$\\lceil\\log_2 1000\\rceil=10$。" },
        { id: "4.2-03", level: 1, type: "mcq", q: "闭区间二分查找的循环条件应写？", options: ["<code>while low &lt; high</code>", "<code>while low &lt;= high</code>", "<code>while low != high</code>", "<code>while mid &lt; len(items)</code>"], answerIndex: 1, hint: "待查区间是 <code>[low, high]</code>，当 low 与 high 相等时还剩一个元素。", sol: "区间是闭区间，<code>low == high</code> 时还剩最后一个元素要比，所以用 <code>&lt;=</code>；写成 <code>&lt;</code> 会漏掉它。" },
        { id: "4.2-04", level: 2, type: "mcq", q: "为什么更新时写 <code>low = mid + 1</code> 而不是 <code>low = mid</code>？", options: ["mid 位置已经比较过、可以排除，且保证区间每轮必缩短", "mid 是奇数所以要加 1", "加 1 能让程序更快", "不加 1 会漏掉最后一个元素"], answerIndex: 0, hint: "如果区间不缩短会发生什么？", sol: "<code>items[mid]</code> 已经比较过、确定不是目标，可以排除；同时 <code>low = mid</code> 在 <code>low == high - 1</code> 时会让区间不缩短，死循环。" },
        { id: "4.2-05", level: 1, type: "num", q: "<code>[1, 3, 5, 7, 9, 11]</code> 中查找 <code>7</code>，返回的下标是？", answer: 3, tol: 0, hint: "7 在第四个位置。", sol: "下标 3。手推：low=0, high=5, mid=2（5）→ 5<7，low=3；mid=4（9）→ 9>7，high=3；mid=3（7）命中。" },
        { id: "4.2-06", level: 2, type: "num", q: "有序列表 <code>[2, 5, 9]</code> 中，<code>7</code> 应插入到哪个下标（插入后仍有序）？", answer: 2, tol: 0, hint: "插在 5 和 9 之间，即 9 的位置。", sol: "插入位置 2（在 9 之前）。二分结束时 <code>low</code> 恰好就是这个位置：low=0, high=2, mid=1（5）→ 5<7，low=2；mid=2（9）→ 9>7，high=1；结束，low=2。" },
        { id: "4.2-07", level: 1, type: "mcq", q: "二分查找能用的前提是？", options: ["列表元素都是数字", "列表已经按升序（或降序）排好", "列表长度是 2 的幂", "列表里没有重复元素"], answerIndex: 1, hint: "二分的每一步靠“比较结果能判断该丢哪一半”。", sol: "必须有序：无序时 <code>items[mid] &lt; target</code> 不能说明目标只可能在右半边，只能退化回线性查找。" },
        { id: "4.2-08", level: 3, type: "mcq", q: "$n=10^6$、要做 $k=10^4$ 次查找，下面哪种做法总代价最小？", options: ["每次都用线性查找", "先排序一次，之后每次二分", "直接二分，不需要排序", "两种做法总代价相同"], answerIndex: 1, hint: "排序 $O(n\\log n)$ 只付一次，之后每次 $O(\\log n)$；线性每次 $O(n)$。", sol: "先排序约 $10^6\\times20$ 次比较，之后 $10^4$ 次二分约 $10^4\\times20$；若每次线性要 $10^{10}$ 次。所以 sort once, search many。" },
        { id: "4.2-09", level: 2, type: "num", q: "$16$ 个元素的有序列表，二分查找最坏比较几次？", answer: 5, tol: 0, hint: "$\\lceil\\log_2(n+1)\\rceil$ 或从 16 → 8 → 4 → 2 → 1 数轮数。", sol: "5 次：$16\\to8\\to4\\to2\\to1$，共 5 轮（$\\lceil\\log_2 17\\rceil=5$）。" }
      ]
    }
  ]
};
