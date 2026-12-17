window.HS = window.HS || {};

window.HS.exams = [
  {
    id: "A",
    name: "模拟卷 A · 全范围",
    scope: "L01–L06（算法、复杂度、列表、字符串、三种排序；查找见模拟卷 C）",
    minutes: 60,
    problems: [
      { id: "A-01", type: "mcq", q: "下列哪条不属于算法的四要素？",
        options: ["步骤精确无歧义", "有限步结束", "对所有合法输入正确", "必须输出到屏幕"],
        answerIndex: 3,
        sol: "输出形式不在四要素里；函数 <code>return</code> 也是输出。" },
      { id: "A-02", type: "num", q: "在 $10^6$ 个有序数据里二分查找，最坏比较次数？",
        answer: 20, tol: 0,
        sol: "$\\lceil\\log_2 10^6\\rceil=20$。" },
      { id: "A-03", type: "mcq", q: "把五个复杂度从小到大排列，正确的是：",
        options: ["$O(1)&lt;O(n)&lt;O(\\log n)&lt;O(n^2)&lt;O(n\\log n)$", "$O(1)&lt;O(\\log n)&lt;O(n)&lt;O(n\\log n)&lt;O(n^2)$", "$O(1)&lt;O(\\log n)&lt;O(n\\log n)&lt;O(n)&lt;O(n^2)$", "$O(\\log n)&lt;O(1)&lt;O(n)&lt;O(n^2)&lt;O(n\\log n)$"],
        answerIndex: 1,
        sol: "$O(1)&lt;O(\\log n)&lt;O(n)&lt;O(n\\log n)&lt;O(n^2)$。" },
      { id: "A-04", type: "fill", q: "$O(2n^2+3n+1)=$ ?",
        answerAny: ["o(n^2)", "O(n^2)", "n^2", "O(n²)"],
        sol: "去常数与低阶项 → $O(n^2)$。" },
      { id: "A-05", type: "num", q: "$n=8$ 的逆序数组做冒泡（不带提前退出），共比较多少次？",
        answer: 28, tol: 0,
        sol: "$\\frac{8\\times7}{2}=28$。" },
      { id: "A-06", type: "mcq", q: "对长度 $n$ 的列表执行 <code>a.pop(0)</code>，复杂度是：",
        options: ["$O(1)$", "$O(\\log n)$", "$O(n)$", "$O(n^2)$"],
        answerIndex: 2,
        sol: "删除首元素后，剩余元素整体前移 $n-1$ 次 → $O(n)$。" },
      { id: "A-07", type: "num", q: "$[4,3,2,1]$ 做插入排序，共移动多少次元素？",
        answer: 6, tol: 0,
        sol: "逆序对 $\\frac{4\\times3}{2}=6$ 个，移动次数等于逆序对数 → 6。" },
      { id: "A-08", type: "mcq", q: "下列排序中<b>不稳定</b>的是：",
        options: ["插入排序", "冒泡排序", "选择排序", "Timsort"],
        answerIndex: 2,
        sol: "选择排序做远距离交换，可能跨过相等元素 → 不稳定。" },
      { id: "A-09", type: "mcq", q: "<code>\"hello\".find(\"z\")</code> 返回：",
        options: ["<code>None</code>", "<code>-1</code>", "<code>0</code>", "报错"],
        answerIndex: 1,
        sol: "find 找不到返回 $-1$；<code>if s.find(x):</code> 在 $-1$ 时也成立，是坑。" },
      { id: "A-10", type: "num", q: "用 <code>s += c</code> 逐字符拼 1000 个字符，总共复制多少个字符？",
        answer: 500500, tol: 0,
        sol: "$\\frac{1000\\times1001}{2}=500500$，即 $O(n^2)$。" },
      { id: "A-11", type: "mcq", q: "冒泡排序内层 <code>range(len(a)-1-i)</code> 里，<code>-i</code> 的作用是：",
        options: ["防止下标为负", "跳过末尾已排好的 $i$ 个元素", "控制比较方向", "让循环更快结束（少一趟）"],
        answerIndex: 1,
        sol: "每趟结束后末尾多一个排好的元素，不再参与比较；<code>-1</code> 才是防 <code>a[j+1]</code> 越界。" },
      { id: "A-12", type: "num", q: "$n=9$ 的数组做选择排序，最多交换几次？",
        answer: 8, tol: 0,
        sol: "每趟最多换一次，外层 $n-1=8$ 趟。" },
      { id: "A-13", type: "mcq", q: "关于 <code>sorted(a)</code> 与 <code>a.sort()</code>，正确的是：",
        options: ["都返回新列表", "<code>sorted(a)</code> 返回新列表，<code>a.sort()</code> 原地改并返回 <code>None</code>", "<code>sorted(a)</code> 原地改，<code>a.sort()</code> 返回新列表", "都原地改"],
        answerIndex: 1,
        sol: "<code>sorted</code> 内置函数返回新列表；<code>list.sort</code> 原地排序返回 <code>None</code>。" },
      { id: "A-14", type: "num", q: "在 2048 个有序数据里二分，最坏比较几次？",
        answer: 11, tol: 0,
        sol: "$2^{11}=2048$ → 11 次。" },
      { id: "A-15", type: "mcq", q: "评价算法时，为什么用操作次数而不是运行时间？",
        options: ["因为时间无法测量", "操作次数只与算法和规模有关，换机器不变", "因为时间总是更小", "因为操作次数等于时间"],
        answerIndex: 1,
        sol: "运行时间受 CPU、缓存、后台进程影响；操作次数是算法性质，跨机器可比。" }
    ]
  },
  {
    id: "B",
    name: "模拟卷 B · 序列与字符串",
    scope: "第 2 章（列表、字符串）专项",
    minutes: 45,
    problems: [
      { id: "B-01", type: "num", q: "$a=[10,20,30,40,50]$，$a[-2]$ 是多少？",
        answer: 40, tol: 0, sol: "$-1$ 是 50，$-2$ 是 40。" },
      { id: "B-02", type: "num", q: "$[1,2,3,4,5][1:4]$ 有几个元素？",
        answer: 3, tol: 0, sol: "含 1 不含 4 → $[2,3,4]$，3 个。" },
      { id: "B-03", type: "mcq", q: "<code>b = a</code> 之后 <code>b.append(9)</code>，<code>a</code> 会变吗？",
        options: ["不会", "会，指向同一对象", "只在 a 是列表时", "报错"],
        answerIndex: 1, sol: "别名不是复制，两个名字指向同一个列表。" },
      { id: "B-04", type: "mcq", q: "下面哪个操作返回新列表？",
        options: ["<code>a.append(1)</code>", "<code>a.sort()</code>", "<code>a.reverse()</code>", "<code>a[::-1]</code>"],
        answerIndex: 3, sol: "切片返回新列表；其余是原地方法，返回 <code>None</code>。" },
      { id: "B-05", type: "num", q: "$a=[1,2,1,3,1]$ 删掉所有 1 后，长度是多少？",
        answer: 2, tol: 0, sol: "剩 $[2,3]$，长度 2。" },
      { id: "B-06", type: "mcq", q: "<code>s[0] = \"H\"</code> 对字符串 <code>s</code> 会：",
        options: ["改首字符", "抛 <code>TypeError</code>", "抛 <code>IndexError</code>", "静默失败"],
        answerIndex: 1, sol: "字符串不可变，不支持下标赋值；要写 <code>\"H\"+s[1:]</code>。" },
      { id: "B-07", type: "num", q: "<code>len(\"abc\".replace(\"b\",\"xy\"))</code> 是多少？",
        answer: 4, tol: 0, sol: "“abc” → “axyc”，长度 4。" },
      { id: "B-08", type: "mcq", q: "把 <code>['a','b','c']</code> 拼成 <code>\"a-b-c\"</code> 的正确写法是：",
        options: ["<code>\"-\".join(['a','b','c'])</code>", "<code>['a','b','c'].join(\"-\")</code>", "<code>\"-\".split(['a','b','c'])</code>", "<code>join('-', ['a','b','c'])</code>"],
        answerIndex: 0, sol: "分隔符在前，列表在后：<code>\"-\".join(...)</code>。" },
      { id: "B-09", type: "num", q: "$a=[1,2,3,4,5,6]$，<code>a[1:4]=[9,9]</code> 后长度是多少？",
        answer: 5, tol: 0, sol: "去掉 3 个、放入 2 个 → $6-3+2=5$。" },
      { id: "B-10", type: "mcq", q: "循环里 <code>s += c</code> 是 $O(n^2)$ 的根本原因是：",
        options: ["字符串太长", "字符串不可变，每次都要复制整串", "循环本身是 $n^2$", "Python 的 += 很慢"],
        answerIndex: 1, sol: "不可变 → 每次 <code>+=</code> 造新串并复制，总复制 $1+2+\\cdots+n$。" },
      { id: "B-11", type: "num", q: "<code>\"aaabbc\"</code> 压缩成 <code>\"a3b2c1\"</code>，长度是多少？",
        answer: 6, tol: 0, sol: "6 个字符。" },
      { id: "B-12", type: "mcq", q: "判断回文，下面哪个正确且高效？",
        options: ["<code>s == s[::-1]</code>", "<code>for i in range(len(s)): if s[i] != s[len(s)-i]: ...</code>", "<code>s == s.reverse()</code>", "<code>while s: s = s[1:]</code>"],
        answerIndex: 0, sol: "A 是 $O(n)$；B 下标越界；C 字符串没有 reverse；D 每次切片 $O(n^2)$。" }
    ]
  },
  {
    "id": "C",
    "name": "模拟卷 C · 查找专项",
    "scope": "L07 查找专项（线性查找、-1 哨兵、三种情况、二分三条规则）",
    "minutes": 20,
    "problems": [
      {
        "id": "C-01",
        "type": "mcq",
        "q": "线性查找的最好情况是：",
        "options": [
          "目标在列表开头",
          "目标在列表末尾",
          "目标不存在",
          "列表很长"
        ],
        "answerIndex": 0,
        "sol": "第一次比较就命中，1 次结束，$O(1)$。"
      },
      {
        "id": "C-02",
        "type": "num",
        "q": "长度 $n=20$ 的列表做线性查找，最坏比较多少次？",
        "answer": 20,
        "tol": 0,
        "sol": "最坏要看完 20 个元素，$O(n)$。"
      },
      {
        "id": "C-03",
        "type": "mcq",
        "q": "闭区间二分查找，循环结束（找不到）的条件是：",
        "options": [
          "<code>low &lt; high</code>",
          "<code>low &gt; high</code>",
          "<code>low == high</code>",
          "<code>mid == -1</code>"
        ],
        "answerIndex": 1,
        "sol": "区间 $[low, high]$ 为空时 $low>high$，此时才能断定不存在。"
      },
      {
        "id": "C-04",
        "type": "num",
        "q": "$1024$ 个已排序元素，二分查找最坏比较多少次？",
        "answer": 11,
        "tol": 0,
        "sol": "$\\lceil\\log_2 1025\\rceil=11$。"
      },
      {
        "id": "C-05",
        "type": "num",
        "q": "有序 $[1,2,4,8,16,32]$ 中查找 $8$，返回下标是多少？",
        "answer": 3,
        "tol": 0,
        "sol": "8 在下标 3。"
      },
      {
        "id": "C-06",
        "type": "mcq",
        "q": "二分查找的前提是：",
        "options": [
          "数据已排序",
          "数据是整数",
          "数据无重复",
          "数据量小于 1000"
        ],
        "answerIndex": 0,
        "sol": "每步靠比较决定砍掉哪一半，前提是“有序”。"
      },
      {
        "id": "C-07",
        "type": "num",
        "q": "有序 $[1,3,5,7,9]$ 中查找 $6$，最后一次参与比较的元素是多少？",
        "answer": 7,
        "tol": 0,
        "sol": "$mid=2\\to5<6$，$low=3$；$mid=3\\to7>6$，$high=2$，结束。最后一次比较的是 7。"
      },
      {
        "id": "C-08",
        "type": "mcq",
        "q": "要对同一批数据做 $k$ 次查找，什么时候“先排序再二分”划算？",
        "options": [
          "$k$ 很大时",
          "$k=1$ 时",
          "$k$ 与 $n$ 无关时",
          "任何时候都不划算"
        ],
        "answerIndex": 0,
        "sol": "排序一次 $O(n\\log n)$，之后每次 $O(\\log n)$；$k$ 大时总代价远低于 $k\\cdot O(n)$。"
      },
      {
        "id": "C-09",
        "type": "num",
        "q": "有序 $[2,4,6,8]$ 中 $5$ 的插入位置（保持有序）是多少？",
        "answer": 2,
        "tol": 0,
        "sol": "插在 6 前面，下标 2；二分结束时 $low$ 就是插入位置。"
      },
      {
        "id": "C-10",
        "type": "mcq",
        "q": "<code>pos = find_index(items, 7)</code> 返回 $-1$ 后直接写 <code>items[pos]</code>，会：",
        "options": [
          "报 <code>IndexError</code>",
          "静默得到最后一个元素",
          "报 <code>ValueError</code>",
          "得到 0"
        ],
        "answerIndex": 1,
        "sol": "Python 允许负下标，<code>items[-1]</code> 是最后一个元素，不会报错——所以必须先判断 <code>pos != -1</code>。"
      }
    ]
  }
,
  {
    "id": "D",
    "name": "模拟卷 D · 双指针专项",
    "scope": "L08：两端向中间、慢快指针、合并两表",
    "minutes": 20,
    "problems": [
      {
        "id": "D-01",
        "type": "mcq",
        "q": "两端向中间的循环条件应写？",
        "options": [
          "<code>while left &lt; right</code>",
          "<code>while left &lt;= right</code>",
          "<code>while left != right</code>",
          "<code>while left &gt; right</code>"
        ],
        "answerIndex": 0,
        "sol": "相等时只剩中间那个元素，不用再比；用 <code>&lt;=</code> 还会让反转多交换一次中间元素。"
      },
      {
        "id": "D-02",
        "type": "num",
        "q": "长度 6 的列表用两端指针原地反转，一共交换几次？",
        "answer": 3,
        "tol": 0,
        "sol": "$\\lfloor 6/2 \\rfloor = 3$ 次，每次交换一对。"
      },
      {
        "id": "D-03",
        "type": "mcq",
        "q": "回文判断跳过空格和标点，用哪个方法判断字符？",
        "options": [
          "<code>isalpha()</code>",
          "<code>isalnum()</code>",
          "<code>isdigit()</code>",
          "<code>isspace()</code>"
        ],
        "answerIndex": 1,
        "sol": "<code>isalnum()</code> 同时认字母和数字。"
      },
      {
        "id": "D-04",
        "type": "num",
        "q": "<code>[1,2,3,2,1]</code> 回文判断，全部匹配时循环执行几轮？",
        "answer": 2,
        "tol": 0,
        "sol": "left/right 从 0/4 收到 2/2，共 2 轮。"
      },
      {
        "id": "D-05",
        "type": "mcq",
        "q": "有序配对时和偏小，应该？",
        "options": [
          "抬 <code>left</code>",
          "降 <code>right</code>",
          "两边一起动",
          "重新从 0 开始"
        ],
        "answerIndex": 0,
        "sol": "最小的数配最大的都不够，它和谁都到不了 target，整体淘汰 → 抬 left；一轮只淘汰一个。"
      },
      {
        "id": "D-06",
        "type": "num",
        "q": "<code>[4,1,7]</code> 排序后找和为 8 的一对，返回值里较大的那个是几？",
        "answer": 7,
        "tol": 0,
        "sol": "排序 <code>[1,4,7]</code>；1+7=8 → 返回 (1,7)，较大的是 7。"
      },
      {
        "id": "D-07",
        "type": "mcq",
        "q": "慢快指针里 <code>slow</code> 是什么？",
        "options": [
          "已删除元素个数",
          "下一个写入位置",
          "当前读位置",
          "原列表长度"
        ],
        "answerIndex": 1,
        "sol": "slow 指向下一个写入口，写一个 +1，所以它也等于保留长度。"
      },
      {
        "id": "D-08",
        "type": "num",
        "q": "<code>[0,0,3]</code> 原地去零后返回几？",
        "answer": 1,
        "tol": 0,
        "sol": "只有一个非零元素 3，写到下标 0，返回 1。"
      },
      {
        "id": "D-09",
        "type": "mcq",
        "q": "合并两个有序表，主循环结束后还要？",
        "options": [
          "直接返回",
          "两边各补一个 while",
          "重新排序",
          "把剩余元素放最前"
        ],
        "answerIndex": 1,
        "sol": "一边先用完时，另一边剩下的整段接上。"
      },
      {
        "id": "D-10",
        "type": "num",
        "q": "<code>[1,4,7]</code> 与 <code>[2,3,9]</code> 合并后，下标 3 的元素是几？",
        "answer": 4,
        "tol": 0,
        "sol": "合并为 <code>[1,2,3,4,7,9]</code>，下标 3 是 4。"
      }
    ]
  },
  {
    "id": "E",
    "name": "模拟卷 E · 期中模拟",
    "scope": "L01–L08 全范围（导论、复杂度、列表、字符串、排序、查找、双指针）",
    "minutes": 75,
    "problems": [
      {
        "id": "E-01",
        "type": "mcq",
        "q": "下列哪条<b>不是</b>算法的四要素？",
        "options": [
          "步骤精确无歧义",
          "有限步结束",
          "对所有合法输入正确",
          "必须用 Python 写"
        ],
        "answerIndex": 3,
        "sol": "四要素：方法、步骤精确、有限步、对所有合法输入正确；语言无关。"
      },
      {
        "id": "E-02",
        "type": "num",
        "q": "1 到 $10^6$ 猜数，最坏几次？",
        "answer": 20,
        "tol": 0,
        "sol": "$\\lceil\\log_2 10^6\\rceil=20$。"
      },
      {
        "id": "E-03",
        "type": "mcq",
        "q": "数操作而不是测时间，主要原因是？",
        "options": [
          "计时器不准",
          "操作次数只与输入规模和算法有关，不受机器与后台程序影响",
          "Python 太慢",
          "操作次数一定更小"
        ],
        "answerIndex": 1,
        "sol": "操作次数是算法本身的量，换机器、换语言都成立。"
      },
      {
        "id": "E-04",
        "type": "num",
        "q": "长度 10 的列表线性查找，最坏比较几次？",
        "answer": 10,
        "tol": 0,
        "sol": "末尾或不存在都要比完 10 个，$O(n)$。"
      },
      {
        "id": "E-05",
        "type": "mcq",
        "q": "<code>a.insert(0, x)</code> 的代价是？",
        "options": [
          "$O(1)$",
          "$O(\\log n)$",
          "$O(n)$",
          "$O(n^2)$"
        ],
        "answerIndex": 2,
        "sol": "头部插入要把后面整体后移，$O(n)$；尾部 append 才是摊销 $O(1)$。"
      },
      {
        "id": "E-06",
        "type": "num",
        "q": "循环里 <code>s = s + c</code> 执行 100 次（每次 1 个字符），共复制多少个字符？",
        "answer": 5050,
        "tol": 0,
        "sol": "$1+2+\\cdots+100=5050$，即 $n(n+1)/2$，所以是 $O(n^2)$。"
      },
      {
        "id": "E-07",
        "type": "mcq",
        "q": "字符串 <code>s[0] = \"x\"</code> 会怎样？",
        "options": [
          "正常修改",
          "抛 TypeError，字符串不可变",
          "静默忽略",
          "返回新串"
        ],
        "answerIndex": 1,
        "sol": "字符串不可变，只能造新串（切片 + 拼接或 join）。"
      },
      {
        "id": "E-08",
        "type": "num",
        "q": "<code>\"abc\".find(\"z\")</code> 返回几？",
        "answer": -1,
        "tol": 0,
        "sol": "找不到返回 -1，不是 None；<code>if s.find(x):</code> 在 -1 时也是真，必须先判 <code>!=-1</code>。"
      },
      {
        "id": "E-09",
        "type": "mcq",
        "q": "选择排序的交换次数上界是？",
        "options": [
          "$n-1$",
          "$n(n-1)/2$",
          "$n^2$",
          "$\\log n$"
        ],
        "answerIndex": 0,
        "sol": "每趟最多换一次，共 $n-1$ 趟；比较次数才是 $n(n-1)/2$。"
      },
      {
        "id": "E-10",
        "type": "num",
        "q": "$n=5$ 的数组冒泡排序（无提前退出），最坏比较多少次？",
        "answer": 10,
        "tol": 0,
        "sol": "$n(n-1)/2=5\\times4/2=10$。"
      },
      {
        "id": "E-11",
        "type": "mcq",
        "q": "下面哪种排序是<b>不稳定</b>的？",
        "options": [
          "插入排序",
          "冒泡排序",
          "选择排序",
          "归并排序"
        ],
        "answerIndex": 2,
        "sol": "选择排序做远距离交换，会把相等元素的相对次序打乱；插入/冒泡只和相邻比，稳定。"
      },
      {
        "id": "E-12",
        "type": "num",
        "q": "<code>[5,2,4,1]</code> 用插入排序，移动次数是几？",
        "answer": 5,
        "tol": 0,
        "sol": "移动次数 = 逆序对数 = 5：(5,2)(5,4)(5,1)(2,1)(4,1)。"
      },
      {
        "id": "E-13",
        "type": "mcq",
        "q": "<code>sorted(a)</code> 与 <code>a.sort()</code> 的区别是？",
        "options": [
          "没有区别",
          "前者返回新列表，后者原地改并返回 None",
          "后者返回新列表",
          "前者只能排数字"
        ],
        "answerIndex": 1,
        "sol": "<code>sorted()</code> 新列表，<code>.sort()</code> 原地、返回 None；两者都是 Timsort，稳定，$O(n\\log n)$。"
      },
      {
        "id": "E-14",
        "type": "num",
        "q": "有序的 1024 个元素二分查找，最坏比较几次？",
        "answer": 11,
        "tol": 0,
        "sol": "$\\lceil\\log_2 1025\\rceil=11$：1024 → 512 → … → 1 → 空区间。"
      },
      {
        "id": "E-15",
        "type": "mcq",
        "q": "二分查找闭区间写法的三条规则不包括？",
        "options": [
          "<code>while low &lt;= high</code>",
          "<code>low = mid + 1</code> / <code>high = mid - 1</code>",
          "每轮区间必须缩短",
          "每轮 <code>low</code> 与 <code>high</code> 同时移动"
        ],
        "answerIndex": 3,
        "sol": "一次只排除一侧，两个都动会跳过答案。"
      },
      {
        "id": "E-16",
        "type": "num",
        "q": "有序 <code>[2,4,7,9]</code> 找和为 13 的一对，第一轮之后 <code>left</code> 是几？",
        "answer": 1,
        "tol": 0,
        "sol": "2+9=11&lt;13，2 淘汰，left=1。"
      },
      {
        "id": "E-17",
        "type": "mcq",
        "q": "两端指针每轮至少动一个指针，所以循环最多？",
        "options": [
          "$n$ 轮",
          "$n^2$ 轮",
          "$\\log n$ 轮",
          "$n/2$ 轮（一律）"
        ],
        "answerIndex": 0,
        "sol": "两个指针合计最多跨 $n$ 个位置，最多 $n$ 轮；只能是 $O(n)$。"
      },
      {
        "id": "E-18",
        "type": "num",
        "q": "<code>[1,2,3,4]</code> 原地反转后 <code>a[2]</code> 是几？",
        "answer": 2,
        "tol": 0,
        "sol": "反转后 <code>[4,3,2,1]</code>，下标 2 是 2。"
      },
      {
        "id": "E-19",
        "type": "mcq",
        "q": "原地去零函数返回什么？",
        "options": [
          "新列表",
          "保留长度",
          "被删掉的个数",
          "None"
        ],
        "answerIndex": 1,
        "sol": "返回 slow，即保留长度；列表长度不变，调用方用 <code>numbers[:k]</code> 取有效段。"
      },
      {
        "id": "E-20",
        "type": "num",
        "q": "<code>[0,4,0,0,7]</code> 原地去零返回几？",
        "answer": 2,
        "tol": 0,
        "sol": "保留 4 和 7，返回 2。"
      }
    ]
  }
];
