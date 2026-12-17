window.HS = window.HS || {};

window.HS.ch8 = {
 "id": "ch8",
 "title": "第八章 字典与集合",
 "sections": [
  {
   "id": "8.1",
   "title": "字典：把查找换成算地址",
   "goal": "说清 dict 的键值结构、为什么平均 $O(1)$、缺键与不可哈希键报什么错",
   "brief": "本节定位：L03 的列表按值找元素是 $O(n)$，字典把「找到哪个」换成「算到哪一格」。代价是额外内存，以及键必须可哈希。",
   "points": [
    "字典 = 键 → 值的表：<code>d[k]</code> 取值、<code>d[k] = v</code> 写入、<code>k in d</code> 查键、<code>len(d)</code> 数条目。",
    "平均 $O(1)$ 的原因：键先算哈希值，再对表长取模直接跳到槽位，只看常数个格子；负载因子约 $2/3$ 时扩容重散列。",
    "缺键直接 <code>d[k]</code> 抛 <code>KeyError</code>；不确定就用 <code>d.get(k)</code>（返回 <code>None</code>）或 <code>d.get(k, 0)</code>。",
    "键必须可哈希：字符串、数字、<code>tuple</code> 可以；<code>list</code>、<code>dict</code>、<code>set</code> 不行（<code>TypeError: unhashable</code>）。",
    "字典保插入顺序（Python 3.7+），集合不保；遍历时增删键会 <code>RuntimeError: dictionary changed size during iteration</code>。"
   ],
   "examples": [
    {
     "q": "空字典依次执行 <code>d[\"a\"] = 1</code>、<code>d[\"b\"] = 2</code>、<code>d[\"a\"] = 3</code>，<code>d</code> 和 <code>len(d)</code> 是什么？",
     "a": "<code>{'a': 3, 'b': 2}</code>，长度 2：同一个键再写一次是覆盖，不是新增。"
    },
    {
     "q": "<code>d = {'a': 1}</code> 时 <code>d['b']</code>、<code>d.get('b')</code>、<code>d.get('b', 0)</code> 分别是什么？",
     "a": "第一个抛 <code>KeyError</code>；第二个 <code>None</code>；第三个 <code>0</code>。计数一律用 <code>get(k, 0)</code>。"
    }
   ],
   "problems": [
    {
     "id": "8.1-01",
     "level": 1,
     "type": "mcq",
     "q": "列表里 <code>x in a</code> 与字典里 <code>x in d</code> 的平均代价分别是？",
     "options": [
      "都是 $O(1)$",
      "$O(n)$ 与 $O(1)$",
      "都是 $O(n)$",
      "$O(\\log n)$ 与 $O(1)$"
     ],
     "answerIndex": 1,
     "hint": "列表没有索引可用，只能逐个比；字典先算哈希。",
     "sol": "<p><b>例子</b>：<code>a = [4,8,15,16,23,42]</code> 查 23：<code>in a</code> 要比较 5 次；<code>d = {4:0, 8:1, 15:2, 16:3, 23:4}</code> 查 23 只算一次哈希直接跳到下标 4。</p><table class=\"tbl\"><tr><th>结构</th><th>查一次</th><th>原因</th></tr><tr><td>list</td><td>$O(n)$</td><td>从头逐个比较</td></tr><tr><td>dict / set</td><td>$O(1)$ 平均</td><td>哈希定位，只看常数个槽</td></tr><tr><td>dict 最坏</td><td>$O(n)$</td><td>所有键撞到同一槽，退化成链</td></tr></table><p><b>规则</b>：成员判断想快就上 dict 或 set；list 只在元素少或不可哈希时用。</p>"
    },
    {
     "id": "8.1-02",
     "level": 1,
     "type": "num",
     "q": "空字典 <code>counts</code>，依次对 <code>[\"a\",\"b\",\"a\",\"c\",\"a\"]</code> 里每个 <code>w</code> 执行 <code>counts[w] = counts.get(w, 0) + 1</code>，结束后 <code>counts[\"a\"]</code> 是多少？",
     "answer": 3,
     "hint": "a 出现一次加一，共三次。",
     "sol": "<p><b>例子</b>：按单词逐个处理，看 <code>counts</code> 每一步：</p><table class=\"tbl\"><tr><th>轮到</th><th>counts 之前</th><th>counts[\"a\"] 之后</th></tr><tr><td>a</td><td>{}</td><td>{'a': 1}</td></tr><tr><td>b</td><td>{'a': 1}</td><td>{'a': 1, 'b': 1}</td></tr><tr><td>a</td><td>{'a': 1, 'b': 1}</td><td>{'a': 2, 'b': 1}</td></tr><tr><td>c</td><td>{'a': 2, 'b': 1}</td><td>{'a': 2, 'b': 1, 'c': 1}</td></tr><tr><td>a</td><td>…</td><td>{'a': 3, 'b': 1, 'c': 1}</td></tr></table><p><b>规则</b>：<code>get(w, 0)</code> 给「还没有的键」一个 0 起步，所以第一次遇到也能直接加一。</p>"
    },
    {
     "id": "8.1-03",
     "level": 1,
     "type": "mcq",
     "q": "<code>d = {\"a\": 1}</code>，执行 <code>print(d[\"b\"])</code> 会怎样？",
     "options": [
      "打印 None",
      "打印 0",
      "抛 KeyError",
      "自动创建 b"
     ],
     "answerIndex": 2,
     "hint": "方括号取值不会自动补键。",
     "sol": "<p><b>例子</b>：<code>{\"a\": 1}[\"b\"]</code> 直接 <code>KeyError: 'b'</code>；写 <code>d.get(\"b\")</code> 才返回 <code>None</code>。</p><table class=\"tbl\"><tr><th>写法</th><th>键不存在时</th><th>什么时候用</th></tr><tr><td><code>d[k]</code></td><td>抛 KeyError</td><td>确定键存在</td></tr><tr><td><code>d.get(k)</code></td><td>返回 None</td><td>键可能不存在</td></tr><tr><td><code>d.get(k, 0)</code></td><td>返回 0</td><td>计数、累加</td></tr><tr><td><code>d.setdefault(k, [])</code></td><td>插入并返回 []</td><td>分组</td></tr></table><p><b>规则</b>：取值前先问清「键一定在吗」，不在就用 <code>get</code> 或 <code>setdefault</code>。</p>"
    },
    {
     "id": "8.1-04",
     "level": 1,
     "type": "mcq",
     "q": "下面哪个<b>不能</b>当字典的键？",
     "options": [
      "<code>\"ab\"</code>",
      "<code>3</code>",
      "<code>(1, 2)</code>",
      "<code>[1, 2]</code>"
     ],
     "answerIndex": 3,
     "hint": "键要能「永远算出同一个哈希值」，内容能改的对象不行。",
     "sol": "<p><b>例子</b>：<code>d = {[1,2]: \"x\"}</code> → <code>TypeError: unhashable type: 'list'</code>；换成 <code>(1,2)</code> 就可以。</p><table class=\"tbl\"><tr><th>键</th><th>可哈希</th><th>原因</th></tr><tr><td>字符串 / 数字</td><td>可以</td><td>不可变，哈希固定</td></tr><tr><td>tuple</td><td>可以</td><td>元素不可变时哈希固定</td></tr><tr><td>list / dict / set</td><td>不行</td><td>内容会变，哈希跟着变，位置就找不回来</td></tr></table><p><b>规则</b>：键必须不可变；要用序列当键就先转成 tuple。</p>"
    },
    {
     "id": "8.1-05",
     "level": 2,
     "type": "num",
     "q": "4 格小表，哈希 = 字符码之和，槽位 = 哈希 % 4。依次插入 <code>\"Cid\"</code>(272)、<code>\"Bob\"</code>(275)、<code>\"Eve\"</code>(288)，冲突就往后找空格。查询 <code>\"Eve\"</code> 落在哪个下标？",
     "answer": 1,
     "hint": "288 % 4 = 0，但 0 号格已被 Cid 占。",
     "sol": "<p><b>例子</b>：逐个插入，看表怎么排：</p><table class=\"tbl\"><tr><th>插入</th><th>哈希 % 4</th><th>实际下标</th><th>表内容</th></tr><tr><td>Cid</td><td>0</td><td>0（空）</td><td>['Cid', None, None, None]</td></tr><tr><td>Bob</td><td>3</td><td>3（空）</td><td>['Cid', None, None, 'Bob']</td></tr><tr><td>Eve</td><td>0</td><td>1（0 被占，往后找）</td><td>['Cid', 'Eve', None, 'Bob']</td></tr></table><p><b>规则</b>：哈希只决定「从哪格开始找」，不保证一格放得下；冲突就顺延，查的时候也顺延。</p>"
    },
    {
     "id": "8.1-06",
     "level": 2,
     "type": "mcq",
     "q": "字典为什么平均能 $O(1)$，而不是越装越慢？",
     "options": [
      "因为 Python 用 C 写",
      "因为键按大小排好序",
      "因为负载因子控制膨胀，装太满就扩容重散列",
      "因为每个键只存一次"
     ],
     "answerIndex": 2,
     "hint": "格子越满，冲突链越长。",
     "sol": "<p><b>例子</b>：表容量 8、已装 6 个键时负载因子 0.75，已超过阈值 → 扩成 16 格并重散列。</p><table class=\"tbl\"><tr><th>负载因子</th><th>状态</th><th>查找代价</th></tr><tr><td>约 0.5</td><td>宽松</td><td>平均常数次</td></tr><tr><td>超过 2/3</td><td>开始挤</td><td>触发扩容，摊一次 $O(n)$</td></tr><tr><td>接近 1</td><td>退化</td><td>冲突链变长，最坏 $O(n)$</td></tr></table><p><b>规则</b>：扩容 + 重散列把平均每次查找压成常数，代价是偶尔一次 $O(n)$ 搬运（摊销）。</p>"
    },
    {
     "id": "8.1-07",
     "level": 2,
     "type": "num",
     "q": "字典版 <code>two_sum</code> 处理 <code>[2, 7, 11, 15]</code>、target 9，在 <code>i = 1</code> 命中并返回。<b>返回之前</b> <code>pos</code> 里有几个键？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def two_sum(numbers, target):\n    \"\"\"Return the two positions, or None.\"\"\"\n    pos = {}\n    for i, x in enumerate(numbers):\n        need = target - x\n        if need in pos:          # 先查\n            return (pos[need], i)\n        pos[x] = i               # 后加，值 -&gt; 下标\n    return None</pre>",
     "answer": 1,
     "hint": "命中那一轮还没执行写入。",
     "sol": "<p><b>例子</b>：两轮各做什么：</p><table class=\"tbl\"><tr><th>i</th><th>nums[i]</th><th>need</th><th>need 在 pos 吗</th><th>动作</th><th>pos 之后</th></tr><tr><td>0</td><td>2</td><td>7</td><td>不在（空）</td><td>写 pos[2] = 0</td><td>{2: 0}</td></tr><tr><td>1</td><td>7</td><td>2</td><td>在，下标 0</td><td>返回 (0, 1)</td><td>没再写</td></tr></table><p><b>规则</b>：先查后加：命中的那一轮只查不写，所以返回时表里只有更早的元素。</p>"
    },
    {
     "id": "8.1-08",
     "level": 3,
     "type": "mcq",
     "q": "执行 <code>for k in d: d[k + 1] = d[k]</code> 会怎样？",
     "options": [
      "正常复制一遍",
      "抛 RuntimeError: dictionary changed size during iteration",
      "静默跳过新键",
      "抛 KeyError"
     ],
     "answerIndex": 1,
     "hint": "遍历期间字典大小变了。",
     "sol": "<p><b>例子</b>：<code>d = {'a': 1}</code>，循环里加 <code>d['a1']</code> 的那一步就抛 <code>RuntimeError: dictionary changed size during iteration</code>。</p><table class=\"tbl\"><tr><th>做法</th><th>结果</th><th>正解</th></tr><tr><td>边遍历边加键</td><td>RuntimeError</td><td>先 <code>list(d.items())</code> 再改</td></tr><tr><td>边遍历边删键</td><td>RuntimeError</td><td>遍历副本或收集键后统一删</td></tr><tr><td>只改值不改键数</td><td>允许</td><td><code>d[k] = v</code> 不改变大小</td></tr></table><p><b>规则</b>：要改字典结构，就先复制出键列表再遍历。</p>"
    }
   ]
  },
  {
   "id": "8.2",
   "title": "集合与四个模板：Count / Seen / Look up / Group",
   "goal": "用 set 做去重与查重，用 dict 写出四个模板，说清 two-sum 的哈希版与代价",
   "brief": "本节定位：L12 的六道 notebook 题只用四个模板——计数、查重、查表配另一半、分组。模板本身很短，难的是边界与「先查后加」的顺序。",
   "points": [
    "集合 = 只有键的字典：<code>s = set()</code>（<code>{}</code> 是空字典）、<code>add</code>、<code>in</code>、<code>len</code>，平均 $O(1)$。",
    "去重保序：<code>list(dict.fromkeys(items))</code>，或 <code>seen</code> 集合 + <code>result</code> 列表两件套。",
    "Seen 模板：<code>if x in seen: 命中; seen.add(x)</code>——顺序反了会把自己配给自己。",
    "Look up 模板：<code>need = target - x</code>，<code>need in pos</code> 就配上了；要下标就存 <code>pos[x] = i</code>。",
    "Group 模板：<code>groups.setdefault(key, []).append(x)</code>，键取「同组共享的特征」，如 anagram 的 <code>\"\".join(sorted(w))</code>。"
   ],
   "examples": [
    {
     "q": "对 <code>[3, 9, 4, 2, 7]</code>、target 11 跑 <code>has_pair_sum</code>，第几轮返回 True？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def has_pair_sum(numbers, target):\n    \"\"\"True if two different positions add up to target.\"\"\"\n    seen = set()\n    for x in numbers:\n        if target - x in seen:   # 先查\n            return True\n        seen.add(x)              # 后加，避免自己配自己\n    return False</pre>",
     "a": "第 4 轮（<code>i = 3</code>）：<code>2</code> 要找 <code>9</code>，而 9 已经在 <code>seen</code> 里。"
    },
    {
     "q": "<code>group_anagrams([\"eat\",\"tea\",\"tan\",\"ate\",\"nat\"])</code> 分几组？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def group_anagrams(words):\n    \"\"\"Group words that are anagrams of each other.\"\"\"\n    groups = {}\n    for w in words:\n        key = \"\".join(sorted(w))     # 同组共享的特征\n        groups.setdefault(key, []).append(w)\n    return list(groups.values())</pre>",
     "a": "2 组：<code>['eat','tea','ate']</code> 与 <code>['tan','nat']</code>。"
    }
   ],
   "problems": [
    {
     "id": "8.2-01",
     "level": 1,
     "type": "mcq",
     "q": "造一个空集合，正确写法是？",
     "options": [
      "<code>{}</code>",
      "<code>set()</code>",
      "<code>[]</code>",
      "<code>dict()</code>"
     ],
     "answerIndex": 1,
     "hint": "花括号默认造字典。",
     "sol": "<p><b>例子</b>：<code>type({})</code> 是 <code>dict</code>；<code>type(set())</code> 才是 <code>set</code>。写 <code>seen = {}</code> 再 <code>seen.add(3)</code> 会抛 <code>AttributeError: 'dict' object has no attribute 'add'</code>。</p><table class=\"tbl\"><tr><th>写法</th><th>得到</th><th>后果</th></tr><tr><td><code>set()</code></td><td>空集合</td><td>可以 add</td></tr><tr><td><code>{}</code></td><td>空字典</td><td>add 抛 AttributeError</td></tr><tr><td><code>set([1, 2])</code></td><td>含 1、2 的集合</td><td>可迭代对象都能转</td></tr></table><p><b>规则</b>：空集合只能 <code>set()</code>；非空可以写 <code>{1, 2}</code>。</p>"
    },
    {
     "id": "8.2-02",
     "level": 1,
     "type": "num",
     "q": "<code>len(set(\"noon\"))</code> 是多少？",
     "answer": 2,
     "hint": "n 与 o 各算一次。",
     "sol": "<p><b>例子</b>：<code>set(\"noon\")</code> 得到 <code>{'n', 'o'}</code>，重复的 o、n 被去掉。</p><table class=\"tbl\"><tr><th>输入</th><th>集合</th><th>长度</th></tr><tr><td>\"noon\"</td><td>{'n', 'o'}</td><td>2</td></tr><tr><td>\"aab\"</td><td>{'a', 'b'}</td><td>2</td></tr><tr><td>\"\"</td><td>set()</td><td>0</td></tr></table><p><b>规则</b>：字符串转集合 = 按字符去重。</p>"
    },
    {
     "id": "8.2-03",
     "level": 1,
     "type": "mcq",
     "q": "去重同时保留第一次出现的顺序，写法是？",
     "options": [
      "<code>list(set(items))</code>",
      "<code>list(dict.fromkeys(items))</code>",
      "<code>sorted(set(items))</code>",
      "<code>items.unique()</code>"
     ],
     "answerIndex": 1,
     "hint": "set 不保序，字典保插入序。",
     "sol": "<p><b>例子</b>：<code>list(dict.fromkeys([\"b\",\"a\",\"b\",\"c\"]))</code> 得 <code>['b', 'a', 'c']</code>；<code>list(set(...))</code> 本例可能是 <code>['a','b','c']</code>，顺序不保证。</p><table class=\"tbl\"><tr><th>写法</th><th>结果</th><th>顺序</th></tr><tr><td><code>list(set(x))</code></td><td>去重</td><td>不保证</td></tr><tr><td><code>list(dict.fromkeys(x))</code></td><td>去重</td><td>按首次出现</td></tr><tr><td><code>set + seen 循环</code></td><td>去重</td><td>按首次出现</td></tr></table><p><b>规则</b>：要保序就用字典或 seen 列表；只要去重关系就用 set。</p>"
    },
    {
     "id": "8.2-04",
     "level": 2,
     "type": "num",
     "q": "<code>has_pair_sum([3, 9, 4, 2, 7], 11)</code> 在第几轮返回 True？<code>i</code> 从 0 开始数。<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def has_pair_sum(numbers, target):\n    \"\"\"True if two different positions add up to target.\"\"\"\n    seen = set()\n    for x in numbers:\n        if target - x in seen:   # 先查\n            return True\n        seen.add(x)              # 后加，避免自己配自己\n    return False</pre>",
     "answer": 3,
     "hint": "2 要找的搭档是 9。",
     "sol": "<p><b>例子</b>：逐个查 seen：</p><table class=\"tbl\"><tr><th>i</th><th>x</th><th>target - x</th><th>在 seen 吗</th><th>seen 之后</th></tr><tr><td>0</td><td>3</td><td>8</td><td>不在</td><td>{3}</td></tr><tr><td>1</td><td>9</td><td>2</td><td>不在</td><td>{3, 9}</td></tr><tr><td>2</td><td>4</td><td>7</td><td>不在</td><td>{3, 9, 4}</td></tr><tr><td>3</td><td>2</td><td>9</td><td>在</td><td>返回 True</td></tr></table><p><b>规则</b>：返回发生在第 4 个元素（下标 3），此时已看过 3 个。</p>"
    },
    {
     "id": "8.2-05",
     "level": 2,
     "type": "mcq",
     "q": "为什么 <code>seen.add(x)</code> 必须写在 <code>if target - x in seen</code> 之后？",
     "options": [
      "写法习惯，先后无所谓",
      "否则每个元素都会查到自己，返回错误结果",
      "否则会抛 KeyError",
      "否则集合会变慢"
     ],
     "answerIndex": 1,
     "hint": "先加后查，当前元素已经进集合。",
     "sol": "<p><b>例子</b>：对 <code>[3, 4]</code>、target 6：先加后查时 <code>3</code> 一进集合就发现 <code>3 in seen</code> → 返回 True；正确答案是 False。</p><table class=\"tbl\"><tr><th>顺序</th><th>[3, 4] 与 6 的结果</th><th>原因</th></tr><tr><td>先查后加</td><td>False（正确）</td><td>3 查时集合还空</td></tr><tr><td>先加后查</td><td>True（错误）</td><td>3 自己和自己配成了对</td></tr></table><p><b>规则</b>：凡「找搭档」的题，一律先查后加。</p>"
    },
    {
     "id": "8.2-06",
     "level": 2,
     "type": "num",
     "q": "<code>group_anagrams([\"eat\",\"tea\",\"tan\",\"ate\",\"nat\"])</code> 返回几组？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def group_anagrams(words):\n    \"\"\"Group words that are anagrams of each other.\"\"\"\n    groups = {}\n    for w in words:\n        key = \"\".join(sorted(w))     # 同组共享的特征\n        groups.setdefault(key, []).append(w)\n    return list(groups.values())</pre>",
     "answer": 2,
     "hint": "按字母排序后同一串的归一组。",
     "sol": "<p><b>例子</b>：每组用排序后的字母当键：</p><table class=\"tbl\"><tr><th>单词</th><th>排序后的键</th><th>落到哪组</th></tr><tr><td>eat</td><td>aet</td><td>第 1 组</td></tr><tr><td>tea</td><td>aet</td><td>第 1 组</td></tr><tr><td>tan</td><td>ant</td><td>第 2 组</td></tr><tr><td>ate</td><td>aet</td><td>第 1 组</td></tr><tr><td>nat</td><td>ant</td><td>第 2 组</td></tr></table><p><b>规则</b>：变位词的字母相同、排序后相同，所以排序结果就是分组键。</p>"
    },
    {
     "id": "8.2-07",
     "level": 2,
     "type": "mcq",
     "q": "题目说「返回两个数的下标」，而 <code>pos</code> 里存的是？",
     "options": [
      "数值 → 出现次数",
      "数值 → 下标",
      "下标 → 数值",
      "数值 → 哈希值"
     ],
     "answerIndex": 1,
     "hint": "要按「补数」反查位置。",
     "sol": "<p><b>例子</b>：<code>two_sum([2,7,11,15], 9)</code>：<code>pos = {2: 0}</code>，<code>need = 2</code> 时 <code>pos[2] = 0</code> 直接给出下标，返回 <code>(0, 1)</code>。</p><table class=\"tbl\"><tr><th>存法</th><th>查补数时</th><th>能返回下标吗</th></tr><tr><td>数值 → 下标</td><td>$O(1)$ 拿到下标</td><td>能</td></tr><tr><td>下标 → 数值</td><td>要扫全部值</td><td>不能直接</td></tr></table><p><b>规则</b>：要下标就把下标当值存；只要布尔就存集合。</p>"
    },
    {
     "id": "8.2-08",
     "level": 3,
     "type": "num",
     "q": "<code>counts = {\"a\": 3, \"b\": 1, \"c\": 1}</code>，用「数值等于 1 的键有几个」统计，结果是多少？",
     "answer": 2,
     "hint": "b 与 c 各 1 次。",
     "sol": "<p><b>例子</b>：逐个看值：</p><table class=\"tbl\"><tr><th>键</th><th>值</th><th>值 == 1 吗</th></tr><tr><td>a</td><td>3</td><td>否</td></tr><tr><td>b</td><td>1</td><td>是</td></tr><tr><td>c</td><td>1</td><td>是</td></tr></table><p><b>规则</b>：<code>sum(1 for v in counts.values() if v == 1)</code> → 2；注意遍历的是 <code>values()</code>，不是键。</p>"
    }
   ]
  }
 ]
};
