window.HS.review2 = {
 "title": "MCQ2 复习 · L10–L16",
 "subtitle": "L17 一页过一遍：栈、队列、字典与集合、链表、改链、递归、结构递归",
 "paper": [
  [
   "题量",
   "33 题，四选一，每题只有一个正确答案"
  ],
  [
   "时间",
   "45 分钟，约每题 80 秒；提前到场"
  ],
  [
   "形式",
   "纸笔；答题卡在第一页，每题写一个字母"
  ],
  [
   "禁止",
   "AI、电脑、手机、笔记；作弊 MCQ2 记 0 分"
  ],
  [
   "计分",
   "每题 3 分，另加 1 分白送 → 100 分；空题 0 分（与答错相同）"
  ],
  [
   "占比",
   "占课程总评 30%"
  ],
  [
   "范围",
   "L10–L16：栈、队列、字典与集合、链表、改链、递归、递归进阶"
  ],
  [
   "不考",
   "排序（L05–L06）与操作计数（L02）；不会让你写 class，Node 已给"
  ],
  [
   "历史题",
   "部分题来自 L10–L16 小测，少量来自 MCQ1 的 L03 列表与 L04 字符串；本复习里的复杂度也会考"
  ]
 ],
 "lessons": [
  {
   "tag": "L10",
   "title": "栈与调用栈",
   "points": [
    "LIFO：只在 top 加/取，最后进去的最先出来；Python 用 list，top 在末尾，append / pop() / [-1] 都是 O(1)。",
    "空栈不能 pop 或取 [-1]：先查 len(items) > 0；否则 IndexError。",
    "调用栈一帧 = 一次尚未返回的调用；traceback 从屏幕底部（最早被调用的地方）往上读。",
    "括号匹配：遇右括号先查栈空；扫完字符串还要再查一次栈空。"
   ],
   "exam": "给一段操作/代码问输出、哪一步会 IndexError；traceback 问哪个函数在那被调用。",
   "traps": "pop 与 peek 混（peek 用 items[-1]，不移除）；忘了检查空栈。"
  },
  {
   "tag": "L11",
   "title": "队列与 deque",
   "points": [
    "FIFO：队尾加入、队头离开；deque 用 append 与 popleft。",
    "list 只有尾端便宜：pop(0) 是 O(n)，整队服务 n 人变成 O(n²)。",
    "deque 两端 O(1)，但取中间 items[i] 要跨块，是 O(n)；用前要 from collections import deque。",
    "队列里写成 pop() 会把队列当栈用，而且不报错。"
   ],
   "exam": "问队列操作后的顺序、pop(0) 与 popleft 的代价、给定代码的输出或复杂度。",
   "traps": "列表当队列；popleft 写成 pop；忘记 import（NameError）。"
  },
  {
   "tag": "L12",
   "title": "字典与集合",
   "points": [
    "字典是哈希表：hash(key) 算出槽位，平均 O(1) 查到；最坏所有键撞到一起是 O(n)。",
    "键必须不可变：str、int、tuple 可以；list 作键报 TypeError: unhashable type。",
    "四个模式：Count（d[k]=d.get(k,0)+1）、Seen（set）、Look up（two_sum 先查再记）、Group（字典里放列表）。",
    "空集合是 set()，{} 是空字典；set 无顺序，dict 保留插入顺序。"
   ],
   "exam": "问平均/最坏复杂度、哪些键合法、get 与直接取的区别、四个模式的代码输出。",
   "traps": "seen = {} 后调用 add → AttributeError；d[key] 遇到缺失键 KeyError（用 get）；以为 set 有序。"
  },
  {
   "tag": "L13",
   "title": "链表：节点与遍历",
   "points": [
    "链 = 一串节点，每个节点有 value 与 next；head 是唯一入口，空链是 None。",
    "遍历：current = head；while current: 处理；current = current.next。别用 head 走，会把链头弄丢。",
    "链没有下标：找第 i 个位置要走 i 步 O(n)；表头插/删 O(1)，尾部插要走到尾 O(n)。",
    "循环里的 return False 要在循环结束后才写，否则第一个节点就答错。"
   ],
   "exam": "给遍历代码问输出或复杂度、循环结束后哪个变量指向哪、函数 return 什么。",
   "traps": "忘写 current = current.next（死循环）；在 None 上取 .value / .next（AttributeError）。"
  },
  {
   "tag": "L14",
   "title": "改链：插入、删除、反转、快慢指针",
   "points": [
    "改箭头要站在被改节点的前一个；改链函数返回新 head，调用方必须写 head = f(head)。",
    "插头：new.next = head; return new；删头要分特例；删中间要 previous.next = current.next。",
    "反转四行：temp = cur.next; cur.next = prev; prev = cur; cur = temp；结束 return prev。",
    "快慢指针：slow 走 1 步、fast 走 2 步，slow 停在中点；判环先动再比；while fast and fast.next 先判 fast。"
   ],
   "exam": "问改链后链长/中点/是否成环、漏掉 head = 的后果、反转返回什么、代码少一行会怎样。",
   "traps": "insert_at_head 不接返回值；反转 return head；while fast.next and fast 在偶数长度报 AttributeError；用 slow.value == fast.value 判环。"
  },
  {
   "tag": "L15",
   "title": "递归：调用栈",
   "points": [
    "递归两段：base case 直接回答、不再调自己；recursive case 调更小的同类问题。",
    "每次调用一帧，有自己的参数；最后被调用的帧最先返回。",
    "返回值要接住：return n * factorial(n-1)；只写一行 factorial(n-1) 会把结果丢掉。",
    "最深 n 帧 → 额外空间 O(n)；超过约 1000 帧触发 RecursionError。"
   ],
   "exam": "问打印顺序、返回值、调用次数/帧数、漏 base case 或参数没变小会怎样。",
   "traps": "漏 base case；递归调用不 return；参数没变小；以为没有 list 就是 O(1) 空间。"
  },
  {
   "tag": "L16",
   "title": "递归进阶：结构递归与记忆化",
   "points": [
    "链递归：链 = 本节点 + head.next 的那条链；base case 是 head is None。",
    "先递归再处理本节点 → 逆序；先处理再递归 → 正序；递归二分每次把 lo / hi 缩一半。",
    "fib 重复计算是 O(2ⁿ)；fib_memo 共享一份 memo（memo=None 默认参数），变成 O(n)。",
    "递归二分里每个递归调用前要 return，否则找到的答案会丢、函数返回 None。"
   ],
   "exam": "问链递归的打印/返回、递归二分比较次数、fib 与 fib_memo 的复杂度、memo 共享与否的差别。",
   "traps": "在 base case 前访问 head.value / head.next；递归传 head 而不是 head.next；递归调用没 return；每次调用新建 memo。"
  }
 ],
 "strategy": {
  "tag": "策略",
  "title": "时间管理与检查清单",
  "points": [
   "每题约 80 秒：卡住超过 90 秒就标记跳过，最后回来做。",
   "每题都要写一个字母：空题和答错一样都是 0 分。",
   "先读题目问什么（print / return / 哪一帧 / 复杂度），再读代码。",
   "草稿：链画箭头，循环一行一步；别凭记忆做「和上次一样」的题。"
  ],
  "exam": "整卷节奏：先易后难，最后留 2 分钟检查有没有漏题。",
  "traps": "一题卡超过 90 秒；留空；凭印象套旧题写出不同数据的答案。"
 },
 "schedule": [
  [
   "第 1 天",
   "读 L10–L12 卡片，闭卷做 L10–L12 讲义自测，错题回看卡片。"
  ],
  [
   "第 2 天",
   "读 L13–L16 卡片，闭卷做 L13–L16 讲义自测。"
  ],
  [
   "第 3 天",
   "重做错题；MCQ1-A/B 的 L03/L04 列表与字符串题；再快速过各节 key points。"
  ]
 ],
};
