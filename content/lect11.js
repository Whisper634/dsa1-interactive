window.HS.lect11 = {
 "id": "lect11",
 "title": "第十一章 递归：调用栈",
 "sections": [
  {
   "id": "11.1",
   "num": "11.1",
   "title": "递归长什么样：countdown 与 factorial",
   "oneLine": "base case 直接回答，recursive case 把问题变小后调用自己。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>L15 的第一个目标是让函数<b>调用自己</b>，并且能停下来。countdown 负责倒计时，factorial 负责连乘；两个函数形状不同，但骨架一样：先问「最小的情况是什么」，再问「怎么把问题变小」。</p><div class=\"box\">递归的两个零件：<b>base case</b>（最小输入直接回答）＋ <b>recursive case</b>（把问题变小后调用自己）。</div><p>这节课只要求能写出这两个函数并解释每一行；调用栈的细节放到 11.2，代价放到 11.3 和 11.4。</p><h3>二、完整代码</h3><pre class=\"code\">def countdown(n: int) -&gt; None:\n    if n == 0:\n        print(\"Go!\")\n        return\n    print(n)\n    countdown(n - 1)\n\n\ndef factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)</pre><h3>三、按代码逐行讲解</h3><table class=\"tbl\"><thead><tr><th>代码</th><th>在做什么</th></tr></thead><tbody><tr><td>if n == 0:</td><td>最小的情况：倒计时到 0，不再打印数字</td></tr><tr><td>print(\"Go!\"); return</td><td>直接给出结果并结束这一层，不再往下调用</td></tr><tr><td>print(n)</td><td>先打印这一层的 n</td></tr><tr><td>countdown(n - 1)</td><td>把 n-1 交给下一层，问题确实变小</td></tr><tr><td>if n <= 1: return 1</td><td>0! 和 1! 都按 1 处理，同时挡住 n=0</td></tr><tr><td>return n * factorial(n - 1)</td><td>等下一层返回后，再乘这一层的 n</td></tr></tbody></table><p>countdown(3) 的执行顺序：打印 3 → 调用 countdown(2) → 打印 2 → countdown(1) → 打印 1 → countdown(0) → 打印 Go!。factorial(3)：3 * factorial(2) → 2 * factorial(1) → 1，回来后依次乘出 6。</p><h3>四、代价与边界</h3><table class=\"tbl\"><thead><tr><th>函数</th><th>时间</th><th>额外空间</th></tr></thead><tbody><tr><td>countdown(n)</td><td>O(n)：打印 n+1 行</td><td>O(n)：最深处 n+1 帧</td></tr><tr><td>factorial(n)</td><td>O(n)：n 次乘法</td><td>O(n)：n 帧</td></tr></tbody></table><p>边界：countdown 的 n 按题意是非负整数；factorial 的 n 是 0 或正整数。负数不在测试范围，写不写保护都不影响判题，但要知道 n-1 会越走越负、到不了 1。</p><h3>五、易错点</h3><ul><li>base case 写成 <code>n == 1</code>，factorial(0) 会一路减到负数。</li><li>递归调用单独一行、不 return，函数返回 None。</li><li>countdown 的 print 写在递归调用之后，顺序会反过来。</li><li>把「问题变小」写成 n（不传 n-1），永远到不了 base case。</li></ul><hr>",
   "selfcheck": [
    "countdown 的 base case 是哪一行？它做了什么？",
    "factorial 的 base case 为什么写 n <= 1？",
    "recursive case 里真正让问题变小的是哪个参数？",
    "把 return n * factorial(n - 1) 换成单独一行调用，会返回什么？",
    "countdown(4) 一共打印几行？"
   ],
   "answers": [
    "if n == 0: 打印 Go! 并 return；不打印数字、不再调用。",
    "因为 0! 也等于 1；写 n <= 1 能同时覆盖 0 和 1，否则 factorial(0) 会调用 factorial(-1) 停不下来。",
    "countdown 是 n - 1，factorial 是 n - 1；下一层拿到的输入必须比这一层小。",
    "None：递归调用执行了，但返回值没有被使用，函数走到末尾没有 return。",
    "5 行：4、3、2、1 和 Go!。"
   ]
  },
  {
   "id": "11.2",
   "num": "11.2",
   "title": "调用栈：一次调用一帧",
   "oneLine": "每层一个帧，LIFO：最后开始的调用最先返回。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>这一节不写新函数，只把 factorial 和 countdown <b>拆开看</b>：函数调用自己时，内存里到底发生了什么？一句话：每次调用都新建一个<b>帧</b>，所有没结束的帧摞成<b>调用栈</b>。</p><div class=\"box\">帧 = 一次调用的内存（这一层的 n、返回后回到哪一行）。栈顶的帧在运行，下面的都在等。</div><h3>二、完整代码</h3><pre class=\"code\">def factorial(n: int) -&gt; int:\n    if n &lt;= 1:\n        return 1\n    return n * factorial(n - 1)\n\n\ndef countdown(n: int) -&gt; None:\n    if n == 0:\n        print(\"Go!\")\n        return\n    print(n)\n    countdown(n - 1)</pre><h3>三、按代码逐行讲解</h3><p>factorial(4) 的调用顺序是 4 → 3 → 2 → 1；在 factorial(1) 刚进入、还没返回时，栈从上到下是：</p><table class=\"tbl\"><thead><tr><th>栈帧（上→下）</th><th>这一层的 n</th><th>状态</th></tr></thead><tbody><tr><td>factorial(1)</td><td>1</td><td>正在运行，马上 return 1</td></tr><tr><td>factorial(2)</td><td>2</td><td>等待：等 1 回来后算 2 * 1</td></tr><tr><td>factorial(3)</td><td>3</td><td>等待：等 2 回来后算 3 * 2</td></tr><tr><td>factorial(4)</td><td>4</td><td>等待：等 6 回来后算 4 * 6</td></tr></tbody></table><p>factorial(1) 返回后，factorial(2) 恢复执行、算出 2；再返回给 3，算出 6；再返回给 4，算出 24。返回顺序是 1 → 2 → 3 → 4，这就是 <b>LIFO</b>：最后被调用的帧最先返回。</p><p>每一帧有自己的 n，互不覆盖；factorial(4) 结束后它的帧就没了，局部变量也随之消失。</p><h3>四、代价与边界</h3><table class=\"tbl\"><thead><tr><th>量</th><th>值</th></tr></thead><tbody><tr><td>最大帧数</td><td>n（factorial(n)）</td></tr><tr><td>帧本身的空间</td><td>O(n)</td></tr><tr><td>时间</td><td>O(n)：每层一次乘法</td></tr><tr><td>默认深度上限</td><td>约 1000 帧</td></tr></tbody></table><p>边界：最深时栈上恰好 n 帧；n 很大时即使逻辑正确也可能 RecursionError（11.4 展开）。</p><h3>五、易错点</h3><ul><li>把「调用栈」说成「函数运行了很多次」——是很多个没结束的调用叠在一起。</li><li>以为各层的 n 共用一个变量——每一帧有自己的 n。</li><li>把返回顺序记成 4 → 3 → 2 → 1——返回是 1 → 2 → 3 → 4。</li><li>以为乘法在上行发生——乘法在下行，拿到下一层的返回值之后。</li></ul><hr>",
   "selfcheck": [
    "factorial(4) 最深时栈上有几帧？",
    "这几帧的 n 分别是多少？",
    "哪一帧最先返回？为什么？",
    "factorial 的乘法发生在哪一段？",
    "countdown(3) 最深时栈上有几帧？"
   ],
   "answers": [
    "4 帧：factorial(4)、factorial(3)、factorial(2)、factorial(1)。",
    "从上到下是 1、2、3、4，各帧的 n 互不相同。",
    "factorial(1)：最后被调用，最先到 base case，所以最先返回。",
    "下行：每层等下一层返回后，做一次 n * 返回值。",
    "4 帧：countdown(3)、countdown(2)、countdown(1)、countdown(0)。"
   ]
  },
  {
   "id": "11.3",
   "num": "11.3",
   "title": "sum_list：切片复制与 O(n²)",
   "oneLine": "空表返回 0，否则第一项 + 剩下部分；切片复制让代价变成 O(n²)。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>sum_list 把「列表求和」拆成「第一项 + 剩下部分的和」。代码只有三行，但它藏着 L15 最重要的代价陷阱：<code>numbers[1:]</code> 每次都会<b>复制</b>一份更短的列表，复制量累计起来是 O(n²)。</p><div class=\"box\">三问：最小问题是什么（空表，和为 0）？怎么变小（numbers[1:]）？怎么用更小的答案（numbers[0] + 递归结果）？</div><h3>二、完整代码</h3><pre class=\"code\">def sum_list(numbers: list[int]) -&gt; int:\n    if len(numbers) == 0:\n        return 0\n    return numbers[0] + sum_list(numbers[1:])</pre><h3>三、按代码逐行讲解</h3><table class=\"tbl\"><thead><tr><th>代码</th><th>在做什么</th></tr></thead><tbody><tr><td>if len(numbers) == 0:</td><td>最小问题：空表没有元素可加</td></tr><tr><td>return 0</td><td>空表的和是 0，直接回答</td></tr><tr><td>numbers[0]</td><td>这一层的贡献：第一项</td></tr><tr><td>sum_list(numbers[1:])</td><td>把「去掉第一项的新列表」交给下一层</td></tr><tr><td>numbers[0] + …</td><td>等下一层返回后，把这一项加上去</td></tr></tbody></table><p>sum_list([4, 7, 1]) 的帧：</p><table class=\"tbl\"><thead><tr><th>这一层</th><th>表达式</th><th>复制了几个元素</th></tr></thead><tbody><tr><td>[4,7,1]</td><td>4 + sum_list([7,1])</td><td>2（[7,1]）</td></tr><tr><td>[7,1]</td><td>7 + sum_list([1])</td><td>1（[1]）</td></tr><tr><td>[1]</td><td>1 + sum_list([])</td><td>0（[]）</td></tr><tr><td>[]</td><td>0</td><td>—</td></tr></tbody></table><p>时间：复制总量 2 + 1 + 0 = 3，n=3 时是 n(n−1)/2；一般地，sum_list 的时间是 O(n²)。空间：最深处同时有 n+1 帧，各持有一份切片，合计约 n²/2 个元素，所以额外空间也是 O(n²)。</p><h3>四、代价与边界</h3><table class=\"tbl\"><thead><tr><th>写法</th><th>时间</th><th>额外空间</th></tr></thead><tbody><tr><td>sum_list（切片）</td><td>O(n²)</td><td>O(n²)</td></tr><tr><td>循环求和</td><td>O(n)</td><td>O(1)</td></tr></tbody></table><p>边界：空表返回 0；单元素返回它自己 + 0。numbers[1:] 不修改原列表，原列表在调用者的帧里保持不变。</p><h3>五、易错点</h3><ul><li>以为 numbers[1:] 是「视图」，不花时间——它复制元素，长度 k 就花 O(k)。</li><li>把 base case 写成「表长为 1」——空表会漏掉。</li><li>把递归写成 sum_list(numbers)（不切片）——永远到不了空表，RecursionError。</li><li>说「递归求和比循环快」——递归只是写法不同，切片版反而慢。</li></ul><hr>",
   "selfcheck": [
    "sum_list 的 base case 与返回值是什么？",
    "sum_list([4, 7, 1]) 的递归调用链是什么？",
    "numbers[1:] 的代价与长度有什么关系？",
    "sum_list 的时间复杂度为什么是 O(n²)？",
    "sum_list 的额外空间复杂度是多少？为什么？"
   ],
   "answers": [
    "空表返回 0（len(numbers) == 0）。",
    "sum_list([4,7,1]) → 4 + sum_list([7,1]) → 7 + sum_list([1]) → 1 + sum_list([]) → 0。",
    "切片长度 k 就复制 k 个元素，代价 O(k)。",
    "各层复制 n−1、n−2、…、0 个元素，总和 n(n−1)/2，所以 O(n²)。",
    "O(n²)：等待中的帧各自持有一份切片，最深处合计约 n²/2 个元素。"
   ]
  },
  {
   "id": "11.4",
   "num": "11.4",
   "title": "两条死路与递归的代价",
   "oneLine": "无 base 或不缩小都会 RecursionError；深度 n 的空间是 O(n)。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>这一节看递归的两种坏法，以及「正确但很深」的代价。countdown_forever 没有 base case，sum_stuck 有 base 但调用时又传回原列表；两个都会让调用层数无限增长，直到 Python 抛 RecursionError。</p><div class=\"box\">两种坏法：① 没有 base case；② 递归调用没有把问题变小。递归深度有上限（默认约 1000 帧），超过就 RecursionError。</div><h3>二、完整代码</h3><pre class=\"code\">def countdown_forever(n: int) -&gt; None:\n    print(n)\n    countdown_forever(n - 1)\n\n\ndef sum_stuck(numbers: list[int]) -&gt; int:\n    if len(numbers) == 0:\n        return 0\n    return numbers[0] + sum_stuck(numbers)\n\n\ndef factorial_loop(n: int) -&gt; int:\n    result = 1\n    for k in range(2, n + 1):\n        result = result * k\n    return result</pre><h3>三、按代码逐行讲解</h3><table class=\"tbl\"><thead><tr><th>函数</th><th>问题出在哪</th><th>结果</th></tr></thead><tbody><tr><td>countdown_forever</td><td>没有 base case，n 一路减到负无穷</td><td>约 1000 层后 RecursionError</td></tr><tr><td>sum_stuck</td><td>递归调用又传 numbers，参数没变小</td><td>同样 RecursionError</td></tr><tr><td>factorial_loop</td><td>不是递归；一个 result 变量循环乘</td><td>返回 n!，空间 O(1)</td></tr></tbody></table><p>递归的额外空间至少是深度：深度 n 时最深处有 n 帧，即使函数不建列表也要 O(n)。factorial(n) 与 factorial_loop(n) 时间都是 O(n)，但前者多 O(n) 空间和调用开销。</p><p>什么时候用递归：问题天然分成同类子问题（树、分治、回溯）。线性表能用循环就别用递归。</p><h3>四、代价与边界</h3><table class=\"tbl\"><thead><tr><th>写法</th><th>时间</th><th>额外空间</th><th>风险</th></tr></thead><tbody><tr><td>factorial(n)</td><td>O(n)</td><td>O(n)</td><td>n 很大时 RecursionError</td></tr><tr><td>factorial_loop(n)</td><td>O(n)</td><td>O(1)</td><td>无深度风险</td></tr><tr><td>countdown_forever</td><td>无限</td><td>无限（直到上限）</td><td>必然 RecursionError</td></tr></tbody></table><p>边界：Python 默认递归上限约 1000 帧（sys.getrecursionlimit()）；factorial(1500) 需要 1500 帧，所以逻辑正确也会报错。</p><h3>五、易错点</h3><ul><li>以为「有 return」就有 base case——return 本身不停止递归。</li><li>以为递归没变小也能靠 base case 兜底——参数不变就永远到不了 base。</li><li>把 RecursionError 当成语法错误——它是运行时的深度保护。</li><li>用递归写线性表求和，还认为它比循环快。</li></ul><hr>",
   "selfcheck": [
    "递归的两种典型错误是什么？",
    "Python 默认递归深度大约多少？超过会抛什么异常？",
    "factorial(1500) 为什么逻辑对也会失败？",
    "深度 n 的递归，帧本身占多少额外空间？",
    "同样算 n!，递归版与循环版的代价差别是什么？"
   ],
   "answers": [
    "没有 base case；递归调用没有让问题变小。",
    "约 1000 帧；超过抛 RecursionError: maximum recursion depth exceeded。",
    "需要 1500 帧，超过默认上限约 1000。",
    "O(n)：最深处 n 帧同时存在。",
    "时间都是 O(n)；递归多 O(n) 空间和调用开销，循环是 O(1) 空间。"
   ]
  }
 ]
};
