window.HS.lect9 = {
 "id": "lect9",
 "title": "第九章 链表",
 "sections": [
  {
   "id": "9.1",
   "num": "9.1",
   "title": "节点与遍历：箭头串起来的一条链",
   "oneLine": "list 靠连续内存换下标；链表靠引用串节点，换来 O(1) 的头部插入。",
   "body": "<h3>一、本节代码解决什么问题</h3>\n<p>L03 讲过：list 的元素必须挨着放，所以在头部插一个，后面所有元素都要右移一格（$O(n)$）。本节换一种存法——节点散在内存各处，每个节点带一根指向下一个节点的箭头。代码先手连三个节点，再用两行循环把它们走一遍。</p>\n<div class=\"box\"><b>前置：先把三个词说清。</b><br>节点（node）：一个对象，装一个值和一个指向下一个节点的引用。<br>链头（head）：第一个节点，是进入整条链的唯一入口。<br>链尾：最后一个节点，它的 <code>next</code> 是 <code>None</code>；空链就是 <code>head = None</code>。</div>\n\n<h3>二、完整代码</h3>\n<pre class=\"code\">class Node:\n    \"\"\"One value, and a reference to the next node.\"\"\"\n\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\n\n# Three nodes, linked by hand.\nfirst = Node(7)\nsecond = Node(3)\nthird = Node(9)\nfirst.next = second\nsecond.next = third\nhead = first\n\n# Walk the chain: start at the head, follow the arrows until None.\ncurrent = head\nwhile current is not None:\n    print(current.value)          # 7, then 3, then 9\n    current = current.next\n\n# The other stopping rule: stop ON the last node.\ncurrent = head\nwhile current.next is not None:\n    current = current.next\nprint(current.value)              # 9 -- the last node\nprint(current.next)               # None\n\n# An empty chain is just None.\nempty = None\nprint(empty)                      # None</pre>\n\n<h3>三、按代码逐行讲解</h3>\n<p>① <code>Node</code> 只有两样东西。 <code>self.value</code> 存值，<code>self.next</code> 存下一站，构造时给 <code>None</code>——新节点默认是孤立的。</p>\n<p>② 手连三行就是全部魔法。</p>\n<ul>\n<li><code>first.next = second</code>：第一个节点的箭头指向第二个；</li>\n<li><code>second.next = third</code>：第二个指向第三个；</li>\n<li><code>head = first</code>：把入口钉在第一个节点上。之后只能通过 <code>head</code> 进入，<code>first/second/third</code> 只是临时名字。</li>\n</ul>\n<p>③ 遍历永远三行：<code>current = head</code> 起步，<code>while current is not None</code> 判断，<code>current = current.next</code> 前进。循环体里想打印、计数、累加都行——唯一不能忘的是最后那句前进。</p>\n<p>④ 两种停法的区别在条件看谁。<code>current is not None</code> 会处理到最后一个节点，退出时 <code>current</code> 是 <code>None</code>；<code>current.next is not None</code> 停在最后一个节点上，退出时 <code>current</code> 就是尾巴，<code>current.next</code> 是 <code>None</code>。前者用于「每个都看」，后者用于「找尾、接尾」。</p>\n<p>⑤ 空链不需要特判遍历：<code>head = None</code> 时循环一次都不进，直接结束。</p>\n\n<h3>四、代价与边界</h3>\n<table class=\"tbl\"><thead><tr><th>操作</th><th>Python list</th><th>链表（只存 head）</th><th>原因</th></tr></thead><tbody><tr><td>读第 i 位</td><td><code>O(1)</code></td><td><code>O(n)</code></td><td>数 i 根箭头</td></tr><tr><td>头部插入</td><td><code>O(n)</code></td><td><code>O(1)</code></td><td>改两个引用</td></tr><tr><td>尾部添加</td><td><code>O(1)</code>，摊还</td><td><code>O(n)</code></td><td>走到尾</td></tr><tr><td>按值查找</td><td><code>O(n)</code></td><td><code>O(n)</code></td><td>逐个看</td></tr><tr><td>求长度</td><td><code>O(1)</code></td><td><code>O(n)</code></td><td>数节点</td></tr><tr><td>遍历全部</td><td><code>O(n)</code></td><td><code>O(n)</code></td><td>每个访问一次</td></tr></tbody></table>\n<p>只存 <code>head</code> 的链表，尾部添加和求长度都要先走一遍，所以是 $O(n)$；读第 $i$ 位要数 $i$ 根箭头。边界只有三个：空链、单节点、尾节点——写任何函数之前先把这三个画出来。</p>\n\n<h3>五、易错点</h3>\n<div class=\"warn\"><ol>\n<li>漏写 <code>current = current.next</code>：<code>current</code> 不动，条件永真，死循环；notebook 检查器 3 秒后报 <code>TIMEOUT</code>。</li>\n<li>用 <code>head = head.next</code> 走：入口被挪走，原链再也拿不回来。</li>\n<li>想遍历全部却写 <code>while current.next is not None</code>：最后一个节点被跳过。</li>\n<li>空链不判：<code>head.value</code> / <code>current.next</code> 抛 <code>AttributeError: 'NoneType' object has no attribute ...</code>。</li>\n<li><code>print(node)</code> 打印的是对象地址，要看值写 <code>print(node.value)</code>。</li>\n</ol></div>",
   "selfcheck": [
    "链空的写法是什么？遍历空链会进循环吗？",
    "current is not None 和 current.next is not None，退出时 current 分别在哪？",
    "为什么漏写 current = current.next 会死循环？",
    "用 head = head.next 走链，第一轮之后丢了什么？",
    "Node(7) 刚创建时，.value 与 .next 分别是什么？"
   ],
   "answers": [
    "head = None。while current is not None 第一次就为假，循环体一次都不执行。",
    "前者退出时 current 是 None（最后一个节点已在循环里处理过）；后者停在最后一个节点上，此时 current.next 是 None。",
    "因为循环条件一直为真、current 指向没变，同一个节点被无限次处理；notebook 检查器 3 秒报 TIMEOUT。",
    "丢了链的入口。head 移到第二个节点后，第一个节点已没有引用，整条原链再也访问不到。",
    ".value = 7，.next = None（新节点默认不连任何节点）。"
   ]
  },
  {
   "id": "9.2",
   "num": "9.2",
   "title": "六个函数：遍历模板的六种填充",
   "oneLine": "同一个 while 循环，中间换成累加、计数、记位置、接尾、看两步之后。",
   "body": "<h3>一、本节代码解决什么问题</h3>\n<p>上一节会走了，这一节把遍历模板改成六个有用的函数：取第二个值、转成列表、数某个值出现几次、找值的下标、尾部接一个、取倒数第二个。六个函数都只收一个 <code>head</code>，自己造 <code>current</code> 走，并且在动手前先处理空链和单节点。</p>\n\n<h3>二、完整代码</h3>\n<pre class=\"code\">def second_value(head):\n    if head is None or head.next is None:\n        return None\n    return head.next.value\n\n\ndef to_list(head):\n    result = []\n    current = head\n    while current is not None:\n        result.append(current.value)\n        current = current.next\n    return result\n\n\ndef count(head, value):\n    total = 0\n    current = head\n    while current is not None:\n        if current.value == value:\n            total += 1\n        current = current.next\n    return total\n\n\ndef index_of(head, value):\n    position = 0\n    current = head\n    while current is not None:\n        if current.value == value:\n            return position\n        position += 1\n        current = current.next\n    return -1\n\n\ndef add_at_end(head, value):\n    new = Node(value)\n    if head is None:\n        return new\n    current = head\n    while current.next is not None:\n        current = current.next\n    current.next = new\n    return head\n\n\ndef second_to_last(head):\n    if head is None or head.next is None:\n        return None\n    current = head\n    while current.next.next is not None:\n        current = current.next\n    return current.value\n\n\n# Demo chain: 7 -> 3 -> 9\na = Node(7); b = Node(3); c = Node(9)\na.next = b; b.next = c\nprint(second_value(a))        # 3\nprint(to_list(a))             # [7, 3, 9]\nprint(count(a, 3))            # 1\nprint(index_of(a, 9))         # 2\nprint(index_of(a, 5))         # -1\nprint(second_to_last(a))      # 3\nadd_at_end(a, 5)\nprint(to_list(a))             # [7, 3, 9, 5]</pre>\n\n<h3>三、按代码逐行讲解</h3>\n<p>① <code>second_value</code> 的全部难点在边界：链只有 0 个或 1 个节点时没有「第二个」，先返回 <code>None</code>，剩下才安全地读 <code>head.next.value</code>。</p>\n<p>② <code>to_list</code>、<code>count</code>、<code>index_of</code> 是同一个遍历模板的三种填充：</p>\n<ul>\n<li><code>to_list</code> 的中间是 <code>result.append(current.value)</code>，结果在循环外返回；</li>\n<li><code>count</code> 的中间是条件成立才 <code>total += 1</code>；</li>\n<li><code>index_of</code> 的中间是命中就 <code>return position</code>——它在循环里返回，所以不会多走；走完没命中才返回 <code>-1</code>。</li>\n</ul>\n<p>③ <code>add_at_end</code> 先造节点，再判空链：空链没有尾巴可接，只能把新节点当新 <code>head</code> 返回。非空时用「停在最后一个节点」的循环，把 <code>current.next</code> 指向新节点，最后返回原 <code>head</code>（头没变）。</p>\n<p>④ <code>second_to_last</code> 用两步判断 <code>current.next.next is not None</code>：只要再走两步还有节点，就说明 <code>current</code> 还没到倒数第二，继续前进；循环停下时 <code>current</code> 正好是倒数第二个。空链和单节点先返回 <code>None</code>。</p>\n\n<h3>四、代价与边界</h3>\n<table class=\"tbl\"><thead><tr><th>函数</th><th>遍历次数</th><th>额外空间</th><th>边界要点</th></tr></thead><tbody><tr><td>second_value</td><td>0 次</td><td><code>O(1)</code></td><td>空链 / 单节点返回 None</td></tr><tr><td>to_list</td><td>1 次</td><td><code>O(n)</code> 结果</td><td>空链返回 []</td></tr><tr><td>count</td><td>1 次</td><td><code>O(1)</code></td><td>没出现返回 0</td></tr><tr><td>index_of</td><td>最多 1 次</td><td><code>O(1)</code></td><td>找不到返回 -1</td></tr><tr><td>add_at_end</td><td>1 次</td><td><code>O(1)</code></td><td>空链返回新 head</td></tr><tr><td>second_to_last</td><td>最多 1 次</td><td><code>O(1)</code></td><td>空链 / 单节点返回 None</td></tr></tbody></table>\n<p>额外空间：六个函数里只有 <code>to_list</code> 需要 $O(n)$ 的结果列表，其余都是 $O(1)$ 的几个变量。<code>add_at_end</code> 是唯一会修改链结构的函数——空链时返回新 <code>head</code>，调用方必须用返回值覆盖原来的变量。</p>\n\n<h3>五、易错点</h3>\n<div class=\"warn\"><ol>\n<li><code>index_of</code> 把 <code>position += 1</code> 写在 <code>if</code> 里面：命中时位置少 1，正确的是每轮都加。</li>\n<li><code>add_at_end</code> 空链分支返回 <code>None</code>：新节点丢了，链永远是空的。</li>\n<li><code>second_to_last</code> 忘判单节点：<code>head.next.next</code> 直接抛 <code>AttributeError</code>。</li>\n<li>以为函数改了 <code>head</code> 外面就跟着变：Python 里给形参重新赋值不影响调用方，结构修改才生效；而空链插入必须靠返回值。</li>\n</ol></div>",
   "selfcheck": [
    "second_value 为什么必须先判 head.next is None？",
    "index_of 的 position += 1 应该放在 if 里面还是外面？",
    "add_at_end 在空链时为什么必须返回新节点？",
    "second_to_last 的循环条件为什么写 current.next.next is not None？",
    "六个函数里哪个需要 O(n) 额外空间？"
   ],
   "answers": [
    "只有 1 个节点时没有第二个值，head.next.value 会在 None 上取属性，抛 AttributeError。",
    "外面：每走过一个节点位置加一；写进 if 里会导致命中时位置少一。",
    "空链没有尾节点可接，新节点就是整条新链；不返回它，调用方拿不到链，节点立刻被回收。",
    "它表示「再走两步还有节点」，循环停下时 current 正好停在倒数第二个节点上；用 current.next 停会停在最后一个，找不到倒数第二。",
    "to_list：它要新建长度 n 的结果列表；其余函数只用几个临时变量。"
   ]
  }
 ]
};
