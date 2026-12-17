window.HS = window.HS || {};

/* 多选模拟卷：33 道多选题 */
window.HS.mockmulti = {
 "title": "多选模拟卷",
 "subtitle": "33 题，每题 1–4 个正确项；全对得 3 分，+1 白送，满分 100。",
 "note": "做完点「交卷并判分」；每题下方会给出正确答案与解析。纸笔建议 45 分钟内完成。",
 "questions": [
  {
   "no": 1,
   "stem": "<p>关于「算法」，下列哪些说法正确？</p>",
   "options": [
    "算法是解决问题的方法与步骤",
    "每一步必须精确、无歧义",
    "必须在有限步内结束",
    "必须写成计算机能直接执行的代码"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "exp": "<p>算法是方法与步骤、每步精确、有限步结束；D 错——算法不等于程序，自然语言、伪代码都能描述。</p>"
  },
  {
   "no": 2,
   "stem": "<p>下列关于复杂度大小关系的写法，哪些正确？</p>",
   "options": [
    "$O(1) &lt; O(\\log n)$",
    "$O(n) &lt; O(\\log n)$",
    "$O(n\\log n) &lt; O(n^2)$",
    "$O(2^n) &lt; O(n^2)$"
   ],
   "answers": [
    0,
    2
   ],
   "exp": "<p>顺序是 $O(1) &lt; O(\\log n) &lt; O(n) &lt; O(n\\log n) &lt; O(n^2) &lt; O(2^n)$；B、D 把大小关系写反了。</p>"
  },
  {
   "no": 3,
   "stem": "<p>下面两重循环，哪些说法正确？</p><pre class=\"code\"><code>for i in range(n):\n    for j in range(n):\n        x = x + 1</code></pre>",
   "options": [
    "内层循环每轮执行 $n$ 次",
    "总操作数约为 $n^2$",
    "复杂度是 $O(n^2)$",
    "若内层改成 <code>range(i)</code>，总操作数不变"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "exp": "<p>外层 $n$ 轮、内层每轮 $n$ 次，共 $n^2$；改成 <code>range(i)</code> 后总数为 $n(n-1)/2$，数量级仍是 $n^2$，但<b>具体操作数变了</b>，所以 D 错。</p>"
  },
  {
   "no": 4,
   "stem": "<p>两段顺序执行的代码，哪些说法正确？</p><pre class=\"code\"><code>for i in range(n): ...\nfor j in range(n * n): ...</code></pre>",
   "options": [
    "第一段是 $O(n)$",
    "第二段是 $O(n)$",
    "整段是 $O(n^2)$",
    "整段是 $O(n^3)$"
   ],
   "answers": [
    0,
    2
   ],
   "exp": "<p>两段顺序执行取较大的量级：$O(n) + O(n^2) = O(n^2)$；B 说的 $O(n)$ 不对，D 也不对。</p>"
  },
  {
   "no": 5,
   "stem": "<p>把 $5n^2 + 3n + 100$ 化成大 O，哪些步骤正确？</p>",
   "options": [
    "去掉常数 100",
    "去掉低阶项 $3n$",
    "结果是 $O(n^2)$",
    "结果是 $O(n^3)$"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "exp": "<p>去常数、去低阶、留最高阶，得 $O(n^2)$。</p>"
  },
  {
   "no": 6,
   "stem": "<p>每轮把候选范围减半，$n = 10^6$。哪些说法正确？</p>",
   "options": [
    "最多约 1000 轮",
    "$\\log_2 10^6 \\approx 19.93$，向上取整为 20",
    "复杂度是 $O(\\log n)$",
    "复杂度是 $O(n)$"
   ],
   "answers": [
    1,
    2
   ],
   "exp": "<p>折半是 $O(\\log n)$，$10^6$ 向上取整 20；A 说 1000 轮错，D 说线性也错。</p>"
  },
  {
   "no": 7,
   "stem": "<p>带 early exit 的冒泡排序，哪些说法正确？</p>",
   "options": [
    "输入已有序时，一趟就结束",
    "最好情况是 $O(n^2)$",
    "最坏情况是 $O(n^2)$",
    "不管输入是什么，都要跑满 $n$ 趟"
   ],
   "answers": [
    0,
    2
   ],
   "exp": "<p>已有序时一趟无交换就退出，最好 $O(n)$；最坏（逆序）仍是 $O(n^2)$。B 把最好写成 $O(n^2)$、D 说最坏变 $O(n)$，都错。</p>"
  },
  {
   "no": 8,
   "stem": "<p>关于空间复杂度，哪些说法正确？</p>",
   "options": [
    "只借几个变量，是 $O(1)$",
    "函数内部新建长度 $n$ 的列表，是 $O(n)$",
    "输入列表本身也要算进额外空间",
    "递归深度为 $n$ 的调用栈，算 $O(n)$"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "exp": "<p>额外空间只看「算法自己新申请的结构」；输入本身不算，C 错。</p>"
  },
  {
   "no": 9,
   "stem": "<p>下面这个函数，哪些说法正确？</p><pre class=\"code\"><code>def f(a):\n    a.append(1)</code></pre>",
   "options": [
    "返回值是 <code>None</code>",
    "原列表被修改",
    "返回修改后的列表",
    "调用 <code>f(lst)</code> 之后，<code>lst</code> 变了"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "exp": "<p>函数没有 <code>return</code>，返回 <code>None</code>；但 <code>append</code> 已经原地改了列表，所以 <code>lst</code> 会变；C 错。</p>"
  },
  {
   "no": 10,
   "stem": "<p>关于「数操作」，哪些说法正确？</p>",
   "options": [
    "比测运行时间更公平，换机器结论不变",
    "分析复杂度时可以忽略常数",
    "同一段代码在任何机器上操作数相同",
    "操作数就是运行秒数"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "exp": "<p>操作数只数「做了多少次基本动作」，与机器快慢无关，也不是秒数；D 错。</p>"
  },
  {
   "no": 11,
   "stem": "<p>列表 <code>a</code> 的起始地址是 2000，每个元素占 8 字节。哪些说法正确？</p>",
   "options": [
    "<code>a[0]</code> 的地址是 2000",
    "<code>a[5]</code> 的地址是 2050",
    "地址公式是 <code>start + i * size</code>",
    "访问 <code>a[5]</code> 要先扫过前 5 个元素"
   ],
   "answers": [
    0,
    2
   ],
   "exp": "<p>地址 = <code>start + i * size</code>；<code>a[5] = 2000 + 40 = 2040</code>，B 的 2050 错；随机访问不用扫前面的元素，D 错。</p>"
  },
  {
   "no": 12,
   "stem": "<p>下面代码执行后，哪些说法正确？</p><pre class=\"code\"><code>a = [1, 2, 3]\nb = a\nb.append(4)</code></pre>",
   "options": [
    "<code>a</code> 保持不变",
    "<code>b is a</code> 为 <code>True</code>",
    "<code>b = a[:]</code> 也会同样改到 <code>a</code>",
    "<code>b = list(a)</code> 可以得到独立副本"
   ],
   "answers": [
    1,
    3
   ],
   "exp": "<p><code>b = a</code> 是别名，<code>a</code> 也会变成 <code>[1, 2, 3, 4]</code>，A 错；<code>b = a[:]</code> 才是复制，C 错。</p>"
  },
  {
   "no": 13,
   "stem": "<p>关于列表操作的代价，哪些说法正确？</p>",
   "options": [
    "<code>append</code> 平均是 $O(1)$",
    "<code>insert(0, x)</code> 单次是 $O(n)$",
    "<code>pop()</code>（尾部）是 $O(1)$",
    "<code>pop(0)</code>（头部）是 $O(1)$"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "exp": "<p>尾部 <code>append</code> / <code>pop()</code> 均摊 $O(1)$；头部插入、删除要整体挪动，是 $O(n)$，D 错。</p>"
  },
  {
   "no": 14,
   "stem": "<p>下面代码执行后，哪些说法正确？</p><pre class=\"code\"><code>a = [10, 20, 30, 40]\nb = a[1:3]\nb[0] = 99</code></pre>",
   "options": [
    "<code>b</code> 是 <code>[20, 30]</code>",
    "<code>a</code> 变成 <code>[10, 99, 30, 40]</code>",
    "改 <code>b</code> 不影响 <code>a</code>",
    "切片 <code>a[1:3]</code> 含下标 1、不含下标 3"
   ],
   "answers": [
    0,
    2,
    3
   ],
   "exp": "<p>切片是复制，改 <code>b</code> 不影响 <code>a</code>；B 错；切片含头不含尾。</p>"
  },
  {
   "no": 15,
   "stem": "<p>关于字符串，哪些说法正确？</p>",
   "options": [
    "<code>s[0] = \"x\"</code> 会报 <code>TypeError</code>",
    "<code>s.upper()</code> 会改变原串",
    "<code>s = s + \"!\"</code> 会造出一个新串",
    "只要长度不变，字符串可以原地改"
   ],
   "answers": [
    0,
    2
   ],
   "exp": "<p>字符串不可变，<code>s[0] = ...</code> 报错；<code>upper()</code> 返回新串；<code>s = s + \"!\"</code> 也是造新串；D 错。</p>"
  },
  {
   "no": 16,
   "stem": "<p>关于 <code>split</code> / <code>join</code>，哪些说法正确？</p>",
   "options": [
    "<code>\"a,b,c\".split(\",\")</code> 得到 <code>[\"a\", \"b\", \"c\"]</code>",
    "<code>\"-\".join([\"a\", \"b\"])</code> 得到 <code>\"a-b\"</code>",
    "<code>split()</code> 不传参数时按空白切",
    "<code>join</code> 的参数里可以有数字"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "exp": "<p><code>join</code> 的参数必须是「字符串的序列」，传数字会直接 <code>TypeError</code>，D 错。</p>"
  },
  {
   "no": 17,
   "stem": "<p>关于 <code>find</code>，哪些说法正确？</p>",
   "options": [
    "<code>\"abc\".find(\"z\")</code> 返回 <code>-1</code>",
    "<code>if s.find(\"z\"):</code> 在找不到时也能正确判断",
    "正确写法是 <code>if s.find(x) != -1:</code>",
    "<code>find</code> 找不到会抛异常"
   ],
   "answers": [
    0,
    2
   ],
   "exp": "<p><code>find</code> 找不到返回 <code>-1</code>，而 <code>-1</code> 在 <code>if</code> 里为真，会把「没找到」当成「找到」，B 错；<code>find</code> 不抛异常，D 错。</p>"
  },
  {
   "no": 18,
   "stem": "<p>下面拼串代码，哪些说法正确？</p><pre class=\"code\"><code>s = \"\"\nfor c in chars:\n    s += c</code></pre>",
   "options": [
    "总代价是 $O(n^2)$",
    "每次 <code>+=</code> 都要复制整串",
    "改成先 <code>append</code> 再 <code>join</code>，仍然要 $O(n^2)$",
    "这段代码本身是 $O(n)$"
   ],
   "answers": [
    0,
    1
   ],
   "exp": "<p>每次 <code>+=</code> 复制整串，总代价 $1+2+\\dots+n = O(n^2)$；列表 <code>append</code> + 一次 <code>join</code> 是 $O(n)$，C 说仍然 $O(n^2)$ 错；D 也错。</p>"
  },
  {
   "no": 19,
   "stem": "<p>对 <code>[8, 3, 5, 1, 9, 2]</code> 做一趟冒泡（从左到右、相邻逆序就换），哪些说法正确？</p>",
   "options": [
    "一趟后是 <code>[3, 5, 1, 8, 2, 9]</code>",
    "一趟比较 5 次",
    "9 被换到了末尾",
    "一趟后列表已经有序"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "exp": "<p>一趟比较 5 次，9 一路换到末尾；一趟后是 <code>[3, 5, 1, 8, 2, 9]</code>，还没序，D 错。</p>"
  },
  {
   "no": 20,
   "stem": "<p>对 <code>[4, 9, 2, 7, 1, 6]</code> 做选择排序，哪些说法正确？</p>",
   "options": [
    "第一趟后是 <code>[1, 9, 2, 7, 4, 6]</code>",
    "第二趟后是 <code>[1, 2, 9, 7, 4, 6]</code>",
    "两趟一共比较 9 次",
    "选择排序是稳定的"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "exp": "<p>选择排序每趟找最小、与当前位置交换；两趟比较 $5+4=9$ 次；选择排序不稳定，D 错。</p>"
  },
  {
   "no": 21,
   "stem": "<p>下面这段「交换」，哪些说法正确？</p><pre class=\"code\"><code>a = [2, 7, 4]\na[0] = a[2]\na[2] = a[0]</code></pre>",
   "options": [
    "结果是 <code>[4, 7, 4]</code>",
    "原来的 <code>a[0]</code>（2）丢了",
    "正确交换需要临时变量",
    "结果是 <code>[4, 7, 2]</code>"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "exp": "<p>第一行把 <code>a[0]</code> 覆盖成 4，第二行再把 <code>a[2]</code> 写成 4，原值 2 丢了；正确写法要先存临时变量。</p>"
  },
  {
   "no": 22,
   "stem": "<p>关于冒泡的 early exit，哪些说法正确？</p>",
   "options": [
    "某一趟没有发生交换就结束",
    "输入已排序时，最好情况是 $O(n)$",
    "每趟仍然要比较相邻元素",
    "加了 early exit 后，最坏情况也变成 $O(n)$"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "exp": "<p>early exit 只改善「最好情况」，最坏仍是 $O(n^2)$，D 错。</p>"
  },
  {
   "no": 23,
   "stem": "<p>关于 <code>sorted</code> 和 <code>.sort()</code>，哪些说法正确？</p>",
   "options": [
    "<code>sorted(a)</code> 返回新表",
    "<code>a.sort()</code> 返回 <code>None</code>",
    "两者都会修改原表",
    "<code>sorted</code> 可以接受字符串、元组"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "exp": "<p><code>sorted</code> 返回新表、<code>.sort()</code> 原地且返回 <code>None</code>；C 错。<code>sorted</code> 接受任何可迭代对象，字符串、元组都行。</p>"
  },
  {
   "no": 24,
   "stem": "<p>关于排序的稳定性，哪些说法正确？</p>",
   "options": [
    "稳定排序后，同键元素保持原来的相对顺序",
    "冒泡排序、插入排序是稳定的",
    "选择排序通常不稳定",
    "稳定性指相同键排完后顺序不变"
   ],
   "answers": [
    0,
    1,
    2,
    3
   ],
   "exp": "<p>四句都是稳定性的定义与结论；选择排序在交换时会把同键元素的相对顺序打乱。</p>"
  },
  {
   "no": 25,
   "stem": "<p>关于 <code>min</code> / <code>max</code>，哪些说法正确？</p>",
   "options": [
    "<code>min([8, 3, 5])</code> 得到 3",
    "<code>max(\"bca\")</code> 得到 <code>\"c\"</code>",
    "<code>min([])</code> 返回 <code>None</code>",
    "<code>min</code> 可以传 <code>key</code> 函数"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "exp": "<p><code>min([])</code> 会抛 <code>ValueError</code>，不是返回 <code>None</code>，C 错；<code>max(\"bca\")</code> 按字符比较得 <code>\"c\"</code>；<code>min</code> 支持 <code>key</code>。</p>"
  },
  {
   "no": 26,
   "stem": "<p>关于线性查找，哪些说法正确？</p>",
   "options": [
    "找不到返回 <code>-1</code>",
    "最坏情况是 $O(n)$",
    "要求列表必须有序",
    "平均约比较 $n$ 次"
   ],
   "answers": [
    0,
    1
   ],
   "exp": "<p>线性查找不要求有序，C 错；找不到返回 <code>-1</code>，最坏 $O(n)$；平均约 $n/2$ 次，D 说 $n$ 次错。</p>"
  },
  {
   "no": 27,
   "stem": "<p>关于二分查找，哪些说法正确？</p>",
   "options": [
    "前提是列表有序",
    "每轮把范围减半",
    "比较序列可以用来定位插入点",
    "无序列表上也能正确查找"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "exp": "<p>二分的前提就是有序；无序时比较结果不能保证丢掉一半，D 错。</p>"
  },
  {
   "no": 28,
   "stem": "<p>$n = 1{,}000{,}000$。哪些说法正确？</p>",
   "options": [
    "二分最多约 20 次比较",
    "二分复杂度是 $O(\\log n)$",
    "二分每次比较 3 个元素",
    "在 <code>[2, 5, 9, 14, 22, 30, 38, 47, 56]</code> 里找 30，比较序列里会出现 22、38、30"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "exp": "<p>二分每次只比较 1 个中间元素，C 错；<code>n=10^6</code> 最多 20 次；给出的序列比较序列正是 22 → 38 → 30。</p>"
  },
  {
   "no": 29,
   "stem": "<p>对无序列表直接做二分，哪些说法正确？</p>",
   "options": [
    "可能返回错误结果",
    "因为比较结果无法保证排除一半",
    "必须先排序",
    "只要代码写对就不会错"
   ],
   "answers": [
    0,
    1,
    2
   ],
   "exp": "<p>无序二分「可能对、可能错」，因为无法保证排除一半；D 错。</p>"
  },
  {
   "no": 30,
   "stem": "<p>关于双指针（左右向中间），哪些说法正确？</p>",
   "options": [
    "<code>left</code> 与 <code>right</code> 向中间靠",
    "每轮至少移动一个指针",
    "总移动次数是 $O(n^2)$",
    "需要 $O(n)$ 的额外空间"
   ],
   "answers": [
    0,
    1
   ],
   "exp": "<p>双指针只借两个下标，额外空间 $O(1)$，D 错；每轮至少动一个指针，总移动 $O(n)$，C 说 $O(n^2)$ 错。</p>"
  },
  {
   "no": 31,
   "stem": "<p>关于回文判断，哪些说法正确？</p>",
   "options": [
    "<code>\"racecar\"</code> 一共比较 3 对",
    "7 个字符比 3 对",
    "8 个字符比 4 对",
    "奇数长度的中间字符不参与比较"
   ],
   "answers": [
    0,
    1,
    2,
    3
   ],
   "exp": "<p>7 个字符比 3 对、8 个字符比 4 对；奇数长度中间字符自己等于自己，不比较。</p>"
  },
  {
   "no": 32,
   "stem": "<p>下面这个函数对 <code>nums = [3, 3, 8, 3, 9]</code>、<code>x = 3</code>，哪些说法正确？</p><pre class=\"code\"><code>def remove_value(nums, x):\n    slow = 0\n    for fast in range(len(nums)):\n        if nums[fast] != x:\n            nums[slow] = nums[fast]\n            slow += 1\n    return slow</code></pre>",
   "options": [
    "返回 2",
    "前两个元素是 <code>[8, 9]</code>",
    "返回的是被删除的个数",
    "原地修改了 <code>nums</code>"
   ],
   "answers": [
    0,
    1,
    3
   ],
   "exp": "<p>返回的是「保留的元素个数」2，不是删除个数，C 错；前两个位置被写成 <code>[8, 9]</code>，原列表被原地修改。</p>"
  },
  {
   "no": 33,
   "stem": "<p>关于双指针的代价，哪些说法正确？</p>",
   "options": [
    "判断回文是 $O(n)$ 时间",
    "归并两个有序表是 $O(n+m)$ 时间",
    "双指针要 $O(n)$ 额外空间",
    "双指针必须先把数据排序"
   ],
   "answers": [
    0,
    1
   ],
   "exp": "<p>双指针不要求数据有序（回文、归并都直接在原顺序上做），D 错；额外空间 $O(1)$，C 说 $O(n)$ 错。</p><p>---</p>"
  }
 ]
};
