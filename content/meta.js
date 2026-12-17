window.HS = window.HS || {};

/* ---------------- 6 周复习计划（2026-11-10 起，目标日 2026-12-21） ---------------- */
window.HS.plan = {
  examStart: "2026-11-30",
  weeks: [
    { id: "W1", start: "2026-11-10", end: "2026-11-16",
      title: "基础与复杂度收口", range: "11/10 – 11/16",
      goal: "把 L01–L02 打平：会说清算法四要素，能把任何一段代码数出操作次数并化简成 $O(\\cdot)$。",
      days: [
        { t: "§1.1 导论：算法四要素、数据结构定义、有序才可二分；做本节 6 题", sec: ["1.1"] },
        { t: "§1.1 错题回炉：把「不是算法」的几个例子逐条说明理由", sec: ["1.1"] },
        { t: "§1.2 复杂度：只数操作不测时间；线性、二次、对数三类循环各写三个例子", sec: ["1.2"] },
        { t: "§1.2 化简练习：去常数、留最大项、顺序相加、嵌套相乘", sec: ["1.2"] },
        { t: "§1.2 最好/最坏/平均：拿二分与线性查找各讲一遍", sec: ["1.2"] },
        { t: "本周半程测：模拟卷 0（第 1 章，10 题 / 25 分钟）", sec: [] },
        { t: "错题本清一遍：第 1 章错的题重做，仍错的写进原因", sec: ["1.1", "1.2"] }
      ],
      check: "能默写 $O(1)&lt;O(\\log n)&lt;O(n)&lt;O(n\\log n)&lt;O(n^2)$，并能给任意一段双重循环标出 $O$。" },

    { id: "W2", start: "2026-11-17", end: "2026-11-23",
      title: "期中周：L08 + 全范围复习", range: "11/17 – 11/23",
      goal: "L08 双指针学会；L01–L07 全范围过一轮。期中考试就在这周，复习优先于新知识。",
      days: [
        { t: "§5.1 两端指针：回文 / 反转 / 有序配对；做本节 8 题", sec: ["5.1"] },
        { t: "§5.2 慢快指针：原地去零、去重、合并；做本节 8 题", sec: ["5.2"] },
        { t: "错题本第一轮：L01–L07 标红的题重做，只做错题", sec: [] },
        { t: "模拟卷 F · MCQ1 全真（33 题 / 45 分钟，纸笔、不查资料）", sec: [] },
        { t: "模拟卷 E 补漏 + 对解析：错题写回原因；速查表 5 分钟过一遍", sec: ["1.1", "2.2", "3.2", "4.2", "5.1", "5.2"] },
        { t: "L09 链表复习包过一遍（讲义 + 本节练习）", sec: [] },
        { t: "模拟卷 A 重做：只做上次错的题型", sec: [] }
      ],
      check: "双指针能手推全过程；期中模拟 ≥ 80%，每道错题能说出错因（名字指代 / 类型归属 / 状态维护）。" },

    { id: "W3", start: "2026-11-24", end: "2026-11-30",
      title: "L09–L10 + 全真模拟", range: "11/24 – 11/30",
      goal: "L09–L10 新知识 + 全范围收口；目标日 11/30 前错题本清零。",
      days: [
        { t: "L09 错题复盘：同一错因各写一句", sec: [] },
        { t: "§6.1 栈操作与代价：五个操作 + 末尾 $O(1)$；做本节 8 题", sec: ["6.1"] },
        { t: "§6.2 栈应用：括号匹配 / 撤销 / traceback；做本节 8 题", sec: ["6.2"] },
        { t: "L10 检查：notebook Ex1–4 自己做完，run_tests 全绿", sec: [] },
        { t: "全范围错题本清零：三族错因各写一句", sec: [] },
        { t: "模拟卷 A 全真（15 题 / 60 分钟，纸笔不查资料）", sec: [] },
        { t: "总复盘：速查表 + 三排序手推 + 二分走一遍 + 双指针手推", sec: ["3.1", "3.2", "4.1", "4.2", "5.1", "5.2"] }
      ],
      check: "任给一个数组，3 分钟内手推三种排序前两趟并说出比较次数与稳定性；二分与双指针都能在纸上走完。" },

    { id: "W4", start: "2026-12-01", end: "2026-12-07",
      title: "L11 队列 + 全范围收口", range: "12/01 – 12/07",
      goal: "队列学会：FIFO 五操作、list 与 deque 的代价翻转；L01–L11 全范围再过一遍。",
      days: [
        { t: "§7.1 队列与 FIFO：五操作 + list 出队搬移；做本节 8 题", sec: ["7.1"] },
        { t: "§7.2 deque：块链、两端 $O(1)$、中间索引 $O(n)$；做本节 8 题", sec: ["7.2"] },
        { t: "L11 notebook Ex1–4：Ex1 改 deque、Ex2 旋转、Ex3 滑窗、Ex4 排队", sec: [] },
        { t: "冲刺卷 I 重做：只做上次错的题，按错因归类", sec: [] },
        { t: "错题本清零：三族错因各写一句（返回值 / 真假值边界 / 手推口径）", sec: [] },
        { t: "冲刺手册过一遍：13 段常用代码各默写一次", sec: [] },
        { t: "全真一套：模拟卷 F 或 H，45 分钟纸笔不查资料", sec: [] }
      ],
      check: "能写出 FIFO 五操作与 list 搬移总数；说清 deque 两端 $O(1)$、索引 $O(n)$ 的取舍。" },
    { id: "W5", start: "2026-12-08", end: "2026-12-14",
      title: "L12 字典与集合 + 错题收口", range: "12/08 – 12/14",
      goal: "字典与集合的四个模板写熟；L09–L12 的错题再收一遍，MCQ2 的复习安排起来。",
      days: [
        { t: "§8.1 字典：手搓 4 格表 + 三种读法；做本节 8 题", sec: ["8.1"] },
        { t: "§8.2 集合与四模板：Count / Seen / Look up / Group；做本节 8 题", sec: ["8.2"] },
        { t: "L12 notebook Ex1–4：Ex4 先做，Ex2 用 seen 集合", sec: [] },
        { t: "快答十题 + L09–L12 错题本重做本轮错题", sec: [] },
        { t: "八个反例各跑一次：KeyError、unhashable、先加后查、{} 当集合", sec: [] },
        { t: "冲刺卷 I 重做 + 冲刺手册 13 段代码默写", sec: [] },
        { t: "全真一套：模拟卷 F 或 H，45 分钟纸笔不查资料", sec: [] }
      ],
      check: "能默写四个模板；说清 dict 平均 $O(1)$ 与最坏 $O(n)$ 的条件；two-sum 能写哈希版并返回下标。" },
    { id: "W6", start: "2026-12-15", end: "2026-12-21",
      title: "MCQ2 总复习 + 结课", range: "12/15 – 12/21",
      goal: "把 L14–L18 收口，做一套 33 题 / 45 分钟限时模拟；错题本清零，结课收尾。",
      days: [
        { t: "§11.1–§11.2 递归：base / recursive 与调用栈帧表；做 11.1、11.2 各 8 题", sec: ["11.1", "11.2"] },
        { t: "§11.3–§11.4 sum_list 切片代价与两条死路；做 11.3、11.4 各 8 题", sec: ["11.3", "11.4"] },
        { t: "MCQ2 自测日：选一套 33 题模拟卷限时 45 分钟，错题本回看", sec: [] },
        { t: "§12.1–§12.2 结构递归：length / total 与逆序打印；做 12.1、12.2 各 8 题", sec: ["12.1", "12.2"] },
        { t: "§12.3–§12.4 递归二分与 fib 记忆化；做 12.3、12.4 各 8 题", sec: ["12.3", "12.4"] },
        { t: "§13.1–§13.4 滑动窗口（L18 不考 MCQ2，留作储备）；做 13.1–13.4 各 8 题", sec: ["13.1", "13.2", "13.3", "13.4"] },
        { t: "结课：错题本清零，学习统计收尾，把速查表过一遍", sec: [] }
      ],
      check: "能默写栈、队列、字典/集合、链表、改链、递归、结构递归七套模板；MCQ2 冲刺手册过一遍；错题本清零。" }
  ]
};

