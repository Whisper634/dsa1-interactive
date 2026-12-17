window.HS.lect12 = {
 "id": "lect12",
 "title": "第十二章 递归进阶：结构与记忆化",
 "sections": [
  {
   "id": "12.1",
   "num": "12.1",
   "title": "链的递归形状：length 与 total",
   "oneLine": "链 = 一个节点 + 一条更小的链；空链返回 0，否则 1 + f(head.next)。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>L13 用 while 循环数节点、求和；这一节换一种写法：把链的定义直译成递归。链是「一个节点 + 一条更小的链」，所以 length 是「1 + 更小的链的长度」，total 是「这个节点的值 + 更小链的总和」。</p><div class=\"box\">递归模板：<code>if head is None: return 0</code>；否则 <code>1 + length(head.next)</code> 或 <code>head.value + total(head.next)</code>。</div><p>链表没有 prev，递归也只能沿 <code>head.next</code> 前进；区别只是循环把「剩下的链」存在 current 里，递归把它交给下一帧。</p><h3>二、完整代码</h3><pre class=\"code\">def length(head):\n    if head is None:\n        return 0\n    return 1 + length(head.next)\n\n\ndef total(head):\n    if head is None:\n        return 0\n    return head.value + total(head.next)</pre><h3>三、按代码逐行讲解</h3><table class=\"tbl\"><thead><tr><th>代码</th><th>在做什么</th></tr></thead><tbody><tr><td>if head is None:</td><td>最小情况：空链没有任何节点</td></tr><tr><td>return 0</td><td>空链长度 0、总和 0</td></tr><tr><td>1 + length(head.next)</td><td>这一层算 1，剩下的交给下一层</td></tr><tr><td>head.value + total(head.next)</td><td>这一层加上自己的值，剩下的交给下一层</td></tr></tbody></table><p>length(3 → 7 → 1) 的帧：length(3) → length(7) → length(1) → length(None)。最深 4 帧；None 返回 0 后，1、2、3 依次返回。</p><h3>四、代价与边界</h3><table class=\"tbl\"><thead><tr><th>量</th><th>值</th></tr></thead><tbody><tr><td>时间</td><td>O(n)：每个节点访问一次</td></tr><tr><td>额外空间</td><td>O(n)：n+1 帧</td></tr><tr><td>循环版空间</td><td>O(1)：一个 current</td></tr><tr><td>风险</td><td>节点数超过约 1000 时 RecursionError</td></tr></tbody></table><p>边界：空链返回 0；单节点返回 1（或 head.value）。base case 必须在访问 head.value / head.next 之前，否则最后一帧站在 None 上。</p><h3>五、易错点</h3><ul><li>把 base case 写成 head.next is None：空链会漏，且最后一帧仍会访问 None.value。</li><li>忘了写 base，报 AttributeError（None 没有 value），不是 RecursionError。</li><li>递归传 head 而不是 head.next：参数没变小，撞深度上限。</li><li>以为递归版比循环快：时间一样，递归多 O(n) 帧。</li></ul><hr>",
   "selfcheck": [
    "length 的 base case 为什么必须是 head is None？",
    "length(3→7→1) 的调用链是什么？",
    "length 最深时栈上有几帧？",
    "total 忘了 base 会报什么异常？",
    "5,000 个节点的链用 length 递归会怎样？"
   ],
   "answers": [
    "空链才是最小情况；用 head.next is None 会漏掉空链，且最后一帧仍访问 None.value。",
    "length(3→7→1) → 1+length(7→1) → 1+length(1) → 1+length(None) → 0。",
    "4 帧：length(3)、length(7)、length(1)、length(None)。",
    "AttributeError：None 没有 value 属性。",
    "RecursionError：需要 5,001 帧，超过默认约 1000 帧；长链用循环。"
   ]
  },
  {
   "id": "12.2",
   "num": "12.2",
   "title": "逆序打印：递归在前，动作在后",
   "oneLine": "先递归到最后一个节点再打印，就得到逆序；交换两行得到正序。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>链只能从头往后走；想倒着打印，用循环得先把节点存进列表再倒着遍历。递归不用：把「处理剩下的」放在「打印自己」前面，栈会替你倒序。</p><div class=\"box\">逆序 = 递归在前、动作在后；正序 = 动作在前、递归在后。两行顺序决定输出方向。</div><h3>二、完整代码</h3><pre class=\"code\">def print_backwards(head):\n    if head is None:\n        return\n    print_backwards(head.next)\n    print(head.value)\n\n\ndef print_forwards(head):\n    if head is None:\n        return\n    print(head.value)\n    print_forwards(head.next)</pre><h3>三、按代码逐行讲解</h3><table class=\"tbl\"><thead><tr><th>代码</th><th>在做什么</th></tr></thead><tbody><tr><td>if head is None: return</td><td>base：空链不打印</td></tr><tr><td>print_backwards(head.next)</td><td>先把更小的链交给下一层，当前帧挂起</td></tr><tr><td>print(head.value)</td><td>等下一层全部返回后，才打印这一层的值</td></tr><tr><td>print_forwards 里 print 在前</td><td>当前节点立刻输出，得到正序</td></tr></tbody></table><p>print_backwards(3 → 7 → 1)：帧 3 挂起 → 帧 7 挂起 → 帧 1 挂起 → None 返回 → 1 打印 → 7 打印 → 3 打印。输出 1、7、3。</p><h3>四、代价与边界</h3><table class=\"tbl\"><thead><tr><th>量</th><th>值</th></tr></thead><tbody><tr><td>时间</td><td>O(n)：每个节点打印一次</td></tr><tr><td>额外空间</td><td>O(n)：n+1 帧</td></tr><tr><td>顺序</td><td>由 print 与递归的先后决定</td></tr></tbody></table><p>边界：空链什么都不打印；单节点打印一次。print 写在递归调用之后时，必须等递归返回，所以输出顺序反过来。</p><h3>五、易错点</h3><ul><li>把 print 写在递归前，却以为输出是逆序。</li><li>把递归调用写成 print_backwards(head)（不前进），永远到不了 None。</li><li>在递归调用前加 return（如 return print_backwards(head.next)），后面的 print 永远不执行。</li><li>以为需要额外的列表/栈：栈就是调用栈本身。</li></ul><hr>",
   "selfcheck": [
    "print_backwards(3→7→1) 输出什么？",
    "为什么输出是逆序？",
    "想正序打印，print 应放在哪？",
    "两行对调后输出什么？",
    "逆序打印借用了哪个数据结构？"
   ],
   "answers": [
    "1、7、3（每行一个）。",
    "print 在递归调用之后，当前帧要等下一层全部返回；栈顶（最后一个节点）先返回先打印。",
    "放在递归调用之前：print(head.value) 后再 print_forwards(head.next)。",
    "3、7、1，变成正序。",
    "调用栈：压入 3、7、1，弹出 1、7、3，LIFO。"
   ]
  },
  {
   "id": "12.3",
   "num": "12.3",
   "title": "递归二分：把 low/high 变成参数",
   "oneLine": "区间空返回 −1，命中返回 mid；两个递归调用都要 return。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>L07 的循环二分用 low/high 更新区间；把区间变成参数，每一轮就是一次递归调用。两个停止条件：找到（返回 mid）或区间空（low > high，返回 −1）。</p><div class=\"box\">递归二分的两个 base：<code>low &gt; high</code> → −1；<code>numbers[mid] == target</code> → mid。递归调用必须带 <code>return</code>。</div><h3>二、完整代码</h3><pre class=\"code\">def binary_search_rec(numbers, target, low, high):\n    if low &gt; high:\n        return -1\n    mid = (low + high) // 2\n    if numbers[mid] == target:\n        return mid\n    if numbers[mid] &lt; target:\n        return binary_search_rec(numbers, target, mid + 1, high)\n    return binary_search_rec(numbers, target, low, mid - 1)</pre><h3>三、按代码逐行讲解</h3><p>在 [2,5,8,12,16,23,38,45,56,67] 里找 56：</p><table class=\"tbl\"><thead><tr><th>帧</th><th>low, high</th><th>mid / numbers[mid]</th><th>动作</th></tr></thead><tbody><tr><td>1</td><td>0, 9</td><td>4 / 16</td><td>16 < 56 → 右半 5..9</td></tr><tr><td>2</td><td>5, 9</td><td>7 / 45</td><td>45 < 56 → 右半 8..9</td></tr><tr><td>3</td><td>8, 9</td><td>8 / 56</td><td>相等 → 返回 8</td></tr></tbody></table><p>找 50 时：16 小 → 45 小 → 56 大 → 区间 8..7 空，第 4 帧返回 −1。</p><h3>四、代价与边界</h3><table class=\"tbl\"><thead><tr><th>量</th><th>值</th></tr></thead><tbody><tr><td>时间</td><td>O(log n)：区间每次减半</td></tr><tr><td>额外空间</td><td>O(log n)：同时 log n 帧</td></tr><tr><td>循环版空间</td><td>O(1)</td></tr><tr><td>深度</td><td>约 ⌈log₂(n+1)⌉</td></tr></tbody></table><p>边界：空列表第一次调用就 low=0、high=−1，low > high 返回 −1；单元素最多 2 帧。</p><h3>五、易错点</h3><ul><li>递归调用前漏 return：找到的答案被丢弃，第一层返回 None。</li><li>更新区间写 mid 而不是 mid ± 1：区间不缩小，死循环/爆栈。</li><li>把 base 写成 low >= high：单元素区间会被判成空，找不到。</li><li>以为递归二分比循环快：时间一样，递归多 O(log n) 帧。</li></ul><hr>",
   "selfcheck": [
    "两个 base case 分别是什么？",
    "递归调用为什么必须写 return？",
    "找 56 的三帧区间与 mid 是什么？",
    "递归二分的深度与额外空间是多少？",
    "第一次调用 low/high 传什么？"
   ],
   "answers": [
    "low > high 返回 −1；numbers[mid] == target 返回 mid。",
    "答案要沿栈一层层传回第一层；不 return 会丢弃子调用的结果，第一层得到 None。",
    "0–9(mid4,16) → 5–9(mid7,45) → 8–9(mid8,56)。",
    "深度约 ⌈log₂(n+1)⌉，额外空间 O(log n)。",
    "low=0，high=len(numbers)-1。"
   ]
  },
  {
   "id": "12.4",
   "num": "12.4",
   "title": "fib 与记忆化：O(2ⁿ) 变 O(n)",
   "oneLine": "fib 的调用树重复计算；用同一个 dict 缓存答案，时间降到 O(n)。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>fib 的递归式有两个递归调用，展开成一棵调用树；树里同一个 fib(k) 被反复算，时间指数级。记忆化拿一个字典存答案，再遇到直接查表：用空间换时间。</p><div class=\"box\">fib(n) 约 2ⁿ 次调用；fib_memo 每个 n 只算一次 → O(n)。memo 必须是同一个 dict。</div><h3>二、完整代码</h3><pre class=\"code\">def fib(n):\n    if n &lt;= 1:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\n\ndef fib_memo(n, memo):\n    if n &lt;= 1:\n        return n\n    if n in memo:\n        return memo[n]\n    result = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)\n    memo[n] = result\n    return result</pre><h3>三、按代码逐行讲解</h3><p>fib(5) 的调用树：fib(5) → fib(4)+fib(3)；fib(4) → fib(3)+fib(2)…… 合计 15 次调用，其中 fib(2) 被算 3 次、fib(3) 被算 2 次。</p><table class=\"tbl\"><thead><tr><th>版本</th><th>fib(5) 调用次数</th><th>fib(10) 调用次数</th></tr></thead><tbody><tr><td>fib</td><td>15</td><td>177</td></tr><tr><td>fib_memo</td><td>9</td><td>19</td></tr></tbody></table><p>fib_memo 先查 <code>if n in memo</code>；没有才算，算完写 <code>memo[n] = result</code>。0 和 1 直接返回，不入表。</p><h3>四、代价与边界</h3><table class=\"tbl\"><thead><tr><th>版本</th><th>时间</th><th>额外空间</th></tr></thead><tbody><tr><td>fib</td><td>O(2ⁿ)</td><td>O(n) 帧</td></tr><tr><td>fib_memo</td><td>O(n)</td><td>O(n)：memo + 帧</td></tr></tbody></table><p>边界：n=0/1 直接返回；memo 传新的空 dict 每次都会重算，等于没记忆化。</p><h3>五、易错点</h3><ul><li>每次递归传一个新的 {}：答案不共享，复杂度仍是 O(2ⁿ)。</li><li>先写 memo[n] 再算 result（顺序反了），或忘记 return memo[n]。</li><li>把 0/1 也存进 memo 但忘了先查表，逻辑不统一。</li><li>以为记忆化改变了递归顺序：顺序不变，只是重复子问题直接返回。</li></ul><hr>",
   "selfcheck": [
    "fib(5) 一共调用多少次？",
    "fib(5) 里 fib(2) 被算几次？",
    "fib 的时间复杂度是多少？",
    "fib_memo 为什么是 O(n)？",
    "memo 参数为什么必须传同一个 dict？"
   ],
   "answers": [
    "15 次。",
    "3 次。",
    "O(2ⁿ)：调用树节点指数增长。",
    "每个 n 只真正计算一次，其余查表，总计算量 O(n)。",
    "字典传引用；每次传新的 {} 子调用写入的答案不会共享，等于没有缓存。"
   ]
  }
 ]
};
