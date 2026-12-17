window.HS.exams.push({
 "id": "H",
 "name": "模拟卷 H · 考前冲刺 33 题",
 "scope": "L01–L08 · 纸笔规则 · 插入排序不考 · 每题 3 分 + 1 分白送",
 "minutes": 45,
 "scoreMode": "mcq1",
 "problems": [
  {
   "id": "H-01",
   "tag": "L01",
   "type": "mcq",
   "q": "下列哪一条<b>不属于</b>算法必须具备的四要素？",
   "options": [
    "有明确的方法（步骤）",
    "步骤精确、无歧义",
    "必须把结果输出到屏幕",
    "一定能结束"
   ],
   "answerIndex": 2,
   "sol": "四要素：有方法、步骤精确、一定结束、对所有合法输入都正确。输出到屏幕是题目要求，不是算法属性。"
  },
  {
   "id": "H-02",
   "tag": "L01",
   "type": "mcq",
   "q": "1–1 000 000 之间猜一个数，每问一次把范围砍一半，最坏要问几次？",
   "options": [
    "20 次",
    "500 000 次",
    "1 000 次",
    "10 次"
   ],
   "answerIndex": 0,
   "sol": "每问一次范围减半：$2^k\\ge 10^6$，$k=\\lceil\\log_2 10^6\\rceil=19.93\\to 20$。"
  },
  {
   "id": "H-03",
   "tag": "L01",
   "type": "mcq",
   "q": "对数百万条<b>无序</b>数据直接用二分查找，会发生什么？",
   "options": [
    "照样能查到，只是慢一点",
    "结果可能错：无序时比较结果不能定位目标区间",
    "立刻抛 IndexError",
    "取到的是最大值"
   ],
   "answerIndex": 1,
   "sol": "二分靠「中间元素和目标比大小」排除一半，前提是有序；无序时排除掉的那一半是错的。"
  },
  {
   "id": "H-04",
   "tag": "L02",
   "type": "mcq",
   "q": "下面两重循环共执行多少次加法？<pre class=\"code\">def f(n):\n    s = 0\n    for i in range(n):\n        for j in range(n):\n            s += 1\n    return s</pre>",
   "options": [
    "$n$ 次",
    "$2n$ 次",
    "$n^2$ 次",
    "$n\\log n$ 次"
   ],
   "answerIndex": 2,
   "sol": "外层 $n$ 轮 × 内层每轮 $n$ 次，嵌套相乘：$n\\cdot n=n^2$。"
  },
  {
   "id": "H-05",
   "tag": "L02",
   "type": "mcq",
   "q": "把 $T(n)=3n^2+100n+7$ 化简成大 O，正确的是？",
   "options": [
    "$O(3n^2)$",
    "$O(n^2)$",
    "$O(n)$",
    "$O(n^3)$"
   ],
   "answerIndex": 1,
   "sol": "去常数、去低阶项、系数归 1：$3n^2$ 增长最快，留下它，系数丢掉。"
  },
  {
   "id": "H-06",
   "tag": "L02",
   "type": "mcq",
   "q": "下面循环的复杂度是？<pre class=\"code\">i = 1\nwhile i &lt; n:\n    i *= 2</pre>",
   "options": [
    "$O(n)$",
    "$O(\\log n)$",
    "$O(n\\log n)$",
    "$O(1)$"
   ],
   "answerIndex": 1,
   "sol": "$i$ 每轮乘 2：$1,2,4,\\dots$，到 $n$ 需 $\\log_2 n$ 轮。每轮减半或翻倍都是 $\\log n$。"
  },
  {
   "id": "H-07",
   "tag": "L02",
   "type": "mcq",
   "q": "只说「这个算法是 $O(n^2)$」时，默认指的是哪种情况？",
   "options": [
    "最好情况",
    "平均情况",
    "最坏情况",
    "随机情况"
   ],
   "answerIndex": 2,
   "sol": "默认最坏情况；最好情况要单独写出来。"
  },
  {
   "id": "H-08",
   "tag": "L02",
   "type": "mcq",
   "q": "空间复杂度统计的是哪部分？",
   "options": [
    "输入数据本身占的空间",
    "程序运行的墙钟时间",
    "算法额外申请的空间",
    "磁盘上的文件大小"
   ],
   "answerIndex": 2,
   "sol": "只算额外申请的存储（新列表、新字典、递归栈等），不含输入本身。"
  },
  {
   "id": "H-09",
   "tag": "L03",
   "type": "mcq",
   "q": "执行完打印什么？<pre class=\"code\">a = [1, 2]\nb = a\nb.append(3)\nprint(a)</pre>",
   "options": [
    "[1, 2]",
    "[1, 2, 3]",
    "[1]",
    "报错"
   ],
   "answerIndex": 1,
   "sol": "<code>b = a</code> 是别名不是复制：两个名字指向同一个列表，改 <code>b</code> 就是改 <code>a</code>。"
  },
  {
   "id": "H-10",
   "tag": "L03",
   "type": "mcq",
   "q": "执行完打印什么？<pre class=\"code\">a = [1, 2]\nb = a[:]\nb.append(3)\nprint(a)</pre>",
   "options": [
    "[1, 2]",
    "[1, 2, 3]",
    "[1, 2, 3, 3]",
    "报错"
   ],
   "answerIndex": 0,
   "sol": "<code>a[:]</code> 是切片，复制出新列表；改 <code>b</code> 不影响 <code>a</code>。"
  },
  {
   "id": "H-11",
   "tag": "L03",
   "type": "mcq",
   "q": "下列操作中代价为 $O(n)$ 的是？",
   "options": [
    "<code>a.append(x)</code>",
    "<code>a.pop()</code>",
    "<code>a.insert(0, x)</code>",
    "<code>a[i]</code>"
   ],
   "answerIndex": 2,
   "sol": "在 0 号位插入，后面每个元素都要右移一格 → $O(n)$；索引 $O(1)$，尾部 append / pop 摊销 $O(1)$。"
  },
  {
   "id": "H-12",
   "tag": "L03",
   "type": "mcq",
   "q": "执行完 <code>x</code> 与 <code>L</code> 分别是？<pre class=\"code\">L = [3, 1, 2]\nx = L.pop()\nprint(x, L)</pre>",
   "options": [
    "$x=2$，$L=[3,1]$",
    "$x=3$，$L=[1,2]$",
    "$x=2$，$L=[3,1,2]$",
    "$x=None$，$L=[3,1]$"
   ],
   "answerIndex": 0,
   "sol": "<code>pop()</code> 删掉末尾并<b>返回被删的值</b>；<code>append</code>、<code>sort</code> 才返回 None。"
  },
  {
   "id": "H-13",
   "tag": "L03",
   "type": "mcq",
   "q": "执行完打印什么？<pre class=\"code\">a = [1, 1, 2, 3]\nfor i in range(len(a) - 1):\n    if a[i] == 1:\n        a.pop(i)\nprint(a)</pre>",
   "options": [
    "[1, 2, 3]",
    "[2, 3]",
    "[1, 1, 2, 3]",
    "报错"
   ],
   "answerIndex": 0,
   "sol": "原地删除会把后面的元素左移，<code>i</code> 继续加 1 就跳过新的 <code>a[i]</code>：一个 1 被漏删。"
  },
  {
   "id": "H-14",
   "tag": "L04",
   "type": "mcq",
   "q": "执行 <code>s = \"abc\"; s[0] = \"x\"</code> 会怎样？",
   "options": [
    "s 变成 \"xbc\"",
    "抛 TypeError：字符串不可变",
    "悄悄什么都不改",
    "s 变成 \"abcx\""
   ],
   "answerIndex": 1,
   "sol": "字符串不可变，所有「修改」都要造新串（切片、<code>+</code>、<code>replace</code>）。"
  },
  {
   "id": "H-15",
   "tag": "L04",
   "type": "mcq",
   "q": "循环把 $n$ 个字符逐个拼到 <code>s</code> 上，总代价是？",
   "options": [
    "$O(n)$",
    "$O(n\\log n)$",
    "$O(n^2)$",
    "$O(\\log n)$"
   ],
   "answerIndex": 2,
   "sol": "每次 <code>s += c</code> 复制当前整串：$1+2+\\cdots+n=\\frac{n(n+1)}{2}=O(n^2)$；收进列表再 <code>join</code> 才是 $O(n)$。"
  },
  {
   "id": "H-16",
   "tag": "L04",
   "type": "mcq",
   "q": "<code>if s.find(\"z\")</code> 在 <code>s = \"hello\"</code> 时会怎样？",
   "options": [
    "不进分支",
    "进分支：−1 是真值",
    "抛 ValueError",
    "抛 IndexError"
   ],
   "answerIndex": 1,
   "sol": "<code>find</code> 找不到返回 $-1$，而 $-1$ 非零为真，所以照样进分支；必须写 <code>!= -1</code>。"
  },
  {
   "id": "H-17",
   "tag": "L04",
   "type": "mcq",
   "q": "<code>\"a,b,c\".split(\",\")</code> 的结果是？",
   "options": [
    "[\"a\", \"b\", \"c\"]",
    "[\"abc\"]",
    "[\"a\", \",\", \"b\", \",\", \"c\"]",
    "(\"a\", \"b\", \"c\")"
   ],
   "answerIndex": 0,
   "sol": "<code>split</code> 按分隔符切出列表；<code>\",\".join([\"a\",\"b\",\"c\"])</code> 是逆操作。"
  },
  {
   "id": "H-18",
   "tag": "L05",
   "type": "mcq",
   "q": "选择排序对 [5, 2, 8, 1] 做完<b>第一趟</b>后是？",
   "options": [
    "[1, 2, 8, 5]",
    "[2, 5, 1, 8]",
    "[1, 5, 2, 8]",
    "[1, 2, 5, 8]"
   ],
   "answerIndex": 0,
   "sol": "第一趟在整表找最小 1，与 0 号位交换 → [1, 2, 8, 5]。"
  },
  {
   "id": "H-19",
   "tag": "L05",
   "type": "mcq",
   "q": "冒泡排序对 [4, 2, 7, 1] 做完<b>第一趟</b>后是？",
   "options": [
    "[2, 4, 1, 7]",
    "[2, 1, 4, 7]",
    "[4, 2, 1, 7]",
    "[1, 2, 4, 7]"
   ],
   "answerIndex": 0,
   "sol": "相邻比较、大的右移：4·2 换 → [2,4,7,1]；4·7 不换；7·1 换 → [2,4,1,7]，最大值 7 到末尾。"
  },
  {
   "id": "H-20",
   "tag": "L05",
   "type": "mcq",
   "q": "选择排序排 8 个元素，比较次数是？",
   "options": [
    "8 次",
    "28 次",
    "64 次",
    "7 次"
   ],
   "answerIndex": 1,
   "sol": "比较次数恒为 $\\frac{n(n-1)}{2}=\\frac{8\\cdot7}{2}=28$，与数据是否有序无关。"
  },
  {
   "id": "H-21",
   "tag": "L05",
   "type": "mcq",
   "q": "带 <code>swapped</code> 的冒泡对已有序的 [1, 2, 3, 4] 排序，做多少次比较？",
   "options": [
    "1 次",
    "3 次",
    "6 次",
    "4 次"
   ],
   "answerIndex": 1,
   "sol": "第一趟比较相邻 3 对（<code>range(n-1)</code>），无交换 → swapped 为假，第二趟开始前就停。"
  },
  {
   "id": "H-22",
   "tag": "L05",
   "type": "mcq",
   "q": "下列排序算法中，<b>不稳定</b>的是？",
   "options": [
    "冒泡排序",
    "插入排序",
    "选择排序",
    "以上都稳定"
   ],
   "answerIndex": 2,
   "sol": "选择排序把远端的最小值交换过来，会跨过相等元素 → 不稳定；冒泡、插入稳定。"
  },
  {
   "id": "H-23",
   "tag": "L06",
   "type": "mcq",
   "q": "执行 <code>b = sorted(a)</code> 之后，列表 <code>a</code> 本身？",
   "options": [
    "已排好序",
    "顺序不变",
    "变成 None",
    "被清空"
   ],
   "answerIndex": 1,
   "sol": "<code>sorted()</code> 返回<b>新列表</b>，原列表不动；原地排序用 <code>a.sort()</code>。"
  },
  {
   "id": "H-24",
   "tag": "L06",
   "type": "mcq",
   "q": "<code>a.sort()</code> 的返回值是？",
   "options": [
    "排序后的列表",
    "None",
    "True",
    "元素个数"
   ],
   "answerIndex": 1,
   "sol": "原地方法返回 None；写成 <code>a = a.sort()</code> 会把列表变成 None。"
  },
  {
   "id": "H-25",
   "tag": "L06",
   "type": "mcq",
   "q": "<code>min(a)</code> 返回的是？",
   "options": [
    "最小元素的下标",
    "最小值本身",
    "第一个元素",
    "排序后的列表"
   ],
   "answerIndex": 1,
   "sol": "<code>min</code> / <code>max</code> 返回值；要下标用 <code>a.index(min(a))</code>。"
  },
  {
   "id": "H-26",
   "tag": "L06",
   "type": "mcq",
   "q": "插入排序的稳定性是？（代码与代价不考，结论照考）",
   "options": [
    "稳定",
    "不稳定",
    "取决于数据",
    "只对整数稳定"
   ],
   "answerIndex": 0,
   "sol": "插入排序只在严格大于时才移动元素，相等元素相对次序不变 → 稳定。"
  },
  {
   "id": "H-27",
   "tag": "L07",
   "type": "mcq",
   "q": "在 1000 个有序元素中二分查找，最坏比较次数是？",
   "options": [
    "10 次",
    "500 次",
    "1000 次",
    "9 次"
   ],
   "answerIndex": 0,
   "sol": "$\\lceil\\log_2(1000+1)\\rceil=\\lceil9.97\\rceil=10$；每个元素至多落在一个长度 1 的区间里。"
  },
  {
   "id": "H-28",
   "tag": "L07",
   "type": "mcq",
   "q": "二分查找的循环条件应写成？",
   "options": [
    "<code>while low &lt; high</code>",
    "<code>while low &lt;= high</code>",
    "<code>while low != high</code>",
    "<code>while low &lt; len(a)</code>"
   ],
   "answerIndex": 1,
   "sol": "闭区间 <code>[low, high]</code> 必须用 <code>&lt;=</code>；用 <code>&lt;</code> 会漏掉最后一个元素。"
  },
  {
   "id": "H-29",
   "tag": "L07",
   "type": "mcq",
   "q": "二分找不到目标时，循环结束后 <code>low</code> 是什么？",
   "options": [
    "0",
    "<code>len(a) - 1</code>",
    "目标应插入的位置（第一个更大元素的下标）",
    "−1"
   ],
   "answerIndex": 2,
   "sol": "循环结束时 <code>low</code> 越过 <code>high</code>，正好是插入位置；找「第一个 ≥ 目标」也用它。"
  },
  {
   "id": "H-30",
   "tag": "L07",
   "type": "mcq",
   "q": "在 [1, 3, 5, 7, 9, 11] 中二分查找 8，共比较几次？",
   "options": [
    "2 次",
    "3 次",
    "4 次",
    "6 次"
   ],
   "answerIndex": 1,
   "sol": "mid=2 比 5（8&gt;5）→ low=3；mid=4 比 9（8&lt;9）→ high=3；mid=3 比 7（8&gt;7）→ low=4&gt;high=3，共 3 次，未找到。"
  },
  {
   "id": "H-31",
   "tag": "L08",
   "type": "mcq",
   "q": "两端指针（<code>left=0, right=len(a)-1</code>）为什么总代价是 $O(n)$？",
   "options": [
    "因为循环体是常数时间",
    "因为每轮至少移动一个指针，两个指针合计最多跨 $n$ 个位置",
    "因为列表有序",
    "因为只比较了一次"
   ],
   "answerIndex": 1,
   "sol": "每轮 <code>left</code> 只增、<code>right</code> 只减，相遇前合计走 $n$ 步 → 至多 $n$ 轮。"
  },
  {
   "id": "H-32",
   "tag": "L08",
   "type": "mcq",
   "q": "有序 [1, 2, 4, 7, 11] 找两数之和 13，第一轮后该动哪个指针？",
   "options": [
    "和小于目标，<code>left</code> 右移",
    "和小于目标，<code>right</code> 左移",
    "和大于目标，<code>left</code> 左移",
    "两个都动"
   ],
   "answerIndex": 0,
   "sol": "$1+11=12&lt;13$，需要更大的和：把 <code>left</code> 右移（最小的数不再可能参与答案）。"
  },
  {
   "id": "H-33",
   "tag": "L08",
   "type": "mcq",
   "q": "慢快指针去重 [1, 1, 2, 2, 3]，函数返回什么？列表前几项是什么？",
   "options": [
    "返回 5，列表不变",
    "返回 3，前 3 项 [1, 2, 3]",
    "返回 2，前 2 项 [1, 2]",
    "返回 3，列表变成 [1, 2, 3]"
   ],
   "answerIndex": 1,
   "sol": "<code>slow</code> 是下一个写入位置，初值 0，写入后返回 <code>slow + 1</code>；列表长度不变，尾部残留旧值。"
  }
 ]
});