/* ---------------- 速查表 ---------------- */
window.HS.formulas = [
  { g: "复杂度五级（由小到大）", items: [
    { n: "$O(1)$", tex: "常数：索引 $a[i]$、<code>len(a)</code>、<code>append</code> 摊销、入栈出栈" },
    { n: "$O(\\log n)$", tex: "对数：每次砍一半，如二分查找；$n=10^6$ 时约 $20$ 步" },
    { n: "$O(n)$", tex: "线性：扫一遍，如求和、找最大、<code>in</code>、<code>pop(0)</code>、切片" },
    { n: "$O(n\\log n)$", tex: "排序下界一类：<code>sorted()</code>（Timsort）、归并、堆排" },
    { n: "$O(n^2)$", tex: "双重循环：选择/冒泡/插入排序、逐个拼串、循环里切片" }
  ]},

  { g: "数操作的三条铁律", items: [
    { n: "顺序相加", tex: "两段先后执行，复杂度取<b>较大</b>者：$O(n)+O(n^2)=O(n^2)$" },
    { n: "嵌套相乘", tex: "外层 $n$ 次、内层每次 $n$ 次，乘起来：$O(n)\\times O(n)=O(n^2)$" },
    { n: "去常数", tex: "$O(3n+2)=O(n)$，$O(\\tfrac{n^2}{2})=O(n^2)$；只留增长最快的项" },
    { n: "对半", tex: "每轮规模减半，次数是 $\\log_2 n$：$\\log_2 10^6\\approx 19.93$" },
    { n: "看最坏", tex: "没说就是最坏；最好情况单独标（冒泡/插入最好 $O(n)$）" }
  ]},

  { g: "列表操作代价", items: [
    { n: "索引 $a[i]$", tex: "$O(1)$：地址 $=\\text{base}+i\\times\\text{sizeof}$，一次乘法一次加法" },
    { n: "append", tex: "摊销 $O(1)$：扩容时复制一次，长期平均仍常数" },
    { n: "insert(0, x)", tex: "$O(n)$：整体后移" },
    { n: "pop()", tex: "$O(1)$（尾部）；<code>pop(0)</code> 是 $O(n)$（整体前移）" },
    { n: "remove(x) / in", tex: "$O(n)$：要扫到找到为止" },
    { n: "切片 a[i:j]", tex: "$O(k)$，$k$ 是切出来多少个" },
    { n: "b = a", tex: "别名，不复制；<code>b = a[:]</code> 或 <code>list(a)</code> 才是复制，$O(n)$" }
  ]},

  { g: "字符串与拼串", items: [
    { n: "不可变", tex: "$s[0]=\\text{'x'}$ 报 <code>TypeError</code>；每次修改都要造新串" },
    { n: "s += c", tex: "每次复制整串：$1+2+\\cdots+n=O(n^2)$" },
    { n: "' '.join(parts)", tex: "$O(n)$：先数总长再一次写满，替代循环里 <code>+=</code>" },
    { n: "split / strip / replace", tex: "都返回<b>新串</b>，$O(n)$；原串不动" },
    { n: "find(x)", tex: "找不到返回 $-1$，不是 <code>None</code>；<code>if s.find(x):</code> 是坑" },
    { n: "in", tex: "$O(n\\cdot m)$ 朴素匹配；循环里 <code>in</code> 就是 $O(n^2)$" }
  ]},

  { g: "排序三兄弟", items: [
    { n: "选择排序", tex: "每趟找最小换到边界；比较恒 $\\frac{n(n-1)}{2}$，交换 $\\le n-1$，<b>不稳定</b>" },
    { n: "冒泡排序", tex: "相邻比较；最坏 $\\frac{n(n-1)}{2}$，最好 $n-1$（带 swapped），<b>稳定</b>" },
    { n: "插入排序", tex: "shift 不是 swap；最坏 $\\frac{n(n-1)}{2}$，最好 $n-1$，移动次数 $=\\#\\{\\text{逆序对}\\}$，<b>稳定</b>" },
    { n: "比较次数公式", tex: "$\\sum_{i=1}^{n-1} i=\\frac{n(n-1)}{2}$；$n=4$ 时 $=6$" },
    { n: "Python 内置", tex: "<code>sorted(a)</code> 返回新列表；<code>a.sort()</code> 原地改并返回 <code>None</code>；都是 Timsort $O(n\\log n)$ 稳定" },
    { n: "min / max", tex: "返回值不是下标；要下标用 <code>a.index(min(a))</code> 或自己打擂台" }
  ]},

  { g: "循环与边界的标准写法", items: [
    { n: "选择排序", tex: "<code>for i in range(len(a)-1)</code>：最后一趟不用比" },
    { n: "冒泡内层", tex: "<code>for j in range(len(a)-1-i)</code>：$n-1$ 是不能越界，$-i$ 是末尾已排好" },
    { n: "插入内层", tex: "<code>while j &gt;= 0 and a[j] &gt; key</code>：先判 $j\\ge0$（短路），严格大于才挪" },
    { n: "倒着删", tex: "<code>for i in range(len(a)-1, -1, -1)</code>：正着删会跳过元素、还会越界" },
    { n: "下标遍历", tex: "<code>for i in range(len(a))</code>；只读值用 <code>for x in a</code>" }
  ]},

  { g: "查找：线性 vs 二分", items: [
    { n: "线性查找", tex: "从头扫到命中或扫完：最好 $O(1)$、最坏 $O(n)$、平均 $(n+1)/2$" },
    { n: "二分查找", tex: "每轮砍一半：$O(\\log n)$；$n=10^6$ 最坏 $\\lceil\\log_2 10^6\\rceil=20$ 次" },
    { n: "二分前提", tex: "数据必须<b>已排序</b>；无序时比较结果不能定位，退化回线性" },
    { n: "三条循环规则", tex: "<code>while low &lt;= high</code>；<code>low = mid + 1</code> / <code>high = mid - 1</code>；每轮区间必须缩短" },
    { n: "sort once, search many", tex: "排序一次 $O(n\\log n)$，之后每次 $O(\\log n)$；$k$ 大时远比 $k$ 次线性划算" }
  ]},

  { g: "双指针（两端 / 慢快）", items: [
    { n: "两端循环上界", tex: "每轮至少动一个指针，两个指针合计最多跨 $n$ 个位置 → 最多 $n$ 轮，$O(n)$" },
    { n: "回文 / 反转", tex: "交换与比较都是 $\\lfloor n/2\\rfloor$ 次：$n=5$ 比 2 次，$n=8$ 换 4 次" },
    { n: "有序配对", tex: "和偏小抬 <code>left</code>、偏大降 <code>right</code>，一轮淘汰一个；无序先排序 $O(n\\log n)$" },
    { n: "慢快写入", tex: "<code>slow</code> 是下一个写入口，返回 <code>slow</code> 当保留长度；列表长度不变" },
    { n: "合并两表", tex: "两个读指针 + <code>if / else</code>，尾部各补 <code>while</code>；$O(n+m)$" }
  ]},

  { g: "栈（L10）", items: [
    { n: "LIFO", tex: "最后进的最先出：<code>append</code> 进、<code>pop()</code> 出，都只碰末尾" },
    { n: "五个操作", tex: "push <code>items.append(x)</code>、pop <code>items.pop()</code>、peek <code>items[-1]</code>、is_empty、size，全部 $O(1)$" },
    { n: "0 号位当栈顶", tex: "<code>insert(0, x)</code> / <code>pop(0)</code>：答案对，每步 $O(n)$，整体 $O(n^2)$" },
    { n: "空栈", tex: "<code>items.pop()</code> → <code>IndexError: pop from empty list</code>；<code>items[-1]</code> → <code>list index out of range</code>" },
    { n: "括号三失败点", tex: "右括号先到（循环内判空）、扫完栈不空（收尾 <code>len(stack)==0</code>）、伙伴不对（<code>PARTNER</code> 字典核对）" },
    { n: "摊销为什么 $O(1)$", tex: "$n$ 次 <code>append</code> 总搬移 $<2n$：平均常数，撞扩容那次 $O(n)$" },
    { n: "调用栈 / traceback", tex: "frame = 局部变量 + 返回地址；traceback 从<b>最下面</b>读：错误类型 → 出事行 → 谁调用它" }
  ]},
  { g: "Queues and deque (L11)", items: [
    { n: "FIFO", tex: "append at the back, <code>popleft()</code> at the front — both $O(1)$ with <code>deque</code>" },
    { n: "list pop(0)", tex: "$O(n)$ per call; $n$ dequeues from a list cost $O(n^2)$" },
    { n: "peek / empty", tex: "front is <code>q[0]</code>; test <code>len(q) == 0</code> before <code>popleft()</code>, else <code>IndexError</code>" },
    { n: "deque ends", tex: "<code>append</code> / <code>appendleft</code> / <code>pop</code> / <code>popleft</code> all $O(1)$; middle access <code>q[i]</code> is $O(n)$" }
  ]},
  { g: "Dictionaries and sets (L12)", items: [
    { n: "dict lookup", tex: "average $O(1)$; worst $O(n)$ when all keys collide" },
    { n: "keys", tex: "must be immutable — str / int / tuple yes; list, dict, set give <code>TypeError: unhashable type</code>" },
    { n: "get vs []", tex: "<code>d.get(k, 0)</code> is safe; <code>d[k]</code> raises <code>KeyError</code> when missing" },
    { n: "empty", tex: "<code>{}</code> is an empty dict; <code>set()</code> is an empty set" },
    { n: "four templates", tex: "Count <code>d[k] = d.get(k, 0) + 1</code>; Seen <code>x in seen</code>; Look up <code>d.get(k)</code>; Group <code>d.setdefault(k, []).append(v)</code>" },
    { n: "set", tex: "no order, no duplicates, <code>in</code> average $O(1)$" }
  ]},
  { g: "Linked lists (L13)", items: [
    { n: "node / head", tex: "value + next; head is the only entry; an empty list is <code>None</code>" },
    { n: "walk", tex: "<code>current = head; while current: ...; current = current.next</code>" },
    { n: "cost", tex: "reach position i $O(n)$; insert at head $O(1)$; add at tail $O(n)$" },
    { n: "missing", tex: "<code>index_of</code> returns $-1$; empty list: count 0, to_list <code>[]</code>" }
  ]},
  { g: "Changing a list (L14–L15)", items: [
    { n: "new head", tex: "if the head can change, return it: <code>head = f(head)</code>" },
    { n: "delete head", tex: "if head is None return None; return head.next" },
    { n: "reverse", tex: "save next, flip the link to previous, advance both; return <code>previous</code> — $O(n)$ time, $O(1)$ space" },
    { n: "fast / slow", tex: "<code>while fast and fast.next:</code>; for cycles move first, then check <code>slow == fast</code>" }
  ]},
  { g: "Recursion (L15)", items: [
    { n: "two parts", tex: "base case answers directly; recursive case calls on a smaller input" },
    { n: "return it", tex: "a recursive call used as a value must be returned; a bare call gives <code>None</code>" },
    { n: "frames", tex: "one frame per call; countdown(n) uses $n+1$ frames; limit ≈1000 → <code>RecursionError</code>" },
    { n: "cost", tex: "factorial $O(n)$ time, $O(n)$ frames; factorial_loop $O(1)$ space; sum_list with slicing $O(n^2)$ time and space" }
  ]},
  { g: "Recursion on structures (L16)", items: [
    { n: "list recursion", tex: "if head is None return 0; else 1 + length(head.next) (total adds head.value)" },
    { n: "print backwards", tex: "print AFTER the recursive call" },
    { n: "binary search", tex: "if low &gt; high return False; mid; recurse into one half only — $O(\\log n)$ calls" },
    { n: "memo", tex: "check cache first; compute on miss; store and return; fib $O(2^n)$ → $O(n)$" }
  ]},
  { g: "Sliding window (L18 — not on MCQ2)", items: [
    { n: "length", tex: "window = <code>right - left + 1</code>; n items give $n-k+1$ windows of length k" },
    { n: "fixed window", tex: "add numbers[right]; if length &gt; k subtract numbers[left] and left++; record when length == k" },
    { n: "variable window", tex: "while total &gt; limit: subtract numbers[left], left++; record after shrinking" },
    { n: "no repeat", tex: "while text[right] in seen: remove text[left], left++; then add text[right]" },
    { n: "O(n)", tex: "right moves n times, left at most n times; each item enters and leaves once" }
  ]}
];
