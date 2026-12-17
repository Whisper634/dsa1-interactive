window.HS.lect13 = {
 "id": "lect13",
 "title": "第十三章 滑动窗口（L18）",
 "sections": [
  {
   "id": "13.1",
   "num": "13.1",
   "title": "窗口的形状：长度、个数与两种窗口",
   "oneLine": "窗口是连续的一段，长度 right−left+1；n 项有 n−k+1 个 k-窗口。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>窗口就是数组或字符串里连续的一段，用两个下标 <code>left</code> 和 <code>right</code> 夹住它，两端都算在窗口里。这一节先不写快算法，先把「窗口有多长、有多少个、怎么分辨固定和可变」算清楚。</p><div class=\"box\">长度 = <code>right - left + 1</code>；n 项里长度为 k 的窗口有 <code>n - k + 1</code> 个；相邻两个 k-窗口共享 k − 1 项。</div><p>两种窗口：题目说「every k」「k 个相邻」→ <b>固定窗口</b>；题目说「longest run that…」而没给长度 → <b>可变窗口</b>。固定窗口每个元素只进出一次；可变窗口要看条件缩。</p><h3>二、完整代码</h3><p>先用最直白的写法：把每个窗口的和重新算一遍。</p><pre class=\"code\">def max_window_sum_slow(numbers, k):\n    best = 0\n    for left in range(len(numbers) - k + 1):\n        total = 0\n        for right in range(left, left + k):\n            total = total + numbers[right]\n        best = max(best, total)\n    return best</pre><h3>三、按代码逐行讲解</h3><table class=\"tbl\"><thead><tr><th>代码</th><th>在做什么</th></tr></thead><tbody><tr><td>range(len(numbers) - k + 1)</td><td>窗口的起点：最后一个窗口刚好贴住列表末尾，共 n−k+1 个</td></tr><tr><td>total = 0</td><td>每个新窗口重新开始算和</td></tr><tr><td>for right in range(left, left + k)</td><td>把窗口里的 k 个位置都走一遍</td></tr><tr><td>total = total + numbers[right]</td><td>累加窗口内的元素</td></tr><tr><td>best = max(best, total)</td><td>留下最大的窗口和</td></tr></tbody></table><p>以 <code>[4, 2, 7, 1, 8, 3]</code>、<code>k = 3</code> 为例：窗口是 [4,2,7]、[2,7,1]、[7,1,8]、[1,8,3]，和是 13、10、16、12。</p><h3>四、复杂度与边界</h3><table class=\"tbl\"><thead><tr><th>量</th><th>值</th></tr></thead><tbody><tr><td>时间</td><td>O(n × k)：n−k+1 个窗口，每个重新加 k 项</td></tr><tr><td>额外空间</td><td>O(1)</td></tr><tr><td>边界</td><td>n &lt; k 时循环一次都不进，返回 0</td></tr><tr><td>窗口个数</td><td>n − k + 1（k ≤ n 时）</td></tr></tbody></table><p>这个 O(n×k) 的版本不考；它只是用来对比「逐窗重算」和下一节的「滑动」。每滑一格，窗口和只差进出的两个数。</p><h3>五、易错点</h3><ul><li>长度写成 right − left：少算一个，窗口长度是两端都算的。</li><li>固定窗口和可变窗口混淆：给出 k 的是固定，找最长的是可变。</li><li>窗口个数写成 n − k：少算一个。</li><li>n &lt; k 时认为会报错：range 为空，结果返回 0。</li><li>相邻窗口独立：它们共享 k−1 项，不需要重算。</li></ul>",
   "selfcheck": [
    "窗口 left=3、right=6，长度是多少？",
    "n=7、k=3，有几个 k-窗口？",
    "「找出和不超过 10 的最长连续段」是固定还是可变窗口？",
    "逐窗重算的总时间是多少？",
    "max_window_sum_slow([4, 2], 3) 返回什么？"
   ],
   "answers": [
    "6 − 3 + 1 = 4。",
    "7 − 3 + 1 = 5 个。",
    "可变窗口：题目没给长度。",
    "O(n × k)。",
    "0（n<k，循环不进入）。"
   ]
  },
  {
   "id": "13.2",
   "num": "13.2",
   "title": "固定窗口：一进一出（max_window_sum）",
   "oneLine": "right 进一个，超长就 left 出一个，用 if 收回到 k，只记满窗。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>固定长度的窗口，每往右移一格，只有「新进来的那个数」和「被挤出去的那个数」变了。滑动窗口把这件事实写进 total：进一个、出一个，不再把窗口里 k 个元素重新加一遍。</p><div class=\"box\">right 每轮进一个数；窗口长度超过 k 就减掉最左边的数并 left += 1；长度正好 k 时更新 best。</div><p>为什么用 if 而不是 while？每轮 right 只让窗口长 1，所以超长最多 1 项，收一次就够了。</p><h3>二、完整代码</h3><pre class=\"code\">def max_window_sum(numbers, k):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        if right - left + 1 &gt; k:\n            total = total - numbers[left]\n            left = left + 1\n        if right - left + 1 == k:\n            best = max(best, total)\n    return best</pre><h3>三、按代码逐行讲解</h3><table class=\"tbl\"><thead><tr><th>代码</th><th>在做什么</th></tr></thead><tbody><tr><td>total = total + numbers[right]</td><td>新元素从右侧进窗</td></tr><tr><td>if right - left + 1 &gt; k:</td><td>长度超了（正好多 1）</td></tr><tr><td>total = total - numbers[left]</td><td>最左元素出窗，和减去它</td></tr><tr><td>left = left + 1</td><td>窗口左边界右移</td></tr><tr><td>if right - left + 1 == k:</td><td>只有满窗才记</td></tr><tr><td>best = max(best, total)</td><td>留下最大的满窗和</td></tr></tbody></table><p>以 <code>[4, 2, 7, 1, 8, 3]</code>、k = 3 走一遍：right=0、1 时长度 1、2，不记；right=2 长度 3，记 13；right=3 长度 4，减 4、left=1，记 16；right=4 减 2、left=2，记 16；right=5 减 7、left=3，记 12。best = 16。</p><h3>四、复杂度与边界</h3><table class=\"tbl\"><thead><tr><th>量</th><th>值</th></tr></thead><tbody><tr><td>时间</td><td>O(n)：每个元素进窗一次、出窗至多一次</td></tr><tr><td>额外空间</td><td>O(1)：left、total、best 三个变量</td></tr><tr><td>n &lt; k</td><td>满窗条件从不成立，best 保持 0</td></tr><tr><td>全负数</td><td>best 初始 0 可能留下 0，需要改成第一个满窗的值</td></tr></tbody></table><p>边界：k ≤ 0 的输入不在题目范围；n &lt; k 返回 0 与「没有满窗」一致。</p><h3>五、易错点</h3><ul><li>固定窗口用 while 也能跑，但每轮多一次无用的判断；用 if 即可。</li><li>忘了 <code>if right-left+1 == k</code> 的守卫，窗口还短时也记，best 会错。</li><li>顺序写反：必须先加 right，再判断并减 left。</li><li>best 初始 0 在负数列表上不成立。</li><li>k 大于列表长度时它会返回 0，不是报错。</li></ul>",
   "selfcheck": [
    "max_window_sum([4, 2, 7, 1, 8, 3], 3) 返回多少？",
    "max_window_sum([4, 2], 3) 返回多少？",
    "为什么固定窗口用 if 而不是 while？",
    "best 初始为 0 什么时候会错？",
    "if right - left + 1 == k 这行做了什么？"
   ],
   "answers": [
    "16。",
    "0（没有满窗）。",
    "每轮只进一个，超长最多一项。",
    "数组里有负数时，最大和可能是负数。",
    "只有窗口长度正好是 k 才更新 best。"
   ]
  },
  {
   "id": "13.3",
   "num": "13.3",
   "title": "可变窗口：while 收缩（longest_under 与 longest_no_repeat）",
   "oneLine": "新元素接进来，while 让窗口回到合法，收缩完再量长度。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>可变窗口不知道长度：题目说「最长的一串，满足某个条件」。做法是先用 right 把新元素接进来，然后 while 让窗口回到合法状态；每次收缩完，当前窗口是满足条件的最长候选，再更新 best。</p><div class=\"box\">最长且和不超过 limit：<code>while total &gt; limit: total -= numbers[left]; left += 1</code>。<br>最长且不重复：<code>while text[right] in seen: seen.remove(text[left]); left += 1</code>，然后 <code>seen.add(text[right])</code>。</div><h3>二、完整代码</h3><pre class=\"code\">def longest_under(numbers, limit):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        while total &gt; limit:\n            total = total - numbers[left]\n            left = left + 1\n        best = max(best, right - left + 1)\n    return best\n\n\ndef longest_no_repeat(text):\n    left = 0\n    best = 0\n    seen = set()\n    for right in range(len(text)):\n        while text[right] in seen:\n            seen.remove(text[left])\n            left = left + 1\n        seen.add(text[right])\n        best = max(best, right - left + 1)\n    return best</pre><h3>三、按代码逐行讲解</h3><table class=\"tbl\"><thead><tr><th>代码</th><th>在做什么</th></tr></thead><tbody><tr><td>while total &gt; limit:</td><td>和超限，窗口不合法，至少去掉一个左端元素</td></tr><tr><td>total = total - numbers[left]</td><td>左端元素出窗，和减去它</td></tr><tr><td>left = left + 1</td><td>左边界右移；可能连续移好几次</td></tr><tr><td>best = max(best, right - left + 1)</td><td>收缩结束后量当前合法窗口的长度</td></tr><tr><td>while text[right] in seen:</td><td>新字母已经在当前窗口里</td></tr><tr><td>seen.remove(text[left])</td><td>从左端逐个去掉字符</td></tr><tr><td>seen.add(text[right])</td><td>窗口合法后，新字母进窗</td></tr></tbody></table><p>longest_under([2,1,3,1,1,4], 5) 的关键步：right=2 时 total=6&gt;5，减 2 得 4，left=1；right=4 时 total=6&gt;5，减 1 得 5，left=2；right=5 时 total=9&gt;5，先减 3（left=3）仍 6&gt;5，再减 1（left=4）得 5。最长窗口长度 3。</p><p>longest_no_repeat(\"abcba\")：到 right=3 时 b 已在 seen，先移除 a（left=1），再移除 b（left=2），seen={c}，然后加 b。</p><h3>四、复杂度与边界</h3><table class=\"tbl\"><thead><tr><th>量</th><th>值</th></tr></thead><tbody><tr><td>时间</td><td>O(n)：right 走 n 次，left 最多走 n 次，每次移动都是常数操作</td></tr><tr><td>longest_under 空间</td><td>O(1)</td></tr><tr><td>longest_no_repeat 空间</td><td>O(n)：seen 最多存 n 个不同字符</td></tr><tr><td>空串 / 空表</td><td>返回 0</td></tr><tr><td>单元素超 limit</td><td>while 会去掉它，窗口变空，长度 0；best 仍记之前最大值</td></tr></tbody></table><h3>五、易错点</h3><ul><li>用 if 代替 while：新元素可能让 left 需要连续移动多次。</li><li>先记 best 再收缩：合法窗口还没形成就记了长度。</li><li>set 只加不减，seen 和窗口内容对不上。</li><li>最长无重复里先 add 再判重，或者忘了在出窗时 remove。</li><li>total 法默认元素非负：负数下移出元素可能让 total 变大，窗口条件不再单调。</li></ul>",
   "selfcheck": [
    "longest_under([2, 1, 3, 1, 1, 4], 5) 返回多少？",
    "longest_no_repeat('abcba') 返回多少？",
    "为什么用 while 而不是 if 收缩？",
    "longest_no_repeat 的 seen 必须满足什么？",
    "为什么先收缩再更新 best？"
   ],
   "answers": [
    "3。",
    "3。",
    "新元素可能让 left 需要移动多次。",
    "内容和当前窗口里的字符完全一致（进 add、出 remove）。",
    "收缩前窗口可能不合法，收缩后才是候选窗口。"
   ]
  },
  {
   "id": "13.4",
   "num": "13.4",
   "title": "为什么是 O(n)：数清 move 次数",
   "oneLine": "right 走 n 次，left 最多走 n 次，合计最多 2n 次移动，所以是 O(n)。",
   "body": "<h3>一、本节代码解决什么问题</h3><p>滑动窗口看起来有一个 for 和一个 while 嵌套，却仍然声称 O(n)。这一节把「为什么」数出来：每个元素只进窗一次、至多出窗一次，left 永远不会往回退。</p><div class=\"box\">right 前进最多 n 次；left 前进最多 n 次；两者合计最多 2n 次移动，所以总时间 O(n)。</div><h3>二、完整代码</h3><pre class=\"code\">def longest_under(numbers, limit):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        while total &gt; limit:\n            total = total - numbers[left]\n            left = left + 1\n        best = max(best, right - left + 1)\n    return best</pre><h3>三、按代码逐行讲解</h3><table class=\"tbl\"><thead><tr><th>代码</th><th>在做什么</th></tr></thead><tbody><tr><td>for right in range(len(numbers)):</td><td>right 从 0 走到 n−1，共 n 次</td></tr><tr><td>while total &gt; limit:</td><td>这个 while 每个元素最多让 left 前进一步，总共最多 n 步</td></tr><tr><td>left = left + 1</td><td>只增不减，left 不会回头</td></tr><tr><td>best = max(best, right - left + 1)</td><td>每轮一次常数操作</td></tr></tbody></table><p>数移动次数：外层 right 从 0 走到 n−1，共 n 次；内层每次执行 left += 1，而 left 从小走到大、绝不回头，最多走 n 次（极端时 left 会走到 right+1）。所以 while 的循环体总共最多执行 n 次，不是每个 right 都执行 n 次。</p><h3>四、复杂度与边界</h3><table class=\"tbl\"><thead><tr><th>写法</th><th>时间 / 空间</th></tr></thead><tbody><tr><td>逐窗重算</td><td>O(n × k) / O(1)</td></tr><tr><td>固定窗口</td><td>O(n) / O(1)</td></tr><tr><td>最长且和≤limit</td><td>O(n) / O(1)</td></tr><tr><td>最长不重复</td><td>平均 O(n) / O(n)</td></tr><tr><td>left 回退</td><td>每轮 left=0 时元素会重复进出，退化成 O(n²)</td></tr></tbody></table><h3>五、易错点</h3><ul><li>看到嵌套 while 就判 O(n²)：要数每个元素总共进出几次。</li><li>以为 set 操作是 O(窗口大小)：平均 O(1)，只看那一项。</li><li>把「窗口长度」当成 left 或 right：长度是 right−left+1。</li><li>左移后忘了更新 total / seen，导致下一次判断用旧状态。</li><li>为了「重置窗口」把 left 设回 0：指针不再单调，复杂度立刻变差。</li></ul>",
   "selfcheck": [
    "right 最多前进多少次？",
    "left 最多前进多少次？",
    "为什么嵌套 while 仍是 O(n)？",
    "longest_no_repeat 的额外空间是多少？",
    "把 left=0 放在循环里会发生什么？"
   ],
   "answers": [
    "n 次。",
    "n 次（极端到 right+1）。",
    "每个元素只进窗一次、出窗至多一次，while 总执行 ≤ n 次。",
    "O(n)（seen 最多 n 个不同字符）。",
    "指针回退，元素重复进出，退化成 O(n²)。"
   ]
  }
 ]
};
