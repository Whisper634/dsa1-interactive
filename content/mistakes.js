window.HS = window.HS || {};

/* 错题精讲：10 道模拟卷错题的分类讲解 */
window.HS.mistakes = {
 "title": "错题精讲：模拟卷里的 10 道错题",
 "subtitle": "模拟卷 33 题错 10 题：按五类错因讲，每题=错在哪 → 推演 → 规则",
 "note": "依据：<code>DSA1补考模拟卷-MCQ.md</code> 题号后手写的答案。33 题对 23，得分 70。这 10 题里 8 题是机械错误，2 题（21、33）是没模板。",
 "groups": [
  {
   "k": "A. 返回值与 None",
   "why": "改了列表就以为有返回值；原地方法返回 None，sorted 返回新表。",
   "items": [
    {
     "no": "13",
     "you": "D（报错）",
     "right": "B（None）",
     "q": "<pre class=\"code\"><code>items = [&quot;x&quot;, &quot;y&quot;]\nitems = items.append(&quot;z&quot;)\nprint(items)</code></pre>",
     "body": "<p><code>append</code> 先原地把 <code>\"z\"</code> 加进去，列表变成 <code>[\"x\",\"y\",\"z\"]</code>，但<b>这个方法的返回值是 <code>None</code></b>；再赋回 <code>items</code>，列表就被 <code>None</code> 覆盖了。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>items</th></tr></thead><tbody><tr><td>初始</td><td><code>[\"x\",\"y\"]</code></td></tr><tr><td><code>append(\"z\")</code></td><td>列表变 <code>[\"x\",\"y\",\"z\"]</code>，表达式值 <code>None</code></td></tr><tr><td>赋值后</td><td><code>None</code></td></tr><tr><td><code>print</code></td><td><code>None</code></td></tr></tbody></table><p>全程不报错——不是崩溃，是<b>把对象弄丢了</b>。你选「报错」说明以为原地方法会失败，其实它永远成功、永远返回 <code>None</code>。</p>",
     "rule": "<b>append / insert / remove / sort 都是原地方法，返回 None。</b>看到 <code>x = x.append(...)</code>、<code>x = x.sort()</code> 就是丢对象。"
    },
    {
     "no": "24",
     "you": "C",
     "right": "A",
     "q": "<pre class=\"code\"><code>marks = [65, 50, 95]\nordered = sorted(marks)\nprint(marks, ordered)</code></pre>",
     "body": "<p><code>sorted(marks)</code> 不改 <code>marks</code>，返回新列表 <code>[50, 65, 95]</code>；<code>ordered</code> 是新表，<code>marks</code> 还是 <code>[65, 50, 95]</code>。你选 C 是把 <code>sorted</code> 和 <code>marks.sort()</code> 混了：<code>sort()</code> 才返回 <code>None</code> 并改原表。</p>",
     "rule": "<b>带 d 的给新表，不带的改自己：</b><code>sorted(a)</code> 有返回值、<code>a</code> 不变；<code>a.sort()</code> 返回 <code>None</code>、<code>a</code> 变。"
    }
   ]
  },
  {
   "k": "B. 单次 vs n 次",
   "why": "把单次 O(n) 当成总代价；循环 n 次要再乘 n。",
   "items": [
    {
     "no": "14",
     "you": "B（O(n)）",
     "right": "D（O(n²)）",
     "q": "<p>从空列表开始，用 <code>items.insert(0, x)</code> 依次加入 n 个元素，总代价是？</p>",
     "body": "<p>第 k 次插入时，列表里已有 k−1 个元素，全都要后移一格：</p><p>$0+1+2+\\cdots+(n-1)=\\frac{n(n-1)}{2}=O(n^2)$</p><p>你只算了「一次插入是 $O(n)$」，忘了它要做 n 次。同理 <code>pop(0)</code> 循环 n 次也是 $O(n^2)$。</p>",
     "rule": "<b>单次 $O(n)$ 的操作放进 n 次循环，总代价 $O(n^2)$。</b>看到「从空表开始、每次插/删头部」直接想这个。"
    },
    {
     "no": "18",
     "you": "A（O(n)）",
     "right": "C（O(n²)）",
     "q": "<p>把 n 个字符逐个拼到空字符串上（<code>s += c</code>），总代价是？</p>",
     "body": "<p>字符串不可变，每次 <code>+=</code> 都新建一个串，把已有字符复制过去。第 k 次复制 k 个字符：</p><p>$1+2+\\cdots+n=\\frac{n(n+1)}{2}=O(n^2)$</p><p>你把它当成了列表的 <code>append</code>。列表 <code>+=</code> 是原地扩展，字符串 <code>+=</code> 是复制重建。</p>",
     "rule": "<b>字符串 += 慢（$O(n^2)$），列表 append 快（$O(1)$）。</b>要拼 n 个字符，先 <code>parts.append(c)</code>，最后 <code>\"\".join(parts)</code>，总代价 $O(n)$。"
    }
   ]
  },
  {
   "k": "C. 计数公式",
   "why": "边界少算/多算，或者把趟数当比较次数。",
   "items": [
    {
     "no": "21",
     "you": "不会",
     "right": "C（11）",
     "q": "<p>带 early exit 的冒泡排序对 12 个<b>已经有序</b>的元素排序，做多少次比较？</p>",
     "body": "<p>第一趟仍然要两两比完 $n-1=11$ 次；因为一次交换都没发生，<code>swapped</code> 为假，直接退出。early exit 省掉的是<b>后面几趟</b>，不是第一趟。</p><table class=\"tbl\"><thead><tr><th>趟</th><th>比较次数</th><th>交换</th></tr></thead><tbody><tr><td>第 1 趟</td><td>11</td><td>0 → 停</td></tr></tbody></table>",
     "rule": "<b>最好情况也是 $n-1$ 次，不是 1 次。</b>n 个元素的第一趟永远比 $n-1$ 对。"
    },
    {
     "no": "23",
     "you": "D（7）",
     "right": "B（28）",
     "q": "<p>选择排序排 8 个元素，共做多少次比较？</p>",
     "body": "<p>每趟从剩余部分找最小，比较次数逐趟递减：$7+6+5+4+3+2+1=28$。你数的是「趟数 7」，把趟数和比较次数搞混了。选择排序的比较次数<b>与数据是否有序无关</b>，恒为 $\\frac{n(n-1)}{2}$。</p>",
     "rule": "<b>选择排序比较 $\\frac{n(n-1)}{2}$ 次，交换最多 $n-1$ 次。</b>8 个元素 28，10 个 45。"
    },
    {
     "no": "32",
     "you": "B（2）",
     "right": "C（3）",
     "q": "<pre class=\"code\"><code>def reads_the_same(word):\n    left = 0\n    right = len(word) - 1\n    while left &lt; right:\n        if word[left] != word[right]:\n            return False\n        left = left + 1\n        right = right - 1\n    return True</code></pre><p><code>reads_the_same(\"racecar\")</code> 执行时比较几对字母？</p>",
     "body": "<p>\"racecar\" 下标 0–6，循环条件 <code>left &lt; right</code>：</p><table class=\"tbl\"><thead><tr><th>left, right</th><th>比较</th></tr></thead><tbody><tr><td>0, 6</td><td>r–r</td></tr><tr><td>1, 5</td><td>a–a</td></tr><tr><td>2, 4</td><td>c–c</td></tr><tr><td>3, 3</td><td>停（left &lt; right 为假）</td></tr></tbody></table><p>中间的 <code>e</code> 根本不参与比较。</p>",
     "rule": "<b>回文比较 $\\lfloor n/2\\rfloor$ 对。</b>7 个字符比 3 对，8 个比 4 对，奇数中间那个永远不比。"
    }
   ]
  },
  {
   "k": "D. 空间与 −1",
   "why": "只数变量、死记 −1，没看「函数自己申请」和「0 是合法下标」。",
   "items": [
    {
     "no": "10",
     "you": "A（O(1)）",
     "right": "B（O(n)）",
     "q": "<pre class=\"code\"><code>def make_squares(numbers):\n    squares = []\n    for number in numbers:\n        squares.append(number * number)\n    return squares</code></pre>",
     "body": "<p>函数新建了 <code>squares</code> 并往里放了 n 个数，再返回。这 n 个格子是函数自己申请的，必须算；输入 <code>numbers</code> 本身不算。你只数了循环变量 <code>number</code>。</p>",
     "rule": "<b>空间只看「函数自己新申请」的结构：</b>返回新列表 $O(n)$，原地交换 / 只借几个变量 $O(1)$。"
    },
    {
     "no": "30",
     "you": "A（更快）",
     "right": "B",
     "q": "<p>线性查找找不到时为什么返回 −1，而不是 0？</p>",
     "body": "<p>下标 0 是合法的。如果找不到也返回 0，调用方无法区分「第 0 位命中」和「没找到」；−1 是<b>不可能的下标</b>，才能当哨兵。这跟速度无关。</p>",
     "rule": "<b>下标型查找用 −1 表示没有，对象型查找用 None。</b>比如 <code>find</code> 返回 −1，<code>dict.get</code> 返回 None。"
    }
   ]
  },
  {
   "k": "E. 写指针",
   "why": "没见过模板：slow 指向下一个写位置，最后返回保留个数。",
   "items": [
    {
     "no": "33",
     "you": "不会",
     "right": "D（2）",
     "q": "<pre class=\"code\"><code>def remove_value(numbers, unwanted):\n    slow = 0\n    for fast in range(len(numbers)):\n        if numbers[fast] != unwanted:\n            numbers[slow] = numbers[fast]\n            slow = slow + 1\n    return slow\n\nprint(remove_value([3, 3, 8, 3, 9], 3))</code></pre>",
     "body": "<p><code>fast</code> 扫全表，<code>slow</code> 指向「下一个要写的位置」，只有<b>保留</b>的元素才写：</p><table class=\"tbl\"><thead><tr><th>fast</th><th>值</th><th>动作</th><th>slow</th></tr></thead><tbody><tr><td>0</td><td>3</td><td>跳过</td><td>0</td></tr><tr><td>1</td><td>3</td><td>跳过</td><td>0</td></tr><tr><td>2</td><td>8</td><td><code>numbers[0]=8</code></td><td>1</td></tr><tr><td>3</td><td>3</td><td>跳过</td><td>1</td></tr><tr><td>4</td><td>9</td><td><code>numbers[1]=9</code></td><td>2</td></tr></tbody></table><p>返回 <code>slow = 2</code>；此时前 2 个元素是 <code>[8, 9]</code>，后面是什么不用管。</p>",
     "rule": "<b>slow 既是下一个写位置，也是已保留的个数。</b>这类题答案看 <code>return</code>，不是看列表内容。<pre class=\"code\"><code>slow = 0\nfor fast in range(len(numbers)):\n    if numbers[fast] != unwanted:\n        numbers[slow] = numbers[fast]\n        slow += 1\nreturn slow</code></pre>"
    }
   ]
  }
 ],
 "summary": [
  "8 题是机械错误：返回值 2 题（13、24）、单次乘次数 2 题（14、18）、计数公式 3 题（21、23、32）、空间/哨兵 2 题（10、30）。",
  "2 题是真没模板：21（early exit 最好情况）和 33（写指针），把上面两个模板各抄三遍。",
  "补的顺序：先 21、33 的模板，再背三条公式（冒泡 $n-1$、选择 $\\frac{n(n-1)}{2}$、回文 $\\lfloor n/2\\rfloor$），最后重做 R1–R12。"
 ]
};
