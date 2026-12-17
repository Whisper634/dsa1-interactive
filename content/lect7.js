window.HS = window.HS || {};

window.HS.lect7 = {
 "id": "lect7",
 "title": "第七章 队列",
 "sections": [
  {
   "id": "7.1",
   "num": "7.1",
   "title": "队列：一端进、另一端出",
   "oneLine": "五个操作全 $O(1)$；用 list 做出队会退化成 $O(n^2)$，所以队首交给 <code>deque</code>。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>把队列的五个操作各写一个函数，再用同一个队列走一遍；最后用 <code>list</code> 写一条“看起来对”的队列，看它的代价差在哪。函数只是为了把「哪个操作对应哪个方法」讲清楚，真实代码里直接写 <code>q.append(x)</code> 就够了。</p><div class=\"box\"><p><b>前置：deque 是什么，为什么要 import。</b>deque 读作 “deck”，是 double-ended queue（双端队列）的缩写：一个队列，<b>两端都能 $O(1)$ 增删</b>，代价是中间变慢。</p><p>它不是内置名，住在标准库 <code>collections</code> 里，所以用前必须先取名字：<code>from collections import deque</code>（最常用）、<code>import collections</code> 之后写 <code>collections.deque()</code>、或 <code>from collections import deque as dq</code>。没 import 直接写 <code>deque()</code> 得到 <code>NameError: name \'deque\' is not defined</code>；只 import 了模块却直接写 <code>deque()</code>，同样是 <code>NameError</code>。</p><p>结构上是「块状双向链表」：每块 64 个槽（CPython <code>BLOCKLEN 64</code>），两端各一个游标，进出队只改游标、不搬元素，所以两端 $O(1)$；按下标 <code>q[i]</code> 要从较近一端沿链走，$O(n)$。list 正好相反：中间 $O(1)$、头部 $O(n)$。所以<b>队列用 deque，栈用 list 就够</b>。</p></div><h3>二、完整代码</h3><pre class=\"code\">from collections import deque\n\ndef enqueue(q, x):\n    \"\"\"Put x at the back of the queue.\"\"\"\n    q.append(x)\n\ndef dequeue(q):\n    \"\"\"Remove the front item and give it back.\"\"\"\n    return q.popleft()\n\ndef front(q):\n    \"\"\"Look at the front item. Leave it there.\"\"\"\n    return q[0]\n\ndef is_empty(q):\n    \"\"\"True when nothing is waiting.\"\"\"\n    return len(q) == 0\n\ndef size(q):\n    \"\"\"How many are waiting.\"\"\"\n    return len(q)\n\nline = deque()\nenqueue(line, \"Wei\")      # deque(['Wei'])\nenqueue(line, \"Li\")       # deque(['Wei', 'Li'])\nenqueue(line, \"Ana\")      # deque(['Wei', 'Li', 'Ana'])\nprint(front(line))        # Wei\nprint(dequeue(line))      # Wei; now deque(['Li', 'Ana'])\nprint(size(line))         # 2\nprint(is_empty(line))     # False\n\nslow = []\nslow.append(\"Wei\")\nslow.append(\"Li\")\nprint(slow.pop(0))        # Wei -- correct, but everybody behind shifts\n</pre><h3>三、按代码逐行讲解</h3><p>① 五个函数只是给方法改名。</p><ul><li><code>q.append(x)</code>：队尾加一个，只改长度 → enqueue。</li><li><code>q.popleft()</code>：队首拿走并交回 → dequeue。<b>不是</b> <code>pop()</code>。</li><li><code>q[0]</code>：读队首、不动队列 → front；<code>len(q)</code> 同时给出 size 与 is_empty。</li></ul><p>② 与 L10 的栈对照，只差一个方向。</p><p>栈：<code>append</code> / <code>pop</code>，同一端进出，最后进的先出。队列：<code>append</code> / <code>popleft</code>，一端进另一端出，先进先出。<code>pop()</code> 与 <code>popleft()</code> 只差一个词，方向相反。</p><p>③ <code>list</code> 版为什么慢：<code>slow.pop(0)</code> 删掉队首后，后面每个元素都要左移一格补洞。</p><p>队伍 <code>[\"Wei\",\"Li\",\"Ana\"]</code> 出队一次：<code>Wei</code> 被拿走，<code>Li</code>、<code>Ana</code> 各左移一格——两个人搬两次。服务 <code>n</code> 个人就是 <code>1+2+…+(n-1)</code> 次搬移。deque 版只改指针，一次也不搬。</p><h3>四、代价与边界</h3><table class=\"tbl\"><tr><th>操作</th><th>写法</th><th>代价</th><th>原因</th></tr><tr><td>enqueue</td><td><code>q.append(x)</code></td><td>$O(1)$</td><td>尾巴空位加一个</td></tr><tr><td>dequeue</td><td><code>q.popleft()</code></td><td>$O(1)$</td><td>块首指针后移一格，不搬元素</td></tr><tr><td>front</td><td><code>q[0]</code></td><td>$O(1)$</td><td>读链的一端</td></tr><tr><td>size / is_empty</td><td><code>len(q)</code></td><td>$O(1)$</td><td>长度是存下来的数</td></tr><tr><td>用 list 出队</td><td><code>lst.pop(0)</code></td><td>$O(n)$</td><td>后面 $n-1$ 个全部左移</td></tr><tr><td>list 服务整队</td><td>—</td><td>$O(n^2)$</td><td>$1+2+\\cdots+(n-1)=\\frac{n(n-1)}{2}$</td></tr></table><p>边界：空队列 <code>popleft()</code> 抛 <code>IndexError</code>；取之前先判 <code>len(q) &gt; 0</code>。换新 notebook 先跑第一格 import，否则 <code>NameError</code>。</p><h3>五、易错点</h3><div class=\"warn\"><ol><li>忘 import：<code>deque</code> 不是内置类，缺 <code>from collections import deque</code> 就是 <code>NameError</code>；重启内核后要重跑第一格。</li><li>用 <code>pop()</code> 当 dequeue：取出的是队尾，顺序全反，而且不报错。</li><li>用 list 做队列：测试能过，代价 $O(n^2)$；<code>n=100000</code> 实测 0.59 s 对 0.001 s。</li><li>把 deque 当数组用：<code>q[i]</code> 是 $O(n)$，循环按下标访问会退化为 $O(n^2)$。</li><li>别对空队列出队：先 <code>len(q)</code> 判断，再 <code>popleft()</code>。</li></ol></div>",
   "selfcheck": [
        "为什么 append 在两个容器上都是 O(1)，而 pop(0) 不是？",
        "q = deque([1,2,3])，q.appendleft(0) 后 q[0] 是多少？",
        "用 list 服务 500 人，总搬移次数是多少？",
        "front 和 dequeue 的区别是什么？",
        "为什么说“队列保留顺序、栈反转顺序”？用三个人名各举一遍。"
      ],
   "answers": [
        "<code>append</code> 只改长度、必要时扩容，O(1) 摊销；<code>pop(0)</code> 要把后面 n-1 个元素左移一格，O(n)，因为队首在 0 号位。",
        "<code>appendleft(0)</code> 把 0 放到队首，所以 <code>q[0]</code> 是 <code>0</code>。",
        "0+1+…+499 = 500×499/2 = 124750 次。",
        "<code>front</code> 只看队首不取（<code>q[0]</code>）；<code>dequeue</code> 把队首取走（<code>popleft()</code>），队列少一个元素。",
        "队列 FIFO：A、B、C 进队，出队 A→B→C，顺序不变；栈 LIFO：A、B、C 进栈，出栈 C→B→A，顺序反转。"
      ]
  },
  {
   "id": "7.2",
   "num": "7.2",
   "title": "deque：块链、两端常数时间与代价取舍",
   "oneLine": "两端只改指针、中段沿链走；取余旋转与滑窗平均是队列的两种基本用法。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>队列真正干活时，反复出现两个动作：把队首挪到队尾（发牌、热土豆、轮转），以及只保留最近若干个（滑动平均、最近请求）。两个函数分别实现它们，顺带看清 <code>deque</code> 的代价：两端 $O(1)$，中段 $O(n)$。</p><h3>二、完整代码</h3><pre class=\"code\">from collections import deque\n\ndef rotate(names, k):\n    \"\"\"Send the front to the back, k times. Return a new list.\"\"\"\n    line = deque(names)\n    if len(line) == 0:\n        return []\n    for _ in range(k % len(line)):      # only k % n turns are new\n        line.append(line.popleft())     # front out, back in\n    return list(line)\n\ndef moving_average(numbers, how_many):\n    \"\"\"Average of the last how_many numbers, after each one arrives.\"\"\"\n    window = deque()\n    out = []\n    for x in numbers:\n        window.append(x)                # new number joins at the back\n        if len(window) > how_many:\n            window.popleft()            # the oldest leaves the front\n        out.append(sum(window) / len(window))\n    return out\n\nprint(rotate([\"Ana\", \"Bo\", \"Cal\"], 2))   # ['Cal', 'Ana', 'Bo']\nprint(rotate([\"Ana\"], 10))               # ['Ana'] -- 10 % 1 == 0\nprint(moving_average([1, 3, 5, 7], 2))   # [1.0, 2.0, 4.0, 6.0]\n</pre><h3>三、按代码逐行讲解</h3><p>① <code>rotate</code>：先 <code>k % len(line)</code> 取余。</p><p>4 个人转 10 次与转 2 次结果相同，取余后最多循环 <code>n-1</code> 轮；直接循环 <code>k</code> 次，<code>k=10^9</code> 就跑不完。空队列要单独返回，否则 <code>% 0</code> 抛 <code>ZeroDivisionError</code>。</p><p>② 每轮只做两步：<code>popleft()</code> 取出队首，<code>append()</code> 放回队尾；其余人位置不动，所以一轮 $O(1)$。</p><p>③ <code>moving_average</code>：新数从队尾进，窗口超过 <code>how_many</code> 就从队首踢掉最旧的；<code>sum(window)/len(window)</code> 每步求一次均值。</p><p><code>[1,3,5,7]</code>、<code>how_many=2</code> 逐轮：<code>[1]</code> → 1.0；<code>[1,3]</code> → 2.0；<code>[3,5]</code> → 4.0；<code>[5,7]</code> → 6.0。</p><p>④ 隐性代价：<code>sum(window)</code> 每步扫窗口，整体 $O(n\\cdot w)$；窗口大到 $w=n$ 时是 $O(n^2)$。要更快就维护“运行和”：进一个加、出一个减，均摊 $O(1)$，整段 $O(n)$。</p><p>⑤ 索引代价：<code>window[i]</code>、<code>line[i]</code> 在 deque 上是 $O(n)$，所以循环里只用 <code>for x in q</code> 或两端操作。</p><h3>四、代价与边界</h3><table class=\"tbl\"><tr><th>片段</th><th>代价</th><th>说明</th></tr><tr><td><code>rotate</code> 取余</td><td>$O(1)$</td><td><code>k % n</code>；空队列先返回</td></tr><tr><td>每轮旋转</td><td>$O(1)$</td><td><code>popleft</code> + <code>append</code> 各 $O(1)$</td></tr><tr><td><code>rotate</code> 整体</td><td>$O(\\min(k, n))$</td><td>取余后至多 $n-1$ 轮</td></tr><tr><td><code>moving_average</code></td><td>$O(n\\cdot w)$</td><td>每步 <code>sum</code> 扫窗口；维护运行和可降到 $O(n)$</td></tr><tr><td><code>q[i]</code></td><td>$O(n)$</td><td>沿块链走；循环按下标会变 $O(n^2)$</td></tr></table><p>边界：<code>how_many &lt;= 0</code> 时窗口为空、除法会炸；<code>k</code> 为负按 Python 取余仍是合法下标，但要先想清楚语义。</p><h3>五、易错点</h3><div class=\"warn\"><ol><li>忘记 <code>k % n</code>：大 <code>k</code> 直接死循环（或超时），测试里常见 <code>k=10^9</code>。</li><li>对空列表取余：<code>k % 0</code> 抛 <code>ZeroDivisionError</code>，先判空。</li><li><code>sum(window)</code> 写在循环里却不自知：窗口为 $w$ 时是 $O(nw)$，别在解析里说成 $O(n)$。</li><li><code>popleft()</code> 与 <code>pop()</code> 混用：一个取队首、一个取队尾，顺序错也不报错。</li><li>按下标遍历 deque：<code>for i in range(len(q)): q[i]</code> 是 $O(n^2)$，改成 <code>for x in q</code>。</li></ol></div>",
   "selfcheck": [
        "rotate([\"a\",\"b\",\"c\"], 4) 的结果？",
        "为什么每轮旋转是 O(1)？",
        "moving_average 的复杂度写成 O(n) 错在哪？",
        "把 sum(window) 优化成运行和，怎么改？",
        "deque 的 q[-1] 和 q[len(q)//2] 代价一样吗？"
      ],
   "answers": [
        "<code>rotate([\"a\",\"b\",\"c\"], 4)</code> 得 <code>['b','c','a']</code>：4 mod 3 = 1，只转 1 次。",
        "每轮只做 <code>append(popleft())</code>，都是两端操作 O(1)；一共 k mod n 轮。",
        "<code>sum(window)</code> 每一步都要扫窗口里 w 个元素，总代价 O(nw)。只有当窗口和能 O(1) 更新时才是 O(n)。",
        "窗口外移时先 <code>total -= window.popleft()</code>，进新元素时 <code>total += x</code>，最后用 <code>total / len(window)</code>。",
        "不一样：<code>q[-1]</code> 是右端点，O(1)；<code>q[len(q)//2]</code> 在中间，要沿链走约 n/2 步，O(n)。"
      ]
  }
 ]
};
