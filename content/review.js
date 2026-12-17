window.HS.review = {
 "title": "期中复习 · MCQ1",
 "subtitle": "L01–L08 一页过一遍，再做 33 题全真模拟",
 "paper": [
  [
   "题量",
   "33 题，四选一，只有一个正确答案"
  ],
  [
   "时间",
   "45 分钟（每题约 80 秒），纸笔作答"
  ],
  [
   "计分",
   "每题 3 分 × 33 + 1 分白送 = 100 分，占 30%"
  ],
  [
   "范围",
   "L01–L08（导论、复杂度、列表、字符串、选择/冒泡、稳定性、查找、双指针）"
  ],
  [
   "不考",
   "插入排序：不描、不写、不算代价；但 L06 其余（稳定性、sorted vs .sort、min/max）照考"
  ],
  [
   "红线",
   "禁 AI / 电脑 / 手机 / 笔记；作弊 MCQ1 记 0；空题与错题同分"
  ]
 ],
 "types": [
  {
   "k": "事实题",
   "what": "直接问某个知识点：哪条不属于四要素、哪个排序稳定、find 找不到返回什么。",
   "how": "先回忆卡片上的原句，再用排除法去掉明显错的；不要凭「听起来对」。"
  },
  {
   "k": "读代码题",
   "what": "给 2–5 行代码，问 print 输出或变量最终值。",
   "how": "把变量写成一行「名字 → 值」，逐步改；先分清别名还是复制，再看 print 还是 return。"
  },
  {
   "k": "手推 trace",
   "what": "给一个列表，问某一趟排序后的样子、某一轮指针在哪、几次比较。",
   "how": "画表格按趟写；只写题目问的那一趟和那几个量，别把全部过程重抄一遍。"
  }
 ],
 "lessons": [
  {
   "id": "l01",
   "tag": "L01",
   "title": "算法与数据结构",
   "points": [
    "算法四要素：有明确的方法、步骤精确无歧义、一定能结束、对所有合法输入都正确。",
    "数据结构 = 数据的组织方式；选结构就是选「每个操作要付多少代价」。",
    "猜数游戏：每问一次砍一半，$10^6$ 个数最多 $\\lceil\\log_2 10^6\\rceil=20$ 次。",
    "二分查找的前提是数据有序——无序时比较结果不能定位，只能线性扫。"
   ],
   "exam": "事实题：哪条不属于四要素 / 猜数几次 / 二分的前提。",
   "traps": "把「输出到屏幕」当成四要素；把「样例跑通」当成对所有输入正确。"
  },
  {
   "id": "l02",
   "tag": "L02",
   "title": "复杂度与大 O",
   "points": [
    "数操作，不测时间：写出 $T(n)$，再去常数、留增长最快的项。",
    "五级顺序：$O(1) &lt; O(\\log n) &lt; O(n) &lt; O(n\\log n) &lt; O(n^2)$",
    "顺序执行的段相加取较大者，嵌套循环相乘；每轮减半的循环是 $\\log n$。",
    "默认说最坏情况；空间复杂度只算额外申请的部分。"
   ],
   "exam": "给一段 2–5 行代码问复杂度；或问最好/最坏。",
   "traps": "$O(2n)=O(n)$，不是 $O(n^2)$；$i$ 每次乘 2 的循环是 $\\log n$，不是 $n/2$。"
  },
  {
   "id": "l03",
   "tag": "L03",
   "title": "列表：索引、切片与代价",
   "points": [
    "索引 $O(1)$：地址 = 起始位置 + $i\\times$ 元素大小，一次乘法一次加法。",
    "尾部 <code>append</code> / <code>pop()</code> 摊销 $O(1)$；<code>insert(0,x)</code>、<code>pop(0)</code>、<code>remove</code>、列表 <code>in</code> 都是 $O(n)$。",
    "切片 $O(k)$ 且复制出新列表；<code>b = a</code> 是别名，不是复制。",
    "<code>append</code> 返回 None；<code>pop()</code> 返回被删掉的值。"
   ],
   "exam": "读代码问 print 结果（别名 / 切片）；问某个操作的代价。",
   "traps": "正序 <code>for i</code> 里 <code>pop(i)</code> 会漏删相邻重复；改 <code>b</code> 等于改 <code>a</code>。"
  },
  {
   "id": "l04",
   "tag": "L04",
   "title": "字符串：不可变与拼接",
   "points": [
    "不可变：<code>s[0]=\"x\"</code> 抛 TypeError；所有「修改」都是造新串。",
    "循环 <code>s += c</code> 共复制 $1+2+\\cdots+n=\\frac{n(n+1)}{2}$ 个字符 → $O(n^2)$；收进列表再 <code>\"\".join()</code> 是 $O(n)$。",
    "<code>find</code> 找不到返回 $-1$；<code>split</code> 与 <code>join</code> 互逆；方法都返回新值，原串不变。",
    "<code>isalnum</code> / <code>isdigit</code> / <code>isspace</code> 按字符判断；<code>ord</code> 字符转编号，<code>chr</code> 反过来。"
   ],
   "exam": "问代码输出（方法有没有改原串）、问拼串复杂度。",
   "traps": "<code>if s.find(x):</code> 在找不到时也进分支（−1 为真），要写 <code>!= -1</code>。"
  },
  {
   "id": "l05",
   "tag": "L05",
   "title": "选择排序与冒泡排序",
   "points": [
    "有序 = 每一对相邻元素都满足 $a[i]\\le a[i+1]$。",
    "选择排序：每趟找最小换到 $i$；比较恒为 $\\frac{n(n-1)}{2}$，交换至多 $n-1$ 次；不稳定。",
    "冒泡：相邻比较，大的右移；内层 <code>range(n-1-i)</code>；带 swapped 时最好 $n-1$ 次比较、一趟结束；稳定。",
    "两者都原地修改列表、按讲义约定返回 None。"
   ],
   "exam": "手推某一趟之后的列表；数比较次数与交换次数。",
   "traps": "比较次数不等于交换次数；swapped 忘记在每趟开头重置会误判「已有序」。"
  },
  {
   "id": "l06",
   "tag": "L06",
   "title": "稳定性、sorted 与 min/max",
   "points": [
    "稳定 = 相等元素的相对次序不变。插入、冒泡稳定；选择不稳定（远距离交换会跨过相等元素）。",
    "<code>sorted(a)</code> 返回新列表（$O(n\\log n)$，稳定）；<code>a.sort()</code> 原地排序并返回 None。",
    "<code>min</code> / <code>max</code> 返回的是值，不是下标。",
    "插入排序的代码与代价不考，但「插入排序稳定」这个结论要记住。"
   ],
   "exam": "问哪个排序稳定 / sorted 与 sort 的区别 / 函数的返回值。",
   "traps": "以为 <code>sorted(a)</code> 把 <code>a</code> 排好了；把 <code>min(a)</code> 当下标用。"
  },
  {
   "id": "l07",
   "tag": "L07",
   "title": "线性查找与二分查找",
   "points": [
    "线性：最好 1 次、最坏 $n$ 次、平均 $\\frac{n+1}{2}$；找不到返回 $-1$（0 是合法下标）。",
    "二分：数据必须有序；闭区间三条规则：<code>while low &lt;= high</code>、<code>mid=(low+high)//2</code>、<code>low=mid+1</code> / <code>high=mid-1</code>。",
    "最多 $\\lceil\\log_2(n+1)\\rceil$ 次；$n=10^6$ 时 20 次。",
    "找不到时循环结束的 <code>low</code> 恰好是插入位置；查很多次时先排序更划算：$O(n\\log n+k\\log n)$ 对 $O(kn)$。"
   ],
   "exam": "给数据问能不能二分、数比较次数、问找不到时的返回值。",
   "traps": "<code>while low &lt; high</code> 漏掉最后一个元素；<code>low = mid</code> 死循环；对无序数据二分。"
  },
  {
   "id": "l08",
   "tag": "L08",
   "title": "双指针：两端与慢快",
   "points": [
    "两端指针：<code>left=0, right=len-1</code>，<code>while left &lt; right</code>；每轮至少动一个指针，合计跨 $n$ 个位置 → $O(n)$、额外 $O(1)$。",
    "回文：用 <code>isalnum</code> 跳过非字母数字，比较前统一 <code>lower()</code>；跳过与比较必须 <code>if/elif/else</code> 互斥。",
    "有序配对：和偏小抬 <code>left</code>，和偏大降 <code>right</code>；无序先 <code>sorted()</code>（$O(n\\log n)$）。",
    "慢快指针：<code>slow</code> 是下一个写入位置，<code>fast</code> 读；返回 <code>slow</code> 作为保留长度，列表长度不变。"
   ],
   "exam": "问某一轮后指针在哪、列表什么样；问为什么总代价是 $O(n)$。",
   "traps": "两个 <code>if</code> 并列会同时动两个指针，跳过答案；把 <code>slow</code> 当「删除计数」返回就错了。"
  }
 ],
 "mockExamId": "F",
 "schedule": [
  {
   "d": "考前第 3 天",
   "t": "L01–L04 过一遍：读 8 张卡里的前四张，遮住要点自己复述；错的题回讲义对应节。"
  },
  {
   "d": "考前第 2 天",
   "t": "L05–L08 过一遍 + 速查表默写：三排序代价、二分三条规则、双指针两种形态。"
  },
  {
   "d": "考前 1 天",
   "t": "模拟卷 F 计时 40 分钟 + 只做错题；当天不再看新内容，早睡。"
  }
 ],
 "mockExamIds": [
  "F",
  "G",
  "H",
  "I",
  "J",
  "K"
 ]
};
