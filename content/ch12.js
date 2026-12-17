window.HS.ch12 = {
 "id": "ch12",
 "title": "第十二章 递归进阶：结构与记忆化",
 "sections": [
  {
   "id": "12.1",
   "title": "链的递归形状：length 与 total",
   "goal": "能把链看成「一个节点 + 一个更小的链」，写出 length、total 的递归版，说清 base case 为什么必须是 head is None。",
   "brief": "链表只有两个指针，没有回头路；但它的定义本身就是递归的：一条链＝一个节点＋一条更短的链。把这条定义直译成代码，就是 length 和 total。",
   "points": [
    "链的两种形态：空链（<code>head is None</code>）或一个节点 + 从 <code>head.next</code> 开始的更小的链。",
    "链表递归的模板：<code>if head is None: return 0</code>，否则 <code>1 + f(head.next)</code>（或 <code>head.value + f(head.next)</code>）。",
    "base case 必须写在任何 <code>head.value</code>/<code>head.next</code> 之前，否则最后一帧会站在 None 上。",
    "忘记 base 报的是 <code>AttributeError: 'NoneType' object has no attribute ...</code>，不是 RecursionError。",
    "递归每层一帧，总深度 = 节点数 + 1；超过约 1000 个节点就 RecursionError，长链要用循环。"
   ],
   "examples": [
    {
     "q": "length(3 → 7 → 1) 的调用链？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef length(head):\n    if head is None:\n        return 0\n    return 1 + length(head.next)</pre>",
     "a": "1 + length(7→1) = 1 + (1 + length(1)) = 1 + (1 + (1 + length(None))) = 3。"
    },
    {
     "q": "total(3 → 7 → 1) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef total(head):\n    if head is None:\n        return 0\n    return head.value + total(head.next)</pre>",
     "a": "11。3 + 7 + 1 = 11；每层加自己的 value。"
    },
    {
     "q": "length 忘了写 base case，会报什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef length(head):\n    if head is None:\n        return 0\n    return 1 + length(head.next)</pre>",
     "a": "AttributeError：最后一帧在 None 上访问 head.next。"
    }
   ],
   "problems": [
    {
     "id": "12.1-01",
     "level": 1,
     "type": "mcq",
     "q": "一条链的递归定义是什么？",
     "options": [
      "一个节点加一条更小的链",
      "一个数组加一个下标",
      "一个字典加一个键",
      "两个指针同时走"
     ],
     "answerIndex": 0,
     "hint": "去掉第一个节点，剩下的仍是一条链。",
     "sol": "<p><b>例子</b>：3 → 7 → 1：拿走 [3]，剩下 7 → 1 仍是一条链，起点是 head.next。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>整条链</td><td>3 → 7 → 1</td></tr><tr><td>更小的链</td><td>7 → 1（head.next）</td></tr></tbody></table><p><b>规则</b>：链 = 一个节点 + 一条更小的链；空链是 base case。</p>"
    },
    {
     "id": "12.1-02",
     "level": 1,
     "type": "mcq",
     "q": "length 的 base case 应该怎么写？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef length(head):\n    if head is None:\n        return 0\n    return 1 + length(head.next)</pre>",
     "options": [
      "if head is None: return 0",
      "if head.next is None: return 0",
      "if head.value == 0: return 0",
      "if head: return 0"
     ],
     "answerIndex": 0,
     "hint": "最小的链是空链。",
     "sol": "<p><b>例子</b>：length(None) 没有任何节点，返回 0。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>输入</td><td>返回</td></tr><tr><td>None</td><td>0</td></tr><tr><td>3 → None</td><td>1</td></tr></tbody></table><p><b>规则</b>：base case 覆盖空链，递归才能停。</p>"
    },
    {
     "id": "12.1-03",
     "level": 1,
     "type": "num",
     "q": "length(3 → 7 → 1) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef length(head):\n    if head is None:\n        return 0\n    return 1 + length(head.next)</pre>",
     "answer": 3,
     "tol": 0,
     "hint": "数节点个数。",
     "sol": "<p><b>例子</b>：1 + length(7→1) = 1 + (1 + length(1)) = 1 + (1 + (1 + 0)) = 3。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>层</td><td>返回</td></tr><tr><td>None</td><td>0</td></tr><tr><td>1</td><td>1</td></tr><tr><td>7→1</td><td>2</td></tr><tr><td>3→7→1</td><td>3</td></tr></tbody></table><p><b>规则</b>：每一层只加 1，深度就是节点数。</p>"
    },
    {
     "id": "12.1-04",
     "level": 2,
     "type": "mcq",
     "q": "length(3 → 7 → 1) 最深时栈上有几帧？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef length(head):\n    if head is None:\n        return 0\n    return 1 + length(head.next)</pre>",
     "options": [
      "3",
      "4",
      "5",
      "2"
     ],
     "answerIndex": 1,
     "hint": "别忘了站在 None 上的那一帧。",
     "sol": "<p><b>例子</b>：帧依次是 length(3)、length(7)、length(1)、length(None)，共 4 帧；最后一帧到 base 才返回。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>节点数</td><td>帧数</td></tr><tr><td>3</td><td>4</td></tr><tr><td>n</td><td>n + 1</td></tr></tbody></table><p><b>规则</b>：链表递归的帧数 = 节点数 + 1（含 None 那一帧）。</p>"
    },
    {
     "id": "12.1-05",
     "level": 1,
     "type": "mcq",
     "q": "total(3 → 7 → 1) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef total(head):\n    if head is None:\n        return 0\n    return head.value + total(head.next)</pre>",
     "options": [
      "3",
      "7",
      "11",
      "21"
     ],
     "answerIndex": 2,
     "hint": "每层加 head.value。",
     "sol": "<p><b>例子</b>：total(3)=3+total(7→1)=3+(7+1)=11。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>层</td><td>表达式</td></tr><tr><td>3→7→1</td><td>3 + total(7→1)</td></tr><tr><td>7→1</td><td>7 + total(1)</td></tr><tr><td>1</td><td>1 + 0</td></tr></tbody></table><p><b>规则</b>：total 只把递归式里的 1 换成 head.value。</p>"
    },
    {
     "id": "12.1-06",
     "level": 2,
     "type": "mcq",
     "q": "total 忘了写 base case，运行会报什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef total(head):\n    if head is None:\n        return 0\n    return head.value + total(head.next)</pre>",
     "options": [
      "RecursionError",
      "AttributeError: 'NoneType' object has no attribute 'value'",
      "IndexError",
      "TypeError"
     ],
     "answerIndex": 1,
     "hint": "最后一帧会站在 None 上。",
     "sol": "<p><b>例子</b>：没有 base，total(None) 仍去读 None.value；None 没有 value 属性，抛 AttributeError。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>情况</td><td>异常</td></tr><tr><td>忘 base，链不长</td><td>AttributeError</td></tr><tr><td>递归没缩小</td><td>RecursionError</td></tr></tbody></table><p><b>规则</b>：忘 base 先在 None 上崩；递归不缩小才会撞深度上限。</p>"
    },
    {
     "id": "12.1-07",
     "level": 1,
     "type": "fill",
     "q": "length 的递归调用应写 length(____)，填参数。<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef length(head):\n    if head is None:\n        return 0\n    return 1 + length(head.next)</pre>",
     "answerAny": [
      "head.next",
      "head.next",
      "head.next()"
     ],
     "hint": "把更小的链交给下一层。",
     "sol": "<p><b>例子</b>：return 1 + length(head.next)：下一层从第二个节点开始。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>这一层</td><td>下一层</td></tr><tr><td>head</td><td>head.next</td></tr></tbody></table><p><b>规则</b>：链表递归永远沿 head.next 前进。</p>"
    },
    {
     "id": "12.1-08",
     "level": 3,
     "type": "mcq",
     "q": "一条 5,000 个节点的链，用 length 递归会怎样？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef length(head):\n    if head is None:\n        return 0\n    return 1 + length(head.next)</pre>",
     "options": [
      "正常返回 5000",
      "返回 None",
      "RecursionError：超过约 1000 帧上限",
      "死循环但不报错"
     ],
     "answerIndex": 2,
     "hint": "每层一帧，5000 层超过默认上限。",
     "sol": "<p><b>例子</b>：5,000 个节点需要 5,001 帧，Python 默认约 1000 帧，所以报 RecursionError。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>节点数</td><td>需要的帧</td></tr><tr><td>500</td><td>501</td></tr><tr><td>5,000</td><td>5,001（超限）</td></tr></tbody></table><p><b>规则</b>：长链用 L13 的 while current 循环：一个帧就够。</p>"
    }
   ]
  },
  {
   "id": "12.2",
   "title": "逆序打印：递归在前，动作在后",
   "goal": "能写出 print_backwards 并解释为什么输出是反的；能通过交换递归与 print 的顺序控制正序/逆序。",
   "brief": "链只能向前走，想倒着打印，循环要额外存一份；递归不用——把「处理剩下的」放在「打印自己」前面，调用栈会替你倒序。",
   "points": [
    "逆序模板：<code>if head is None: return</code>；先 <code>print_backwards(head.next)</code>，回来再 <code>print(head.value)</code>。",
    "每帧卡在递归调用那一行等待；最深的帧先返回，所以先打印最后一个节点。",
    "把 print 放到递归调用前，就变成正序 3 → 7 → 1；顺序由「动作在递归前还是后」决定。",
    "递归调用本身返回值是 None（print_backwards 无返回值），这里只借用它的执行顺序。",
    "保存节点顺序的是<b>调用栈</b>：LIFO，最后进入的节点最先打印。"
   ],
   "examples": [
    {
     "q": "print_backwards(3 → 7 → 1) 输出什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef print_backwards(head):\n    if head is None:\n        return\n    print_backwards(head.next)\n    print(head.value)</pre>",
     "a": "1、7、3，每行一个。"
    },
    {
     "q": "把 print 移到递归调用前面，输出什么？",
     "a": "3、7、1，正序。"
    },
    {
     "q": "print_backwards 的 base case 做什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef print_backwards(head):\n    if head is None:\n        return\n    print_backwards(head.next)\n    print(head.value)</pre>",
     "a": "head is None 时直接 return，不打印任何东西。"
    }
   ],
   "problems": [
    {
     "id": "12.2-01",
     "level": 1,
     "type": "mcq",
     "q": "print_backwards(3 → 7 → 1) 的输出是？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef print_backwards(head):\n    if head is None:\n        return\n    print_backwards(head.next)\n    print(head.value)</pre>",
     "options": [
      "3 7 1",
      "1 7 3",
      "1 3 7",
      "3 1 7"
     ],
     "answerIndex": 1,
     "hint": "先递归到最后一个节点，再打印。",
     "sol": "<p><b>例子</b>：帧 3 等 7，7 等 1，1 等 None；None 返回后 1 先打印，再 7，再 3。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>打印顺序</td><td>1、7、3</td></tr><tr><td>原因</td><td>最深的帧先返回</td></tr></tbody></table><p><b>规则</b>：递归在前、打印在后 → 逆序。</p>"
    },
    {
     "id": "12.2-02",
     "level": 1,
     "type": "mcq",
     "q": "逆序打印能成功，靠的是什么？",
     "options": [
      "每帧先等递归返回，再执行 print；调用栈 LIFO",
      "链表有 prev 指针",
      "print 会自动倒序",
      "Python 的 sort"
     ],
     "answerIndex": 0,
     "hint": "看递归调用与 print 的先后。",
     "sol": "<p><b>例子</b>：print 在递归调用之后：当前帧必须等下一层完全返回才轮到自己打印，栈顶先返回，所以最后一个节点先打印。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>写法</td><td>顺序</td></tr><tr><td>print 在递归后</td><td>逆序</td></tr><tr><td>print 在递归前</td><td>正序</td></tr></tbody></table><p><b>规则</b>：调用栈替你保存了节点的顺序。</p>"
    },
    {
     "id": "12.2-03",
     "level": 2,
     "type": "mcq",
     "q": "想按 3 → 7 → 1 正序打印，代码应该怎么排？",
     "options": [
      "先 print(head.value)，再 print_forwards(head.next)",
      "先递归，再 print",
      "先排序再打印",
      "必须先反转链表"
     ],
     "answerIndex": 0,
     "hint": "动作放在递归前。",
     "sol": "<p><b>例子</b>：print 先执行，当前节点立刻输出；递归再去处理后面的节点。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>顺序</td><td>输出</td></tr><tr><td>print 在前</td><td>3、7、1</td></tr><tr><td>print 在后</td><td>1、7、3</td></tr></tbody></table><p><b>规则</b>：递归调用是一条分界线：动作在它前面是正序，在它后面是逆序。</p>"
    },
    {
     "id": "12.2-04",
     "level": 2,
     "type": "mcq",
     "q": "把 print_backwards 里的两行对调后，输出变成？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef print_backwards(head):\n    if head is None:\n        return\n    print_backwards(head.next)\n    print(head.value)</pre>",
     "options": [
      "仍然是 1 7 3",
      "3 7 1",
      "7 3 1",
      "什么都不打印"
     ],
     "answerIndex": 1,
     "hint": "对调后就是正序模板。",
     "sol": "<p><b>例子</b>：先打印 head.value，再递归；当前节点立即输出，所以是 3、7、1。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>原顺序</td><td>递归 → print：1 7 3</td></tr><tr><td>对调后</td><td>print → 递归：3 7 1</td></tr></tbody></table><p><b>规则</b>：对调两行，顺序完全反过来。</p>"
    },
    {
     "id": "12.2-05",
     "level": 1,
     "type": "num",
     "q": "print_backwards(3 → 7 → 1) 一共打印几行？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef print_backwards(head):\n    if head is None:\n        return\n    print_backwards(head.next)\n    print(head.value)</pre>",
     "answer": 3,
     "tol": 0,
     "hint": "每个节点一行。",
     "sol": "<p><b>例子</b>：三个节点各打印一次；None 那一帧直接 return，不打印。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>节点</td><td>行</td></tr><tr><td>3</td><td>1</td></tr><tr><td>7</td><td>1</td></tr><tr><td>1</td><td>1</td></tr></tbody></table><p><b>规则</b>：打印行数等于节点数。</p>"
    },
    {
     "id": "12.2-06",
     "level": 1,
     "type": "fill",
     "q": "逆序打印时，print 要写在递归调用之____（填「前」或「后」）。",
     "answerAny": [
      "后",
      "后面",
      "之后"
     ],
     "hint": "先让更小的链打印完。",
     "sol": "<p><b>例子</b>：print_backwards(head.next) 在前，print(head.value) 在后 → 逆序。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>print 位置</td><td>结果</td></tr><tr><td>递归后</td><td>逆序</td></tr><tr><td>递归前</td><td>正序</td></tr></tbody></table><p><b>规则</b>：逆序 = 递归在前，动作在后。</p>"
    },
    {
     "id": "12.2-07",
     "level": 2,
     "type": "mcq",
     "q": "执行到 print_backwards(head.next) 这一行时，当前帧在做什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\ndef print_backwards(head):\n    if head is None:\n        return\n    print_backwards(head.next)\n    print(head.value)</pre>",
     "options": [
      "继续往下执行 print",
      "暂停，等下一层返回",
      "被销毁",
      "重新开始"
     ],
     "answerIndex": 1,
     "hint": "函数调用要等返回值。",
     "sol": "<p><b>例子</b>：递归调用是一次普通函数调用：当前帧挂起，等下一层全部返回后才恢复，执行后面的 print。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>时刻</td><td>当前帧</td></tr><tr><td>调用中</td><td>挂起等待</td></tr><tr><td>返回后</td><td>继续 print</td></tr></tbody></table><p><b>规则</b>：帧里保存了「返回后从哪一行继续」。</p>"
    },
    {
     "id": "12.2-08",
     "level": 3,
     "type": "mcq",
     "q": "逆序打印的递归与 L10 的哪个结构是同一个道理？",
     "options": [
      "栈：LIFO",
      "队列：FIFO",
      "字典：键值",
      "集合：去重"
     ],
     "answerIndex": 0,
     "hint": "最后进来的帧最先返回。",
     "sol": "<p><b>例子</b>：三个节点压栈 3、7、1；弹出顺序 1、7、3，与 L10 的栈完全一致。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>压栈</td><td>3、7、1</td></tr><tr><td>弹栈</td><td>1、7、3</td></tr></tbody></table><p><b>规则</b>：递归的调用栈就是 L10 的栈：后进先出。</p>"
    }
   ]
  },
  {
   "id": "12.3",
   "title": "递归二分：把 low/high 变成参数",
   "goal": "能把 L07 的循环二分改写成递归版；说清两个 base case、return 的必要性、O(log n) 深度和 O(log n) 额外空间。",
   "brief": "循环二分的每一轮都在更小的区间里找；把区间 low..high 变成参数，每一轮就是一次递归调用。逻辑与 L07 一模一样，只是「下一轮」改成了「下一层」。",
   "points": [
    "两个 base case：<code>low > high</code> 返回 −1（没找到）；<code>numbers[mid] == target</code> 返回 mid。",
    "递归调用必须带 <code>return</code>：答案要沿栈一层层传回来，不 return 第一层就是 None。",
    "第一次调用传整个区间：<code>low = 0</code>、<code>high = len(numbers) - 1</code>。",
    "每次区间减半，深度约 ⌈log₂(n+1)⌉；额外空间 O(log n)。",
    "同样的工作循环版只用 low/high/mid 三个变量，额外空间 O(1)——这是循环的优势。"
   ],
   "examples": [
    {
     "q": "[2,5,8,12,16,23,38,45,56,67] 找 56，第一次 mid 是多少？",
     "a": "4，numbers[4] = 16，太小，去右半 5..9。"
    },
    {
     "q": "找 50 要几帧？",
     "a": "4 帧：最后 low > high，返回 −1。"
    },
    {
     "q": "递归二分的额外空间是多少？",
     "a": "O(log n)：同时最多 log n 帧。"
    }
   ],
   "problems": [
    {
     "id": "12.3-01",
     "level": 1,
     "type": "mcq",
     "q": "递归二分「没找到」的 base case 是？",
     "options": [
      "if low > high: return -1",
      "if low >= high: return -1",
      "if numbers == []: return -1",
      "if mid == 0: return -1"
     ],
     "answerIndex": 0,
     "hint": "区间为空时停止。",
     "sol": "<p><b>例子</b>：循环版 while low <= high 继续；反过来 low > high 就是空区间，返回 −1。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>区间</td><td>含义</td></tr><tr><td>low <= high</td><td>还有数</td></tr><tr><td>low > high</td><td>空，返回 −1</td></tr></tbody></table><p><b>规则</b>：base case 就是循环条件的反面。</p>"
    },
    {
     "id": "12.3-02",
     "level": 1,
     "type": "mcq",
     "q": "递归二分「找到」的 base case 返回什么？",
     "options": [
      "return mid",
      "return numbers[mid]",
      "return True",
      "return low"
     ],
     "answerIndex": 0,
     "hint": "题目要的是位置。",
     "sol": "<p><b>例子</b>：numbers[mid] == target 时返回下标 mid。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>找到</td><td>返回</td></tr><tr><td>下标</td><td>mid</td></tr><tr><td>没找到</td><td>−1</td></tr></tbody></table><p><b>规则</b>：返回位置，不是值。</p>"
    },
    {
     "id": "12.3-03",
     "level": 1,
     "type": "num",
     "q": "在 [2,5,8,12,16,23,38,45,56,67] 里找 56，返回的下标是？",
     "answer": 8,
     "tol": 0,
     "hint": "56 在列表末尾附近。",
     "sol": "<p><b>例子</b>：mid=4→16 太小；mid=7→45 太小；mid=8→56，返回 8。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th><th>说明</th></tr></thead><tbody><tr><td>帧</td><td>区间</td><td>mid/值</td></tr><tr><td>1</td><td>0–9</td><td>4/16</td></tr><tr><td>2</td><td>5–9</td><td>7/45</td></tr><tr><td>3</td><td>8–9</td><td>8/56</td></tr></tbody></table><p><b>规则</b>：找到即返回 mid，不再递归。</p>"
    },
    {
     "id": "12.3-04",
     "level": 2,
     "type": "num",
     "q": "同样列表找 50，递归二分一共需要几帧？",
     "answer": 4,
     "tol": 0,
     "hint": "最后会走到空区间。",
     "sol": "<p><b>例子</b>：0–9→16 小；5–9→45 小；8–9→56 大；8–7 空，low > high，返回 −1，共 4 帧。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>帧</td><td>区间</td></tr><tr><td>1</td><td>0–9</td></tr><tr><td>2</td><td>5–9</td></tr><tr><td>3</td><td>8–9</td></tr><tr><td>4</td><td>8–7（空）</td></tr></tbody></table><p><b>规则</b>：没找到时，最后多一帧用来发现 low > high。</p>"
    },
    {
     "id": "12.3-05",
     "level": 2,
     "type": "mcq",
     "q": "递归调用的 return 丢了，会怎样？",
     "options": [
      "仍然能找到并返回位置",
      "第一层返回 None，答案丢失",
      "报 RecursionError",
      "返回 −1"
     ],
     "answerIndex": 1,
     "hint": "每层要把答案传回来。",
     "sol": "<p><b>例子</b>：找到的那层返回 8，但如果上一层写的是 binary_search_rec(...) 而不是 return binary_search_rec(...)，它会丢弃 8，走到末尾返回 None。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>写法</td><td>第一层结果</td></tr><tr><td>return 递归</td><td>8</td></tr><tr><td>只写递归</td><td>None</td></tr></tbody></table><p><b>规则</b>：递归调用前必须 return，答案才能沿栈传回来。</p>"
    },
    {
     "id": "12.3-06",
     "level": 2,
     "type": "mcq",
     "q": "递归二分的调用深度是？",
     "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
     ],
     "answerIndex": 1,
     "hint": "每次区间减半。",
     "sol": "<p><b>例子</b>：n=10 要 4 帧，n=1000 约 10 帧，n=1,000,000 约 20 帧，深度 O(log n)。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>n</td><td>帧数约</td></tr><tr><td>10</td><td>4</td></tr><tr><td>1,000</td><td>10</td></tr><tr><td>1,000,000</td><td>20</td></tr></tbody></table><p><b>规则</b>：区间每层减半，深度是对数级。</p>"
    },
    {
     "id": "12.3-07",
     "level": 3,
     "type": "mcq",
     "q": "同样做二分，递归与循环的额外空间分别是？",
     "options": [
      "O(log n) 与 O(1)",
      "O(1) 与 O(log n)",
      "都是 O(1)",
      "都是 O(log n)"
     ],
     "answerIndex": 0,
     "hint": "递归每层一帧。",
     "sol": "<p><b>例子</b>：递归同时存在约 log n 帧；循环只有 low/high/mid 三个变量。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>写法</td><td>额外空间</td></tr><tr><td>递归</td><td>O(log n)</td></tr><tr><td>循环</td><td>O(1)</td></tr></tbody></table><p><b>规则</b>：时间同为 O(log n)；递归多花帧的内存。</p>"
    },
    {
     "id": "12.3-08",
     "level": 2,
     "type": "mcq",
     "q": "第一次调用 binary_search_rec 时，low 与 high 应传什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def binary_search_rec(numbers, target, low, high):\n    if low &gt; high:\n        return -1\n    mid = (low + high) // 2\n    if numbers[mid] == target:\n        return mid\n    if numbers[mid] &lt; target:\n        return binary_search_rec(numbers, target, mid + 1, high)\n    return binary_search_rec(numbers, target, low, mid - 1)</pre>",
     "options": [
      "0 与 len(numbers) - 1",
      "0 与 len(numbers)",
      "1 与 len(numbers)",
      "0 与 0"
     ],
     "answerIndex": 0,
     "hint": "区间覆盖整个列表。",
     "sol": "<p><b>例子</b>：Python 下标 0..len-1；第一次调用 binary_search_rec(numbers, target, 0, len(numbers)-1)。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>参数</td><td>值</td></tr><tr><td>low</td><td>0</td></tr><tr><td>high</td><td>len(numbers) - 1</td></tr></tbody></table><p><b>规则</b>：之后每层把 mid±1 传下去，区间不断缩小。</p>"
    }
   ]
  },
  {
   "id": "12.4",
   "title": "fib 与记忆化：O(2ⁿ) 变 O(n)",
   "goal": "能画出 fib(5) 的调用树并数出 15 次调用，说清重复计算；会用共享 dict 写 fib_memo，把复杂度降到 O(n)。",
   "brief": "fib 的递归式有两个递归调用，形成一棵调用树。树里同一个 fib(k) 被反复算，时间指数级。记忆化就是拿一个字典把答案存下来，再遇到直接查表——用空间换时间，和 L12 的字典一个思路。",
   "points": [
    "fib 的 base：<code>if n &lt;= 1: return n</code>；递归：<code>fib(n-1) + fib(n-2)</code>，两个调用。",
    "fib(n) 的调用树约 2ⁿ 个节点：fib(5) 15 次，fib(10) 177 次，fib(40) 3.3 亿次。",
    "同一个小 n 被重复计算：fib(5) 里 fib(2) 算了 3 次；每次 return 后函数就忘了答案。",
    "记忆化：函数多一个 <code>memo</code> 参数；先查 <code>if n in memo</code>，算完写 <code>memo[n] = result</code>。",
    "所有帧必须传<b>同一个</b> dict（Python 传引用不复制）；0/1 直接返回、不入 memo。时间 O(n)，空间 O(n)。"
   ],
   "examples": [
    {
     "q": "fib(5) 一共调用 fib 多少次？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def fib(n):\n    if n &lt;= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)</pre>",
     "a": "15 次。"
    },
    {
     "q": "fib(5) 里 fib(2) 被算了几次？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def fib(n):\n    if n &lt;= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)</pre>",
     "a": "3 次：左下、右子树各一次，值都是 1。"
    },
    {
     "q": "fib_memo(5, {}) 调用多少次？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def fib_memo(n, memo):\n    if n &lt;= 1:\n        return n\n    if n in memo:\n        return memo[n]\n    result = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)\n    memo[n] = result\n    return result</pre>",
     "a": "9 次；重复的 fib(2)、fib(3) 直接查表。"
    }
   ],
   "problems": [
    {
     "id": "12.4-01",
     "level": 1,
     "type": "num",
     "q": "fib(10) 等于多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def fib(n):\n    if n &lt;= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)</pre>",
     "answer": 55,
     "tol": 0,
     "hint": "0,1,1,2,3,5,8,13,21,34,55。",
     "sol": "<p><b>例子</b>：数列第 10 项是 55。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>n</td><td>fib</td></tr><tr><td>5</td><td>5</td></tr><tr><td>6</td><td>8</td></tr><tr><td>7</td><td>13</td></tr><tr><td>10</td><td>55</td></tr></tbody></table><p><b>规则</b>：fib(0)=0、fib(1)=1，后面每项是前两项之和。</p>"
    },
    {
     "id": "12.4-02",
     "level": 2,
     "type": "num",
     "q": "fib(5) 一共调用 fib 多少次（含最外层）？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def fib(n):\n    if n &lt;= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)</pre>",
     "answer": 15,
     "tol": 0,
     "hint": "数调用树的节点。",
     "sol": "<p><b>例子</b>：1 + 2 + 4 + 6 + 2 = 15：fib(5)1 次、fib(4)1、fib(3)2、fib(2)3、fib(1)5、fib(0)3。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>调用</td><td>次数</td></tr><tr><td>fib(3)</td><td>2</td></tr><tr><td>fib(2)</td><td>3</td></tr><tr><td>fib(1)</td><td>5</td></tr></tbody></table><p><b>规则</b>：同一棵子树被反复展开，节点数远多于 n。</p>"
    },
    {
     "id": "12.4-03",
     "level": 2,
     "type": "mcq",
     "q": "fib(n) 的时间复杂度是？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def fib(n):\n    if n &lt;= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)</pre>",
     "options": [
      "O(n)",
      "O(n log n)",
      "O(2ⁿ)",
      "O(n²)"
     ],
     "answerIndex": 2,
     "hint": "每个非 base 调用分裂成两个。",
     "sol": "<p><b>例子</b>：每层最多翻倍，调用树节点约 2ⁿ；fib(40) 要 3.3 亿次调用。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>n</td><td>调用次数</td></tr><tr><td>10</td><td>177</td></tr><tr><td>20</td><td>21,891</td></tr><tr><td>40</td><td>331,160,281</td></tr></tbody></table><p><b>规则</b>：指数增长：n 每加 1，工作量约乘 2。</p>"
    },
    {
     "id": "12.4-04",
     "level": 2,
     "type": "mcq",
     "q": "fib(5) 的调用树里，fib(2) 被计算几次？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def fib(n):\n    if n &lt;= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)</pre>",
     "options": [
      "1",
      "2",
      "3",
      "5"
     ],
     "answerIndex": 2,
     "hint": "数一数树里有几个 fib(2)。",
     "sol": "<p><b>例子</b>：左下、右子树、再加最左上的 fib(2)，共 3 次；每次都得 1。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>调用</td><td>次数</td></tr><tr><td>fib(2)</td><td>3</td></tr><tr><td>fib(3)</td><td>2</td></tr><tr><td>fib(1)</td><td>5</td></tr></tbody></table><p><b>规则</b>：函数返回后不记得答案，所以同一个子问题反复算。</p>"
    },
    {
     "id": "12.4-05",
     "level": 3,
     "type": "num",
     "q": "fib_memo(5, {}) 一共调用 fib_memo 多少次？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def fib_memo(n, memo):\n    if n &lt;= 1:\n        return n\n    if n in memo:\n        return memo[n]\n    result = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)\n    memo[n] = result\n    return result</pre>",
     "answer": 9,
     "tol": 0,
     "hint": "重复的子树改成查表。",
     "sol": "<p><b>例子</b>：fib_memo(5)、4、3、2、1、0、再 fib_memo(2)、fib_memo(3) 查表等，合计 9 次。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>版本</td><td>调用次数</td></tr><tr><td>fib(5)</td><td>15</td></tr><tr><td>fib_memo(5)</td><td>9</td></tr></tbody></table><p><b>规则</b>：每个 n 只真正计算一次，其余查表。</p>"
    },
    {
     "id": "12.4-06",
     "level": 1,
     "type": "mcq",
     "q": "记忆化把 fib 的时间复杂度变成？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def fib(n):\n    if n &lt;= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)</pre>",
     "options": [
      "O(log n)",
      "O(n)",
      "O(n²)",
      "还是 O(2ⁿ)"
     ],
     "answerIndex": 1,
     "hint": "每个 n 只算一次。",
     "sol": "<p><b>例子</b>：n 从 2 到 n 各算一次，每次 O(1)，总时间 O(n)；空间 O(n) 存 memo 和帧。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th><th>说明</th></tr></thead><tbody><tr><td>版本</td><td>时间</td><td>空间</td></tr><tr><td>fib</td><td>O(2ⁿ)</td><td>O(n)</td></tr><tr><td>fib_memo</td><td>O(n)</td><td>O(n)</td></tr></tbody></table><p><b>规则</b>：用空间换时间：记住答案，避免重算。</p>"
    },
    {
     "id": "12.4-07",
     "level": 3,
     "type": "mcq",
     "q": "fib_memo 的递归调用应该怎么传 memo？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def fib_memo(n, memo):\n    if n &lt;= 1:\n        return n\n    if n in memo:\n        return memo[n]\n    result = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)\n    memo[n] = result\n    return result</pre>",
     "options": [
      "每次传一个新的 {}",
      "传同一个 memo",
      "不用传 memo",
      "传 memo 的副本"
     ],
     "answerIndex": 1,
     "hint": "答案要共享。",
     "sol": "<p><b>例子</b>：fib_memo(n-1, memo) 与 fib_memo(n-2, memo) 传同一个 dict；Python 传引用，子调用写入的答案所有帧都能看到。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>传法</td><td>效果</td></tr><tr><td>同一个 memo</td><td>共享答案</td></tr><tr><td>新的 {}</td><td>每次都从空开始，退化成 O(2ⁿ)</td></tr></tbody></table><p><b>规则</b>：字典不复制：写入对所有帧可见。</p>"
    },
    {
     "id": "12.4-08",
     "level": 1,
     "type": "fill",
     "q": "fib_memo 的时间复杂度是？（填 O(...)）<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def fib_memo(n, memo):\n    if n &lt;= 1:\n        return n\n    if n in memo:\n        return memo[n]\n    result = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)\n    memo[n] = result\n    return result</pre>",
     "answerAny": [
      "O(n)",
      "O（n）",
      "o(n)"
     ],
     "hint": "每个 n 算一次。",
     "sol": "<p><b>例子</b>：查表 + 每个 n 计算一次，总时间 O(n)。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>版本</td><td>时间</td></tr><tr><td>fib</td><td>O(2ⁿ)</td></tr><tr><td>fib_memo</td><td>O(n)</td></tr></tbody></table><p><b>规则</b>：记忆化把指数级降成线性。</p>"
    }
   ]
  }
 ]
};
