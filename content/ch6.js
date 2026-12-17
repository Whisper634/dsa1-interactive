window.HS = window.HS || {};

window.HS.ch6 = {
 "id": "ch6",
 "title": "第六章 栈",
 "sections": [
  {
   "id": "6.1",
   "title": "栈的操作与代价：只碰末尾",
   "goal": "会写五个栈操作，说清为什么栈顶必须放在列表末尾，以及空栈 pop 为什么要报错",
   "brief": "<p><strong>本节定位</strong>：L03 的成本表里有一行是今天的全部地基——列表<b>末尾</b>增删 $O(1)$，<b>头部</b>增删 $O(n)$。栈就是把「只动末尾」写成纪律。</p><p>栈没有新类型：<code>list</code> 照用，但只许 <code>append</code> / <code>pop()</code> / <code>[-1]</code>。这条纪律的回报是五个操作全部 $O(1)$——不搜索，不搬移。</p>",
   "points": [
    "栈 = 只能在一端（<b>栈顶</b>）增删的集合，<b>后进先出</b>（LIFO）。Python 没有专门的栈类型，用 <code>list</code> 自己守纪律。",
    "五个操作：push → <code>items.append(x)</code>；pop → <code>items.pop()</code>；peek → <code>items[-1]</code>；is_empty → <code>len(items) == 0</code>；size → <code>len(items)</code>。",
    "<code>pop</code> 拿走栈顶并返回它，<code>peek</code> 只看不拿走；用 <code>pop</code> 代替 <code>peek</code> 会静默少一个元素，不会报错。",
    "栈顶必须是列表<b>末尾</b>：<code>append</code> / <code>pop()</code> 只改长度，$O(1)$；放在 0 号位（<code>insert(0, x)</code> / <code>pop(0)</code>）答案照样对，但每步 $O(n)$，没有任何测试会提醒。",
    "空栈 <code>pop()</code> 抛 <code>IndexError: pop from empty list</code>，这是正确行为：<code>None</code> 可能是真实入栈的值，不能拿它当「没有答案」的占位。可能为空时先 <code>len(items) &gt; 0</code> 再 pop / peek。",
    "push 严格说是<b>摊销</b> $O(1)$：撞上扩容的那一次要整体复制；容量按倍数增长，$n$ 次 push 总搬移 &lt; $2n$，平均仍是常数。"
   ],
   "examples": [
    {
     "q": "依次把 <code>blue</code>、<code>red</code>、<code>green</code> push 进栈，再连续 pop 三次，出来什么顺序？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def push(items, value):\n    \"\"\"Put value on the top of the stack.\"\"\"\n    items.append(value)\n\ndef pop(items):\n    \"\"\"Remove the top value and give it back.\"\"\"\n    return items.pop()</pre>",
     "a": "green → red → blue。最后放进去的最先出来（LIFO），栈把输入顺序反过来。"
    },
    {
     "q": "<code>items = [1, 2, 3]</code>，先 <code>pop()</code> 再 <code>[-1]</code>，两次分别得到什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def pop(items):\n    \"\"\"Remove the top value and give it back.\"\"\"\n    return items.pop()</pre>",
     "a": "第一次得到 3，并且拿走，列表变 <code>[1, 2]</code>；第二次得到 2，不拿走，列表还是 <code>[1, 2]</code>。"
    }
   ],
   "problems": [
    {
     "id": "6.1-01",
     "level": 1,
     "type": "num",
     "q": "<code>items = [1, 2, 3]</code>，执行 <code>items.pop()</code> 后再 <code>items.append(4)</code>，此时 <code>items[-1]</code> 是多少？",
     "answer": 4,
     "tol": 0,
     "hint": "pop 拿走的那个不再回来；append 加在末尾。",
     "sol": "<code>pop()</code> 拿走 3，列表变 <code>[1, 2]</code>；<code>append(4)</code> 变 <code>[1, 2, 4]</code>；<code>[-1]</code> 是 4。"
    },
    {
     "id": "6.1-02",
     "level": 1,
     "type": "mcq",
     "q": "栈顶为什么必须放在列表<b>末尾</b>？",
     "options": [
      "末尾 <code>append</code> / <code>pop()</code> 只改长度，$O(1)$；放在 0 号位每步要整体搬移，$O(n)$",
      "因为 Python 的列表只能从末尾读",
      "因为末尾的元素一定更大",
      "因为这样栈里的元素会自动排好序"
     ],
     "answerIndex": 0,
     "hint": "回到 L03 的成本表：哪一端的增删便宜？",
     "sol": "末尾有预留容量，<code>append</code> / <code>pop()</code> 不碰其它元素；0 号位增删要把后面所有元素后移或前移，$O(n)$。"
    },
    {
     "id": "6.1-03",
     "level": 3,
     "type": "num",
     "q": "按「容量 1、2、4、8 翻倍扩容」模拟，前 8 次 <code>append</code> 一共复制（搬移）了多少个元素？",
     "answer": 7,
     "tol": 0,
     "hint": "只有第 2、4、8 次 append 撞上扩容，其余次数不搬。",
     "sol": "0+1+0+2+0+0+0+4 = 7。8 次操作平均不到 1 次搬移，这就是「摊销 $O(1)$」；但第 8 次单独看仍是 $O(n)$。"
    },
    {
     "id": "6.1-04",
     "level": 1,
     "type": "mcq",
     "q": "下列哪个操作<b>不是</b> $O(1)$？",
     "options": [
      "<code>items.pop()</code>",
      "<code>items.append(x)</code>",
      "<code>len(items)</code>",
      "<code>items.pop(0)</code>"
     ],
     "answerIndex": 3,
     "hint": "只有动「0 号位」的那个要搬移。",
     "sol": "<code>pop(0)</code> 删掉第一个后，后面所有元素要前移一格，$O(n)$；其余三个都只改长度或读长度。"
    },
    {
     "id": "6.1-05",
     "level": 1,
     "type": "mcq",
     "q": "<code>pop</code> 和 <code>peek</code> 的区别是？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def pop(items):\n    \"\"\"Remove the top value and give it back.\"\"\"\n    return items.pop()\n\ndef peek(items):\n    \"\"\"Look at the top value. Leave it on the stack.\"\"\"\n    return items[-1]</pre>",
     "options": [
      "<code>pop</code> 拿走栈顶并返回，<code>peek</code> 返回栈顶但留在原处",
      "<code>pop</code> 只看，<code>peek</code> 拿走",
      "两者完全一样，只是名字不同",
      "<code>peek</code> 只能用在空栈上"
     ],
     "answerIndex": 0,
     "hint": "一个动列表，一个不动列表。",
     "sol": "<code>pop</code> 删掉末尾并返回值；<code>peek</code> 是 <code>items[-1]</code>，只读。用 pop 代替 peek 会少一个元素，且不报错。"
    },
    {
     "id": "6.1-06",
     "level": 2,
     "type": "mcq",
     "q": "空栈 <code>pop()</code> 抛 <code>IndexError</code>，为什么不能改成返回 <code>None</code>？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def pop(items):\n    \"\"\"Remove the top value and give it back.\"\"\"\n    return items.pop()</pre>",
     "options": [
      "因为 <code>None</code> 也可能是真实入栈的元素，无法区分「没有答案」和「值就是 None」",
      "因为 Python 不允许函数返回 None",
      "因为抛异常比返回值快",
      "因为 None 不是对象，不能进列表"
     ],
     "answerIndex": 0,
     "hint": "占位值只有在「永远不可能是真实答案」时才安全。",
     "sol": "<code>None</code> 可以 push 进栈，所以它可能是真实数据；<code>-1</code> 对 L07 的查找安全，是因为位置永远 $≥ 0$。类型没有这种保证，只能抛异常。"
    },
    {
     "id": "6.1-07",
     "level": 1,
     "type": "num",
     "q": "依次 push 5 个元素，再 pop 3 次，栈里还剩几个元素？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def push(items, value):\n    \"\"\"Put value on the top of the stack.\"\"\"\n    items.append(value)\n\ndef pop(items):\n    \"\"\"Remove the top value and give it back.\"\"\"\n    return items.pop()</pre>",
     "answer": 2,
     "tol": 0,
     "hint": "size 只跟加减有关，和元素值无关。",
     "sol": "5 − 3 = 2。push 加一、pop 减一，五个操作都只改长度。"
    },
    {
     "id": "6.1-08",
     "level": 2,
     "type": "mcq",
     "q": "把 0 号位当栈顶（<code>insert(0, x)</code> 入、<code>pop(0)</code> 出），会出什么问题？",
     "options": [
      "结果全对，但每步 $O(n)$，测试不会报错",
      "结果全错，第一次 pop 就报错",
      "只有元素超过 1000 个时才出问题",
      "<code>pop(0)</code> 总是返回 None"
     ],
     "answerIndex": 0,
     "hint": "顺序对不对，与代价对不对，是两件事。",
     "sol": "后进先出的顺序仍然成立，所以答案对；但每次增删都要整体搬移，$O(n)$。没有任何检查会提醒你，这是最隐蔽的错。"
    }
   ]
  },
  {
   "id": "6.2",
   "title": "栈的应用：括号匹配、撤销与调用栈",
   "goal": "会用栈写括号匹配与撤销/退格，能说清 traceback 从下往上怎么读",
   "brief": "<p><strong>本节定位</strong>：栈只有一条规则，但凡是「要按<b>相反顺序</b>取回」的场景都能用它：括号配对、撤销、退格、函数调用。</p><p>判断能不能用栈，只问一句：<b>有没有东西必须按相反顺序出来？</b> 有，就是栈。</p>",
   "points": [
    "括号匹配：左括号 push；右括号<b>先判空</b>再 pop，pop 出来的必须是它的伙伴；扫完栈必须为空。",
    "三种括号用配对字典 <code>{\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}</code>；数量对、顺序错也是错，<code>\"([)]\"</code> 必须返回 False。",
    "三个失败点各对应一个反例：右括号先来（<code>\")\"</code>，不判空就 IndexError）、结尾没清（<code>\"(\"</code>，漏了收尾检查）、伙伴不对（<code>\"([)]\"</code>）。",
    "撤销：历史栈 push 动作，撤销就 pop；撤销次数可能超过历史长度，空栈时跳过，按题目要求返回新列表、不改入参。",
    "退格 <code>\"ab#c\"</code>：字母 push、<code>#</code> 就 pop，<code>#</code> 多于字母时同样先判空，结果是 <code>[\"a\", \"c\"]</code>。",
    "调用栈 = 一叠 frame（局部变量 + 返回地址），调用时 push、返回时 pop。traceback 就是这叠 frame：<b>最上面是最早的调用，最下面是出事的那一行</b>，读的时候从下往上。"
   ],
   "examples": [
    {
     "q": "<code>\"(()\"</code> 用栈走一遍，最后为什么是 False？",
     "a": "前两个 <code>(</code> push，栈 <code>[\"(\", \"(\"]</code>；第三个 <code>)</code> pop 一个，栈剩 <code>[\"(\"]</code>；扫描结束栈不空 → 有一个左括号从没被关上，False。"
    },
    {
     "q": "<code>\"ab#c\"</code> 用栈模拟退格，最后剩哪些字母？",
     "a": "<code>a</code> push → <code>[\"a\"]</code>；<code>b</code> push → <code>[\"a\", \"b\"]</code>；<code>#</code> pop → <code>[\"a\"]</code>；<code>c</code> push → <code>[\"a\", \"c\"]</code>。结果 <code>[\"a\", \"c\"]</code>。"
    }
   ],
   "problems": [
    {
     "id": "6.2-01",
     "level": 1,
     "type": "mcq",
     "q": "只含圆括号的 <code>\"(()\"</code>，判断结果是？为什么？",
     "options": [
      "True，左括号和右括号数量一样多",
      "False，扫描结束时栈里还剩一个没配对的左括号",
      "False，因为字符串长度是奇数",
      "True，中间已经匹配过一对"
     ],
     "answerIndex": 1,
     "hint": "数量对不代表配对，结尾必须查栈空。",
     "sol": "两个 <code>(</code> 只剩一个被 <code>)</code> 关掉，扫描结束栈里还有 <code>\"(\"</code> → False。第二项才是原因；长度奇偶与配对无关。"
    },
    {
     "id": "6.2-02",
     "level": 2,
     "type": "num",
     "q": "<code>\"((()))\"</code> 扫描过程中，栈里最多同时有几个「还没配对的左括号」？",
     "answer": 3,
     "tol": 0,
     "hint": "前三个字符全是左括号。",
     "sol": "读前三个 <code>(</code> 时栈深 1、2、3；之后每读一个 <code>)</code> 减一。最大深度 3。"
    },
    {
     "id": "6.2-03",
     "level": 1,
     "type": "mcq",
     "q": "圆括号匹配里遇到 <code>\")\"</code>，而栈是空的，正确做法是？",
     "options": [
      "先判空，直接返回 <code>False</code>",
      "直接 <code>pop()</code>，让 IndexError 冒出来",
      "返回 <code>True</code>，说明括号数量刚好",
      "跳过这个字符，继续扫描"
     ],
     "answerIndex": 0,
     "hint": "空栈没有栈顶；程序该给答案，不该崩。",
     "sol": "<code>)</code> 先来（如 <code>\")()\"</code>）说明它没有可关的左括号，应回答 False。不判空就 pop 会抛 IndexError，答案变成崩溃。"
    },
    {
     "id": "6.2-04",
     "level": 2,
     "type": "num",
     "q": "<code>\"())\"</code> 最少补几个括号才能配对？",
     "answer": 1,
     "tol": 0,
     "hint": "前两个已经配对，最后一个缺的是左半。",
     "sol": "前两个 <code>()</code> 配对；最后一个 <code>)</code> 没有左括号，补一个 <code>(</code>。答案 1。"
    },
    {
     "id": "6.2-05",
     "level": 2,
     "type": "mcq",
     "q": "<code>\"([)]\"</code> 的三种括号数量都对，为什么仍是 False？",
     "options": [
      "因为 <code>)</code> 到达时栈顶是 <code>[</code>，pop 出来的不是它的伙伴，顺序错了",
      "因为字符串长度是偶数，不可能失败",
      "因为左括号比右括号多一个",
      "因为 <code>[</code> 不能出现在 <code>(</code> 里面"
     ],
     "answerIndex": 0,
     "hint": "匹配要求「完全嵌套」，不是只要成对出现。",
     "sol": "<code>[</code> 必须由 <code>]</code> 先关掉；<code>)</code> 先到时栈顶是 <code>[</code>，伙伴不对 → False。数量对、顺序错也是错。"
    },
    {
     "id": "6.2-06",
     "level": 1,
     "type": "num",
     "q": "历史里共有 3 个动作，连续撤销 5 次，最后剩几个动作？",
     "answer": 0,
     "tol": 0,
     "hint": "撤销到空之后继续按，什么也不会发生。",
     "sol": "撤销 3 次后历史为空；第 4、5 次遇上空栈，跳过即可（先判空），结果是空列表，长度 0。"
    },
    {
     "id": "6.2-07",
     "level": 2,
     "type": "mcq",
     "q": "读 traceback 应该从哪一头开始？",
     "options": [
      "最下面：先看错误类型，再看出事的那一行，然后往上看谁调用了它",
      "最上面：先看程序从哪里开始运行",
      "从中间：只看出错行号",
      "只看最后一行行号就够了"
     ],
     "answerIndex": 0,
     "hint": "最后一行写着 <code>most recent call last</code>。",
     "sol": "最上面是最早的调用（程序入口），最下面是出事现场。从下往上读：错误类型 → 出事那一行 → 谁调用它 → 一路回到入口。"
    },
    {
     "id": "6.2-08",
     "level": 1,
     "type": "mcq",
     "q": "想「看一眼栈顶但不动它」，却写成了 <code>items.pop()</code>，会发生什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def peek(items):\n    \"\"\"Look at the top value. Leave it on the stack.\"\"\"\n    return items[-1]</pre>",
     "options": [
      "静默少一个元素，答案可能仍然对，不会报错",
      "立刻抛 IndexError",
      "返回栈底元素",
      "把整个栈的顺序反过来"
     ],
     "answerIndex": 0,
     "hint": "pop 与 peek 只差「拿不拿走」。",
     "sol": "<code>pop</code> 会删掉栈顶；若后续不再用它，结果可能照样正确，所以这是最容易被漏掉的错。用 <code>items[-1]</code> 才是 peek。"
    }
   ]
  }
 ]
};
