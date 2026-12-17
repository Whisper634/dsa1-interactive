window.HS.exams.push({
 "id": "F",
 "name": "模拟卷 F · MCQ1 全真模拟",
 "scope": "L01–L08 · 纸笔规则 · 插入排序不考",
 "minutes": 45,
 "scoreMode": "mcq1",
 "problems": [
  {
   "id": "F-01",
 "tag": "L01",
   "type": "mcq",
   "q": "下列哪条<b>不属于</b>算法必须具备的四要素？",
   "options": [
    "有明确的方法（步骤）",
    "步骤精确、无歧义",
    "一定会结束",
    "必须用 Python 实现"
   ],
   "answerIndex": 3,
   "hint": "四要素里没有「用什么语言」。",
   "sol": "算法四要素：方法、精确、有限、正确。语言实现方式不在其中。"
  },
  {
   "id": "F-02",
 "tag": "L01",
   "type": "mcq",
   "q": "在 1～1,000,000 之间猜一个数，每次只回答「大了 / 小了」，最坏需要几次？",
   "options": [
    "20",
    "1,000",
    "500,000",
    "10"
   ],
   "answerIndex": 0,
   "hint": "每问一次，候选砍一半。",
   "sol": "$\\lceil\\log_2 10^6\\rceil=19.93\\to 20$ 次。"
  },
  {
   "id": "F-03",
 "tag": "L01",
   "type": "mcq",
   "q": "二分查找能用的前提是：",
   "options": [
    "数据有序",
    "数据都是整数",
    "数据没有重复",
    "数据量不超过 1000"
   ],
   "answerIndex": 0,
   "hint": "无序时比较结果说明不了方向。",
   "sol": "只有有序，才能由「偏大 / 偏小」排除一半候选。"
  },
  {
   "id": "F-04",
 "tag": "L02",
   "type": "mcq",
   "q": "<code>for i in range(n): for j in range(n): s += 1</code> 中 <code>s += 1</code> 执行多少次？",
   "options": [
    "$n$",
    "$n^2$",
    "$2n$",
    "$n\\log n$"
   ],
   "answerIndex": 1,
   "hint": "外层 n 次、内层 n 次。",
   "sol": "嵌套循环相乘：$n\\times n=n^2$。"
  },
  {
   "id": "F-05",
 "tag": "L02",
   "type": "mcq",
   "q": "$O(3n^2+5n+7)$ 化简为：",
   "options": [
    "$O(n)$",
    "$O(n^2)$",
    "$O(n^3)$",
    "$O(3n^2)$"
   ],
   "answerIndex": 1,
   "hint": "去常数、留最大项。",
   "sol": "$3n^2$ 增长最快，系数与低阶项都丢掉。"
  },
  {
   "id": "F-06",
 "tag": "L02",
   "type": "mcq",
   "q": "<code>i = 1</code>；<code>while i &lt; n: i *= 2</code> 的循环次数是：",
   "options": [
    "$O(n)$",
    "$O(\\log n)$",
    "$O(n^2)$",
    "$O(1)$"
   ],
   "answerIndex": 1,
   "hint": "i 每轮翻倍。",
   "sol": "$1,2,4,\\dots$ 到 $n$ 需要 $\\log_2 n$ 轮。"
  },
  {
   "id": "F-07",
 "tag": "L02",
   "type": "mcq",
   "q": "一段代码先跑一个 $O(n)$ 的循环，再跑一个 $O(n^2)$ 的双重循环，总复杂度是：",
   "options": [
    "$O(n)$",
    "$O(n^2)$",
    "$O(n^3)$",
    "$O(n+n^2)$ 不能化简"
   ],
   "answerIndex": 1,
   "hint": "顺序执行：取较大者。",
   "sol": "$O(n)+O(n^2)=O(n^2)$。"
  },
  {
   "id": "F-08",
 "tag": "L02",
   "type": "mcq",
   "q": "说空间复杂度时，通常只算：",
   "options": [
    "输入本身占的空间",
    "算法额外申请的空间",
    "源文件大小",
    "时间除以 n"
   ],
   "answerIndex": 1,
   "hint": "输入是给定的，不算在算法头上。",
   "sol": "空间复杂度衡量额外申请量，例如新列表、递归栈。"
  },
  {
   "id": "F-09",
 "tag": "L03",
   "type": "mcq",
   "q": "<code>a=[1,2,3]; b=a; b.append(4); print(a)</code> 输出：",
   "options": [
    "[1, 2, 3]",
    "[1, 2, 3, 4]",
    "[4, 1, 2, 3]",
    "报错"
   ],
   "answerIndex": 1,
   "hint": "b = a 是别名。",
   "sol": "两个名字指向同一个列表，改 b 就是改 a。"
  },
  {
   "id": "F-10",
 "tag": "L03",
   "type": "mcq",
   "q": "下列哪个操作最坏是 $O(n)$？",
   "options": [
    "<code>a[0]</code>",
    "<code>a.append(9)</code>",
    "<code>a.insert(0, 9)</code>",
    "<code>len(a)</code>"
   ],
   "answerIndex": 2,
   "hint": "头部插入要整体后移。",
   "sol": "insert(0,x)、pop(0)、remove、in 都是 $O(n)$；尾部操作摊销 $O(1)$。"
  },
  {
   "id": "F-11",
 "tag": "L03",
   "type": "mcq",
   "q": "<code>a=[1,2,3]; b=a[:]; b.append(4); print(a)</code> 输出：",
   "options": [
    "[1, 2, 3]",
    "[1, 2, 3, 4]",
    "[4, 1, 2, 3]",
    "报错"
   ],
   "answerIndex": 0,
   "hint": "全切片复制出新列表。",
   "sol": "<code>a[:]</code> 与 <code>list(a)</code> 都是复制；只有 <code>b = a</code> 才是别名。"
  },
  {
   "id": "F-12",
 "tag": "L03",
   "type": "mcq",
   "q": "<code>for i in range(len(a)): if a[i]==0: a.pop(i)</code> 想删掉所有 0，结果是：",
   "options": [
    "全部删掉",
    "相邻的 0 会漏删",
    "一定越界",
    "死循环"
   ],
   "answerIndex": 1,
   "hint": "pop 后后面的元素会前移。",
   "sol": "删掉 i 后，原来的 i+1 挪到 i 位置，被跳过；应倒序删。"
  },
  {
   "id": "F-13",
 "tag": "L04",
   "type": "mcq",
   "q": "<code>s=\"abc\"; s[0]=\"A\"</code> 会：",
   "options": [
    "s 变成 Abc",
    "s 不变",
    "抛出 TypeError",
    "抛出 IndexError"
   ],
   "answerIndex": 2,
   "hint": "字符串不可变。",
   "sol": "对字符串下标赋值抛 TypeError；要改用新串。"
  },
  {
   "id": "F-14",
 "tag": "L04",
   "type": "mcq",
   "q": "<code>\"a,b,c\".split(\",\")</code> 得到：",
   "options": [
    "[\"a\", \"b\", \"c\"]",
    "\"a b c\"",
    "[\"a,b,c\"]",
    "报错"
   ],
   "answerIndex": 0,
   "hint": "split 按分隔符切。",
   "sol": "结果是一个三项列表；join 是它的逆操作。"
  },
  {
   "id": "F-15",
 "tag": "L04",
   "type": "mcq",
   "q": "循环 <code>s = s + c</code> 拼 n 个字符，共复制字符数约为：",
   "options": [
    "$n$",
    "$\\frac{n(n+1)}{2}$",
    "$\\log_2 n$",
    "$n\\log n$"
   ],
   "answerIndex": 1,
   "hint": "第 k 次拼要复制 k 个字符。",
   "sol": "$1+2+\\cdots+n=\\frac{n(n+1)}{2}=O(n^2)$。"
  },
  {
   "id": "F-16",
 "tag": "L04",
   "type": "mcq",
   "q": "<code>\"hello\".find(\"z\")</code> 返回：",
   "options": [
    "0",
    "-1",
    "None",
    "报错"
   ],
   "answerIndex": 1,
   "hint": "找不到时用 −1 表示。",
   "sol": "find 找不到返回 −1；注意 <code>if s.find(x):</code> 在 −1 时也为真。"
  },
  {
   "id": "F-17",
 "tag": "L05",
   "type": "mcq",
   "q": "选择排序对 n=5 的列表，一共比较几次？",
   "options": [
    "4",
    "10",
    "5",
    "20"
   ],
   "answerIndex": 1,
   "hint": "第 i 趟比较 n−1−i 次。",
   "sol": "4+3+2+1=10，即 $\\frac{n(n-1)}{2}$。"
  },
  {
   "id": "F-18",
 "tag": "L05",
   "type": "mcq",
   "q": "冒泡排序的一趟（bubble_pass）结束后，列表末尾一定是：",
   "options": [
    "最小值",
    "最大值",
    "平均值",
    "原来的最后一个"
   ],
   "answerIndex": 1,
   "hint": "每趟把当前最大挤到末尾。",
   "sol": "内层比较相邻两数，大的右移，因此本趟最大值落到末尾。"
  },
  {
   "id": "F-19",
 "tag": "L05",
   "type": "mcq",
   "q": "选择排序不稳定，主要因为：",
   "options": [
    "比较次数太多",
    "远距离交换可能跨过相等元素",
    "用了额外空间",
    "只交换相邻元素"
   ],
   "answerIndex": 1,
   "hint": "交换的两端可能隔着相等元素。",
   "sol": "把后面的最小值换到前面时会跨过相等元素，相对次序被打乱。"
  },
  {
   "id": "F-20",
 "tag": "L05",
   "type": "mcq",
   "q": "冒泡排序带 swapped 提前退出，输入已有序时比较几次？",
   "options": [
    "$\\frac{n(n-1)}{2}$",
    "$n-1$",
    "$n$",
    "0"
   ],
   "answerIndex": 1,
   "hint": "第一趟没有交换就退出。",
   "sol": "一趟做 n−1 次比较、0 次交换，swapped 为假，直接结束。"
  },
  {
   "id": "F-21",
 "tag": "L06",
   "type": "mcq",
   "q": "下列排序中稳定的是：",
   "options": [
    "选择排序",
    "冒泡排序",
    "堆排序",
    "都不稳定"
   ],
   "answerIndex": 1,
   "hint": "只有严格大于才交换。",
   "sol": "相邻比较、相等不动，所以冒泡稳定；选择会远距离交换。"
  },
  {
   "id": "F-22",
 "tag": "L06",
   "type": "mcq",
   "q": "<code>b = sorted(a)</code> 之后：",
   "options": [
    "a 被排好序",
    "b 是新列表，a 不变",
    "返回 None",
    "b 和 a 是同一个列表"
   ],
   "answerIndex": 1,
   "hint": "sorted 造新列表。",
   "sol": "sorted 返回新列表；要原地改才用 <code>a.sort()</code>。"
  },
  {
   "id": "F-23",
 "tag": "L06",
   "type": "mcq",
   "q": "<code>a.sort()</code> 的返回值是：",
   "options": [
    "排好序的新列表",
    "None",
    "列表长度",
    "a 的浅拷贝"
   ],
   "answerIndex": 1,
   "hint": "原地排序，按约定不给返回值。",
   "sol": "<code>a.sort()</code> 原地修改并返回 None；写成 <code>b = a.sort()</code> 会得到 None。"
  },
  {
   "id": "F-24",
 "tag": "L06",
   "type": "mcq",
   "q": "<code>max([3, 7, 2])</code> 返回：",
   "options": [
    "1",
    "7",
    "2",
    "3"
   ],
   "answerIndex": 1,
   "hint": "max 返回的是值。",
   "sol": "返回最大值 7；要下标得自己找或 <code>.index()</code>。"
  },
  {
   "id": "F-25",
 "tag": "L07",
   "type": "mcq",
   "q": "长度 20 的列表做线性查找，最坏比较几次？",
   "options": [
    "20",
    "19",
    "10",
    "21"
   ],
   "answerIndex": 0,
   "hint": "目标在末尾或不存在时最坏。",
   "sol": "最坏比较 n=20 次；最好 1 次，平均 $(n+1)/2$。"
  },
  {
   "id": "F-26",
 "tag": "L07",
   "type": "mcq",
   "q": "有序的 1000 个元素做二分查找，最坏比较几次？",
   "options": [
    "10",
    "11",
    "1000",
    "500"
   ],
   "answerIndex": 0,
   "hint": "用 $\\lceil\\log_2(n+1)\\rceil$。",
   "sol": "$\\lceil\\log_2 1001\\rceil=10$ 次。"
  },
  {
   "id": "F-27",
 "tag": "L07",
   "type": "mcq",
   "q": "线性查找找不到时返回 −1 而不是 0，因为：",
   "options": [
    "−1 更小",
    "0 是合法下标，会和「第 0 个」混淆",
    "−1 运算更快",
    "Python 规定必须 −1"
   ],
   "answerIndex": 1,
   "hint": "下标从 0 开始。",
   "sol": "0 是第一个元素的位置，不能当「没有」；−1 不可能是合法下标。"
  },
  {
   "id": "F-28",
 "tag": "L07",
   "type": "mcq",
   "q": "同一份有序数据要查很多次，性价比最高的做法是：",
   "options": [
    "每次线性查找",
    "排序一次，之后每次二分",
    "每次查之前先排序再线性",
    "只用线性，因为 n 小"
   ],
   "answerIndex": 1,
   "hint": "比较 $O(kn)$ 与 $O(n\\log n+k\\log n)$。",
   "sol": "排序一次后每次 $O(\\log n)$；k 大时总代价明显更低。"
  },
  {
   "id": "F-29",
 "tag": "L08",
   "type": "mcq",
   "q": "回文判断的循环用 <code>while left &lt; right</code> 而不是 <code>&lt;=</code>，因为：",
   "options": [
    "相等时指到同一个字符，比不比都一样",
    "$\\le$ 会报语法错",
    "$\\le$ 会死循环",
    "一样，随便写"
   ],
   "answerIndex": 0,
   "hint": "中间那个元素自己和自己比没有信息。",
   "sol": "left == right 时只剩中间一个元素，必与自身相等，不必再比。"
  },
  {
   "id": "F-30",
 "tag": "L08",
   "type": "mcq",
   "q": "有序列表 [2, 5, 9, 11, 15] 找和为 13 的一对；第一轮 2+15=17>13，应该：",
   "options": [
    "left 右移",
    "right 左移",
    "两个一起动",
    "直接返回 None"
   ],
   "answerIndex": 1,
   "hint": "和偏大，最大值 15 不可能再用。",
   "sol": "和偏大就把 right 左移；和偏小才右移 left。"
  },
  {
   "id": "F-31",
 "tag": "L08",
   "type": "mcq",
   "q": "慢快指针原地删除元素时，slow 表示：",
   "options": [
    "已经删掉几个",
    "下一个写入位置",
    "目标值出现次数",
    "列表末尾下标"
   ],
   "answerIndex": 1,
   "hint": "slow 是「写入口」。",
   "sol": "fast 读、slow 写；最后返回 slow，即保留下来的个数。"
  },
  {
   "id": "F-32",
 "tag": "L08",
   "type": "mcq",
   "q": "两端向中间的双指针，循环一般跑多少轮、总代价多少？",
   "options": [
    "n 轮，$O(n)$",
    "约 n/2 轮，$O(n)$",
    "$n^2$ 轮，$O(n^2)$",
    "$\\log n$ 轮，$O(\\log n)$"
   ],
   "answerIndex": 1,
   "hint": "每轮至少动一个指针。",
   "sol": "最多 n/2 轮，每轮常数工作，总 $O(n)$。"
  },
  {
   "id": "F-33",
 "tag": "L08",
   "type": "mcq",
   "q": "回文判断里「跳过非字母数字」和「比较字符」必须写成 if/elif/else 互斥，否则：",
   "options": [
    "只是变慢",
    "可能一轮动两个指针，漏比较或越界",
    "结果完全一样",
    "一定语法错误"
   ],
   "answerIndex": 1,
   "hint": "两个独立 if 会在同一轮各动一次。",
   "sol": "互斥保证一轮只前进一步，跳过与比较不会同时发生。"
  }
 ]
});
