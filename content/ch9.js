window.HS.ch9 = {
 "id": "ch9",
 "title": "第九章 链表",
 "sections": [
  {
   "id": "9.1",
   "title": "节点与遍历：靠箭头走完一条链",
   "goal": "会手连三节点，会写遍历三行模板，知道空链与链尾为什么都是 None",
   "brief": "list 把元素挨着放，所以按下标 O(1)、头部插入 O(n)；链表把元素散开，每个节点带一根指向下一个节点的箭头。代价是：没有下标，读第 i 位要数 i 根箭头。",
   "points": [
    "节点 Node 只有两样：value 存值，next 存下一站；next 初始为 None。",
    "链头 head 是唯一入口；尾节点之后是 None；空链就是 head = None。",
    "遍历三行：current = head → while current is not None → current = current.next。",
    "while current.next is not None 会停在最后一个节点上，不是走完。",
    "误写 current = head 或漏掉 current = current.next，前者丢链，后者死循环。"
   ],
   "examples": [
    {
     "q": "手连 a = Node(7)、b = Node(3)、c = Node(9)，怎么连成 7→3→9？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\nclass Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None</pre>",
     "a": "a.next = b；b.next = c；head = a。三行之后 head 是入口，c.next 仍是 None。"
    },
    {
     "q": "链 7→3→9，循环 while current is not None 会打印几行？",
     "a": "3 行：7、3、9；第 4 轮 current 变成 None，循环结束。"
    }
   ],
   "problems": [
    {
     "id": "9.1-01",
     "level": 1,
     "type": "mcq",
     "q": "链表与 Python list 最根本的区别是：",
     "options": [
      "链表能存字符串，list 不能",
      "链表元素可以散在内存各处、靠引用串起来；list 必须连续存放",
      "链表不允许出现重复值",
      "链表只能存数字"
     ],
     "answerIndex": 1,
     "hint": "想想按下标读为什么 O(1)，头部插入为什么 O(n)。",
     "sol": "<p><b>例子</b>：list 用连续内存：a[i] 一次地址计算；链表用节点散放、靠 next 串。</p><table class=\"tbl\"><thead><tr><th>结构</th><th>存放方式</th><th>读第 i 位</th><th>头部插入</th></tr></thead><tbody><tr><td>list</td><td>连续</td><td>O(1)</td><td>O(n)，后面全右移</td></tr><tr><td>链表</td><td>分散 + 引用</td><td>O(n)，数箭头</td><td>O(1)，改两个引用</td></tr></tbody></table><p><b>规则</b>：连续性买来下标，链表用箭头换掉下标。</p>"
    },
    {
     "id": "9.1-02",
     "level": 2,
     "type": "num",
     "q": "链 7→3→9→5，用 while current is not None 遍历，语句 current = current.next 一共执行几次？",
     "answer": 4,
     "tol": 0,
     "hint": "每处理一个节点就前进一步，最后一步走到 None。",
     "sol": "<p><b>例子</b>：先把四个节点排好，再数箭头：</p><table class=\"tbl\"><thead><tr><th>轮</th><th>current</th><th>执行 current = current.next 后</th></tr></thead><tbody><tr><td>1</td><td>7</td><td>3</td></tr><tr><td>2</td><td>3</td><td>9</td></tr><tr><td>3</td><td>9</td><td>5</td></tr><tr><td>4</td><td>5</td><td>None</td></tr><tr><td>—</td><td>None</td><td>循环结束</td></tr></tbody></table><p><b>规则</b>：n 个节点要走 n 步，第 n 步把 current 变成 None。</p>"
    },
    {
     "id": "9.1-03",
     "level": 1,
     "type": "mcq",
     "q": "head = None 时调用 to_list(head)，返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef to_list(head):\n    result = []\n    current = head\n    while current is not None:\n        result.append(current.value)\n        current = current.next\n    return result</pre>",
     "options": [
      "[]",
      "None",
      "报 AttributeError",
      "[None]"
     ],
     "answerIndex": 0,
     "hint": "循环条件先检查 current 是不是 None。",
     "sol": "<p><b>例子</b>：空链：current = None，while 条件第一次就为假。</p><table class=\"tbl\"><thead><tr><th>输入</th><th>进循环了吗</th><th>result</th><th>返回</th></tr></thead><tbody><tr><td>head = None</td><td>没进</td><td>循环前是 []</td><td>[]</td></tr></tbody></table><p><b>规则</b>：空链要返回空列表；能进循环才说明至少有一个节点。</p>"
    },
    {
     "id": "9.1-04",
     "level": 2,
     "type": "mcq",
     "q": "遍历循环里漏写 current = current.next，会发生什么？",
     "options": [
      "只打印第一个节点，然后停止",
      "打印完整条链",
      "同一个节点被无限次处理，检查器 3 秒后报 TIMEOUT",
      "直接抛 AttributeError"
     ],
     "answerIndex": 2,
     "hint": "循环变量不前进，条件就一直成立。",
     "sol": "<p><b>例子</b>：current 停在 7 不动：</p><table class=\"tbl\"><thead><tr><th>轮</th><th>current.value</th><th>更新 current 了吗</th></tr></thead><tbody><tr><td>1</td><td>7</td><td>没有</td></tr><tr><td>2</td><td>7</td><td>没有</td></tr><tr><td>3</td><td>7</td><td>没有</td></tr></tbody></table><p><b>规则</b>：循环体里必须有一句让 current 前进；没有它，条件永真。</p>"
    },
    {
     "id": "9.1-05",
     "level": 1,
     "type": "num",
     "q": "链 4→8→None，head.next.value 是多少？",
     "answer": 8,
     "tol": 0,
     "hint": "head 是第一个节点，head.next 是第二个。",
     "sol": "<p><b>例子</b>：两个节点，head 指 4，head.next 指 8：</p><table class=\"tbl\"><thead><tr><th>表达式</th><th>指向的节点</th><th>值</th></tr></thead><tbody><tr><td>head</td><td>4 那个节点</td><td>4</td></tr><tr><td>head.next</td><td>8 那个节点</td><td>8</td></tr><tr><td>head.next.next</td><td>None</td><td>—</td></tr></tbody></table><p><b>规则</b>：读第 k 个节点：head 后面写 k 个 .next。</p>"
    },
    {
     "id": "9.1-06",
     "level": 2,
     "type": "mcq",
     "q": "while current.next is not None 循环结束时，current 站在哪？",
     "options": [
      "None",
      "最后一个节点上",
      "倒数第二个节点上",
      "第一个节点上"
     ],
     "answerIndex": 1,
     "hint": "条件是 current.next，最后一轮的 current 的 next 是 None。",
     "sol": "<p><b>例子</b>：链 7→3→9，条件看的是 current.next：</p><table class=\"tbl\"><thead><tr><th>轮</th><th>current</th><th>current.next</th><th>继续吗</th></tr></thead><tbody><tr><td>1</td><td>7</td><td>3</td><td>是</td></tr><tr><td>2</td><td>3</td><td>9</td><td>是</td></tr><tr><td>3</td><td>9</td><td>None</td><td>否，停</td></tr></tbody></table><p><b>规则</b>：current.next is None 说明 current 就是尾巴；这种停法用来找尾、接尾。</p>"
    },
    {
     "id": "9.1-07",
     "level": 2,
     "type": "num",
     "q": "链 2→4→6→8→10，用 while current is not None 遍历，current = current.next 执行几次？",
     "answer": 5,
     "tol": 0,
     "hint": "节点数就是步数，最后一步走到 None。",
     "sol": "<p><b>例子</b>：五个节点，五次前进：</p><table class=\"tbl\"><thead><tr><th>轮</th><th>current.value</th><th>前进后</th></tr></thead><tbody><tr><td>1</td><td>2</td><td>4</td></tr><tr><td>2</td><td>4</td><td>6</td></tr><tr><td>3</td><td>6</td><td>8</td></tr><tr><td>4</td><td>8</td><td>10</td></tr><tr><td>5</td><td>10</td><td>None</td></tr></tbody></table><p><b>规则</b>：遍历写法的步数等于节点数；计数题先数节点再答。</p>"
    },
    {
     "id": "9.1-08",
     "level": 2,
     "type": "mcq",
     "q": "遍历时用 head = head.next 代替 current = current.next，后果是：",
     "options": [
      "完全等价，没有影响",
      "会多走一个节点",
      "会少走一个节点",
      "head 被移到后面，原链入口丢了，之后再也拿不回整条链"
     ],
     "answerIndex": 3,
     "hint": "head 是唯一入口。",
     "sol": "<p><b>例子</b>：head 是入口，挪走一次就少一个可回头的位置：</p><table class=\"tbl\"><thead><tr><th>写法</th><th>循环结束时</th><th>还能拿到整条链吗</th></tr></thead><tbody><tr><td>current = current.next</td><td>head 仍在 7</td><td>能</td></tr><tr><td>head = head.next</td><td>head 停在 9</td><td>不能，7 已失去引用</td></tr></tbody></table><p><b>规则</b>：永远用 current 走；head 只读不动。</p>"
    }
   ]
  },
  {
   "id": "9.2",
   "title": "六个函数与代价：头便宜、尾昂贵",
   "goal": "写出讲义六个函数，能说清链表每个操作相对 list 的贵与便宜",
   "brief": "函数只收一个 head：自己造 current 走链，只在循环中间做事。六个函数把遍历模板换成计数、查值、找下标、接尾、找倒数第二。",
   "points": [
    "second_value：先判 head 为空或只有一个节点，再读 head.next.value。",
    "to_list / count / index_of：遍历模板 + 累加、计数、记位置；index_of 找不到返回 -1。",
    "add_at_end：空链要返回新节点；非空用 while current.next is not None 走到尾再接。",
    "second_to_last：先判 None / 单节点；再用 current.next.next 判断是否到倒数第二。",
    "代价：读第 i 位 O(n)、头部插入 O(1)、尾部添加 O(n)、查找 O(n)、求长度 O(n)、遍历 O(n)。"
   ],
   "examples": [
    {
     "q": "链 7→3→9，second_value、count(head,3)、index_of(head,9) 各是多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef second_value(head):\n    if head is None or head.next is None:\n        return None\n    return head.next.value\n\ndef count(head, value):\n    total = 0\n    current = head\n    while current is not None:\n        if current.value == value:\n            total += 1\n        current = current.next\n    return total\n\ndef index_of(head, value):\n    position = 0\n    current = head\n    while current is not None:\n        if current.value == value:\n            return position\n        position += 1\n        current = current.next\n    return -1</pre>",
     "a": "second_value 得 3；count 得 1；index_of 得 2。"
    },
    {
     "q": "空链上 add_at_end(None, 5) 返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef add_at_end(head, value):\n    new = Node(value)\n    if head is None:\n        return new\n    current = head\n    while current.next is not None:\n        current = current.next\n    current.next = new\n    return head</pre>",
     "a": "返回 Node(5)，它就是新链的 head；不能返回 None，否则新节点丢了。"
    }
   ],
   "problems": [
    {
     "id": "9.2-01",
     "level": 1,
     "type": "mcq",
     "q": "在链表头部插入一个节点，代价是：",
     "options": [
      "O(n)，要挪后面的节点",
      "O(1)，只改两个引用",
      "O(log n)",
      "O(n^2)"
     ],
     "answerIndex": 1,
     "hint": "插入不需要挪元素，只需要换箭头。",
     "sol": "<p><b>例子</b>：插 0 号位：新节点的 next 指旧 head，再把 head 指新节点。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>动作</th><th>动了几处</th></tr></thead><tbody><tr><td>1</td><td>new.next = head</td><td>1 个引用</td></tr><tr><td>2</td><td>head = new</td><td>1 个引用</td></tr></tbody></table><p><b>规则</b>：链表没有「位置」，只有箭头；改两处引用即 O(1)。</p>"
    },
    {
     "id": "9.2-02",
     "level": 1,
     "type": "num",
     "q": "链 7→3→9，second_value(head) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef second_value(head):\n    if head is None or head.next is None:\n        return None\n    return head.next.value</pre>",
     "answer": 3,
     "tol": 0,
     "hint": "第二个节点的值就是 head.next.value。",
     "sol": "<p><b>例子</b>：先判空、再判单节点，然后读第二个：</p><table class=\"tbl\"><thead><tr><th>输入</th><th>head is None</th><th>head.next is None</th><th>返回</th></tr></thead><tbody><tr><td>None</td><td>真</td><td>—</td><td>None</td></tr><tr><td>7→None</td><td>假</td><td>真</td><td>None</td></tr><tr><td>7→3→9</td><td>假</td><td>假</td><td>3</td></tr></tbody></table><p><b>规则</b>：两个边界先挡掉，剩下直接取 head.next.value。</p>"
    },
    {
     "id": "9.2-03",
     "level": 1,
     "type": "mcq",
     "q": "链 7→3→3→9，count(head, 3) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef count(head, value):\n    total = 0\n    current = head\n    while current is not None:\n        if current.value == value:\n            total += 1\n        current = current.next\n    return total</pre>",
     "options": [
      "1",
      "2",
      "3",
      "4"
     ],
     "answerIndex": 1,
     "hint": "值等于 3 的节点有几个？",
     "sol": "<p><b>例子</b>：逐节点比对，命中才加一：</p><table class=\"tbl\"><thead><tr><th>轮</th><th>值</th><th>== 3 吗</th><th>total</th></tr></thead><tbody><tr><td>1</td><td>7</td><td>否</td><td>0</td></tr><tr><td>2</td><td>3</td><td>是</td><td>1</td></tr><tr><td>3</td><td>3</td><td>是</td><td>2</td></tr><tr><td>4</td><td>9</td><td>否</td><td>2</td></tr></tbody></table><p><b>规则</b>：计数模板：条件成立才加，current 每轮都前进。</p>"
    },
    {
     "id": "9.2-04",
     "level": 2,
     "type": "num",
     "q": "链 7→3→9，index_of(head, 9) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef index_of(head, value):\n    position = 0\n    current = head\n    while current is not None:\n        if current.value == value:\n            return position\n        position += 1\n        current = current.next\n    return -1</pre>",
     "answer": 2,
     "tol": 0,
     "hint": "从 0 开始数位置。",
     "sol": "<p><b>例子</b>：位置从 0 起，找到就 return：</p><table class=\"tbl\"><thead><tr><th>轮</th><th>值</th><th>== 9 吗</th><th>position</th></tr></thead><tbody><tr><td>1</td><td>7</td><td>否</td><td>0 → 1</td></tr><tr><td>2</td><td>3</td><td>否</td><td>1 → 2</td></tr><tr><td>3</td><td>9</td><td>是</td><td>返回 2</td></tr></tbody></table><p><b>规则</b>：找到立刻返回，位置是「之前走过几个节点」。</p>"
    },
    {
     "id": "9.2-05",
     "level": 2,
     "type": "mcq",
     "q": "add_at_end(None, 5) 的正确做法是：<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef add_at_end(head, value):\n    new = Node(value)\n    if head is None:\n        return new\n    current = head\n    while current.next is not None:\n        current = current.next\n    current.next = new\n    return head</pre>",
     "options": [
      "返回 None，新节点丢弃",
      "抛 ValueError",
      "返回新节点，它就是新链的 head",
      "先创建空链再挂"
     ],
     "answerIndex": 2,
     "hint": "空链没有 tail 可以挂。",
     "sol": "<p><b>例子</b>：空链没有 last 节点：</p><table class=\"tbl\"><thead><tr><th>输入</th><th>走到尾了吗</th><th>怎么接</th><th>返回</th></tr></thead><tbody><tr><td>None</td><td>没节点可走</td><td>无尾可接</td><td>新节点（新 head）</td></tr><tr><td>7→3→9</td><td>current 停在 9</td><td>9.next = new</td><td>原 head 7</td></tr></tbody></table><p><b>规则</b>：空链必须把新节点当 head 返回；非空返回原 head，头不变。</p>"
    },
    {
     "id": "9.2-06",
     "level": 2,
     "type": "num",
     "q": "链 3→6→9→12，second_to_last(head) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef second_to_last(head):\n    if head is None or head.next is None:\n        return None\n    current = head\n    while current.next.next is not None:\n        current = current.next\n    return current.value</pre>",
     "answer": 9,
     "tol": 0,
     "hint": "倒数第二个是 9；用 current.next.next 判断。",
     "sol": "<p><b>例子</b>：从 head 开始，检查两步之后是不是 None：</p><table class=\"tbl\"><thead><tr><th>轮</th><th>current</th><th>current.next.next</th><th>动作</th></tr></thead><tbody><tr><td>1</td><td>3</td><td>9</td><td>前进到 6</td></tr><tr><td>2</td><td>6</td><td>12</td><td>前进到 9</td></tr><tr><td>3</td><td>9</td><td>None</td><td>退出，返回 9</td></tr></tbody></table><p><b>规则</b>：停在「再走两步就到底」的那个节点，返回它的值。</p>"
    },
    {
     "id": "9.2-07",
     "level": 1,
     "type": "mcq",
     "q": "只给 head 时，求链表长度的代价是：",
     "options": [
      "O(n)，要数着走",
      "O(1)，像 len(list) 一样",
      "O(log n)",
      "O(n^2)"
     ],
     "answerIndex": 0,
     "hint": "链表不知道自己多长。",
     "sol": "<p><b>例子</b>：长度 = 遍历一次并累加计数：</p><table class=\"tbl\"><thead><tr><th>结构</th><th>长度怎么来</th><th>代价</th></tr></thead><tbody><tr><td>list</td><td>头部存着 size</td><td>O(1)</td></tr><tr><td>只给 head 的链表</td><td>走一遍数节点</td><td>O(n)</td></tr></tbody></table><p><b>规则</b>：链表要额外存尾指针或长度，才能把这些操作降到 O(1)；讲义版本只存 head。</p>"
    },
    {
     "id": "9.2-08",
     "level": 1,
     "type": "mcq",
     "q": "遍历整条链（包括最后一个节点）的正确循环条件是：",
     "options": [
      "while current.next is not None",
      "while current is not None",
      "while head is not None",
      "for i in range(len(head))"
     ],
     "answerIndex": 1,
     "hint": "current 变成 None 表示上一个节点已经处理完。",
     "sol": "<p><b>例子</b>：两种停法的区别：</p><table class=\"tbl\"><thead><tr><th>条件</th><th>最后一轮处理谁</th><th>停时 current</th><th>用途</th></tr></thead><tbody><tr><td>current is not None</td><td>最后一个节点</td><td>None</td><td>遍历全部</td></tr><tr><td>current.next is not None</td><td>倒数第二个节点</td><td>最后一个节点</td><td>找尾/接尾</td></tr></tbody></table><p><b>规则</b>：要处理每一个节点就用 current is not None。</p>"
    }
   ]
  },
  {
   "id": "9.3",
   "title": "提高题：改箭头与双指针",
   "goal": "能把反转、找中间、判环、合并、删除、倒数第 k 的箭头改法写出来并手推",
   "brief": "讲义六题只读链不改链。这一节全在改箭头，且都要双指针：快慢、前后、prev/current。",
   "points": [
    "反转三行：nxt = cur.next → cur.next = prev → prev, cur = cur, nxt；返回 prev 当新 head。",
    "找中间用快慢指针：slow 一步、fast 两步，fast 走到头时 slow 在中点。",
    "判环也用快慢指针：相遇即有环；fast 或 fast.next 为 None 即无环。",
    "删除节点要先拿前驱 prev；删 head 要单独处理并返回新 head。",
    "倒数第 k 个：先让 fast 走 k 步，再同步走到 fast 为 None，slow 即答案。"
   ],
   "examples": [
    {
     "q": "1→2→3→4 反转后是什么？",
     "a": "4→3→2→1，新 head 是 4；to_list 得到 [4,3,2,1]。"
    },
    {
     "q": "1→2→3→4→5，slow 一步 / fast 两步，slow 最后停在哪？",
     "a": "值 3 的节点（下标 2）。fast 走到 5 时 slow 在 3。"
    }
   ],
   "problems": [
    {
     "id": "9.3-01",
     "level": 3,
     "type": "mcq",
     "q": "迭代反转链表的循环体四行，正确顺序是：",
     "options": [
      "cur.next = prev; nxt = cur.next; prev = cur; cur = nxt",
      "nxt = cur.next; cur.next = prev; prev = cur; cur = nxt",
      "prev = cur; cur.next = prev; nxt = cur.next; cur = nxt",
      "nxt = cur.next; prev = cur; cur.next = prev; cur = nxt"
     ],
     "answerIndex": 1,
     "hint": "先存下一站，再改箭头，再整体前移。",
     "sol": "<p><b>例子</b>：三个节点 1→2→3，prev=None，cur=1：</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>动作</th><th>之后</th></tr></thead><tbody><tr><td>1</td><td>nxt = cur.next（存住 2）</td><td>nxt=2</td></tr><tr><td>2</td><td>cur.next = prev（箭头反向）</td><td>1→None</td></tr><tr><td>3</td><td>prev = cur（上一站变 1）</td><td>prev=1</td></tr><tr><td>4</td><td>cur = nxt（前进到 2）</td><td>cur=2</td></tr></tbody></table><p><b>规则</b>：顺序错了会丢后继或断链：先存 nxt，再改 cur.next，最后两个前移。</p>"
    },
    {
     "id": "9.3-02",
     "level": 3,
     "type": "num",
     "q": "链 1→2→3→4 完整反转后，to_list(head)[2] 是多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef to_list(head):\n    result = []\n    current = head\n    while current is not None:\n        result.append(current.value)\n        current = current.next\n    return result</pre>",
     "answer": 2,
     "tol": 0,
     "hint": "先写反转结果，再取第 3 个元素（下标 2）。",
     "sol": "<p><b>例子</b>：逐节点反向：</p><table class=\"tbl\"><thead><tr><th>轮</th><th>cur</th><th>改完的箭头</th><th>prev</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>1→None</td><td>1</td></tr><tr><td>2</td><td>2</td><td>2→1</td><td>2</td></tr><tr><td>3</td><td>3</td><td>3→2</td><td>3</td></tr><tr><td>4</td><td>4</td><td>4→3</td><td>4</td></tr></tbody></table><p><b>规则</b>：反转结果是 4→3→2→1，下标 2 是 2；新 head 是原来的尾巴。</p>"
    },
    {
     "id": "9.3-03",
     "level": 3,
     "type": "num",
     "q": "链 1→2→3→4→5，slow 每次一步、fast 每次两步，循环结束时 slow.value 是多少？",
     "answer": 3,
     "tol": 0,
     "hint": "轮数看 fast：谁先到头。",
     "sol": "<p><b>例子</b>：同步推进：</p><table class=\"tbl\"><thead><tr><th>轮</th><th>slow</th><th>fast</th></tr></thead><tbody><tr><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>2</td><td>3</td><td>5</td></tr><tr><td>3</td><td>3 停</td><td>None 停</td></tr></tbody></table><p><b>规则</b>：fast 到 None 时 slow 在中点；偶数个节点时 slow 停在后半的第一个。</p>"
    },
    {
     "id": "9.3-04",
     "level": 3,
     "type": "mcq",
     "q": "用快慢指针判环，循环继续的条件是：",
     "options": [
      "fast is not None",
      "fast.next is not None",
      "fast is not None and fast.next is not None",
      "slow is not fast"
     ],
     "answerIndex": 2,
     "hint": "fast 每次走两步，要先保证两步都存在。",
     "sol": "<p><b>例子</b>：无环链上 fast 会撞到 None：</p><table class=\"tbl\"><thead><tr><th>fast 的状态</th><th>fast.next 存在吗</th><th>还能走两步吗</th></tr></thead><tbody><tr><td>None</td><td>—</td><td>不能，停</td></tr><tr><td>最后一个节点</td><td>None</td><td>不能，停</td></tr><tr><td>中间节点</td><td>有</td><td>能</td></tr></tbody></table><p><b>规则</b>：条件写全两个：fast 为空、或 fast.next 为空都说明无环；循环内相遇则返回 True。</p>"
    },
    {
     "id": "9.3-05",
     "level": 3,
     "type": "num",
     "q": "两条有序链 1→4→7 与 2→3→9 合并成一条有序链，合并结果下标 4 的元素是多少？",
     "answer": 7,
     "tol": 0,
     "hint": "手推：每次取两条链当前头里较小的那个。",
     "sol": "<p><b>例子</b>：两两比较，谁小取谁：</p><table class=\"tbl\"><thead><tr><th>轮</th><th>比较</th><th>取</th><th>结果</th></tr></thead><tbody><tr><td>1</td><td>1 vs 2</td><td>1</td><td>[1]</td></tr><tr><td>2</td><td>4 vs 2</td><td>2</td><td>[1,2]</td></tr><tr><td>3</td><td>4 vs 3</td><td>3</td><td>[1,2,3]</td></tr><tr><td>4</td><td>4 vs 9</td><td>4</td><td>[1,2,3,4]</td></tr><tr><td>5</td><td>7 vs 9</td><td>7</td><td>[1,2,3,4,7]</td></tr><tr><td>6</td><td>9 收尾</td><td>9</td><td>[1,2,3,4,7,9]</td></tr></tbody></table><p><b>规则</b>：结果是 [1,2,3,4,7,9]，下标 4 是 7；合并用哑节点 dummy 省掉头节点特判。</p>"
    },
    {
     "id": "9.3-06",
     "level": 3,
     "type": "mcq",
     "q": "删除链中第一个值为 x 的节点，删除前必须拿到：",
     "options": [
      "该节点的前驱 prev（若删 head 则要改 head）",
      "整条链的长度",
      "链的尾巴",
      "该节点的下标"
     ],
     "answerIndex": 0,
     "hint": "单向链表没有指回前面的箭头。",
     "sol": "<p><b>例子</b>：删除 3：需要 prev 才能改箭头：</p><table class=\"tbl\"><thead><tr><th>情形</th><th>需要谁</th><th>改哪条箭头</th></tr></thead><tbody><tr><td>删中间/尾</td><td>prev</td><td>prev.next = target.next</td></tr><tr><td>删 head</td><td>无 prev</td><td>head = head.next</td></tr></tbody></table><p><b>规则</b>：单向链表只能往后看，所以删除要先停在目标的前一个节点上。</p>"
    },
    {
     "id": "9.3-07",
     "level": 3,
     "type": "num",
     "q": "链 1→2→3→4→5→6，用「fast 先走 3 步再同步走」求倒数第 3 个，答案是多少？",
     "answer": 4,
     "tol": 0,
     "hint": "fast 先走到 4，然后 slow 从 1 开始同步走。",
     "sol": "<p><b>例子</b>：先拉间隔，再同步：</p><table class=\"tbl\"><thead><tr><th>阶段</th><th>slow</th><th>fast</th></tr></thead><tbody><tr><td>先走 3 步</td><td>1</td><td>4</td></tr><tr><td>同步 1</td><td>2</td><td>5</td></tr><tr><td>同步 2</td><td>3</td><td>6</td></tr><tr><td>同步 3</td><td>4</td><td>None（停）</td></tr></tbody></table><p><b>规则</b>：fast 到 None 时 slow 就是倒数第 k 个；答案 4。</p>"
    },
    {
     "id": "9.3-08",
     "level": 3,
     "type": "mcq",
     "q": "判断一条链是否回文，若允许改链，$O(n)$ 时间、$O(1)$ 额外空间的做法是：",
     "options": [
      "把整条链复制成 list 再比较",
      "递归比较首尾",
      "快慢指针找中点，反转后半段，再逐个比较",
      "排序后比较"
     ],
     "answerIndex": 2,
     "hint": "要找对称位置，又不能多开空间。",
     "sol": "<p><b>例子</b>：先中点、再反转、再双指针比较：</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>做法</th><th>代价</th></tr></thead><tbody><tr><td>1</td><td>快慢指针找中点</td><td>$O(n)$ 时间，$O(1)$ 空间</td></tr><tr><td>2</td><td>反转后半段</td><td>$O(n)$ 时间，$O(1)$ 空间</td></tr><tr><td>3</td><td>两段逐值比较</td><td>$O(n)$ 时间，$O(1)$ 空间</td></tr></tbody></table><p><b>规则</b>：复制成 list 要 $O(n)$ 额外空间；改链版把后半段箭头反过来即可原地比较。</p>"
    }
   ]
  },
  {
   "id": "9.4",
   "title": "L13 快答：10 题（题 + 答案）",
   "goal": "用讲义原文的五个易错点自测：节点 / 遍历 / 两种停法 / 空链 / 接尾；代码题看输出与改错",
   "brief": "十题按讲义 L13-notes 的顺序出：节点是什么、遍历怎么走、停在哪、少写一步会怎样、空链与单节点报什么错。答案写在每题解析里，先做完再展开。",
   "points": [
    "讲义 key points：节点 = 值 + 箭头；head 是唯一入口；遍历三行；函数只收 head；没有下标但头部免费。",
    "讲义 mistakes：漏 current = current.next（TIMEOUT）、while current.next 停在尾巴、用 head 走丢链、空链 AttributeError、print(node) 打印地址。",
    "代码题两种问法：给一段代码问输出，或给一段有 bug 的代码问最小修法。",
    "十题里 4 道数值/输出题、6 道选择（含 2 道改错）。"
   ],
   "examples": [
    {
     "q": "先自测：不看解析，把十题答案写在一张纸上，再逐题对。",
     "a": "答案：1B、2A、3C、4（4 次）、5B、6（3）、7A、8B、9B、10（5 个）。"
    }
   ],
   "problems": [
    {
     "id": "9.4-01",
     "level": 1,
     "type": "mcq",
     "q": "讲义原话：一个节点里存的是什么？",
     "options": [
      "只存一个值",
      "一个值，和指向下一个节点的引用",
      "一个值和它的下标",
      "一个值，和指向前一个节点的引用"
     ],
     "answerIndex": 1,
     "hint": "看 Node 类的 __init__ 里写了哪两个字段。",
     "sol": "<p><b>答案</b>：B。<code>Node</code> 的 <code>self.value</code> 存值，<code>self.next</code> 存下一站，新建时是 <code>None</code>。</p><table class=\"tbl\"><thead><tr><th>字段</th><th>存什么</th><th>初始值</th></tr></thead><tbody><tr><td>value</td><td>这个节点的值</td><td>构造时的参数</td></tr><tr><td>next</td><td>下一个节点（一个引用）</td><td>None</td></tr></tbody></table><p><b>规则</b>：讲义第 2 节：节点 = 一个值 + 一根箭头；单向链没有下标，也没有指回前一个节点的箭头。</p>"
    },
    {
     "id": "9.4-02",
     "level": 1,
     "type": "mcq",
     "q": "链 7→3→9，运行下面这段，屏幕上的输出是：<pre class=\"code\">current = head\nwhile current is not None:\n    print(current.value)\n    current = current.next</pre>",
     "options": [
      "7 3 9",
      "9 3 7",
      "7 3",
      "报 AttributeError"
     ],
     "answerIndex": 0,
     "hint": "从 head 出发顺着箭头走，打印的是当前节点的值。",
     "sol": "<p><b>答案</b>：A：7、3、9。</p><table class=\"tbl\"><thead><tr><th>轮</th><th>current 指向</th><th>打印</th><th>前进到</th></tr></thead><tbody><tr><td>1</td><td>7</td><td>7</td><td>3</td></tr><tr><td>2</td><td>3</td><td>3</td><td>9</td></tr><tr><td>3</td><td>9</td><td>9</td><td>None</td></tr><tr><td>4</td><td>None</td><td>循环结束</td><td>—</td></tr></tbody></table><p><b>规则</b>：打印顺序就是链的顺序；最后一轮 current 变成 None，循环结束。</p>"
    },
    {
     "id": "9.4-03",
     "level": 2,
     "type": "mcq",
     "q": "把上面第 2 题的循环条件换成 while current.next is not None，循环结束时 current 站在哪？",
     "options": [
      "None",
      "第一个节点",
      "最后一个节点",
      "倒数第二个节点"
     ],
     "answerIndex": 2,
     "hint": "条件看的是 current.next，不是 current。",
     "sol": "<p><b>答案</b>：C：最后一个节点。</p><table class=\"tbl\"><thead><tr><th>轮</th><th>current</th><th>current.next</th><th>继续吗</th></tr></thead><tbody><tr><td>1</td><td>7</td><td>3</td><td>是</td></tr><tr><td>2</td><td>3</td><td>9</td><td>是</td></tr><tr><td>3</td><td>9</td><td>None</td><td>否，停</td></tr></tbody></table><p><b>规则</b>：讲义 mistakes 第 2 条：这种停法是「停在最后一个节点上」，用来找尾、接尾；想每个都处理才用 current is not None。</p>"
    },
    {
     "id": "9.4-04",
     "level": 1,
     "type": "num",
     "q": "链 3→6→9→12，用 while current is not None 遍历，语句 current = current.next 一共执行几次？",
     "answer": 4,
     "tol": 0,
     "hint": "四个节点，每个前进一次。",
     "sol": "<p><b>答案</b>：4 次。</p><table class=\"tbl\"><thead><tr><th>轮</th><th>current</th><th>前进后</th></tr></thead><tbody><tr><td>1</td><td>3</td><td>6</td></tr><tr><td>2</td><td>6</td><td>9</td></tr><tr><td>3</td><td>9</td><td>12</td></tr><tr><td>4</td><td>12</td><td>None</td></tr></tbody></table><p><b>规则</b>：n 个节点走 n 步，第 n 步把 current 变成 None；漏掉这句就会死循环。</p>"
    },
    {
     "id": "9.4-05",
     "level": 3,
     "type": "mcq",
     "q": "下面这个 add_at_end 接不上新节点，最小修法是哪一条？<pre class=\"code\">def add_at_end(head, value):\n    new = Node(value)\n    if head is None:\n        return new\n    current = head\n    while current.next is not None:\n        current = current.next\n    new = current.next          # <- bug here\n    return head</pre>",
     "options": [
      "把 return head 改成 return new",
      "把 new = current.next 改成 current.next = new",
      "把 while 条件改成 current is not None",
      "在开头加一句 new.next = head"
     ],
     "answerIndex": 1,
     "hint": "看赋值号两边：谁应该指向谁。",
     "sol": "<p><b>答案</b>：B：<code>current.next = new</code>。</p><table class=\"tbl\"><thead><tr><th>写法</th><th>current（尾巴）</th><th>new</th><th>链</th></tr></thead><tbody><tr><td>new = current.next（错）</td><td>8</td><td>None</td><td>5→8，新节点丢</td></tr><tr><td>current.next = new（对）</td><td>8，next 指向 2</td><td>2</td><td>5→8→2</td></tr></tbody></table><p><b>规则</b>：循环结束时 current 就是尾巴；要让尾巴的 next 指向新节点，而不是把尾巴的 next 存进 new。</p>"
    },
    {
     "id": "9.4-06",
     "level": 2,
     "type": "num",
     "q": "链 7→3→9，second_to_last(head) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef second_to_last(head):\n    if head is None or head.next is None:\n        return None\n    current = head\n    while current.next.next is not None:\n        current = current.next\n    return current.value</pre>",
     "answer": 3,
     "tol": 0,
     "hint": "倒数第二个节点是 3。",
     "sol": "<p><b>答案</b>：3。</p><table class=\"tbl\"><thead><tr><th>轮</th><th>current</th><th>current.next.next</th><th>动作</th></tr></thead><tbody><tr><td>1</td><td>7</td><td>9</td><td>前进到 3</td></tr><tr><td>2</td><td>3</td><td>None</td><td>退出，返回 3</td></tr></tbody></table><p><b>规则</b>：停的条件是「再走两步就到底」，停下时 current 正好在倒数第二个节点上。</p>"
    },
    {
     "id": "9.4-07",
     "level": 1,
     "type": "mcq",
     "q": "head = None 时调用 to_list(head)，返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef to_list(head):\n    result = []\n    current = head\n    while current is not None:\n        result.append(current.value)\n        current = current.next\n    return result</pre>",
     "options": [
      "[]",
      "None",
      "报 AttributeError",
      "[None]"
     ],
     "answerIndex": 0,
     "hint": "循环条件第一次检查的是什么？",
     "sol": "<p><b>答案</b>：A：<code>[]</code>。</p><table class=\"tbl\"><thead><tr><th>输入</th><th>进循环了吗</th><th>结果</th></tr></thead><tbody><tr><td>head = None</td><td>没进（条件第一次就假）</td><td>[]</td></tr></tbody></table><p><b>规则</b>：空链不是错误：遍历模板自然跳过循环，返回空列表。</p>"
    },
    {
     "id": "9.4-08",
     "level": 3,
     "type": "mcq",
     "q": "下面这个 second_to_last 在单节点链（7→None）上会崩，最小修法是哪一条？<pre class=\"code\">def second_to_last(head):\n    if head is None:            # <- too weak\n        return None\n    current = head\n    while current.next.next is not None:\n        current = current.next\n    return current.value</pre>",
     "options": [
      "把 while 条件改成 current.next is not None",
      "在开头加 if head is None or head.next is None: return None",
      "把 return current.value 改成 return current.next.value",
      "加一个 prev 变量从头跟着走"
     ],
     "answerIndex": 1,
     "hint": "崩的是 head.next.next——单节点时 head.next 是 None。",
     "sol": "<p><b>答案</b>：B：把两个边界一起判掉。</p><table class=\"tbl\"><thead><tr><th>输入</th><th>旧代码</th><th>修好后</th></tr></thead><tbody><tr><td>None</td><td>返回 None</td><td>返回 None</td></tr><tr><td>7→None</td><td>head.next.next 抛 AttributeError</td><td>返回 None</td></tr><tr><td>7→3→9</td><td>返回 3</td><td>返回 3</td></tr></tbody></table><p><b>规则</b>：讲义 mistakes 第 4 条：读 head.next.value 或 node.next.next 之前，先把空链和单节点挡掉。</p>"
    },
    {
     "id": "9.4-09",
     "level": 1,
     "type": "mcq",
     "q": "讲义代价表：在头部插入一个节点，链表与 Python list 分别是多少？",
     "options": [
      "都是 O(1)",
      "链表 O(1)，list O(n)",
      "链表 O(n)，list O(1)",
      "都是 O(n)"
     ],
     "answerIndex": 1,
     "hint": "链表改几个引用？list 要挪几个元素？",
     "sol": "<p><b>答案</b>：B：链表 O(1)，list O(n)。</p><table class=\"tbl\"><thead><tr><th>结构</th><th>动作</th><th>代价</th></tr></thead><tbody><tr><td>链表</td><td>new.next = head; head = new</td><td>O(1)，改两个引用</td></tr><tr><td>list</td><td>插入 0 号位，后面元素整体右移</td><td>O(n)</td></tr></tbody></table><p><b>规则</b>：讲义代价表：链表读第 i 位 O(n)、头部插入 O(1)；list 正好反过来。</p>"
    },
    {
     "id": "9.4-10",
     "level": 1,
     "type": "num",
     "q": "只给 head，一条 5 个节点的链求长度，需要访问几个节点？",
     "answer": 5,
     "tol": 0,
     "hint": "链表不存长度，只能一个个数。",
     "sol": "<p><b>答案</b>：5 个。</p><table class=\"tbl\"><thead><tr><th>节点</th><th>计数</th></tr></thead><tbody><tr><td>第 1 个</td><td>1</td></tr><tr><td>第 2 个</td><td>2</td></tr><tr><td>第 3 个</td><td>3</td></tr><tr><td>第 4 个</td><td>4</td></tr><tr><td>第 5 个</td><td>5，next 是 None 停</td></tr></tbody></table><p><b>规则</b>：讲义代价表：只存 head 的链表，求长度是 O(n)——要遍历一遍数节点。</p>"
    }
   ]
  }
 ]
};
