window.HS.ch11 = {
 "id": "ch11",
 "title": "第十一章 递归：调用栈",
 "sections": [
  {
   "id": "11.1",
   "title": "递归长什么样：base case 与 recursive case",
   "goal": "能写出 countdown 与 factorial 的递归版本，说清 base case 和 recursive case 各管什么。",
   "brief": "递归就是函数调用自己。它和循环解决同一类问题，但写法不同：先判断「已经小到可以直接回答」，否则把问题变小后交给自己。这一节只做最短的两个例子。",
   "points": [
    "递归函数必须有两段：<b>base case</b>（直接回答，不再调用）和 <b>recursive case</b>（调用更小的问题）。",
    "base case 要覆盖最小输入：0、1、空表；漏一个边界，调用就会一路减到负数。",
    "recursive case 必须让问题<b>变小</b>：<code>n - 1</code>、<code>numbers[1:]</code>、<code>exponent - 1</code>；不变小就到不了 base case。",
    "有返回值的递归要在 <code>return</code> 里使用递归调用；单独一行调用会把返回值丢掉。",
    "写的时候信任递归调用（假设它已经算对），写完再用帧表验证，不要边写边在脑中展开每一层。"
   ],
   "examples": [
    {
     "q": "countdown(2) 打印什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def countdown(n: int) -&gt; None:\n    if n == 0:\n        print(\"Go!\")\n        return\n    print(n)\n    countdown(n - 1)</pre>",
     "a": "2、1、Go!。n=2 打印 2 并调用 countdown(1)；n=1 打印 1 并调用 countdown(0)；n=0 打印 Go! 后 return。"
    },
    {
     "q": "factorial(3) 的每一帧里 n 分别是多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "a": "3、2、1。每次调用把 n-1 传下去，所以帧里的 n 各不相同。"
    },
    {
     "q": "把 factorial 里的 return n * factorial(n - 1) 改成单独一行 factorial(n - 1)，factorial(3) 返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "a": "None。递归调用确实执行了，但返回值没有被使用，函数走到末尾没有 return。"
    }
   ],
   "problems": [
    {
     "id": "11.1-01",
     "level": 1,
     "type": "mcq",
     "q": "递归函数必须包含哪两部分？",
     "options": [
      "base case 与 recursive case",
      "for 与 while",
      "输入与输出",
      "函数与类"
     ],
     "answerIndex": 0,
     "hint": "一段在最小输入时直接回答，另一段把问题变小后调用自己。",
     "sol": "<p><b>例子</b>：countdown(3)：n=0 时打印 Go!，这是 base case；n=3、2、1 时调用 countdown(n-1)，这是 recursive case。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>n=0</td><td>直接打印 Go!，不再调用</td></tr><tr><td>n>0</td><td>打印 n，再调用 countdown(n-1)</td></tr></tbody></table><p><b>规则</b>：两段缺一不可：没有 base 停不下来，没有 recursive case 就不是递归。</p>"
    },
    {
     "id": "11.1-02",
     "level": 1,
     "type": "mcq",
     "q": "countdown(3) 会打印什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def countdown(n: int) -&gt; None:\n    if n == 0:\n        print(\"Go!\")\n        return\n    print(n)\n    countdown(n - 1)</pre>",
     "options": [
      "3 2 1 Go!",
      "Go! 1 2 3",
      "3 2 1",
      "1 2 3 Go!"
     ],
     "answerIndex": 0,
     "hint": "先打印 n，再调用 n-1。",
     "sol": "<p><b>例子</b>：countdown(3) 打印 3，调用 countdown(2)；countdown(2) 打印 2，调用 countdown(1)；countdown(1) 打印 1，调用 countdown(0)；countdown(0) 打印 Go!。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>countdown(3)</td><td>3</td></tr><tr><td>countdown(2)</td><td>2</td></tr><tr><td>countdown(1)</td><td>1</td></tr><tr><td>countdown(0)</td><td>Go!</td></tr></tbody></table><p><b>规则</b>：打印发生在递归调用之前，所以顺序是从大到小，最后才是 Go!。</p>"
    },
    {
     "id": "11.1-03",
     "level": 1,
     "type": "num",
     "q": "factorial(5) 等于多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "answer": 120,
     "tol": 0,
     "hint": "5! = 5 × 4 × 3 × 2 × 1。",
     "sol": "<p><b>例子</b>：factorial(5) = 5 × factorial(4) = 5 × 24 = 120。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>factorial(1)</td><td>1</td></tr><tr><td>factorial(2)</td><td>2</td></tr><tr><td>factorial(3)</td><td>6</td></tr><tr><td>factorial(4)</td><td>24</td></tr><tr><td>factorial(5)</td><td>120</td></tr></tbody></table><p><b>规则</b>：factorial(n) = n × factorial(n-1)，base case 是 n 为 0 或 1 时返回 1。</p>"
    },
    {
     "id": "11.1-04",
     "level": 1,
     "type": "mcq",
     "q": "factorial 的 base case 为什么写 n <= 1，而不是 n == 1？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "options": [
      "因为 0! = 1，n=0 时也要停",
      "因为 n=1 时不能做乘法",
      "因为 Python 的下标从 0 开始",
      "因为 n 可能是负数"
     ],
     "answerIndex": 0,
     "hint": "测试里有 factorial(0)。",
     "sol": "<p><b>例子</b>：如果写 if n == 1，factorial(0) 不满足 base，会调用 factorial(-1)，再调用 factorial(-2)，永远到不了 1。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>base 写 n == 1</td><td>factorial(0) 一路减到负数，RecursionError</td></tr><tr><td>base 写 n <= 1</td><td>factorial(0) 返回 1，正确</td></tr></tbody></table><p><b>规则</b>：0! 按定义等于 1；base case 要覆盖 0 和 1 两个最小输入。</p>"
    },
    {
     "id": "11.1-05",
     "level": 1,
     "type": "fill",
     "q": "countdown(0) 会打印什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def countdown(n: int) -&gt; None:\n    if n == 0:\n        print(\"Go!\")\n        return\n    print(n)\n    countdown(n - 1)</pre>",
     "answerAny": [
      "Go!"
     ],
     "hint": "n=0 时直接进入 base case。",
     "sol": "<p><b>例子</b>：countdown(0)：n == 0 成立，打印 Go!，然后 return。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>n</td><td>0</td></tr><tr><td>条件 n == 0</td><td>成立</td></tr><tr><td>动作</td><td>打印 Go! 并结束</td></tr></tbody></table><p><b>规则</b>：base case 不打印数字，只打印 Go!。</p>"
    },
    {
     "id": "11.1-06",
     "level": 1,
     "type": "num",
     "q": "factorial(0) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "answer": 1,
     "tol": 0,
     "hint": "0! 按定义等于 1。",
     "sol": "<p><b>例子</b>：factorial(0)：n <= 1 成立，直接返回 1。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>输入</td><td>0</td></tr><tr><td>base case</td><td>n <= 1</td></tr><tr><td>返回</td><td>1</td></tr></tbody></table><p><b>规则</b>：0! = 1；base case 写 n <= 1 就能同时覆盖 0 和 1。</p>"
    },
    {
     "id": "11.1-07",
     "level": 2,
     "type": "mcq",
     "q": "把递归调用写成单独一行、不 return，factorial(4) 返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "options": [
      "24",
      "None",
      "10",
      "报错"
     ],
     "answerIndex": 1,
     "hint": "函数末尾没有 return，Python 返回 None。",
     "sol": "<p><b>例子</b>：def factorial(n): if n <= 1: return 1; factorial(n - 1) —— 递归调用执行了，但返回值没被使用；函数走到末尾，自动返回 None。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>第 4 层</td><td>factorial(1) 返回 1</td></tr><tr><td>第 3 层</td><td>调用完就结束，返回 None</td></tr><tr><td>最外层</td><td>None</td></tr></tbody></table><p><b>规则</b>：要使用递归的结果，必须写 return；单独一行的调用只执行、不返回值。</p>"
    },
    {
     "id": "11.1-08",
     "level": 2,
     "type": "mcq",
     "q": "下面哪一行真正让问题变小？",
     "options": [
      "countdown(n - 1)",
      "print(n)",
      "if n == 0:",
      "return"
     ],
     "answerIndex": 0,
     "hint": "变小看参数：下一层拿到的输入比这一层小。",
     "sol": "<p><b>例子</b>：countdown(n - 1) 把 n-1 传给下一层；print 和 if 都不改变参数。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>countdown(n - 1)</td><td>参数从 n 变成 n-1，问题变小</td></tr><tr><td>print(n)</td><td>只输出，不改变参数</td></tr><tr><td>if n == 0</td><td>只判断，不改变参数</td></tr></tbody></table><p><b>规则</b>：递归是否收敛，看递归调用传进去的参数是否真的更小。</p>"
    }
   ]
  },
  {
   "id": "11.2",
   "title": "调用栈：帧、LIFO、上行与下行",
   "goal": "能画出 factorial(4) 的调用栈，说清每帧独立的 n、最后调用最先返回、乘法在下行完成。",
   "brief": "递归不是「一个函数跑很多次」，而是「很多个还没结束的调用叠在一起」。每个调用有自己的帧，装着这一层的 n 和返回位置；栈顶在跑，下面的都在等。",
   "points": [
    "每次调用创建一个<b>帧</b>：存这一层的局部变量（如 n）和返回后要回到哪一行。",
    "所有未结束的调用摞成<b>调用栈</b>，新的压在上，<b>LIFO</b>：最后开始的调用最先返回。",
    "factorial(4) 最深时栈上 4 帧，n 分别是 4、3、2、1；只有栈顶在运行。",
    "上行时每层调用完就<b>等</b>；下行时每层拿到下一层的返回值，做一次乘法。",
    "返回值沿栈向下传，不是写进全局变量；帧结束后它的局部变量就没了。"
   ],
   "examples": [
    {
     "q": "factorial(4) 最深时栈上有几帧？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "a": "4 帧：factorial(4)、factorial(3)、factorial(2)、factorial(1)。"
    },
    {
     "q": "factorial(4) 里哪一帧最先返回？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "a": "factorial(1)：它最后被调用，最先到 base case，所以最先返回。"
    },
    {
     "q": "countdown(3) 最深时栈上有几帧？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def countdown(n: int) -&gt; None:\n    if n == 0:\n        print(\"Go!\")\n        return\n    print(n)\n    countdown(n - 1)</pre>",
     "a": "4 帧：countdown(3)、countdown(2)、countdown(1)、countdown(0)。"
    }
   ],
   "problems": [
    {
     "id": "11.2-01",
     "level": 1,
     "type": "mcq",
     "q": "factorial(4) 最深时，调用栈上有几帧？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "options": [
      "1",
      "2",
      "4",
      "5"
     ],
     "answerIndex": 2,
     "hint": "n=4、3、2、1 各一帧。",
     "sol": "<p><b>例子</b>：factorial(4) 调用 factorial(3)，再调用 factorial(2)，再调用 factorial(1)；factorial(1) 是 base case，此刻栈上有 4 帧。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>帧</td><td>n</td></tr><tr><td>factorial(4)</td><td>4</td></tr><tr><td>factorial(3)</td><td>3</td></tr><tr><td>factorial(2)</td><td>2</td></tr><tr><td>factorial(1)</td><td>1</td></tr></tbody></table><p><b>规则</b>：深度等于调用层数；factorial(n) 的深度是 n。</p>"
    },
    {
     "id": "11.2-02",
     "level": 1,
     "type": "mcq",
     "q": "factorial(4) 里哪一帧最先返回？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "options": [
      "factorial(4)",
      "factorial(3)",
      "factorial(2)",
      "factorial(1)"
     ],
     "answerIndex": 3,
     "hint": "最后被调用的那一帧最先到 base case。",
     "sol": "<p><b>例子</b>：factorial(1) 最后被调用，先到 base case，返回 1；然后 factorial(2) 才拿到 1 做 2×1。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>调用顺序</td><td>4 → 3 → 2 → 1</td></tr><tr><td>返回顺序</td><td>1 → 2 → 3 → 4</td></tr></tbody></table><p><b>规则</b>：LIFO：最后进来的帧最先返回。</p>"
    },
    {
     "id": "11.2-03",
     "level": 1,
     "type": "num",
     "q": "factorial(4) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "answer": 24,
     "tol": 0,
     "hint": "1×2×3×4。",
     "sol": "<p><b>例子</b>：factorial(4) = 4 × factorial(3) = 4 × 6 = 24。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>factorial(1)</td><td>1</td></tr><tr><td>factorial(2)</td><td>2</td></tr><tr><td>factorial(3)</td><td>6</td></tr><tr><td>factorial(4)</td><td>24</td></tr></tbody></table><p><b>规则</b>：乘法在下行完成：每层拿到下一层的返回值再乘。</p>"
    },
    {
     "id": "11.2-04",
     "level": 2,
     "type": "mcq",
     "q": "factorial(4) 与 factorial(3) 的 n 存在哪里？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "options": [
      "各自的帧里",
      "同一个全局变量里",
      "调用栈外面的列表里",
      "返回值里"
     ],
     "answerIndex": 0,
     "hint": "每层调用都有自己的局部变量。",
     "sol": "<p><b>例子</b>：factorial(4) 的帧里 n=4，factorial(3) 的帧里 n=3；两个 n 互不覆盖。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>帧</td><td>n</td></tr><tr><td>factorial(4)</td><td>4</td></tr><tr><td>factorial(3)</td><td>3</td></tr></tbody></table><p><b>规则</b>：帧 = 一次调用的内存；同名变量在不同帧里是不同变量。</p>"
    },
    {
     "id": "11.2-05",
     "level": 1,
     "type": "num",
     "q": "countdown(5) 一共调用 countdown 多少次（含 n=0）？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def countdown(n: int) -&gt; None:\n    if n == 0:\n        print(\"Go!\")\n        return\n    print(n)\n    countdown(n - 1)</pre>",
     "answer": 6,
     "tol": 0,
     "hint": "5、4、3、2、1、0 各一次。",
     "sol": "<p><b>例子</b>：countdown(5) → 4 → 3 → 2 → 1 → 0，共 6 次。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>n</td><td>调用次数</td></tr><tr><td>5</td><td>1</td></tr><tr><td>4</td><td>1</td></tr><tr><td>3</td><td>1</td></tr><tr><td>2</td><td>1</td></tr><tr><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td></tr></tbody></table><p><b>规则</b>：从 n 减到 0，调用次数是 n+1。</p>"
    },
    {
     "id": "11.2-06",
     "level": 1,
     "type": "fill",
     "q": "保存所有「已开始、还没结束」的调用的结构叫什么？",
     "answerAny": [
      "调用栈",
      "call stack",
      "栈"
     ],
     "hint": "后进先出的那摞帧。",
     "sol": "<p><b>例子</b>：每调用一次压一帧，返回时弹一帧；这个结构叫调用栈（call stack）。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>压栈</td><td>新的调用</td></tr><tr><td>弹栈</td><td>调用返回</td></tr></tbody></table><p><b>规则</b>：调用栈是 LIFO；栈顶是当前正在运行的那一帧。</p>"
    },
    {
     "id": "11.2-07",
     "level": 2,
     "type": "mcq",
     "q": "factorial 的乘法发生在什么时候？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "options": [
      "上行，每层调用前",
      "下行，每层拿到返回值后",
      "base case 里一次性算完",
      "print 的时候"
     ],
     "answerIndex": 1,
     "hint": "factorial(n-1) 返回之后才做 n *。",
     "sol": "<p><b>例子</b>：factorial(2) 先调用 factorial(1) 并等待；factorial(1) 返回 1 后，factorial(2) 才做 2 * 1。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>上行</td><td>压帧、等待</td></tr><tr><td>下行</td><td>拿到返回值，做乘法</td></tr></tbody></table><p><b>规则</b>：递归的值在「回来的路上」组合。</p>"
    },
    {
     "id": "11.2-08",
     "level": 2,
     "type": "mcq",
     "q": "LIFO 在递归里指的是？",
     "options": [
      "最后开始的调用最先返回",
      "最先开始的调用最先返回",
      "所有调用同时返回",
      "随机返回"
     ],
     "answerIndex": 0,
     "hint": "Last In, First Out。",
     "sol": "<p><b>例子</b>：调用顺序 4 → 3 → 2 → 1，返回顺序 1 → 2 → 3 → 4。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>入栈顺序</td><td>4、3、2、1</td></tr><tr><td>出栈顺序</td><td>1、2、3、4</td></tr></tbody></table><p><b>规则</b>：最后压入的帧在栈顶，最先弹出。</p>"
    }
   ]
  },
  {
   "id": "11.3",
   "title": "sum_list：三问与切片的代价",
   "goal": "能写出 sum_list 的递归版，用三问拆解任何递归题；能说清 numbers[1:] 复制导致时间为 O(n²)、空间为 O(n²)。",
   "brief": "列表求和是递归的标准练习：空表是 0，否则「第一项 + 剩下部分的和」。难点不在代码，在代价：每一层都复制一份更短的列表。",
   "points": [
    "三问：最小问题是什么、怎么变小、怎么用更小的答案；三问答完，递归就写完了。",
    "<code>sum_list</code>：空表返回 0；否则 <code>numbers[0] + sum_list(numbers[1:])</code>。",
    "<code>numbers[1:]</code> 不是「视图」，它新建列表并复制剩下的元素，长度 k 的代价是 O(k)。",
    "各层复制总量 1+2+…+(n-1) = n(n-1)/2，所以时间 O(n²)。",
    "等待中的每一帧都持有自己那份切片，最深处合计约 n²/2 个元素，空间也是 O(n²)；循环求和只需 O(n)/O(1)。"
   ],
   "examples": [
    {
     "q": "sum_list([5, 2]) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def sum_list(numbers: list[int]) -&gt; int:\n    if len(numbers) == 0:\n        return 0\n    return numbers[0] + sum_list(numbers[1:])</pre>",
     "a": "7。5 + sum_list([2]) = 5 + (2 + sum_list([])) = 5 + 2 + 0。"
    },
    {
     "q": "sum_list([1, 2, 3]) 一共复制多少个元素？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def sum_list(numbers: list[int]) -&gt; int:\n    if len(numbers) == 0:\n        return 0\n    return numbers[0] + sum_list(numbers[1:])</pre>",
     "a": "3 个：第一层复制 [2,3] 的 2 个，第二层复制 [3] 的 1 个，第三层复制 [] 的 0 个。"
    },
    {
     "q": "sum_list 的时间复杂度？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def sum_list(numbers: list[int]) -&gt; int:\n    if len(numbers) == 0:\n        return 0\n    return numbers[0] + sum_list(numbers[1:])</pre>",
     "a": "O(n²)。每层复制剩余列表，总复制量是 1+…+(n-1)。"
    }
   ],
   "problems": [
    {
     "id": "11.3-01",
     "level": 1,
     "type": "mcq",
     "q": "sum_list 的 base case 是什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def sum_list(numbers: list[int]) -&gt; int:\n    if len(numbers) == 0:\n        return 0\n    return numbers[0] + sum_list(numbers[1:])</pre>",
     "options": [
      "空表返回 0",
      "单元素返回它自己",
      "表长小于 2 返回 0",
      "没有 base case"
     ],
     "answerIndex": 0,
     "hint": "最小的列表是空表，它的和是 0。",
     "sol": "<p><b>例子</b>：sum_list([]) 没有第一项可加，直接返回 0。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>输入</td><td>返回</td></tr><tr><td>[]</td><td>0</td></tr><tr><td>[5]</td><td>5 + 0 = 5</td></tr></tbody></table><p><b>规则</b>：空表是列表求和的最小问题。</p>"
    },
    {
     "id": "11.3-02",
     "level": 1,
     "type": "num",
     "q": "sum_list([4, 7, 1]) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def sum_list(numbers: list[int]) -&gt; int:\n    if len(numbers) == 0:\n        return 0\n    return numbers[0] + sum_list(numbers[1:])</pre>",
     "answer": 12,
     "tol": 0,
     "hint": "4+7+1。",
     "sol": "<p><b>例子</b>：4 + sum_list([7,1]) = 4 + (7 + 1) = 12。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>层</td><td>等待计算</td></tr><tr><td>[4,7,1]</td><td>4 + sum_list([7,1])</td></tr><tr><td>[7,1]</td><td>7 + sum_list([1])</td></tr><tr><td>[1]</td><td>1 + sum_list([])</td></tr><tr><td>[]</td><td>0</td></tr></tbody></table><p><b>规则</b>：每层加自己的第一项，下行得到总和。</p>"
    },
    {
     "id": "11.3-03",
     "level": 2,
     "type": "mcq",
     "q": "numbers[1:] 做了什么？",
     "options": [
      "新建一个去掉首项的列表（复制）",
      "在原列表上删除首项",
      "返回首项",
      "只返回长度"
     ],
     "answerIndex": 0,
     "hint": "切片不是视图，是复制。",
     "sol": "<p><b>例子</b>：a = [4,7,1]；b = a[1:] 得到新列表 [7,1]；改 b 不会影响 a。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>表达式</td><td>结果</td></tr><tr><td>a[1:]</td><td>[7,1]（新列表）</td></tr><tr><td>len(a)</td><td>仍是 3</td></tr></tbody></table><p><b>规则</b>：切片复制元素；代价与切片长度成正比。</p>"
    },
    {
     "id": "11.3-04",
     "level": 1,
     "type": "num",
     "q": "sum_list([]) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def sum_list(numbers: list[int]) -&gt; int:\n    if len(numbers) == 0:\n        return 0\n    return numbers[0] + sum_list(numbers[1:])</pre>",
     "answer": 0,
     "tol": 0,
     "hint": "空表的和。",
     "sol": "<p><b>例子</b>：len(numbers) == 0 成立，直接返回 0。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>输入</td><td>[]</td></tr><tr><td>条件</td><td>len == 0</td></tr><tr><td>返回</td><td>0</td></tr></tbody></table><p><b>规则</b>：base case 直接回答，不再递归。</p>"
    },
    {
     "id": "11.3-05",
     "level": 2,
     "type": "mcq",
     "q": "sum_list 的时间复杂度是？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def sum_list(numbers: list[int]) -&gt; int:\n    if len(numbers) == 0:\n        return 0\n    return numbers[0] + sum_list(numbers[1:])</pre>",
     "options": [
      "O(1)",
      "O(n)",
      "O(n log n)",
      "O(n²)"
     ],
     "answerIndex": 3,
     "hint": "每层都复制剩余列表。",
     "sol": "<p><b>例子</b>：第 1 层复制 n-1 个元素，第 2 层复制 n-2 个，…，总计 n(n-1)/2，所以 O(n²)。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>层</td><td>复制量</td></tr><tr><td>1</td><td>n-1</td></tr><tr><td>2</td><td>n-2</td></tr><tr><td>…</td><td>…</td></tr><tr><td>n</td><td>0</td></tr></tbody></table><p><b>规则</b>：切片复制是隐藏的成本；递归本身不复制，切片才复制。</p>"
    },
    {
     "id": "11.3-06",
     "level": 3,
     "type": "mcq",
     "q": "sum_list 的额外空间复杂度是？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def sum_list(numbers: list[int]) -&gt; int:\n    if len(numbers) == 0:\n        return 0\n    return numbers[0] + sum_list(numbers[1:])</pre>",
     "options": [
      "O(1)",
      "O(n)",
      "O(n²)",
      "O(log n)"
     ],
     "answerIndex": 2,
     "hint": "所有等待中的帧都持有自己的切片。",
     "sol": "<p><b>例子</b>：最深处有 n+1 帧，各持有长度 n、n-1、…、0 的切片，合计约 n²/2 个元素。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>帧</td><td>持有的切片长度</td></tr><tr><td>第 1 层</td><td>n</td></tr><tr><td>第 2 层</td><td>n-1</td></tr><tr><td>…</td><td>…</td></tr></tbody></table><p><b>规则</b>：递归空间 = 帧本身 + 每帧持有的数据结构；切片让这里变成 O(n²)。</p>"
    },
    {
     "id": "11.3-07",
     "level": 2,
     "type": "fill",
     "q": "三问中「怎么把问题变小」在 sum_list 里的答案是什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def sum_list(numbers: list[int]) -&gt; int:\n    if len(numbers) == 0:\n        return 0\n    return numbers[0] + sum_list(numbers[1:])</pre>",
     "answerAny": [
      "numbers[1:]",
      "numbers[1:]"
     ],
     "hint": "去掉第一项。",
     "sol": "<p><b>例子</b>：sum_list(numbers) 的递归调用是 sum_list(numbers[1:])，所以变小的方法是 numbers[1:]。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>问题</td><td>变小的方法</td></tr><tr><td>factorial</td><td>n-1</td></tr><tr><td>sum_list</td><td>numbers[1:]</td></tr></tbody></table><p><b>规则</b>：三问的第二问就是递归调用里传进去的参数。</p>"
    },
    {
     "id": "11.3-08",
     "level": 2,
     "type": "mcq",
     "q": "用循环求和（一个 total 变量）的额外空间是？",
     "options": [
      "O(1)",
      "O(n)",
      "O(n²)",
      "O(log n)"
     ],
     "answerIndex": 0,
     "hint": "循环只有一个变量。",
     "sol": "<p><b>例子</b>：total = 0; for x in numbers: total += x —— 全程只用一个额外变量。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>写法</td><td>额外空间</td></tr><tr><td>递归 sum_list</td><td>O(n²)</td></tr><tr><td>循环求和</td><td>O(1)</td></tr></tbody></table><p><b>规则</b>：同样的结果，循环版更省空间；递归版的价值在结构清晰，不在性能。</p>"
    }
   ]
  },
  {
   "id": "11.4",
   "title": "两条死路与递归的代价",
   "goal": "能认出「没有 base case」和「递归没变小」两种错误；说清 RecursionError、默认深度约 1000、深度 n 的额外空间 O(n)，并知道何时用循环。",
   "brief": "递归写错只有两种下场：停不下来，或者每层都在原地打转。Python 用递归深度上限兜底；正确但很深的递归也会因为帧占内存而失败。",
   "points": [
    "两种坏法：<b>没有 base case</b>；<b>递归调用没有变小</b>。两者都会让调用无限增长。",
    "Python 默认递归深度约 1000 帧（<code>sys.getrecursionlimit()</code>）；超过就抛 <code>RecursionError: maximum recursion depth exceeded</code>。",
    "深度 n 的递归，最深处同时存在 n 帧，帧本身额外占 O(n) 空间，即使函数不建任何列表。",
    "<code>factorial(n)</code> 是 O(n) 时间、O(n) 空间；<code>factorial_loop(n)</code> 是 O(n) 时间、O(1) 空间。",
    "问题天然分成同类子问题（树、分治、回溯）时递归更合适；线性表能用循环就别用递归。"
   ],
   "examples": [
    {
     "q": "countdown_forever(3) 一直调用 countdown_forever(n-1)，最后会怎样？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def countdown_forever(n: int) -&gt; None:\n    print(n)\n    countdown_forever(n - 1)</pre>",
     "a": "打印 3、2、1、0、-1…直到约 1000 层，抛 RecursionError。"
    },
    {
     "q": "factorial(1500) 逻辑对，为什么也会 RecursionError？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "a": "最深需要 1500 帧，超过默认上限约 1000。"
    },
    {
     "q": "同样算 n!，循环版的额外空间是多少？",
     "a": "O(1)：一个 result 变量，循环不新增帧。"
    }
   ],
   "problems": [
    {
     "id": "11.4-01",
     "level": 1,
     "type": "mcq",
     "q": "递归的两种典型错误是？",
     "options": [
      "没有 base case；递归调用没有变小",
      "变量名太长；缩进错误",
      "没有 print；没有 return",
      "列表为空；数字为 0"
     ],
     "answerIndex": 0,
     "hint": "一个停不下来，一个原地打转。",
     "sol": "<p><b>例子</b>：countdown_forever 没有 base case；sum_stuck 有 base 但每次传同一个列表，永远到不了空表。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>错误</td><td>例</td></tr><tr><td>没有 base case</td><td>countdown_forever(n)</td></tr><tr><td>递归没变小</td><td>sum_stuck(numbers) 里又传 numbers</td></tr></tbody></table><p><b>规则</b>：两者都会让调用层数无限增长，最终 RecursionError。</p>"
    },
    {
     "id": "11.4-02",
     "level": 1,
     "type": "num",
     "q": "Python 默认的递归深度上限大约是多少帧？",
     "answer": 1000,
     "tol": 0,
     "hint": "sys.getrecursionlimit() 的默认值。",
     "sol": "<p><b>例子</b>：默认上限约 1000；factorial(1500) 需要 1500 帧，所以会报错。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>设置</td><td>值</td></tr><tr><td>默认递归上限</td><td>约 1000</td></tr><tr><td>factorial(1500) 需要的帧</td><td>1500</td></tr></tbody></table><p><b>规则</b>：超过上限抛 RecursionError: maximum recursion depth exceeded。</p>"
    },
    {
     "id": "11.4-03",
     "level": 2,
     "type": "mcq",
     "q": "factorial(1500) 会发生什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre>",
     "options": [
      "正常返回一个很大的数",
      "返回 None",
      "抛 RecursionError",
      "陷入死循环但不报错"
     ],
     "answerIndex": 2,
     "hint": "1500 层超过默认约 1000 的上限。",
     "sol": "<p><b>例子</b>：每层一帧，1500 层需要 1500 帧；Python 在上限处停止并抛 RecursionError。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>输入</td><td>需要帧数</td></tr><tr><td>factorial(10)</td><td>10</td></tr><tr><td>factorial(1500)</td><td>1500（超过上限）</td></tr></tbody></table><p><b>规则</b>：逻辑正确不等于能跑：深度也受内存/上限限制。</p>"
    },
    {
     "id": "11.4-04",
     "level": 2,
     "type": "mcq",
     "q": "递归深度为 n 时，帧本身占的额外空间是？",
     "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
     ],
     "answerIndex": 2,
     "hint": "最深处 n 帧同时存在。",
     "sol": "<p><b>例子</b>：每帧占固定内存，n 帧同时存在 → O(n)。即使函数不建列表，这 O(n) 也跑不掉。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>深度</td><td>同时存在的帧</td></tr><tr><td>1</td><td>1</td></tr><tr><td>n</td><td>n</td></tr></tbody></table><p><b>规则</b>：帧就是内存；递归的空间至少是深度。</p>"
    },
    {
     "id": "11.4-05",
     "level": 1,
     "type": "fill",
     "q": "递归太深时 Python 抛出的异常名是什么？",
     "answerAny": [
      "RecursionError",
      "RecursionError: maximum recursion depth exceeded"
     ],
     "hint": "错误信息以 maximum recursion depth exceeded 结尾。",
     "sol": "<p><b>例子</b>：超过默认深度上限，Python 抛 RecursionError: maximum recursion depth exceeded。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>场景</td><td>异常</td></tr><tr><td>深度超限</td><td>RecursionError</td></tr><tr><td>列表越界</td><td>IndexError</td></tr></tbody></table><p><b>规则</b>：RecursionError 是 Python 的保护，不是崩溃；它在提醒你检查 base case 和「是否变小」。</p>"
    },
    {
     "id": "11.4-06",
     "level": 1,
     "type": "num",
     "q": "factorial_loop(5) 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def factorial_loop(n: int) -&gt; int:\n    result = 1\n    for k in range(2, n + 1):\n        result = result * k\n    return result</pre>",
     "answer": 120,
     "tol": 0,
     "hint": "循环版同样是 5!。",
     "sol": "<p><b>例子</b>：result 从 1 开始，依次乘 1、2、3、4、5，得到 120。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>循环</td><td>result</td></tr><tr><td>初值</td><td>1</td></tr><tr><td>×1..×5</td><td>120</td></tr></tbody></table><p><b>规则</b>：循环版一个帧、一个 result 变量，空间 O(1)。</p>"
    },
    {
     "id": "11.4-07",
     "level": 3,
     "type": "mcq",
     "q": "什么时候递归比循环更合适？",
     "options": [
      "问题天然分成同类子问题，如树、分治、回溯",
      "任何能用循环写的题",
      "只要想少写几行",
      "数据量越大越该用递归"
     ],
     "answerIndex": 0,
     "hint": "递归的优势是结构，不是性能。",
     "sol": "<p><b>例子</b>：树的遍历、归并/快排的分治、回溯枚举，子问题与整体同构，递归写起来最短；线性表则循环更省。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th></tr></thead><tbody><tr><td>场景</td><td>更合适</td></tr><tr><td>遍历列表求和</td><td>循环</td></tr><tr><td>遍历二叉树</td><td>递归</td></tr></tbody></table><p><b>规则</b>：选递归看问题结构，不看行数。</p>"
    },
    {
     "id": "11.4-08",
     "level": 3,
     "type": "mcq",
     "q": "同样的问题，递归通常比循环？",
     "options": [
      "更快",
      "更省内存",
      "更慢、更占内存",
      "完全一样"
     ],
     "answerIndex": 2,
     "hint": "每层调用有帧开销。",
     "sol": "<p><b>例子</b>：递归多了压栈/弹栈和帧的开销，深度 n 还多 O(n) 空间；循环一个帧搞定。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>结果</th><th>说明</th></tr></thead><tbody><tr><td>写法</td><td>时间</td><td>额外空间</td></tr><tr><td>递归 factorial</td><td>O(n)</td><td>O(n)</td></tr><tr><td>循环 factorial</td><td>O(n)</td><td>O(1)</td></tr></tbody></table><p><b>规则</b>：递归不是优化手段；它用空间和调用开销换代码结构。</p>"
    }
   ]
  }
 ]
};
