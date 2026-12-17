window.HS.ch13 = {
 "id": "ch13",
 "title": "第十三章 滑动窗口（L18）",
 "sections": [
  {
   "id": "13.1",
   "title": "窗口的形状：长度、个数与两种窗口",
   "goal": "能算窗口长度 right−left+1 与 k-窗口个数 n−k+1，并分辨固定窗口和可变窗口。",
   "brief": "L17 复习里说：题目说 every k 就是固定窗口，说 longest run that… 就是可变窗口。这一节先把窗口的长度、个数和两种形状算清。",
   "points": [
    "窗口是数组或字符串里连续的一段，用 left、right 标记，两端都算；长度 = right − left + 1。",
    "n 个元素里长度为 k 的窗口共有 n − k + 1 个；相邻两个 k-窗口共享 k − 1 个元素。",
    "题目给出 k（「every k」「k 个相邻」）→ 固定窗口；只说「longest run that…」不给长度 → 可变窗口。",
    "逐窗重算：n−k+1 个窗口、每个加 k 项，时间 O(n × k)；滑动窗口靠共享 O(n)。",
    "固定窗口一进一出（用 if 收）；可变窗口新元素可能逼左边连续出去好几个（用 while 收）。"
   ],
   "examples": [
    {
     "q": "窗口 left=2、right=4，长度是多少？",
     "a": "4 − 2 + 1 = 3。"
    },
    {
     "q": "n=6、k=3，一共有几个窗口？",
     "a": "n − k + 1 = 6 − 3 + 1 = 4 个。"
    },
    {
     "q": "相邻两个 4 项窗口共享几项？",
     "a": "4 − 1 = 3 项：左端出去一个，右端进来一个。"
    }
   ],
   "problems": [
    {
     "id": "13.1-01",
     "level": 1,
     "type": "mcq",
     "q": "A window has left = 2 and right = 4. How many items does it hold?",
     "options": [
      "2",
      "3",
      "4",
      "5"
     ],
     "answerIndex": 1,
     "hint": "长度 = right − left + 1。",
     "sol": "<b>Why</b> positions 2, 3 and 4 are inside: 4 − 2 + 1 = 3.<br><b>Rule</b> length = right − left + 1; both ends are inside."
    },
    {
     "id": "13.1-02",
     "level": 1,
     "type": "mcq",
     "q": "A list has n = 6 items. How many windows of k = 3 consecutive items can you cut from it?",
     "options": [
      "2",
      "3",
      "4",
      "6"
     ],
     "answerIndex": 2,
     "hint": "n − k + 1。",
     "sol": "<b>Why</b> the starts are 0, 1, 2, 3: 6 − 3 + 1 = 4.<br><b>Rule</b> number of k-windows = n − k + 1."
    },
    {
     "id": "13.1-03",
     "level": 2,
     "type": "mcq",
     "q": "Two windows of k items are one position apart. How many items do they share?",
     "options": [
      "k − 1",
      "k",
      "k − 2",
      "1"
     ],
     "answerIndex": 0,
     "hint": "右滑一格，左端出去一个，右端进来一个。",
     "sol": "<b>Why</b> one item leaves at the left and one enters at the right, so k − 1 stay.<br><b>Rule</b> neighbouring windows share k − 1 items."
    },
    {
     "id": "13.1-04",
     "level": 2,
     "type": "mcq",
     "q": "What is the time cost of computing every window's sum from scratch, for n items and window size k?",
     "options": [
      "O(n × k)",
      "O(n)",
      "O(k²)",
      "O(log n)"
     ],
     "answerIndex": 0,
     "hint": "有 n−k+1 个窗口，每个重算 k 项。",
     "sol": "<b>Why</b> n−k+1 windows, each summing k items, gives (n−k+1)×k = O(n×k).<br><b>Rule</b> recomputing each window is too slow."
    },
    {
     "id": "13.1-05",
     "level": 1,
     "type": "mcq",
     "q": "Which task needs a FIXED window?",
     "options": [
      "the longest run whose total is at most 12",
      "the largest sum of k neighbours",
      "the longest run with no repeated letter",
      "the longest run with no negative number"
     ],
     "answerIndex": 1,
     "hint": "给出 k 的是固定窗口。",
     "sol": "<b>Why</b> 「k 个邻居」 fixes the length; the others search for the best run.<br><b>Rule</b> given k → fixed window."
    },
    {
     "id": "13.1-06",
     "level": 2,
     "type": "mcq",
     "q": "When a window of length k slides one place to the right, what usually happens?",
     "options": [
      "k items leave and k items enter",
      "no item changes",
      "1 item leaves and 1 item enters",
      "all k items are recomputed"
     ],
     "answerIndex": 2,
     "hint": "相邻窗口共享 k−1 项。",
     "sol": "<b>Why</b> one item leaves at the left and one enters at the right.<br><b>Rule</b> share the k − 1 common items instead of recomputing."
    },
    {
     "id": "13.1-07",
     "level": 1,
     "type": "mcq",
     "q": "A window has left = 0 and right = 0. How long is it?",
     "options": [
      "1",
      "0",
      "2",
      "it is empty"
     ],
     "answerIndex": 0,
     "hint": "两端都算。",
     "sol": "<b>Why</b> one position is in the window: 0 − 0 + 1 = 1.<br><b>Rule</b> both ends are included."
    },
    {
     "id": "13.1-08",
     "level": 2,
     "type": "mcq",
     "q": "Which question calls for a VARIABLE window?",
     "options": [
      "the biggest sum of 4 neighbours",
      "how many windows of 3 items are there?",
      "the sum of every second item",
      "the longest run whose sum is at most a limit"
     ],
     "answerIndex": 3,
     "hint": "题目没给长度、只说「最长」的。",
     "sol": "<b>Why</b> the length is decided by the condition, not given in the question.<br><b>Rule</b> no given k → variable window."
    }
   ]
  },
  {
   "id": "13.2",
   "title": "固定窗口：一进一出（max_window_sum）",
   "goal": "会写 max_window_sum，能说清 if 收窗、只记满窗、best 初始 0 各自的前提。",
   "brief": "固定长度 k 的窗口每滑一步只做两件事：右边加进来一个，左边减出去一个；用 if 收回长度，只记满窗。",
   "points": [
    "total 维护当前窗口的和；每轮 right 先把 numbers[right] 加进来。",
    "长度超过 k 时，total 减去 numbers[left]，left 加 1；每轮只多 1 项，所以用 if 就够。",
    "只有 right − left + 1 == k 时才更新 best，避免把短窗也记进去。",
    "best 初始 0 只在元素非负时对；有负数时最大和可能为负，要改用第一个满窗的值。",
    "时间 O(n)：每个元素进窗一次、出窗至多一次；额外空间 O(1)：只存 left、total、best。"
   ],
   "examples": [
    {
     "q": "max_window_sum([4,2,7,1,8,3], 3) 的四个窗口和分别是？",
     "a": "13、10、16、12；最大是 16。"
    },
    {
     "q": "right=0、1、2 时，窗口长度和目标 k=3 的关系？",
     "a": "right=0、1 时长度 1、2 还短，不记；right=2 时长度 3，第一次记入 best=13。"
    },
    {
     "q": "n=2、k=3 时为什么返回 0？",
     "a": "满窗条件从不成立，best 保持初始 0。"
    }
   ],
   "problems": [
    {
     "id": "13.2-01",
     "level": 1,
     "type": "mcq",
     "q": "<p>What does this code print?</p><pre class=\"code\">def max_window_sum(numbers, k):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        if right - left + 1 &gt; k:\n            total = total - numbers[left]\n            left = left + 1\n        if right - left + 1 == k:\n            best = max(best, total)\n    return best\n\n\nprint(max_window_sum([4, 2, 7, 1, 8, 3], 3))</pre>",
     "options": [
      "13",
      "16",
      "17",
      "18"
     ],
     "answerIndex": 1,
     "hint": "把 4 个窗口的和列出来：13、10、16、12。",
     "sol": "<b>Trace</b> windows: [4,2,7]=13, [2,7,1]=10, [7,1,8]=16, [1,8,3]=12; best = 16.<br><b>Rule</b> add right, if too long remove left, record only full windows."
    },
    {
     "id": "13.2-02",
     "level": 1,
     "type": "mcq",
     "q": "<p>What does this code print?</p><pre class=\"code\">def max_window_sum(numbers, k):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        if right - left + 1 &gt; k:\n            total = total - numbers[left]\n            left = left + 1\n        if right - left + 1 == k:\n            best = max(best, total)\n    return best\n\n\nprint(max_window_sum([4, 2], 3))</pre>",
     "options": [
      "6",
      "0",
      "4",
      "IndexError"
     ],
     "answerIndex": 1,
     "hint": "n=2 < k=3，满窗条件从不成立。",
     "sol": "<b>Why</b> the guard <code>right - left + 1 == k</code> never holds, so best stays 0.<br><b>Rule</b> no full window → return 0."
    },
    {
     "id": "13.2-03",
     "level": 2,
     "type": "mcq",
     "q": "<pre class=\"code\">def max_window_sum(numbers, k):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        if right - left + 1 &gt; k:\n            total = total - numbers[left]\n            left = left + 1\n        if right - left + 1 == k:\n            best = max(best, total)\n    return best</pre><p>Using <code>numbers = [4, 2, 7, 1, 8, 3]</code> and <code>k = 3</code>: at right = 3 (numbers[3] = 1), which item leaves the window?</p>",
     "options": [
      "2",
      "7",
      "4",
      "1"
     ],
     "answerIndex": 2,
     "hint": "窗口长度为 4 时，减掉 numbers[left]。",
     "sol": "<b>Trace</b> before right=3 the window is [4,2,7] with left=0; adding 1 makes length 4, so subtract numbers[0]=4 and left=1.<br><b>Rule</b> only one item leaves on a fixed-window slide."
    },
    {
     "id": "13.2-04",
     "level": 2,
     "type": "mcq",
     "q": "<pre class=\"code\">def max_window_sum(numbers, k):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        if right - left + 1 &gt; k:\n            total = total - numbers[left]\n            left = left + 1\n        if right - left + 1 == k:\n            best = max(best, total)\n    return best</pre><p>Why is <code>if</code> enough to keep the window at length k, and <code>while</code> is not needed?</p>",
     "options": [
      "only one item enters on each turn, so the window can be only one item too long",
      "the list is already sorted",
      "total can never go below zero",
      "k is always 1"
     ],
     "answerIndex": 0,
     "hint": "每轮 right 只加一个。",
     "sol": "<b>Why</b> each right adds exactly one item, so the window can only become one item too long; one if removes it.<br><b>Rule</b> fixed window: if; variable window: while."
    },
    {
     "id": "13.2-05",
     "level": 2,
     "type": "mcq",
     "q": "<pre class=\"code\">def max_window_sum(numbers, k):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        if right - left + 1 &gt; k:\n            total = total - numbers[left]\n            left = left + 1\n        if right - left + 1 == k:\n            best = max(best, total)\n    return best</pre><p>What is the job of <code>if right - left + 1 == k: best = max(best, total)</code>?</p>",
     "options": [
      "it shrinks the window",
      "it records the sum only when the window is full, length k",
      "it stops the loop",
      "it copies the list"
     ],
     "answerIndex": 1,
     "hint": "满窗才记录。",
     "sol": "<b>Why</b> at the start (and when n < k) the length is below k; recording then would include partial windows.<br><b>Rule</b> record only full windows."
    },
    {
     "id": "13.2-06",
     "level": 3,
     "type": "mcq",
     "q": "<pre class=\"code\">def max_window_sum(numbers, k):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        if right - left + 1 &gt; k:\n            total = total - numbers[left]\n            left = left + 1\n        if right - left + 1 == k:\n            best = max(best, total)\n    return best</pre><p>The function starts with <code>best = 0</code>. When does this give a wrong answer?</p>",
     "options": [
      "when the list is empty",
      "when k is larger than the list",
      "when the numbers can be negative",
      "when k = 1"
     ],
     "answerIndex": 2,
     "hint": "最大和可能是负数。",
     "sol": "<b>Why</b> with all negative sums <code>max(best, total)</code> never replaces 0, so the answer would be 0 instead of the least negative sum.<br><b>Rule</b> start best from the first full window if negatives are possible."
    },
    {
     "id": "13.2-07",
     "level": 2,
     "type": "mcq",
     "q": "<pre class=\"code\">def max_window_sum(numbers, k):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        if right - left + 1 &gt; k:\n            total = total - numbers[left]\n            left = left + 1\n        if right - left + 1 == k:\n            best = max(best, total)\n    return best</pre><p>What are the time and extra-space costs of this function?</p>",
     "options": [
      "O(n) time and O(1) extra space",
      "O(n × k) time and O(1) extra space",
      "O(n) time and O(n) extra space",
      "O(log n) time and O(1) extra space"
     ],
     "answerIndex": 0,
     "hint": "每个元素进一次、出一次；只存几个变量。",
     "sol": "<b>Why</b> each item enters once and leaves at most once; only left, total and best are stored.<br><b>Rule</b> O(n) time, O(1) space."
    },
    {
     "id": "13.2-08",
     "level": 2,
     "type": "mcq",
     "q": "<pre class=\"code\">def max_window_sum(numbers, k):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        if right - left + 1 &gt; k:\n            total = total - numbers[left]\n            left = left + 1\n        if right - left + 1 == k:\n            best = max(best, total)\n    return best</pre><p>Which line has the same effect as <code>best = max(best, total)</code>?</p>",
     "options": [
      "if total < best: best = total",
      "best = total",
      "best = best + total",
      "if total > best: best = total"
     ],
     "answerIndex": 3,
     "hint": "max 就是取较大的那个。",
     "sol": "<b>Why</b> <code>max(best, total)</code> keeps the larger value; the if does the same.<br><b>Rule</b> if total &gt; best: best = total."
    }
   ]
  },
  {
   "id": "13.3",
   "title": "可变窗口：while 收缩（longest_under 与 longest_no_repeat）",
   "goal": "会写 longest_under 与 longest_no_repeat，能用 while 收缩并在收缩后更新 best。",
   "brief": "可变窗口没有给定 k：新元素可能逼着左边连续出去好几个，所以用 while 收缩；收缩完的窗口才合法，再量长度。",
   "points": [
    "和不超过 limit：while total > limit 时，total 减去 numbers[left]，left 加 1，直到重新合法。",
    "不重复字符：seen 记录当前窗口里的字符；新字符已在 seen 里就一直移除 text[left] 并 left 加 1。",
    "两个函数都先收缩、后更新 best：收缩前的窗口可能不合法，收缩后才是候选窗口。",
    "seen 必须与窗口同步：进窗 add、出窗 remove；漏掉任何一个都会让集合和窗口对不上。",
    "total 法假定所有数非负；有负数时移出元素可能让 total 变大，窗口条件不再单调。"
   ],
   "examples": [
    {
     "q": "longest_under([2,1,3,1,1,4], 5) 里，right=2 时 left 怎么动？",
     "a": "total 从 3 加到 6>5，去掉 2 得 4，left=1，窗口变 [1,3]。"
    },
    {
     "q": "longest_no_repeat('abcba') 的 best 在 right=0..4 分别是？",
     "a": "1、2、3、3、3。"
    },
    {
     "q": "为什么两个函数都在收缩之后才更新 best？",
     "a": "收缩前窗口不总合法；收缩后当前窗口才满足条件。"
    }
   ],
   "problems": [
    {
     "id": "13.3-01",
     "level": 1,
     "type": "mcq",
     "q": "<p>What does this code print?</p><pre class=\"code\">def longest_under(numbers, limit):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        while total &gt; limit:\n            total = total - numbers[left]\n            left = left + 1\n        best = max(best, right - left + 1)\n    return best\n\n\nprint(longest_under([2, 1, 3, 1, 1, 4], 5))</pre>",
     "options": [
      "3",
      "2",
      "4",
      "5"
     ],
     "answerIndex": 0,
     "hint": "逐轮看 total 和 left。",
     "sol": "<b>Trace</b> right=2: total 6&gt;5 → drop 2 → 4, window [1,3] (2); right=3: total 5, [1,3,1] (3); right=4: 6&gt;5 → drop 1 → 5, [3,1,1] (3); right=5: 9&gt;5 → drop 3 → 6, drop 1 → 5, [1,4] (2). best = 3.<br><b>Rule</b> shrink until total ≤ limit, then record the length."
    },
    {
     "id": "13.3-02",
     "level": 1,
     "type": "mcq",
     "q": "<p>What does this code print?</p><pre class=\"code\">def longest_no_repeat(text):\n    left = 0\n    best = 0\n    seen = set()\n    for right in range(len(text)):\n        while text[right] in seen:\n            seen.remove(text[left])\n            left = left + 1\n        seen.add(text[right])\n        best = max(best, right - left + 1)\n    return best\n\n\nprint(longest_no_repeat(\"abcba\"))</pre>",
     "options": [
      "2",
      "4",
      "3",
      "5"
     ],
     "answerIndex": 2,
     "hint": "同一个字母进来时，把左边逐个移出去。",
     "sol": "<b>Trace</b> a→1, ab→2, abc→3; at right=3 b repeats: remove a, then b → window cb (2); at right=4 a is new → cba (3). best = 3.<br><b>Rule</b> while the new letter is in seen, remove from the left."
    },
    {
     "id": "13.3-03",
     "level": 2,
     "type": "mcq",
     "q": "<pre class=\"code\">def longest_under(numbers, limit):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        while total &gt; limit:\n            total = total - numbers[left]\n            left = left + 1\n        best = max(best, right - left + 1)\n    return best</pre><p>Why does <code>longest_under</code> use <code>while total &gt; limit</code> and not <code>if total &gt; limit</code>?</p>",
     "options": [
      "the list may be empty",
      "while is faster than if",
      "one new item can push several old items out of the window",
      "total can be negative"
     ],
     "answerIndex": 2,
     "hint": "新元素可能让 left 移动多次。",
     "sol": "<b>Why</b> one arriving item can exceed the limit by a lot, so left may need several steps; an if would leave total above the limit.<br><b>Rule</b> variable window uses while to shrink."
    },
    {
     "id": "13.3-04",
     "level": 2,
     "type": "mcq",
     "q": "<pre class=\"code\">def longest_no_repeat(text):\n    left = 0\n    best = 0\n    seen = set()\n    for right in range(len(text)):\n        while text[right] in seen:\n            seen.remove(text[left])\n            left = left + 1\n        seen.add(text[right])\n        best = max(best, right - left + 1)\n    return best</pre><p>In <code>longest_no_repeat(\"abcba\")</code>, at right = 3 the letter b is already in seen. What is removed before b is added?</p>",
     "options": [
      "b",
      "a",
      "c, then b",
      "a, then b"
     ],
     "answerIndex": 3,
     "hint": "从 left=0 开始，每次移除 text[left] 并 left+=1。",
     "sol": "<b>Trace</b> seen={a,b,c}, left=0. Remove a (left=1); b still in seen, remove b (left=2); now add b.<br><b>Rule</b> remove from the left until the new item is no longer in the set."
    },
    {
     "id": "13.3-05",
     "level": 2,
     "type": "mcq",
     "q": "<pre class=\"code\">def longest_under(numbers, limit):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        while total &gt; limit:\n            total = total - numbers[left]\n            left = left + 1\n        best = max(best, right - left + 1)\n    return best</pre><p>Why is <code>best</code> updated after the while loop, not before it?</p>",
     "options": [
      "the window before shrinking may be invalid, so only the final window is safe to record",
      "max only works after a loop",
      "the while loop already updates best",
      "it makes the function shorter"
     ],
     "answerIndex": 0,
     "hint": "收缩前窗口不总是合法。",
     "sol": "<b>Why</b> before shrinking the window may break the limit; only after the while does it satisfy the condition.<br><b>Rule</b> shrink first, measure second."
    },
    {
     "id": "13.3-06",
     "level": 3,
     "type": "mcq",
     "q": "<pre class=\"code\">def longest_under(numbers, limit):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        while total &gt; limit:\n            total = total - numbers[left]\n            left = left + 1\n        best = max(best, right - left + 1)\n    return best</pre><p>For <code>longest_under([2, 1, 3, 1, 1, 4], 5)</code>, what is <code>left</code> after the iteration right = 5?</p>",
     "options": [
      "2",
      "3",
      "4",
      "5"
     ],
     "answerIndex": 2,
     "hint": "right=4 结束后 left=2；加入 4 后 total=9>5，继续收缩。",
     "sol": "<b>Trace</b> after right=4: left=2, window [3,1,1] sum 5. right=5 adds 4 → 9&gt;5; subtract 3 → 6&gt;5, left=3; subtract 1 → 5, left=4.<br><b>Rule</b> check the while condition after every removal."
    },
    {
     "id": "13.3-07",
     "level": 2,
     "type": "mcq",
     "q": "<pre class=\"code\">def longest_no_repeat(text):\n    left = 0\n    best = 0\n    seen = set()\n    for right in range(len(text)):\n        while text[right] in seen:\n            seen.remove(text[left])\n            left = left + 1\n        seen.add(text[right])\n        best = max(best, right - left + 1)\n    return best</pre><p>What are the time and extra-space costs of this function?</p>",
     "options": [
      "O(n²) time and O(1) space",
      "O(n) time and O(n) space",
      "O(n) time and O(1) space",
      "O(n × k) time and O(n) space"
     ],
     "answerIndex": 1,
     "hint": "set 最多存 n 个不同字符。",
     "sol": "<b>Why</b> the set stores at most the letters of the current window, n distinct in the worst case.<br><b>Rule</b> set window: O(1) per operation on average, O(n) space."
    },
    {
     "id": "13.3-08",
     "level": 3,
     "type": "mcq",
     "q": "<pre class=\"code\">def longest_under(numbers, limit):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        while total &gt; limit:\n            total = total - numbers[left]\n            left = left + 1\n        best = max(best, right - left + 1)\n    return best</pre><p>Why does the total-based variable window need every number to be at least 0?</p>",
     "options": [
      "the list becomes empty",
      "best can no longer start at 0",
      "the while loop never ends",
      "removing an item could make total larger"
     ],
     "answerIndex": 3,
     "hint": "移出负元素会让 total 变大。",
     "sol": "<b>Why</b> with a negative item, removing it would increase the total, so the total is not monotone and the while condition becomes wrong.<br><b>Rule</b> the total-window method assumes non-negative numbers."
    }
   ]
  },
  {
   "id": "13.4",
   "title": "为什么是 O(n)：数清 move 次数",
   "goal": "能用移动次数推出 O(n)，并知道 left 回退为什么会退化成 O(n²)。",
   "brief": "两个指针都只向前：right 走 n 次，left 最多走 n 次，合计最多 2n 次移动；这就是滑动窗口 O(n) 的全部秘密。",
   "points": [
    "right 每轮前进一次，共 n 次；left 只向前，最多 n 次（极端时走到 right+1），总移动 ≤ 2n。",
    "while 每次执行都会让一个元素永久出窗，所以 while 循环体的总执行次数也 ≤ n，不是每轮 n 次。",
    "固定窗口把 while 换成 if 只是常数更快，复杂度同样 O(n)/O(1)。",
    "最坏空间：固定窗口 O(1)；total 可变窗口 O(1)；set 可变窗口 O(n)。",
    "left 一旦回退（例如每轮设回 0），同一个元素会重复进出，复杂度退化成 O(n²)。"
   ],
   "examples": [
    {
     "q": "longest_no_repeat('hello') 的 right 一共前进几次？",
     "a": "5 次（len('hello')=5）。"
    },
    {
     "q": "n=5 时 left 最多前进几次？",
     "a": "最多 5 次（每个元素都超限时会走到 right+1）。"
    },
    {
     "q": "总移动次数为什么不超过 2n？",
     "a": "right 固定走 n 次，left 只向前、最多 n 次。"
    }
   ],
   "problems": [
    {
     "id": "13.4-01",
     "level": 2,
     "type": "mcq",
     "q": "For n items, how many times does right move at most, and how many times can left move?",
     "options": [
      "right n, left at most n",
      "right n, left at most 1",
      "right k, left n",
      "right n², left n"
     ],
     "answerIndex": 0,
     "hint": "left 只向前，最坏会走到 right+1。",
     "sol": "<b>Why</b> right advances once per item (n); left only moves forward and can pass at most n positions.<br><b>Rule</b> total moves ≤ 2n."
    },
    {
     "id": "13.4-02",
     "level": 2,
     "type": "mcq",
     "q": "<pre class=\"code\">def longest_under(numbers, limit):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        while total &gt; limit:\n            total = total - numbers[left]\n            left = left + 1\n        best = max(best, right - left + 1)\n    return best</pre><p>Why is this function O(n) even though it has a nested while loop?</p>",
     "options": [
      "while loops always run in O(1)",
      "the list gets shorter each time",
      "the outer for runs n times and each item leaves the window at most once, so total work is at most 2n moves",
      "left is never used"
     ],
     "answerIndex": 2,
     "hint": "数每个元素进出各几次。",
     "sol": "<b>Why</b> each item is added once and removed at most once, so the while body runs at most n times in total.<br><b>Rule</b> amortised O(n), not O(n²)."
    },
    {
     "id": "13.4-03",
     "level": 1,
     "type": "mcq",
     "q": "In <code>longest_no_repeat(\"hello\")</code>, how many times does right advance?",
     "options": [
      "4",
      "5",
      "6",
      "25"
     ],
     "answerIndex": 1,
     "hint": "right 每处理一个字符走一次。",
     "sol": "<b>Why</b> right runs once for each letter: len('hello') = 5.<br><b>Rule</b> right advances n times."
    },
    {
     "id": "13.4-04",
     "level": 2,
     "type": "mcq",
     "q": "Which row gives the correct costs?",
     "options": [
      "fixed O(nk), longest_under O(n²), longest_no_repeat O(n)",
      "fixed O(n), longest_under O(n), longest_no_repeat O(n²)",
      "all three O(nk)",
      "fixed O(n)/O(1), longest_under O(n)/O(1), longest_no_repeat O(n)/O(n)"
     ],
     "answerIndex": 3,
     "hint": "对照讲义的代价表。",
     "sol": "<b>Why</b> fixed uses one in/one out and three variables; longest_under is total-based; longest_no_repeat needs a set of up to n letters.<br><b>Rule</b> O(n)/O(1), O(n)/O(1), O(n)/O(n)."
    },
    {
     "id": "13.4-05",
     "level": 2,
     "type": "mcq",
     "q": "What goes wrong if you set <code>left = 0</code> at the start of every loop iteration?",
     "options": [
      "the answer becomes too large",
      "left moves back, so items can enter and leave many times → O(n²)",
      "seen becomes empty",
      "nothing changes"
     ],
     "answerIndex": 1,
     "hint": "指针回退。",
     "sol": "<b>Why</b> setting left back lets the same items leave and re-enter repeatedly, so the 2n argument fails.<br><b>Rule</b> left must never move backwards."
    },
    {
     "id": "13.4-06",
     "level": 3,
     "type": "mcq",
     "q": "Which statement about the nested while is TRUE?",
     "options": [
      "each item enters and leaves once per right",
      "the while runs at most once per right",
      "each item enters the window once and leaves it at most once",
      "the window never shrinks"
     ],
     "answerIndex": 2,
     "hint": "总进一次、总出至多一次。",
     "sol": "<b>Why</b> each item enters once; after it leaves, left never passes back over it.<br><b>Rule</b> one entry, at most one exit."
    },
    {
     "id": "13.4-07",
     "level": 1,
     "type": "mcq",
     "q": "<pre class=\"code\">def max_window_sum(numbers, k):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(numbers)):\n        total = total + numbers[right]\n        if right - left + 1 &gt; k:\n            total = total - numbers[left]\n            left = left + 1\n        if right - left + 1 == k:\n            best = max(best, total)\n    return best</pre><p>What is the extra space of this fixed-window function?</p>",
     "options": [
      "O(n)",
      "O(1)",
      "O(n²)",
      "O(log n)"
     ],
     "answerIndex": 1,
     "hint": "只存 left、total、best。",
     "sol": "<b>Why</b> only left, total and best are stored, whatever n is.<br><b>Rule</b> fixed window extra space O(1)."
    },
    {
     "id": "13.4-08",
     "level": 3,
     "type": "mcq",
     "q": "Why can a set's <code>add</code>, <code>remove</code> and <code>in</code> be treated as O(1) in <code>longest_no_repeat</code>?",
     "options": [
      "sets sort their items",
      "sets are built into Python and therefore free",
      "the set has size 1",
      "they touch only the item, not the whole window"
     ],
     "answerIndex": 3,
     "hint": "不是每次扫整个窗口。",
     "sol": "<b>Why</b> add, remove and in touch one slot (hash) rather than scanning the window; average O(1).<br><b>Rule</b> set operations are O(1) on average."
    }
   ]
  }
 ]
};
