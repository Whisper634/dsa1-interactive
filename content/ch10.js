window.HS.ch10 = {
 "id": "ch10",
 "title": "第十章 项目：Part 1–3 与 Bonus",
 "sections": [
  {
   "id": "10.1",
   "title": "Part 1：读单、校验、算价",
   "goal": "会写 to_minutes、read_order、is_valid、order_price 四个函数，能说清空加料、非法单与大小写归一的边界。",
   "brief": "从一行收银文本到订单字典再到价格：先把五段拆开、把大小写归一，再决定这单合不合法、该收多少钱。",
   "points": [
    "一行五个字段用 <code>;</code> 分开，顺序是 time; name; drink; size; toppings；先 <code>split(\";\")</code>，再逐段 <code>strip()</code>。",
    "时间只取切片：<code>int(clock[:2]) * 60 + int(clock[3:])</code>；冒号位置固定，不用再 split。",
    "drink 与 topping 统一 <code>lower()</code>、size 统一 <code>upper()</code>：菜单与加料表的键都是小写，合法杯型只认 <code>\"M\"</code> 和 <code>\"L\"</code>。",
    "空加料是坑：<code>\"\".split(\"+\")</code> 得到 <code>[\"\"]</code>，strip 后是空串，必须跳过，否则结果从 <code>[]</code> 变成 <code>[\"\"]</code>。",
    "价格 = <code>MENU[drink]</code> + 大杯 3 元 + 每个加料的价；<code>is_valid</code> 是三道门：drink 在 MENU、size 是 M/L、每个 topping 在 TOPPINGS。"
   ],
   "examples": [
    {
     "q": "to_minutes(\"08:05\") 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def to_minutes(clock: str) -&gt; int:\n    \"\"\"The minutes since midnight of a time \"HH:MM\".\"\"\"\n    return int(clock[:2]) * 60 + int(clock[3:])</pre>",
     "a": "485。8 × 60 + 5 = 485。"
    },
    {
     "q": "read_order(\"08:10; Ana; Taro Milk Tea ; l; pudding+pearls\") 返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def to_minutes(clock: str) -&gt; int:\n    \"\"\"The minutes since midnight of a time \"HH:MM\".\"\"\"\n    return int(clock[:2]) * 60 + int(clock[3:])\n\ndef read_order(line: str) -&gt; dict:\n    \"\"\"One line of the till, as an order dict.\"\"\"\n    parts = line.split(\";\")\n    toppings = []\n    for piece in parts[4].split(\"+\"):\n        piece = piece.strip().lower()\n        if piece != \"\":\n            toppings.append(piece)\n    return {\n        \"minute\": to_minutes(parts[0].strip()),\n        \"name\": parts[1].strip(),\n        \"drink\": parts[2].strip().lower(),\n        \"size\": parts[3].strip().upper(),\n        \"toppings\": toppings,\n    }</pre>",
     "a": "{\"minute\": 490, \"name\": \"Ana\", \"drink\": \"taro milk tea\", \"size\": \"L\", \"toppings\": [\"pudding\", \"pearls\"]}。注意 drink 变小写、size 变大写、字段都去掉了两边空格。"
    },
    {
     "q": "大杯 taro milk tea 加 pudding 和 pearls 多少钱？",
     "a": "12 + 3 + 3 + 2 = 20 元。MENU 的价是 12，大杯 +3，pudding +3，pearls +2。"
    }
   ],
   "problems": [
    {
     "id": "10.1-01",
     "level": 1,
     "type": "mcq",
     "q": "to_minutes(\"12:30\") 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def to_minutes(clock: str) -&gt; int:\n    \"\"\"The minutes since midnight of a time \"HH:MM\".\"\"\"\n    return int(clock[:2]) * 60 + int(clock[3:])</pre>",
     "options": [
      "750",
      "730",
      "765",
      "720"
     ],
     "answerIndex": 0,
     "hint": "12 小时是 720 分钟，再加 30。",
     "sol": "<p><b>例子</b>：12:30 拆成小时 12、分钟 30。</p><table class=\"tbl\"><thead><tr><th>clock</th><th>小时×60</th><th>+ 分钟</th><th>结果</th></tr></thead><tbody><tr><td>\"12:30\"</td><td>720</td><td>30</td><td>750</td></tr></tbody></table><p><b>规则</b>：<code>to_minutes</code> 只做一件事——小时 × 60 ＋ 分钟，和日期、时区都无关。</p>"
    },
    {
     "id": "10.1-02",
     "level": 1,
     "type": "num",
     "q": "to_minutes(\"09:07\") 返回多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def to_minutes(clock: str) -&gt; int:\n    \"\"\"The minutes since midnight of a time \"HH:MM\".\"\"\"\n    return int(clock[:2]) * 60 + int(clock[3:])</pre>",
     "answer": 547,
     "tol": 0,
     "hint": "9 × 60 + 7。",
     "sol": "<p><b>例子</b>：09:07 → 9 × 60 = 540，再加 7。</p><table class=\"tbl\"><thead><tr><th>clock[:2]</th><th>clock[3:]</th><th>计算</th><th>结果</th></tr></thead><tbody><tr><td>\"09\"</td><td>\"07\"</td><td>9×60+7</td><td>547</td></tr></tbody></table><p><b>规则</b>：切片取数字，<code>int()</code> 会把 \"07\" 变成 7，前导零不用特殊处理。</p>"
    },
    {
     "id": "10.1-03",
     "level": 2,
     "type": "mcq",
     "q": "read_order(\"08:10; Ana; Taro Milk Tea ; l; pudding+pearls\") 得到的 \"drink\" 值是什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def to_minutes(clock: str) -&gt; int:\n    \"\"\"The minutes since midnight of a time \"HH:MM\".\"\"\"\n    return int(clock[:2]) * 60 + int(clock[3:])\n\ndef read_order(line: str) -&gt; dict:\n    \"\"\"One line of the till, as an order dict.\"\"\"\n    parts = line.split(\";\")\n    toppings = []\n    for piece in parts[4].split(\"+\"):\n        piece = piece.strip().lower()\n        if piece != \"\":\n            toppings.append(piece)\n    return {\n        \"minute\": to_minutes(parts[0].strip()),\n        \"name\": parts[1].strip(),\n        \"drink\": parts[2].strip().lower(),\n        \"size\": parts[3].strip().upper(),\n        \"toppings\": toppings,\n    }</pre>",
     "options": [
      "\"taro milk tea\"",
      "\"Taro Milk Tea\"",
      "\"taro milk tea \"",
      "\"TARO MILK TEA\""
     ],
     "answerIndex": 0,
     "hint": "代码对 drink 调用了 strip().lower()。",
     "sol": "<p><b>例子</b>：原字段是 \" Taro Milk Tea \"（两边有空格、大小写混合）。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>值</th></tr></thead><tbody><tr><td>split 后的原串</td><td>\" Taro Milk Tea \"</td></tr><tr><td>strip()</td><td>\"Taro Milk Tea\"</td></tr><tr><td>lower()</td><td>\"taro milk tea\"</td></tr></tbody></table><p><b>规则</b>：菜单 MENU 的键全是小写；读单时统一成小写，后面查表才不会 KeyError。</p>"
    },
    {
     "id": "10.1-04",
     "level": 1,
     "type": "fill",
     "q": "read_order(\"08:10; Ana; Taro Milk Tea ; M; \") 返回的 \"toppings\" 是什么？（写成 Python 列表）<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def to_minutes(clock: str) -&gt; int:\n    \"\"\"The minutes since midnight of a time \"HH:MM\".\"\"\"\n    return int(clock[:2]) * 60 + int(clock[3:])\n\ndef read_order(line: str) -&gt; dict:\n    \"\"\"One line of the till, as an order dict.\"\"\"\n    parts = line.split(\";\")\n    toppings = []\n    for piece in parts[4].split(\"+\"):\n        piece = piece.strip().lower()\n        if piece != \"\":\n            toppings.append(piece)\n    return {\n        \"minute\": to_minutes(parts[0].strip()),\n        \"name\": parts[1].strip(),\n        \"drink\": parts[2].strip().lower(),\n        \"size\": parts[3].strip().upper(),\n        \"toppings\": toppings,\n    }</pre>",
     "answerAny": [
      "[]"
     ],
     "hint": "parts[4] 是空串，split(\"+\") 得到 [\"\"]。",
     "sol": "<p><b>例子</b>：最后一段（toppings）是空的。</p><table class=\"tbl\"><thead><tr><th>步骤</th><th>值</th></tr></thead><tbody><tr><td>parts[4]</td><td>\"\"</td></tr><tr><td>split(\"+\")</td><td>[\"\"]</td></tr><tr><td>strip().lower() 后</td><td>\"\" → 跳过</td></tr><tr><td>结果</td><td>[]</td></tr></tbody></table><p><b>规则</b>：空串不是加料，必须用 <code>if piece != \"\"</code> 挡掉，否则会得到 <code>[\"\"]</code>，价格循环也会多查一次表。</p>"
    },
    {
     "id": "10.1-05",
     "level": 1,
     "type": "mcq",
     "q": "is_valid({\"drink\": \"mango green tea\", \"size\": \"M\", \"toppings\": []}) 返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">MENU = {                        # drink -&gt; price of a medium cup, in RMB\n    \"classic milk tea\": 10,\n    \"jasmine green tea\": 9,\n    \"lemon black tea\": 9,\n    \"taro milk tea\": 12,\n    \"mango green tea\": 13,\n    \"brown sugar pearl milk\": 14,\n    \"strawberry yogurt\": 15,\n    \"grape cheese tea\": 16,\n}\nLARGE_EXTRA = 3                 # a large cup costs 3 RMB more\nTOPPINGS = {                    # topping -&gt; price, in RMB\n    \"pearls\": 2,\n    \"pudding\": 3,\n    \"coconut jelly\": 2,\n    \"red beans\": 2,\n    \"aloe\": 2,\n    \"cheese foam\": 4,\n}\n\ndef is_valid(order: dict) -&gt; bool:\n    \"\"\"True if the shop can make this order.\"\"\"\n    if order[\"drink\"] not in MENU:\n        return False\n    if order[\"size\"] not in (\"M\", \"L\"):\n        return False\n    for topping in order[\"toppings\"]:\n        if topping not in TOPPINGS:\n            return False\n    return True</pre>",
     "options": [
      "True",
      "False",
      "抛 KeyError",
      "取决于订单价格"
     ],
     "answerIndex": 0,
     "hint": "三道门：菜单里有、杯型合法、加料都认识。",
     "sol": "<p><b>例子</b>：drink 是 mango green tea（在 MENU），size 是 M，toppings 为空。</p><table class=\"tbl\"><thead><tr><th>检查</th><th>结果</th></tr></thead><tbody><tr><td>drink ∈ MENU</td><td>是</td></tr><tr><td>size ∈ {\"M\",\"L\"}</td><td>是</td></tr><tr><td>toppings 全在 TOPPINGS</td><td>空表，天然满足</td></tr></tbody></table><p><b>规则</b>：三道门全过才返回 True；任何一门不过立刻返回 False。</p>"
    },
    {
     "id": "10.1-06",
     "level": 2,
     "type": "num",
     "q": "大杯 taro milk tea 加 pudding 和 pearls，价格是多少元？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">MENU = {                        # drink -&gt; price of a medium cup, in RMB\n    \"classic milk tea\": 10,\n    \"jasmine green tea\": 9,\n    \"lemon black tea\": 9,\n    \"taro milk tea\": 12,\n    \"mango green tea\": 13,\n    \"brown sugar pearl milk\": 14,\n    \"strawberry yogurt\": 15,\n    \"grape cheese tea\": 16,\n}\nLARGE_EXTRA = 3                 # a large cup costs 3 RMB more\nTOPPINGS = {                    # topping -&gt; price, in RMB\n    \"pearls\": 2,\n    \"pudding\": 3,\n    \"coconut jelly\": 2,\n    \"red beans\": 2,\n    \"aloe\": 2,\n    \"cheese foam\": 4,\n}\n\ndef order_price(order: dict) -&gt; int:\n    \"\"\"The price of the order, in RMB.\"\"\"\n    price = MENU[order[\"drink\"]]\n    if order[\"size\"] == \"L\":\n        price += LARGE_EXTRA\n    for topping in order[\"toppings\"]:\n        price += TOPPINGS[topping]\n    return price</pre>",
     "answer": 20,
     "tol": 0,
     "hint": "12 + 3 + 3 + 2。",
     "sol": "<p><b>例子</b>：逐项累加。</p><table class=\"tbl\"><thead><tr><th>项目</th><th>价格</th></tr></thead><tbody><tr><td>taro milk tea（中杯价）</td><td>12</td></tr><tr><td>大杯 LARGE_EXTRA</td><td>+3</td></tr><tr><td>pudding</td><td>+3</td></tr><tr><td>pearls</td><td>+2</td></tr><tr><td>合计</td><td>20</td></tr></tbody></table><p><b>规则</b>：先取 MENU 的中杯价，遇到 \"L\" 加 3，再逐个加料加价。</p>"
    },
    {
     "id": "10.1-07",
     "level": 2,
     "type": "num",
     "q": "中杯 brown sugar pearl milk 加 red beans，价格是多少元？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">MENU = {                        # drink -&gt; price of a medium cup, in RMB\n    \"classic milk tea\": 10,\n    \"jasmine green tea\": 9,\n    \"lemon black tea\": 9,\n    \"taro milk tea\": 12,\n    \"mango green tea\": 13,\n    \"brown sugar pearl milk\": 14,\n    \"strawberry yogurt\": 15,\n    \"grape cheese tea\": 16,\n}\nLARGE_EXTRA = 3                 # a large cup costs 3 RMB more\nTOPPINGS = {                    # topping -&gt; price, in RMB\n    \"pearls\": 2,\n    \"pudding\": 3,\n    \"coconut jelly\": 2,\n    \"red beans\": 2,\n    \"aloe\": 2,\n    \"cheese foam\": 4,\n}\n\ndef order_price(order: dict) -&gt; int:\n    \"\"\"The price of the order, in RMB.\"\"\"\n    price = MENU[order[\"drink\"]]\n    if order[\"size\"] == \"L\":\n        price += LARGE_EXTRA\n    for topping in order[\"toppings\"]:\n        price += TOPPINGS[topping]\n    return price</pre>",
     "answer": 16,
     "tol": 0,
     "hint": "14 + 2，中杯没有 LARGE_EXTRA。",
     "sol": "<p><b>例子</b>：中杯不加杯型钱。</p><table class=\"tbl\"><thead><tr><th>项目</th><th>价格</th></tr></thead><tbody><tr><td>brown sugar pearl milk</td><td>14</td></tr><tr><td>red beans</td><td>+2</td></tr><tr><td>合计</td><td>16</td></tr></tbody></table><p><b>规则</b>：只有 size == \"L\" 才加 3；M 杯直接跳过这一段。</p>"
    },
    {
     "id": "10.1-08",
     "level": 3,
     "type": "mcq",
     "q": "read_order 为什么对 drink 用 lower()、对 size 用 upper()？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def to_minutes(clock: str) -&gt; int:\n    \"\"\"The minutes since midnight of a time \"HH:MM\".\"\"\"\n    return int(clock[:2]) * 60 + int(clock[3:])\n\ndef read_order(line: str) -&gt; dict:\n    \"\"\"One line of the till, as an order dict.\"\"\"\n    parts = line.split(\";\")\n    toppings = []\n    for piece in parts[4].split(\"+\"):\n        piece = piece.strip().lower()\n        if piece != \"\":\n            toppings.append(piece)\n    return {\n        \"minute\": to_minutes(parts[0].strip()),\n        \"name\": parts[1].strip(),\n        \"drink\": parts[2].strip().lower(),\n        \"size\": parts[3].strip().upper(),\n        \"toppings\": toppings,\n    }</pre>",
     "options": [
      "MENU 和 TOPPINGS 的键都是小写，而合法杯型只认大写 \"M\"/\"L\"，统一大小写后才能直接查表比较",
      "只是为了输出好看",
      "Python 查字典会自动忽略大小写",
      "不转换的话测试也能通过"
     ],
     "answerIndex": 0,
     "hint": "看 MENU 的键长什么样、is_valid 拿 size 和什么比较。",
     "sol": "<p><b>例子</b>：输入里写的是 \"Taro Milk Tea\" 和 \"l\"，表里存的是 \"taro milk tea\"，比较的是 \"M\"/\"L\"。</p><table class=\"tbl\"><thead><tr><th>字段</th><th>输入</th><th>归一化</th><th>表/判断</th></tr></thead><tbody><tr><td>drink</td><td>Taro Milk Tea</td><td>lower → taro milk tea</td><td>MENU 小写键</td></tr><tr><td>size</td><td>l</td><td>upper → L</td><td>\"M\"/\"L\"</td></tr></tbody></table><p><b>规则</b>：归一化的方向由「后面拿它跟谁比」决定，不是随便挑一个。</p>"
    },
    {
     "id": "10.1-09",
     "level": 2,
     "type": "mcq",
     "q": "is_valid 里判断杯型，哪种写法是错的（会把合法单拒掉）？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">MENU = {                        # drink -&gt; price of a medium cup, in RMB\n    \"classic milk tea\": 10,\n    \"jasmine green tea\": 9,\n    \"lemon black tea\": 9,\n    \"taro milk tea\": 12,\n    \"mango green tea\": 13,\n    \"brown sugar pearl milk\": 14,\n    \"strawberry yogurt\": 15,\n    \"grape cheese tea\": 16,\n}\nLARGE_EXTRA = 3                 # a large cup costs 3 RMB more\nTOPPINGS = {                    # topping -&gt; price, in RMB\n    \"pearls\": 2,\n    \"pudding\": 3,\n    \"coconut jelly\": 2,\n    \"red beans\": 2,\n    \"aloe\": 2,\n    \"cheese foam\": 4,\n}\n\ndef is_valid(order: dict) -&gt; bool:\n    \"\"\"True if the shop can make this order.\"\"\"\n    if order[\"drink\"] not in MENU:\n        return False\n    if order[\"size\"] not in (\"M\", \"L\"):\n        return False\n    for topping in order[\"toppings\"]:\n        if topping not in TOPPINGS:\n            return False\n    return True</pre>",
     "options": [
      "order[\"size\"] not in (\"M\", \"L\") → return False",
      "order[\"size\"] != \"M\" or order[\"size\"] != \"L\" → return False",
      "order[\"size\"] == \"XL\" → return False",
      "size 不在 M/L 的集合里就 False"
     ],
     "answerIndex": 1,
     "hint": "两个 != 用 or 连起来恒真",
     "sol": "<p><b>例子</b>：size = \"M\"：\"M\" != \"M\" 为假，\"M\" != \"L\" 为真，or 之后为真，合法单被拒。</p><table class=\"tbl\"><thead><tr><th>size</th><th>!= \"M\"</th><th>!= \"L\"</th><th>or 结果</th></tr></thead><tbody><tr><td>\"M\"</td><td>假</td><td>真</td><td>真（误拒）</td></tr><tr><td>\"XL\"</td><td>真</td><td>真</td><td>真（正确拒）</td></tr></tbody></table><p><b>规则</b>：要表达「既不是 M 也不是 L」用 not in；用 or 连两个不等号恒为真。</p>"
    },
    {
     "id": "10.1-10",
     "level": 1,
     "type": "mcq",
     "q": "s = \"AbC\"，执行 s.lower() 之后 s 是什么？",
     "options": [
      "\"AbC\"",
      "\"abc\"",
      "None",
      "报错"
     ],
     "answerIndex": 0,
     "hint": "字符串不可变，方法返回新串",
     "sol": "<p><b>例子</b>：只写 s.lower() 没有赋值，返回值被丢弃。</p><table class=\"tbl\"><thead><tr><th>表达式</th><th>值</th></tr></thead><tbody><tr><td>s.lower()</td><td>\"abc\"（临时新串）</td></tr><tr><td>s</td><td>\"AbC\"（没变）</td></tr></tbody></table><p><b>规则</b>：lower/strip/upper 都返回新串，必须赋值回去才生效。</p>"
    }
   ]
  },
  {
   "id": "10.2",
   "title": "Part 2：撤销与归并",
   "goal": "会写 cancel_undos 的栈与 merge_tills 的双指针归并，说清判空、同分钟顺序与剩余段处理。",
   "brief": "午间高峰先清账：收银机的记录里混着 UNDO 行，每个 UNDO 撤掉它前面还留着的最后一行。清完再把 A、B 两个柜台合成一条时间序——两条各自排好的表，用两根指针归并，不用重新排序。",
   "points": [
    "UNDO 撤销的是「结果里还留着的最后一行」，不是输入里的上一行；所以结果用一个栈 <code>kept</code> 维护，撤销就是 <code>pop</code>。",
    "空栈再遇 UNDO 表示没有可撤的，直接跳过；不判空就 <code>pop</code> 会抛 <code>IndexError: pop from empty list</code>。",
    "两个柜台各自已经按时间排好，合并只需要两根指针 <code>i</code>、<code>j</code>：谁的 <code>minute</code> 小先取谁。",
    "同一分钟用 <code>&lt;=</code> 取 A 柜，保证「同分钟 A 在前」；写 <code>&lt;</code> 会先取 B。",
    "一条表走完后，另一条剩下的要整段接上（两个 while）；归并 <code>O(n+m)</code> 时间、<code>O(n+m)</code> 空间，题目禁止 <code>sorted</code> / <code>.sort()</code>。"
   ],
   "examples": [
    {
     "q": "cancel_undos([\"a\", \"b\", \"UNDO\", \"c\"]) 返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def cancel_undos(lines):\n    \"\"\"The lines left, once each \"UNDO\" cancels the line before it.\"\"\"\n    kept = []\n    for line in lines:\n        if line == \"UNDO\":\n            if len(kept) &gt; 0:\n                kept.pop()\n        else:\n            kept.append(line)\n    return kept</pre>",
     "a": "[\"a\", \"c\"]。UNDO 撤掉还留着的最后一行 b，c 照常留下。"
    },
    {
     "q": "输入 [\"UNDO\", \"a\"]，开头的 UNDO 撤什么？",
     "a": "什么都不撤：kept 还是空的，UNDO 直接跳过；结果 [\"a\"]。"
    },
    {
     "q": "A 柜 Ana 10:00、Ivan 10:10；B 柜 Omar 10:05，归并后的顺序？",
     "a": "Ana、Omar、Ivan。先取 Ana（600），再取 Omar（605），A 柜剩下的 Ivan（610）整段接上。"
    }
   ],
   "problems": [
    {
     "id": "10.2-01",
     "level": 1,
     "type": "mcq",
     "q": "cancel_undos 遇到一个 UNDO 时，撤销的是哪一行？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def cancel_undos(lines):\n    \"\"\"The lines left, once each \"UNDO\" cancels the line before it.\"\"\"\n    kept = []\n    for line in lines:\n        if line == \"UNDO\":\n            if len(kept) &gt; 0:\n                kept.pop()\n        else:\n            kept.append(line)\n    return kept</pre>",
     "options": [
      "输入里紧挨在它前面的那一行，不管那行是否已被撤销",
      "当前结果里还留着的最后一行",
      "整段列表的第一行",
      "所有 UNDO 之前的全部行"
     ],
     "answerIndex": 1,
     "hint": "输入 a、b、UNDO、UNDO、c：第二个 UNDO 撤谁？",
     "sol": "<p><b>例子</b>：[\"a\", \"b\", \"UNDO\", \"UNDO\", \"c\"]：第一个 UNDO 撤 b，结果 [a]；第二个 UNDO 撤 a，结果 []；c 最后留下。</p><table class=\"tbl\"><thead><tr><th>行</th><th>动作</th><th>kept</th></tr></thead><tbody><tr><td>a</td><td>留下</td><td>[a]</td></tr><tr><td>b</td><td>留下</td><td>[a, b]</td></tr><tr><td>UNDO</td><td>撤 b</td><td>[a]</td></tr><tr><td>UNDO</td><td>撤 a</td><td>[]</td></tr><tr><td>c</td><td>留下</td><td>[c]</td></tr></tbody></table><p><b>规则</b>：UNDO 撤的是「结果里最后一行」；连续两个 UNDO 会把 a 也撤掉。</p>"
    },
    {
     "id": "10.2-02",
     "level": 2,
     "type": "num",
     "q": "cancel_undos([\"a\", \"UNDO\", \"UNDO\", \"b\"]) 返回列表的长度是多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def cancel_undos(lines):\n    \"\"\"The lines left, once each \"UNDO\" cancels the line before it.\"\"\"\n    kept = []\n    for line in lines:\n        if line == \"UNDO\":\n            if len(kept) &gt; 0:\n                kept.pop()\n        else:\n            kept.append(line)\n    return kept</pre>",
     "answer": 1,
     "tol": 0,
     "hint": "第一个 UNDO 撤 a；第二个 UNDO 时 kept 已经空了。",
     "sol": "<p><b>例子</b>：输入四行：a、UNDO、UNDO、b。</p><table class=\"tbl\"><thead><tr><th>行</th><th>动作</th><th>kept</th></tr></thead><tbody><tr><td>a</td><td>push a</td><td>[a]</td></tr><tr><td>UNDO</td><td>pop a</td><td>[]</td></tr><tr><td>UNDO</td><td>空栈，跳过</td><td>[]</td></tr><tr><td>b</td><td>push b</td><td>[b]</td></tr></tbody></table><p><b>规则</b>：最后只剩 [b]，长度 1；空栈上的 UNDO 是空操作，不报错。</p>"
    },
    {
     "id": "10.2-03",
     "level": 1,
     "type": "fill",
     "q": "cancel_undos([]) 返回什么？（写成 Python 列表）<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def cancel_undos(lines):\n    \"\"\"The lines left, once each \"UNDO\" cancels the line before it.\"\"\"\n    kept = []\n    for line in lines:\n        if line == \"UNDO\":\n            if len(kept) &gt; 0:\n                kept.pop()\n        else:\n            kept.append(line)\n    return kept</pre>",
     "answerAny": [
      "[]"
     ],
     "hint": "没有行，for 循环一次也不执行。",
     "sol": "<p><b>例子</b>：空列表进函数，kept 从 [] 开始，循环不执行，直接返回。</p><table class=\"tbl\"><thead><tr><th>输入</th><th>循环次数</th><th>返回</th></tr></thead><tbody><tr><td>[]</td><td>0</td><td>[]</td></tr></tbody></table><p><b>规则</b>：没有行就没有可撤的，返回空列表。</p>"
    },
    {
     "id": "10.2-04",
     "level": 2,
     "type": "mcq",
     "q": "为什么 UNDO 分支要写成 if len(kept) > 0: kept.pop()？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def cancel_undos(lines):\n    \"\"\"The lines left, once each \"UNDO\" cancels the line before it.\"\"\"\n    kept = []\n    for line in lines:\n        if line == \"UNDO\":\n            if len(kept) &gt; 0:\n                kept.pop()\n        else:\n            kept.append(line)\n    return kept</pre>",
     "options": [
      "空列表上 pop 会抛 IndexError，先判空才安全",
      "pop 会自动清空列表，加 if 是为了保留一个",
      "没有区别，写不写都对",
      "因为要先给 kept 排序"
     ],
     "answerIndex": 0,
     "hint": "试试 [\"UNDO\"] 这一行输入。",
     "sol": "<p><b>例子</b>：输入 [\"UNDO\"]：kept 还是空的，直接 pop() 会抛 IndexError: pop from empty list。</p><table class=\"tbl\"><thead><tr><th>输入</th><th>kept</th><th>直接 pop</th><th>判空后</th></tr></thead><tbody><tr><td>UNDO</td><td>[]</td><td>IndexError</td><td>跳过，返回 []</td></tr></tbody></table><p><b>规则</b>：撤销之前先问「还有东西可撤吗」，条件就是 len(kept) > 0。</p>"
    },
    {
     "id": "10.2-05",
     "level": 2,
     "type": "num",
     "q": "归并 A=[600, 700]、B=[650]，用 till_a[i][\"minute\"] <= till_b[j][\"minute\"] 比较，一共比较几次？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def merge_tills(till_a, till_b):\n    \"\"\"All the orders of the two tills, in time order.\"\"\"\n    orders = []\n    i = 0\n    j = 0\n    while i &lt; len(till_a) and j &lt; len(till_b):\n        if till_a[i][\"minute\"] &lt;= till_b[j][\"minute\"]:\n            orders.append(till_a[i])\n            i = i + 1\n        else:\n            orders.append(till_b[j])\n            j = j + 1\n    while i &lt; len(till_a):\n        orders.append(till_a[i])\n        i = i + 1\n    while j &lt; len(till_b):\n        orders.append(till_b[j])\n        j = j + 1\n    return orders</pre>",
     "answer": 2,
     "tol": 0,
     "hint": "A 的第一个和 B 比一次，A 的第二个再和 B 比一次；B 走完后剩余整段接上，不再比较。",
     "sol": "<p><b>例子</b>：两条表：A 的订单在 600、700；B 的订单在 650。</p><table class=\"tbl\"><thead><tr><th>步</th><th>i / j</th><th>比较</th><th>取谁</th></tr></thead><tbody><tr><td>1</td><td>0 / 0</td><td>600 <= 650 成立</td><td>A 的 600，i 变 1</td></tr><tr><td>2</td><td>1 / 0</td><td>700 <= 650 不成立</td><td>B 的 650，j 变 1</td></tr><tr><td>—</td><td>1 / 1</td><td>j 走完，不再比较</td><td>A 剩余的 700 整段接上</td></tr></tbody></table><p><b>规则</b>：归并只比较到一条表走完，剩下的整段接上；总比较 2 次。</p>"
    },
    {
     "id": "10.2-06",
     "level": 1,
     "type": "mcq",
     "q": "两个柜台同一分钟各来一单，为什么取 A 用 <= 而不是 <？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def merge_tills(till_a, till_b):\n    \"\"\"All the orders of the two tills, in time order.\"\"\"\n    orders = []\n    i = 0\n    j = 0\n    while i &lt; len(till_a) and j &lt; len(till_b):\n        if till_a[i][\"minute\"] &lt;= till_b[j][\"minute\"]:\n            orders.append(till_a[i])\n            i = i + 1\n        else:\n            orders.append(till_b[j])\n            j = j + 1\n    while i &lt; len(till_a):\n        orders.append(till_a[i])\n        i = i + 1\n    while j &lt; len(till_b):\n        orders.append(till_b[j])\n        j = j + 1\n    return orders</pre>",
     "options": [
      "保证同一分钟时 A 柜的单排在前面（题目要求）",
      "让循环少跑一次",
      "防止 i 越界",
      "让 B 柜的单排在前面"
     ],
     "answerIndex": 0,
     "hint": "相等的时候，< 会走 else 分支。",
     "sol": "<p><b>例子</b>：A 柜 600、B 柜 600：600 <= 600 成立，先取 A；600 < 600 不成立，会先取 B。</p><table class=\"tbl\"><thead><tr><th>比较符</th><th>600 vs 600</th><th>先取</th></tr></thead><tbody><tr><td><=</td><td>成立</td><td>A</td></tr><tr><td><</td><td>不成立</td><td>B</td></tr></tbody></table><p><b>规则</b>：相等时的先后由比较符决定；题目要求同分钟 A 在前。</p>"
    },
    {
     "id": "10.2-07",
     "level": 1,
     "type": "num",
     "q": "merge_tills([], []) 返回列表的长度是多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def merge_tills(till_a, till_b):\n    \"\"\"All the orders of the two tills, in time order.\"\"\"\n    orders = []\n    i = 0\n    j = 0\n    while i &lt; len(till_a) and j &lt; len(till_b):\n        if till_a[i][\"minute\"] &lt;= till_b[j][\"minute\"]:\n            orders.append(till_a[i])\n            i = i + 1\n        else:\n            orders.append(till_b[j])\n            j = j + 1\n    while i &lt; len(till_a):\n        orders.append(till_a[i])\n        i = i + 1\n    while j &lt; len(till_b):\n        orders.append(till_b[j])\n        j = j + 1\n    return orders</pre>",
     "answer": 0,
     "tol": 0,
     "hint": "两个空表，主循环和两个尾部 while 都不进。",
     "sol": "<p><b>例子</b>：merge_tills([], [])：i=0、j=0，两边都走完，orders 一直是空的。</p><table class=\"tbl\"><thead><tr><th>输入</th><th>主循环</th><th>尾部 while</th><th>返回</th></tr></thead><tbody><tr><td>[] 与 []</td><td>不执行</td><td>都不执行</td><td>[]</td></tr></tbody></table><p><b>规则</b>：空表归并还是空表，长度 0。</p>"
    },
    {
     "id": "10.2-08",
     "level": 3,
     "type": "num",
     "q": "cancel_undos([\"a\", \"b\", \"UNDO\", \"UNDO\", \"UNDO\"]) 里，kept.pop() 一共执行几次？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def cancel_undos(lines):\n    \"\"\"The lines left, once each \"UNDO\" cancels the line before it.\"\"\"\n    kept = []\n    for line in lines:\n        if line == \"UNDO\":\n            if len(kept) &gt; 0:\n                kept.pop()\n        else:\n            kept.append(line)\n    return kept</pre>",
     "answer": 2,
     "tol": 0,
     "hint": "第三个 UNDO 到来时，kept 已经空了。",
     "sol": "<p><b>例子</b>：三行数据、三个 UNDO。</p><table class=\"tbl\"><thead><tr><th>行</th><th>动作</th><th>kept</th><th>pop 次数</th></tr></thead><tbody><tr><td>a</td><td>append</td><td>[a]</td><td>0</td></tr><tr><td>b</td><td>append</td><td>[a, b]</td><td>0</td></tr><tr><td>UNDO</td><td>pop b</td><td>[a]</td><td>1</td></tr><tr><td>UNDO</td><td>pop a</td><td>[]</td><td>2</td></tr><tr><td>UNDO</td><td>空栈，跳过</td><td>[]</td><td>2</td></tr></tbody></table><p><b>规则</b>：pop 次数 = 有行可撤的 UNDO 个数 = 2，第三个 UNDO 不做事。</p>"
    },
    {
     "id": "10.2-09",
     "level": 3,
     "type": "mcq",
     "q": "关于 merge_tills 的代价，哪句正确？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def merge_tills(till_a, till_b):\n    \"\"\"All the orders of the two tills, in time order.\"\"\"\n    orders = []\n    i = 0\n    j = 0\n    while i &lt; len(till_a) and j &lt; len(till_b):\n        if till_a[i][\"minute\"] &lt;= till_b[j][\"minute\"]:\n            orders.append(till_a[i])\n            i = i + 1\n        else:\n            orders.append(till_b[j])\n            j = j + 1\n    while i &lt; len(till_a):\n        orders.append(till_a[i])\n        i = i + 1\n    while j &lt; len(till_b):\n        orders.append(till_b[j])\n        j = j + 1\n    return orders</pre>",
     "options": [
      "时间 O(n+m)、额外空间 O(n+m)；用 sorted 会变成 O((n+m) log(n+m))，还浪费了已排好的顺序",
      "时间 O(n log n)，因为归并要先排序",
      "时间 O(n+m)、额外空间 O(1)",
      "必须用 sorted 才能保证顺序正确"
     ],
     "answerIndex": 0,
     "hint": "结果要新建一条长度 n+m 的列表。",
     "sol": "<p><b>例子</b>：两条表各自已经有序，归并只做一次线性扫描；sorted 会重新排序。</p><table class=\"tbl\"><thead><tr><th>做法</th><th>时间</th><th>额外空间</th><th>要不要已排好</th></tr></thead><tbody><tr><td>归并（两根指针）</td><td>O(n+m)</td><td>O(n+m)</td><td>要，题目已保证</td></tr><tr><td>sorted 再合并</td><td>O((n+m) log(n+m))</td><td>O(n+m)</td><td>不要</td></tr></tbody></table><p><b>规则</b>：已排好的两条表用归并最省；题目也明确禁止 sorted / .sort()。</p>"
    },
    {
     "id": "10.2-10",
     "level": 3,
     "type": "mcq",
     "q": "两个已排序列表各 150,000 条，归并能在 1 秒内做完，根本原因是：<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def merge_tills(till_a, till_b):\n    \"\"\"All the orders of the two tills, in time order.\"\"\"\n    orders = []\n    i = 0\n    j = 0\n    while i &lt; len(till_a) and j &lt; len(till_b):\n        if till_a[i][\"minute\"] &lt;= till_b[j][\"minute\"]:\n            orders.append(till_a[i])\n            i = i + 1\n        else:\n            orders.append(till_b[j])\n            j = j + 1\n    while i &lt; len(till_a):\n        orders.append(till_a[i])\n        i = i + 1\n    while j &lt; len(till_b):\n        orders.append(till_b[j])\n        j = j + 1\n    return orders</pre>",
     "options": [
      "Python 的列表快",
      "用了 sorted",
      "两个指针各扫一遍，每个订单只取一次",
      "订单数量其实不大"
     ],
     "answerIndex": 2,
     "hint": "两个柜台本来就有序",
     "sol": "<p><b>例子</b>：两个列表都已按 minute 排好，双指针归并每个订单只处理一次。</p><table class=\"tbl\"><thead><tr><th>做法</th><th>复杂度</th><th>本题</th></tr></thead><tbody><tr><td>双指针归并</td><td>O(n+m)</td><td>0.02 秒</td></tr><tr><td>sorted</td><td>O(n log n)</td><td>违反规则</td></tr></tbody></table><p><b>规则</b>：有序表合并是线性；重新排序既慢又违规。</p>"
    }
   ]
  },
  {
   "id": "10.3",
   "title": "Part 2：队列出杯与最长等待",
   "goal": "会写 run_counter 的队列模拟与 longest_wait 的一次扫描，说清时间对齐与并列规则。",
   "brief": "只有一台咖啡机，先到先做。订单已经按时间排好，票号就是下标。机器空出来的时刻记 free_at，等着的人放 deque；每分钟先收这一分钟到的人，再看机器能不能开工。",
   "points": [
    "票号 = 订单在 <code>orders</code> 里的下标；队列里存票号，要订单时用 <code>orders[ticket]</code>，不要复制订单。",
    "循环条件是「还有人没到<b>或</b>队列非空」：<code>next_ticket &lt; len(orders) or len(queue) &gt; 0</code>；少一个就会漏单或空转。",
    "每分钟三步：这一分钟到的人入队 → 机器空且有人就出队开工 → 时钟 +1；机器一个时刻只做一杯。",
    "开工前若 <code>free_at &lt; minute</code>，要把它修正成 <code>minute</code>：机器空闲过一段，起算点是现在，不是旧时刻。",
    "出杯时间 <code>ready[t] = free_at + make_time(orders[t])</code>，随后 <code>free_at = ready[t]</code>；<code>longest_wait</code> 扫一遍取最大 wait，并列保留小票号。"
   ],
   "examples": [
    {
     "q": "Mila 600 分到（做 5 分钟），Theo 601 分到（做 2 分钟），run_counter 返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter(orders):\n    \"\"\"The minute each ticket is ready.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)          # ready[t]: the minute ticket t is ready\n    queue = deque()                    # the tickets of the people waiting\n    next_ticket = 0                    # the next customer to arrive\n    free_at = 0                        # the barista is free from this minute\n    minute = orders[0][\"minute\"]       # the clock starts at the first order\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        # 1. Everyone who arrives at this minute joins the back of the queue.\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        # 2. If the barista is free and someone waits, serve the front ticket.\n        if len(queue) &gt; 0 and free_at &lt;= minute:\n            ticket = queue.popleft()\n            if free_at &lt; minute:\n                free_at = minute\n            ready[ticket] = free_at + make_time(orders[ticket])\n            free_at = ready[ticket]\n        # 3. One minute passes.\n        minute = minute + 1\n    return ready</pre>",
     "a": "[605, 607]。Mila 先做，605 出杯；机器 605 才空，Theo 607 出杯。"
    },
    {
     "q": "三人 600（3 分）、601（2 分）、602（2 分），三张票的 ready 分别是什么？",
     "a": "[603, 605, 607]。机器一刻不停地做到 607。"
    },
    {
     "q": "run_counter([]) 返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter(orders):\n    \"\"\"The minute each ticket is ready.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)          # ready[t]: the minute ticket t is ready\n    queue = deque()                    # the tickets of the people waiting\n    next_ticket = 0                    # the next customer to arrive\n    free_at = 0                        # the barista is free from this minute\n    minute = orders[0][\"minute\"]       # the clock starts at the first order\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        # 1. Everyone who arrives at this minute joins the back of the queue.\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        # 2. If the barista is free and someone waits, serve the front ticket.\n        if len(queue) &gt; 0 and free_at &lt;= minute:\n            ticket = queue.popleft()\n            if free_at &lt; minute:\n                free_at = minute\n            ready[ticket] = free_at + make_time(orders[ticket])\n            free_at = ready[ticket]\n        # 3. One minute passes.\n        minute = minute + 1\n    return ready</pre>",
     "a": "[]。函数第一行就判空返回。"
    }
   ],
   "problems": [
    {
     "id": "10.3-01",
     "level": 1,
     "type": "num",
     "q": "Mila 600 分到（做 5 分钟），Theo 601 分到（做 2 分钟）。run_counter 返回的 ready 里，Theo 的 ready 是多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter(orders):\n    \"\"\"The minute each ticket is ready.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)          # ready[t]: the minute ticket t is ready\n    queue = deque()                    # the tickets of the people waiting\n    next_ticket = 0                    # the next customer to arrive\n    free_at = 0                        # the barista is free from this minute\n    minute = orders[0][\"minute\"]       # the clock starts at the first order\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        # 1. Everyone who arrives at this minute joins the back of the queue.\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        # 2. If the barista is free and someone waits, serve the front ticket.\n        if len(queue) &gt; 0 and free_at &lt;= minute:\n            ticket = queue.popleft()\n            if free_at &lt; minute:\n                free_at = minute\n            ready[ticket] = free_at + make_time(orders[ticket])\n            free_at = ready[ticket]\n        # 3. One minute passes.\n        minute = minute + 1\n    return ready</pre>",
     "answer": 607,
     "tol": 0,
     "hint": "Mila 605 出杯之后，机器才空出来。",
     "sol": "<p><b>例子</b>：两人：Mila 600 到，Theo 601 到。</p><table class=\"tbl\"><thead><tr><th>minute</th><th>谁到</th><th>谁做</th><th>ready</th><th>free_at</th></tr></thead><tbody><tr><td>600</td><td>Mila</td><td>Mila</td><td>605</td><td>605</td></tr><tr><td>601</td><td>Theo</td><td>—</td><td>—</td><td>605</td></tr><tr><td>602–604</td><td>—</td><td>—</td><td>—</td><td>605</td></tr><tr><td>605</td><td>—</td><td>Theo</td><td>607</td><td>607</td></tr></tbody></table><p><b>规则</b>：机器 605 才空，Theo 601 到也要等到 605 才开工，607 出杯。</p>"
    },
    {
     "id": "10.3-02",
     "level": 2,
     "type": "mcq",
     "q": "第 2 步里 if free_at < minute: free_at = minute 的作用是什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter(orders):\n    \"\"\"The minute each ticket is ready.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)          # ready[t]: the minute ticket t is ready\n    queue = deque()                    # the tickets of the people waiting\n    next_ticket = 0                    # the next customer to arrive\n    free_at = 0                        # the barista is free from this minute\n    minute = orders[0][\"minute\"]       # the clock starts at the first order\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        # 1. Everyone who arrives at this minute joins the back of the queue.\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        # 2. If the barista is free and someone waits, serve the front ticket.\n        if len(queue) &gt; 0 and free_at &lt;= minute:\n            ticket = queue.popleft()\n            if free_at &lt; minute:\n                free_at = minute\n            ready[ticket] = free_at + make_time(orders[ticket])\n            free_at = ready[ticket]\n        # 3. One minute passes.\n        minute = minute + 1\n    return ready</pre>",
     "options": [
      "机器空闲过一段时，把开工时间修正为当前分钟，避免出杯时间算早",
      "清空队列",
      "防止 orders 越界",
      "记录顾客到达时间"
     ],
     "answerIndex": 0,
     "hint": "第一单 600 到，free_at 初始是 0；不修正的话 ready 会是多少？",
     "sol": "<p><b>例子</b>：第一单 Mila 600 到、做 5 分钟；free_at 初始是 0。</p><table class=\"tbl\"><thead><tr><th>free_at 处理</th><th>开工时刻</th><th>ready</th></tr></thead><tbody><tr><td>不修正</td><td>0（凌晨 0:00）</td><td>5（凌晨 0:05）</td></tr><tr><td>free_at = minute</td><td>600</td><td>605</td></tr></tbody></table><p><b>规则</b>：free_at 是机器的可用时刻，不能早于现在；空闲之后开工，起算点是当前分钟。</p>"
    },
    {
     "id": "10.3-03",
     "level": 2,
     "type": "num",
     "q": "三人 600（3 分）、601（2 分）、602（2 分）。run_counter 返回的第三个值（票 2 的 ready）是多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter(orders):\n    \"\"\"The minute each ticket is ready.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)          # ready[t]: the minute ticket t is ready\n    queue = deque()                    # the tickets of the people waiting\n    next_ticket = 0                    # the next customer to arrive\n    free_at = 0                        # the barista is free from this minute\n    minute = orders[0][\"minute\"]       # the clock starts at the first order\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        # 1. Everyone who arrives at this minute joins the back of the queue.\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        # 2. If the barista is free and someone waits, serve the front ticket.\n        if len(queue) &gt; 0 and free_at &lt;= minute:\n            ticket = queue.popleft()\n            if free_at &lt; minute:\n                free_at = minute\n            ready[ticket] = free_at + make_time(orders[ticket])\n            free_at = ready[ticket]\n        # 3. One minute passes.\n        minute = minute + 1\n    return ready</pre>",
     "answer": 607,
     "tol": 0,
     "hint": "票 0 603 出杯，票 1 605 出杯；票 2 等机器。",
     "sol": "<p><b>例子</b>：三张票按 FIFO：0、1、2。</p><table class=\"tbl\"><thead><tr><th>minute</th><th>谁做</th><th>ready</th><th>free_at</th></tr></thead><tbody><tr><td>600</td><td>票 0</td><td>603</td><td>603</td></tr><tr><td>601</td><td>—</td><td>—</td><td>603</td></tr><tr><td>602</td><td>—</td><td>—</td><td>603</td></tr><tr><td>603</td><td>票 1</td><td>605</td><td>605</td></tr><tr><td>604</td><td>—</td><td>—</td><td>605</td></tr><tr><td>605</td><td>票 2</td><td>607</td><td>607</td></tr></tbody></table><p><b>规则</b>：票 2 等到 605 才开工，做 2 分钟，607 出杯。</p>"
    },
    {
     "id": "10.3-04",
     "level": 1,
     "type": "num",
     "q": "两人 600（2 分）、610（2 分），票 1 的 ready 是多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter(orders):\n    \"\"\"The minute each ticket is ready.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)          # ready[t]: the minute ticket t is ready\n    queue = deque()                    # the tickets of the people waiting\n    next_ticket = 0                    # the next customer to arrive\n    free_at = 0                        # the barista is free from this minute\n    minute = orders[0][\"minute\"]       # the clock starts at the first order\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        # 1. Everyone who arrives at this minute joins the back of the queue.\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        # 2. If the barista is free and someone waits, serve the front ticket.\n        if len(queue) &gt; 0 and free_at &lt;= minute:\n            ticket = queue.popleft()\n            if free_at &lt; minute:\n                free_at = minute\n            ready[ticket] = free_at + make_time(orders[ticket])\n            free_at = ready[ticket]\n        # 3. One minute passes.\n        minute = minute + 1\n    return ready</pre>",
     "answer": 612,
     "tol": 0,
     "hint": "机器 602 就空出来了，但第二个人 610 才到。",
     "sol": "<p><b>例子</b>：第一单 600 到，第二单 610 到。</p><table class=\"tbl\"><thead><tr><th>minute</th><th>谁做</th><th>ready</th><th>free_at</th></tr></thead><tbody><tr><td>600</td><td>票 0</td><td>602</td><td>602</td></tr><tr><td>602–609</td><td>—</td><td>—</td><td>602</td></tr><tr><td>610</td><td>票 1</td><td>612</td><td>612</td></tr></tbody></table><p><b>规则</b>：机器 602 空，等到 610 才有人；开工时 free_at 从 602 修正为 610，612 出杯。</p>"
    },
    {
     "id": "10.3-05",
     "level": 1,
     "type": "num",
     "q": "三人 600、601、602 到，ready = [605, 607, 610]。longest_wait 返回哪张票？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def longest_wait(orders, ready):\n    \"\"\"The ticket of the customer who waited the longest.\"\"\"\n    if len(orders) == 0:\n        return -1\n    best_ticket = 0\n    best_wait = ready[0] - orders[0][\"minute\"]\n    for t in range(1, len(orders)):\n        wait = ready[t] - orders[t][\"minute\"]\n        if wait &gt; best_wait:               # strict: the smaller ticket wins a tie\n            best_wait = wait\n            best_ticket = t\n    return best_ticket</pre>",
     "answer": 2,
     "tol": 0,
     "hint": "等待分别 5、6、8 分钟。",
     "sol": "<p><b>例子</b>：wait[t] = ready[t] - orders[t][\"minute\"]。</p><table class=\"tbl\"><thead><tr><th>票</th><th>到</th><th>ready</th><th>wait</th></tr></thead><tbody><tr><td>0</td><td>600</td><td>605</td><td>5</td></tr><tr><td>1</td><td>601</td><td>607</td><td>6</td></tr><tr><td>2</td><td>602</td><td>610</td><td>8</td></tr></tbody></table><p><b>规则</b>：最大等待 8 分钟在票 2，返回 2。</p>"
    },
    {
     "id": "10.3-06",
     "level": 2,
     "type": "mcq",
     "q": "三张票的等待都是 4 分钟，longest_wait 应返回哪张票？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def longest_wait(orders, ready):\n    \"\"\"The ticket of the customer who waited the longest.\"\"\"\n    if len(orders) == 0:\n        return -1\n    best_ticket = 0\n    best_wait = ready[0] - orders[0][\"minute\"]\n    for t in range(1, len(orders)):\n        wait = ready[t] - orders[t][\"minute\"]\n        if wait &gt; best_wait:               # strict: the smaller ticket wins a tie\n            best_wait = wait\n            best_ticket = t\n    return best_ticket</pre>",
     "options": [
      "0",
      "1",
      "2",
      "-1"
     ],
     "answerIndex": 0,
     "hint": "题目要求并列时取更小的票号。",
     "sol": "<p><b>例子</b>：还是 600、601、602 到，ready = [604, 605, 606]，wait 全是 4。</p><table class=\"tbl\"><thead><tr><th>票</th><th>wait</th><th>与 best_wait 比</th><th>best_ticket</th></tr></thead><tbody><tr><td>0</td><td>4</td><td>初始</td><td>0</td></tr><tr><td>1</td><td>4</td><td>4 > 4 不成立</td><td>0</td></tr><tr><td>2</td><td>4</td><td>4 > 4 不成立</td><td>0</td></tr></tbody></table><p><b>规则</b>：循环只在 wait 严格大于 best_wait 时更新，并列自然保留小票号。</p>"
    },
    {
     "id": "10.3-07",
     "level": 1,
     "type": "fill",
     "q": "run_counter([]) 返回什么？（写成 Python 列表）<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter(orders):\n    \"\"\"The minute each ticket is ready.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)          # ready[t]: the minute ticket t is ready\n    queue = deque()                    # the tickets of the people waiting\n    next_ticket = 0                    # the next customer to arrive\n    free_at = 0                        # the barista is free from this minute\n    minute = orders[0][\"minute\"]       # the clock starts at the first order\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        # 1. Everyone who arrives at this minute joins the back of the queue.\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        # 2. If the barista is free and someone waits, serve the front ticket.\n        if len(queue) &gt; 0 and free_at &lt;= minute:\n            ticket = queue.popleft()\n            if free_at &lt; minute:\n                free_at = minute\n            ready[ticket] = free_at + make_time(orders[ticket])\n            free_at = ready[ticket]\n        # 3. One minute passes.\n        minute = minute + 1\n    return ready</pre>",
     "answerAny": [
      "[]"
     ],
     "hint": "函数第一行就判空返回。",
     "sol": "<p><b>例子</b>：空订单进函数，先判 len(orders) == 0。</p><table class=\"tbl\"><thead><tr><th>输入</th><th>返回</th></tr></thead><tbody><tr><td>[]</td><td>[]</td></tr></tbody></table><p><b>规则</b>：没有订单就没有出杯时间，返回空列表。</p>"
    },
    {
     "id": "10.3-08",
     "level": 3,
     "type": "num",
     "q": "两张票都在 600 分到，各做 2 分钟，一台机器。票 1 的 ready 是多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter(orders):\n    \"\"\"The minute each ticket is ready.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)          # ready[t]: the minute ticket t is ready\n    queue = deque()                    # the tickets of the people waiting\n    next_ticket = 0                    # the next customer to arrive\n    free_at = 0                        # the barista is free from this minute\n    minute = orders[0][\"minute\"]       # the clock starts at the first order\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        # 1. Everyone who arrives at this minute joins the back of the queue.\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        # 2. If the barista is free and someone waits, serve the front ticket.\n        if len(queue) &gt; 0 and free_at &lt;= minute:\n            ticket = queue.popleft()\n            if free_at &lt; minute:\n                free_at = minute\n            ready[ticket] = free_at + make_time(orders[ticket])\n            free_at = ready[ticket]\n        # 3. One minute passes.\n        minute = minute + 1\n    return ready</pre>",
     "answer": 604,
     "tol": 0,
     "hint": "先到先做：同分钟按入队顺序，票 0 先做。",
     "sol": "<p><b>例子</b>：同一分钟来了两张票，一起入队。</p><table class=\"tbl\"><thead><tr><th>minute</th><th>谁做</th><th>ready</th><th>free_at</th></tr></thead><tbody><tr><td>600</td><td>票 0</td><td>602</td><td>602</td></tr><tr><td>602</td><td>票 1</td><td>604</td><td>604</td></tr></tbody></table><p><b>规则</b>：票 0 先做，602 出杯；票 1 602 才开工，604 出杯。</p>"
    },
    {
     "id": "10.3-09",
     "level": 2,
     "type": "mcq",
     "q": "队列为什么用 deque 的 popleft，而不是 list 的 pop(0)？",
     "options": [
      "popleft 是 O(1)；list.pop(0) 要把后面所有元素前移，是 O(n)",
      "popleft 更省内存",
      "list.pop(0) 会抛 IndexError",
      "两者完全一样"
     ],
     "answerIndex": 0,
     "hint": "想一想 list 的元素在内存里是怎么放的。",
     "sol": "<p><b>例子</b>：同一件事：从队头取一个人。</p><table class=\"tbl\"><thead><tr><th>操作</th><th>list</th><th>deque</th></tr></thead><tbody><tr><td>头部取出</td><td>pop(0)，O(n)</td><td>popleft()，O(1)</td></tr><tr><td>尾部加入</td><td>append，O(1)</td><td>append，O(1)</td></tr></tbody></table><p><b>规则</b>：队列天天在头部取人，deque 的 popleft 才是 O(1)；list.pop(0) 每次都要整体左移。</p>"
    }
   ]
  },
  {
   "id": "10.4",
   "title": "Part 3：打烊结算",
   "goal": "会用字典累加、小时分桶、集合交集、三轮选择写出 Part 3 的四个统计函数。",
   "brief": "打烊后算四件事：每人花销、最忙小时、昨天来今天又来的回头客、金额前三名。全用字典、集合与三轮比较。",
   "points": [
    "<code>spent_by_name</code> 用 dict 累加：<code>spent[name] = spent.get(name, 0) + order_price(order)</code>。",
    "<code>busiest_hour</code> 把 <code>minute // 60</code> 当桶；统计后遍历，只有 <code>counts[hour] &gt; best_count</code> 才换，保证并列取更早的小时。",
    "<code>came_back</code> 先把昨天的名字放进 <code>set</code>（查找 O(1)），再按今天的订单顺序扫；<code>seen</code> 去重并保留第一次出现的顺序。",
    "<code>top_three</code> 做三轮选择：每轮只在「还没进 top」的人里找最大；并列时严格大于才替换，保留 spent 里先出现的人。",
    "题目禁止 <code>sorted</code> / <code>.sort()</code> / <code>max()</code> 时，考的就是自己写选择；结果要按金额从大到小。"
   ],
   "examples": [
    {
     "q": "Ana 先付 20、Omar 付 12、Ana 再付 20，spent_by_name 返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">MENU = {                        # drink -&gt; price of a medium cup, in RMB\n    \"classic milk tea\": 10,\n    \"jasmine green tea\": 9,\n    \"lemon black tea\": 9,\n    \"taro milk tea\": 12,\n    \"mango green tea\": 13,\n    \"brown sugar pearl milk\": 14,\n    \"strawberry yogurt\": 15,\n    \"grape cheese tea\": 16,\n}\nLARGE_EXTRA = 3                 # a large cup costs 3 RMB more\nTOPPINGS = {                    # topping -&gt; price, in RMB\n    \"pearls\": 2,\n    \"pudding\": 3,\n    \"coconut jelly\": 2,\n    \"red beans\": 2,\n    \"aloe\": 2,\n    \"cheese foam\": 4,\n}\n\ndef order_price(order: dict) -&gt; int:\n    \"\"\"The price of the order, in RMB.\"\"\"\n    price = MENU[order[\"drink\"]]\n    if order[\"size\"] == \"L\":\n        price += LARGE_EXTRA\n    for topping in order[\"toppings\"]:\n        price += TOPPINGS[topping]\n    return price\n\ndef spent_by_name(orders: list[dict]) -&gt; dict[str, int]:\n    \"\"\"Name -&gt; the money that customer spent, in RMB.\"\"\"\n    spent = {}\n    for order in orders:\n        name = order[\"name\"]\n        spent[name] = spent.get(name, 0) + order_price(order)\n    return spent</pre>",
     "a": "{\"Ana\": 40, \"Omar\": 12}。同一个名字累加，不是覆盖。"
    },
    {
     "q": "订单在 08:10、12:05、12:40、13:00、13:30，busiest_hour 返回几？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def busiest_hour(orders: list[dict]) -&gt; int:\n    \"\"\"The hour with the most orders.\"\"\"\n    counts = {}\n    for order in orders:\n        hour = order[\"minute\"] // 60\n        counts[hour] = counts.get(hour, 0) + 1\n    best_hour = None\n    best_count = 0\n    for hour in counts:\n        if counts[hour] &gt; best_count:\n            best_count = counts[hour]\n            best_hour = hour\n    return best_hour</pre>",
     "a": "12。12 点有 2 单，8 点、13 点各 1 单。"
    },
    {
     "q": "昨天 Ana、Omar、Ivan；今天 Lina、Omar、Ana、Omar。came_back 返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def came_back(orders: list[dict], yesterday: list[dict]) -&gt; list[str]:\n    \"\"\"Today's customers who also came yesterday.\"\"\"\n    yesterday_names = set()\n    for order in yesterday:\n        yesterday_names.add(order[\"name\"])\n    seen = set()\n    result = []\n    for order in orders:\n        name = order[\"name\"]\n        if name in yesterday_names and name not in seen:\n            seen.add(name)\n            result.append(name)\n    return result</pre>",
     "a": "[\"Omar\", \"Ana\"]。Omar 今天出现两次，但每个名字只记一次，按今天第一次出现的顺序。"
    }
   ],
   "problems": [
    {
     "id": "10.4-01",
     "level": 1,
     "type": "num",
     "q": "Ana 今天下了两单，各付 20 元。spent_by_name 的结果里 \"Ana\" 对应多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">MENU = {                        # drink -&gt; price of a medium cup, in RMB\n    \"classic milk tea\": 10,\n    \"jasmine green tea\": 9,\n    \"lemon black tea\": 9,\n    \"taro milk tea\": 12,\n    \"mango green tea\": 13,\n    \"brown sugar pearl milk\": 14,\n    \"strawberry yogurt\": 15,\n    \"grape cheese tea\": 16,\n}\nLARGE_EXTRA = 3                 # a large cup costs 3 RMB more\nTOPPINGS = {                    # topping -&gt; price, in RMB\n    \"pearls\": 2,\n    \"pudding\": 3,\n    \"coconut jelly\": 2,\n    \"red beans\": 2,\n    \"aloe\": 2,\n    \"cheese foam\": 4,\n}\n\ndef order_price(order: dict) -&gt; int:\n    \"\"\"The price of the order, in RMB.\"\"\"\n    price = MENU[order[\"drink\"]]\n    if order[\"size\"] == \"L\":\n        price += LARGE_EXTRA\n    for topping in order[\"toppings\"]:\n        price += TOPPINGS[topping]\n    return price\n\ndef spent_by_name(orders: list[dict]) -&gt; dict[str, int]:\n    \"\"\"Name -&gt; the money that customer spent, in RMB.\"\"\"\n    spent = {}\n    for order in orders:\n        name = order[\"name\"]\n        spent[name] = spent.get(name, 0) + order_price(order)\n    return spent</pre>",
     "answer": 40,
     "tol": 0,
     "hint": "同名累加，不是覆盖。",
     "sol": "<p><b>例子</b>：两次 <code>spent[\"Ana\"] = spent.get(\"Ana\", 0) + 20</code>。</p><table class=\"tbl\"><thead><tr><th>订单</th><th>操作</th><th>Ana 的值</th></tr></thead><tbody><tr><td>第 1 单</td><td>0 + 20</td><td>20</td></tr><tr><td>第 2 单</td><td>20 + 20</td><td>40</td></tr></tbody></table><p><b>规则</b>：<code>get(name, 0)</code> 让第一次出现从 0 开始，之后都是在上一次的基础上加。</p>"
    },
    {
     "id": "10.4-02",
     "level": 1,
     "type": "mcq",
     "q": "busiest_hour 里，minute 725 应归到哪个小时？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def busiest_hour(orders: list[dict]) -&gt; int:\n    \"\"\"The hour with the most orders.\"\"\"\n    counts = {}\n    for order in orders:\n        hour = order[\"minute\"] // 60\n        counts[hour] = counts.get(hour, 0) + 1\n    best_hour = None\n    best_count = 0\n    for hour in counts:\n        if counts[hour] &gt; best_count:\n            best_count = counts[hour]\n            best_hour = hour\n    return best_hour</pre>",
     "options": [
      "12",
      "7",
      "11",
      "13"
     ],
     "answerIndex": 0,
     "hint": "725 // 60 = ?",
     "sol": "<p><b>例子</b>：725 分钟 = 12:05。</p><table class=\"tbl\"><thead><tr><th>minute</th><th>minute // 60</th><th>时刻</th></tr></thead><tbody><tr><td>725</td><td>12</td><td>12:05</td></tr></tbody></table><p><b>规则</b>：整数除法 <code>// 60</code> 把「第几分钟」压成「第几小时」；12:00–12:59 都归 12。</p>"
    },
    {
     "id": "10.4-03",
     "level": 1,
     "type": "num",
     "q": "订单在 08:10、12:05、12:40、13:00、13:30，busiest_hour 返回几？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def busiest_hour(orders: list[dict]) -&gt; int:\n    \"\"\"The hour with the most orders.\"\"\"\n    counts = {}\n    for order in orders:\n        hour = order[\"minute\"] // 60\n        counts[hour] = counts.get(hour, 0) + 1\n    best_hour = None\n    best_count = 0\n    for hour in counts:\n        if counts[hour] &gt; best_count:\n            best_count = counts[hour]\n            best_hour = hour\n    return best_hour</pre>",
     "answer": 12,
     "tol": 0,
     "hint": "数每个小时的单数。",
     "sol": "<p><b>例子</b>：按小时分桶。</p><table class=\"tbl\"><thead><tr><th>小时</th><th>单数</th></tr></thead><tbody><tr><td>8</td><td>1</td></tr><tr><td>12</td><td>2</td></tr><tr><td>13</td><td>2</td></tr></tbody></table><p><b>规则</b>：12 与 13 并列 2 单，取更早的 12。</p>"
    },
    {
     "id": "10.4-04",
     "level": 2,
     "type": "mcq",
     "q": "came_back 返回的名字是什么顺序？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def came_back(orders: list[dict], yesterday: list[dict]) -&gt; list[str]:\n    \"\"\"Today's customers who also came yesterday.\"\"\"\n    yesterday_names = set()\n    for order in yesterday:\n        yesterday_names.add(order[\"name\"])\n    seen = set()\n    result = []\n    for order in orders:\n        name = order[\"name\"]\n        if name in yesterday_names and name not in seen:\n            seen.add(name)\n            result.append(name)\n    return result</pre>",
     "options": [
      "按今天第一次出现的顺序，每个名字只出现一次",
      "按昨天第一次出现的顺序",
      "按字母顺序",
      "按消费金额从高到低"
     ],
     "answerIndex": 0,
     "hint": "代码里 result 是在扫今天订单时 append 的。",
     "sol": "<p><b>例子</b>：今天 Lina、Omar、Ana、Omar；昨天 Ana、Omar、Ivan。</p><table class=\"tbl\"><thead><tr><th>今天顺序</th><th>在昨天？</th><th>result</th></tr></thead><tbody><tr><td>Lina</td><td>否</td><td>[]</td></tr><tr><td>Omar</td><td>是</td><td>[Omar]</td></tr><tr><td>Ana</td><td>是</td><td>[Omar, Ana]</td></tr><tr><td>Omar</td><td>是，但已记过</td><td>[Omar, Ana]</td></tr></tbody></table><p><b>规则</b>：顺序来自「今天的扫描顺序」，去重靠 <code>seen</code>。</p>"
    },
    {
     "id": "10.4-05",
     "level": 2,
     "type": "mcq",
     "q": "top_three 遇到两人金额相同，谁排在前面？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def top_three(spent: dict[str, int]) -&gt; list[str]:\n    \"\"\"The 3 names that spent the most, the most money first.\"\"\"\n    top = []                         # the names chosen, the most money first\n    for place in range(min(3, len(spent))):     # 3 rounds: place only counts them\n        best = None                  # the best name of this round, so far\n        for name in spent:\n            if name in top:\n                continue\n            if best is None or spent[name] &gt; spent[best]:\n                best = name\n        top.append(best)\n    return top</pre>",
     "options": [
      "在 spent 字典里先出现的那位",
      "名字字母序更小的",
      "金额相同就随机",
      "后出现的那位"
     ],
     "answerIndex": 0,
     "hint": "代码用严格大于替换；并列时不换人。",
     "sol": "<p><b>例子</b>：spent = {\"Omar\": 52, \"Ivan\": 40, \"Lina\": 12, \"Ana\": 40}。</p><table class=\"tbl\"><thead><tr><th>轮次</th><th>候选</th><th>选谁</th></tr></thead><tbody><tr><td>第 1 轮</td><td>Omar 52 最大</td><td>Omar</td></tr><tr><td>第 2 轮</td><td>Ivan 40 与 Ana 40；Ivan 先出现</td><td>Ivan</td></tr><tr><td>第 3 轮</td><td>剩下 Ana 40</td><td>Ana</td></tr></tbody></table><p><b>规则</b>：严格大于才替换，所以并列时先出现的人保住位置。</p>"
    },
    {
     "id": "10.4-06",
     "level": 2,
     "type": "fill",
     "q": "top_three({\"A\": 10, \"B\": 30, \"C\": 20, \"D\": 40}) 返回列表的第一个名字是什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def top_three(spent: dict[str, int]) -&gt; list[str]:\n    \"\"\"The 3 names that spent the most, the most money first.\"\"\"\n    top = []                         # the names chosen, the most money first\n    for place in range(min(3, len(spent))):     # 3 rounds: place only counts them\n        best = None                  # the best name of this round, so far\n        for name in spent:\n            if name in top:\n                continue\n            if best is None or spent[name] &gt; spent[best]:\n                best = name\n        top.append(best)\n    return top</pre>",
     "answerAny": [
      "D",
      "d"
     ],
     "hint": "先找金额最大的那位。",
     "sol": "<p><b>例子</b>：四个人花 10、30、20、40。</p><table class=\"tbl\"><thead><tr><th>名字</th><th>金额</th></tr></thead><tbody><tr><td>A</td><td>10</td></tr><tr><td>B</td><td>30</td></tr><tr><td>C</td><td>20</td></tr><tr><td>D</td><td>40</td></tr></tbody></table><p><b>规则</b>：最大是 D，所以 top_three 返回 [\"D\", \"B\", \"C\"]，第一个是 D。</p>"
    },
    {
     "id": "10.4-07",
     "level": 2,
     "type": "mcq",
     "q": "came_back 为什么先把昨天的名字放进 set？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def came_back(orders: list[dict], yesterday: list[dict]) -&gt; list[str]:\n    \"\"\"Today's customers who also came yesterday.\"\"\"\n    yesterday_names = set()\n    for order in yesterday:\n        yesterday_names.add(order[\"name\"])\n    seen = set()\n    result = []\n    for order in orders:\n        name = order[\"name\"]\n        if name in yesterday_names and name not in seen:\n            seen.add(name)\n            result.append(name)\n    return result</pre>",
     "options": [
      "set 查找是 O(1)，避免对今天每位顾客都扫一遍昨天（O(n×m)）",
      "set 会自动按字母排序",
      "list 不能存名字",
      "为了给今天的人去重"
     ],
     "answerIndex": 0,
     "hint": "今天 n 人、昨天 m 人，两层循环是多少？",
     "sol": "<p><b>例子</b>：今天 1 万人、昨天 1 万人。</p><table class=\"tbl\"><thead><tr><th>做法</th><th>比较次数</th></tr></thead><tbody><tr><td>list 逐个查</td><td>10,000 × 10,000 = 10^8</td></tr><tr><td>set 查</td><td>10,000 次，每次 O(1)</td></tr></tbody></table><p><b>规则</b>：先把一边装进集合，把「查找」从 O(m) 降到 O(1)；去重今天的名字是另一个 set（seen）的任务。</p>"
    },
    {
     "id": "10.4-08",
     "level": 2,
     "type": "mcq",
     "q": "top_three 里 `for place in range(min(3, len(spent)))` 为什么用 min？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def top_three(spent: dict[str, int]) -&gt; list[str]:\n    \"\"\"The 3 names that spent the most, the most money first.\"\"\"\n    top = []                         # the names chosen, the most money first\n    for place in range(min(3, len(spent))):     # 3 rounds: place only counts them\n        best = None                  # the best name of this round, so far\n        for name in spent:\n            if name in top:\n                continue\n            if best is None or spent[name] &gt; spent[best]:\n                best = name\n        top.append(best)\n    return top</pre>",
     "options": [
      "顾客不足 3 人时只选全部，避免去选不存在的人",
      "固定选 3 个，不足会报错",
      "让循环跑得更快",
      "为了按名字排序"
     ],
     "answerIndex": 0,
     "hint": "spent 里只有 2 个人时，第 3 轮会发生什么？",
     "sol": "<p><b>例子</b>：spent 只有 2 个人。</p><table class=\"tbl\"><thead><tr><th>写法</th><th>结果</th></tr></thead><tbody><tr><td>range(3)</td><td>第 3 轮没有候选，best 还是 None，出错</td></tr><tr><td>range(min(3, len(spent)))</td><td>只跑 2 轮，返回 2 人</td></tr></tbody></table><p><b>规则</b>：题目要求「不足 3 人返回全部」，min 把轮数封顶在人数以内。</p>"
    },
    {
     "id": "10.4-09",
     "level": 1,
     "type": "num",
     "q": "昨天 Ana、Omar、Ivan；今天 Lina、Omar、Ana、Omar。came_back 返回的列表长度是多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def came_back(orders: list[dict], yesterday: list[dict]) -&gt; list[str]:\n    \"\"\"Today's customers who also came yesterday.\"\"\"\n    yesterday_names = set()\n    for order in yesterday:\n        yesterday_names.add(order[\"name\"])\n    seen = set()\n    result = []\n    for order in orders:\n        name = order[\"name\"]\n        if name in yesterday_names and name not in seen:\n            seen.add(name)\n            result.append(name)\n    return result</pre>",
     "answer": 2,
     "tol": 0,
     "hint": "Omar 今天出现两次，但只记一次。",
     "sol": "<p><b>例子</b>：按今天顺序扫，命中两位不同的老顾客。</p><table class=\"tbl\"><thead><tr><th>今天</th><th>在昨天？</th><th>已记？</th></tr></thead><tbody><tr><td>Lina</td><td>否</td><td>—</td></tr><tr><td>Omar</td><td>是</td><td>记</td></tr><tr><td>Ana</td><td>是</td><td>记</td></tr><tr><td>Omar</td><td>是</td><td>跳过</td></tr></tbody></table><p><b>规则</b>：结果是 [\"Omar\", \"Ana\"]，长度 2；seen 负责去重。</p>"
    },
    {
     "id": "10.4-10",
     "level": 2,
     "type": "mcq",
     "q": "昨天 Ana、Omar、Ivan；今天 Lina、Omar、Ana、Omar。came_back 返回什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def came_back(orders: list[dict], yesterday: list[dict]) -&gt; list[str]:\n    \"\"\"Today's customers who also came yesterday.\"\"\"\n    yesterday_names = set()\n    for order in yesterday:\n        yesterday_names.add(order[\"name\"])\n    seen = set()\n    result = []\n    for order in orders:\n        name = order[\"name\"]\n        if name in yesterday_names and name not in seen:\n            seen.add(name)\n            result.append(name)\n    return result</pre>",
     "options": [
      "[\"Ana\", \"Omar\"]",
      "[\"Omar\", \"Ana\"]",
      "[\"Omar\", \"Ana\", \"Omar\"]",
      "[\"Lina\"]"
     ],
     "answerIndex": 1,
     "hint": "按今天第一次出现的顺序",
     "sol": "<p><b>例子</b>：今天第一个人 Lina 昨天没来；Omar 来过，append；Ana 来过，append；Omar 第二次被 b 集合挡住。</p><table class=\"tbl\"><thead><tr><th>今天</th><th>昨天来过？</th><th>已记录？</th><th>动作</th></tr></thead><tbody><tr><td>Lina</td><td>否</td><td>—</td><td>跳过</td></tr><tr><td>Omar</td><td>是</td><td>否</td><td>append</td></tr><tr><td>Ana</td><td>是</td><td>否</td><td>append</td></tr><tr><td>Omar</td><td>是</td><td>是</td><td>跳过</td></tr></tbody></table><p><b>规则</b>：结果按今天第一次出现的顺序，且每个名字只出现一次。</p>"
    }
   ]
  },
  {
   "id": "10.5",
   "title": "Bonus：二分查票号与双机器出杯",
   "goal": "会写 find_order_at 的二分下界和 run_counter_two 的双机器调度。",
   "brief": "顾客投诉一杯饮料要找它的票号（订单已排序，用二分）；午间再来一位 barista（两台机器谁先空谁做）。",
   "points": [
    "find_order_at 用二分找下界：循环结束 lo 是第一个 minute >= 目标 的位置，相等才返回，否则返回 -1。",
    "能二分的前提是 orders 按 minute 排好序；每次比较 mid 的 minute 就能砍掉一半。",
    "run_counter_two 记 free[0]、free[1] 两个空闲时刻；先选 free[0] <= free[1] 且 free[0] <= minute 的 0 号，否则看 1 号，都忙就等下一分钟。",
    "服务前把 free 对齐到当前分钟（max(free, minute)），出杯 ready[t] = free + make_time(order)，再更新 free。",
    "两台机器可在同一分钟同时开工，ready 可能相同；复杂度 O(n + 时间跨度)，与单机器同阶。"
   ],
   "examples": [
    {
     "q": "orders 的 minute 是 485、487、490、530、600，find_order_at(orders, 490) 返回？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def find_order_at(orders: list[dict], minute: int) -&gt; int:\n    \"\"\"The ticket of an order made at this minute, or -1.\"\"\"\n    lo = 0\n    hi = len(orders) - 1\n    while lo &lt;= hi:\n        mid = (lo + hi) // 2\n        if orders[mid][\"minute\"] &lt; minute:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    if lo &lt; len(orders) and orders[lo][\"minute\"] == minute:\n        return lo\n    return -1</pre>",
     "a": "2：490 在下标 2。"
    },
    {
     "q": "两位顾客都在 600 到、各需 2 分钟，run_counter_two 返回？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter_two(orders: list[dict]) -&gt; list[int]:\n    \"\"\"The minute each ticket is ready, with two baristas.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)\n    queue = deque()\n    next_ticket = 0\n    free = [0, 0]\n    minute = orders[0][\"minute\"]\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        while len(queue) &gt; 0:\n            if free[0] &lt;= free[1] and free[0] &lt;= minute:\n                barista = 0\n            elif free[1] &lt;= minute:\n                barista = 1\n            else:\n                break\n            ticket = queue.popleft()\n            if free[barista] &lt; minute:\n                free[barista] = minute\n            ready[ticket] = free[barista] + make_time(orders[ticket])\n            free[barista] = ready[ticket]\n        minute = minute + 1\n    return ready</pre>",
     "a": "[602, 602]：两台机器同时开工。"
    }
   ],
   "problems": [
    {
     "id": "10.5-01",
     "level": 2,
     "type": "mcq",
     "q": "find_order_at 为什么可以用二分？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def find_order_at(orders: list[dict], minute: int) -&gt; int:\n    \"\"\"The ticket of an order made at this minute, or -1.\"\"\"\n    lo = 0\n    hi = len(orders) - 1\n    while lo &lt;= hi:\n        mid = (lo + hi) // 2\n        if orders[mid][\"minute\"] &lt; minute:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    if lo &lt; len(orders) and orders[lo][\"minute\"] == minute:\n        return lo\n    return -1</pre>",
     "options": [
      "订单数量少",
      "orders 按 minute 排好序",
      "分钟数都是整数",
      "因为用了 while"
     ],
     "answerIndex": 1,
     "hint": "二分的两个前提",
     "sol": "<p><b>例子</b>：二分的两个前提：数据有序、能快速判断往哪一半走。</p><table class=\"tbl\"><thead><tr><th>前提</th><th>本题</th></tr></thead><tbody><tr><td>有序</td><td>orders 按 minute 升序</td></tr><tr><td>可比较</td><td>orders[mid][\"minute\"] 与目标比大小</td></tr></tbody></table><p><b>规则</b>：有序 + 可比较，才能每次砍一半到 O(log n)。</p>"
    },
    {
     "id": "10.5-02",
     "level": 1,
     "type": "num",
     "q": "orders 的 minute 依次是 485、487、490、530、600，find_order_at(orders, 490) 返回几？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def find_order_at(orders: list[dict], minute: int) -&gt; int:\n    \"\"\"The ticket of an order made at this minute, or -1.\"\"\"\n    lo = 0\n    hi = len(orders) - 1\n    while lo &lt;= hi:\n        mid = (lo + hi) // 2\n        if orders[mid][\"minute\"] &lt; minute:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    if lo &lt; len(orders) and orders[lo][\"minute\"] == minute:\n        return lo\n    return -1</pre>",
     "answer": 2,
     "hint": "490 排第三",
     "sol": "<p><b>例子</b>：下标 0 是 485，1 是 487，2 是 490。</p><table class=\"tbl\"><thead><tr><th>下标</th><th>minute</th></tr></thead><tbody><tr><td>0</td><td>485</td></tr><tr><td>1</td><td>487</td></tr><tr><td>2</td><td>490</td></tr></tbody></table><p><b>规则</b>：返回的是票号（下标），不是分钟数。</p>"
    },
    {
     "id": "10.5-03",
     "level": 1,
     "type": "num",
     "q": "同一组 orders，find_order_at(orders, 500) 返回几？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def find_order_at(orders: list[dict], minute: int) -&gt; int:\n    \"\"\"The ticket of an order made at this minute, or -1.\"\"\"\n    lo = 0\n    hi = len(orders) - 1\n    while lo &lt;= hi:\n        mid = (lo + hi) // 2\n        if orders[mid][\"minute\"] &lt; minute:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    if lo &lt; len(orders) and orders[lo][\"minute\"] == minute:\n        return lo\n    return -1</pre>",
     "answer": -1,
     "hint": "500 不在列表里",
     "sol": "<p><b>例子</b>：二分停下后 lo 指向 530（第一个 >= 500 的位置），值不等于 500。</p><table class=\"tbl\"><thead><tr><th>lo 指向</th><th>值</th><th>判断</th></tr></thead><tbody><tr><td>下标 3</td><td>530</td><td>不等于 500 → 返回 -1</td></tr></tbody></table><p><b>规则</b>：找到位置还要核对值；没有这个分钟就返回 -1。</p>"
    },
    {
     "id": "10.5-04",
     "level": 3,
     "type": "mcq",
     "q": "find_order_at 里 while lo <= hi 结束后，lo表示什么？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def find_order_at(orders: list[dict], minute: int) -&gt; int:\n    \"\"\"The ticket of an order made at this minute, or -1.\"\"\"\n    lo = 0\n    hi = len(orders) - 1\n    while lo &lt;= hi:\n        mid = (lo + hi) // 2\n        if orders[mid][\"minute\"] &lt; minute:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    if lo &lt; len(orders) and orders[lo][\"minute\"] == minute:\n        return lo\n    return -1</pre>",
     "options": [
      "目标值的下标",
      "第一个 minute >= 目标 的位置",
      "最后一个 minute <= 目标 的位置",
      "订单总数"
     ],
     "answerIndex": 1,
     "hint": "下界二分的收敛位置",
     "sol": "<p><b>例子</b>：循环里只把 lo 往右推（mid 的值 < 目标时 lo = mid + 1），所以 lo 是第一个不小于目标的位置。</p><table class=\"tbl\"><thead><tr><th>条件</th><th>动作</th><th>结束时</th></tr></thead><tbody><tr><td>orders[mid].minute < 目标</td><td>a = mid + 1</td><td>lo 越过了所有更小的值</td></tr><tr><td>否则</td><td>b = mid - 1</td><td>b 停在前一个</td></tr></tbody></table><p><b>规则</b>：a 是插入点（下界）；要判断是否真的命中，再看 orders[lo] 的值。</p>"
    },
    {
     "id": "10.5-05",
     "level": 2,
     "type": "num",
     "q": "两位顾客都在 600 到、各需 2 分钟，第二位顾客的 ready 是多少？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter_two(orders: list[dict]) -&gt; list[int]:\n    \"\"\"The minute each ticket is ready, with two baristas.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)\n    queue = deque()\n    next_ticket = 0\n    free = [0, 0]\n    minute = orders[0][\"minute\"]\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        while len(queue) &gt; 0:\n            if free[0] &lt;= free[1] and free[0] &lt;= minute:\n                barista = 0\n            elif free[1] &lt;= minute:\n                barista = 1\n            else:\n                break\n            ticket = queue.popleft()\n            if free[barista] &lt; minute:\n                free[barista] = minute\n            ready[ticket] = free[barista] + make_time(orders[ticket])\n            free[barista] = ready[ticket]\n        minute = minute + 1\n    return ready</pre>",
     "answer": 602,
     "hint": "两台机器同时开工",
     "sol": "<p><b>例子</b>：两台机器都空闲，各自从 600 做到 602。</p><table class=\"tbl\"><thead><tr><th>顾客</th><th>机器</th><th>开始</th><th>完成</th></tr></thead><tbody><tr><td>第 1 位</td><td>0 号</td><td>600</td><td>602</td></tr><tr><td>第 2 位</td><td>1 号</td><td>600</td><td>602</td></tr></tbody></table><p><b>规则</b>：双机器同时开工，两个 ready 都是 602。</p>"
    },
    {
     "id": "10.5-06",
     "level": 2,
     "type": "mcq",
     "q": "run_counter_two 每轮挑哪台机器？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter_two(orders: list[dict]) -&gt; list[int]:\n    \"\"\"The minute each ticket is ready, with two baristas.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)\n    queue = deque()\n    next_ticket = 0\n    free = [0, 0]\n    minute = orders[0][\"minute\"]\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        while len(queue) &gt; 0:\n            if free[0] &lt;= free[1] and free[0] &lt;= minute:\n                barista = 0\n            elif free[1] &lt;= minute:\n                barista = 1\n            else:\n                break\n            ticket = queue.popleft()\n            if free[barista] &lt; minute:\n                free[barista] = minute\n            ready[ticket] = free[barista] + make_time(orders[ticket])\n            free[barista] = ready[ticket]\n        minute = minute + 1\n    return ready</pre>",
     "options": [
      "永远用 0 号",
      "永远用 1 号",
      "先空闲的那台（都空闲时用 0 号）",
      "随机选"
     ],
     "answerIndex": 2,
     "hint": "b[0] <= b[1] 且 b[0] <= minute",
     "sol": "<p><b>例子</b>：代码先判 b[0] <= b[1] 且 b[0] <= minute 用 0 号；否则看 1 号是否空闲。</p><table class=\"tbl\"><thead><tr><th>条件</th><th>选</th></tr></thead><tbody><tr><td>b[0] <= b[1] 且 b[0] <= minute</td><td>0 号</td></tr><tr><td>b[1] <= minute</td><td>1 号</td></tr><tr><td>都不空闲</td><td>break 等下一分钟</td></tr></tbody></table><p><b>规则</b>：选先空出来的机器，才能让队列尽快消化。</p>"
    },
    {
     "id": "10.5-07",
     "level": 2,
     "type": "mcq",
     "q": "下面哪个操作的复杂度是 O(log n)？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def merge_tills(till_a, till_b):\n    \"\"\"All the orders of the two tills, in time order.\"\"\"\n    orders = []\n    i = 0\n    j = 0\n    while i &lt; len(till_a) and j &lt; len(till_b):\n        if till_a[i][\"minute\"] &lt;= till_b[j][\"minute\"]:\n            orders.append(till_a[i])\n            i = i + 1\n        else:\n            orders.append(till_b[j])\n            j = j + 1\n    while i &lt; len(till_a):\n        orders.append(till_a[i])\n        i = i + 1\n    while j &lt; len(till_b):\n        orders.append(till_b[j])\n        j = j + 1\n    return orders\n\nMENU = {                        # drink -&gt; price of a medium cup, in RMB\n    \"classic milk tea\": 10,\n    \"jasmine green tea\": 9,\n    \"lemon black tea\": 9,\n    \"taro milk tea\": 12,\n    \"mango green tea\": 13,\n    \"brown sugar pearl milk\": 14,\n    \"strawberry yogurt\": 15,\n    \"grape cheese tea\": 16,\n}\nLARGE_EXTRA = 3                 # a large cup costs 3 RMB more\nTOPPINGS = {                    # topping -&gt; price, in RMB\n    \"pearls\": 2,\n    \"pudding\": 3,\n    \"coconut jelly\": 2,\n    \"red beans\": 2,\n    \"aloe\": 2,\n    \"cheese foam\": 4,\n}\n\ndef order_price(order: dict) -&gt; int:\n    \"\"\"The price of the order, in RMB.\"\"\"\n    price = MENU[order[\"drink\"]]\n    if order[\"size\"] == \"L\":\n        price += LARGE_EXTRA\n    for topping in order[\"toppings\"]:\n        price += TOPPINGS[topping]\n    return price\n\ndef spent_by_name(orders: list[dict]) -&gt; dict[str, int]:\n    \"\"\"Name -&gt; the money that customer spent, in RMB.\"\"\"\n    spent = {}\n    for order in orders:\n        name = order[\"name\"]\n        spent[name] = spent.get(name, 0) + order_price(order)\n    return spent\n\ndef came_back(orders: list[dict], yesterday: list[dict]) -&gt; list[str]:\n    \"\"\"Today's customers who also came yesterday.\"\"\"\n    yesterday_names = set()\n    for order in yesterday:\n        yesterday_names.add(order[\"name\"])\n    seen = set()\n    result = []\n    for order in orders:\n        name = order[\"name\"]\n        if name in yesterday_names and name not in seen:\n            seen.add(name)\n            result.append(name)\n    return result\n\ndef find_order_at(orders: list[dict], minute: int) -&gt; int:\n    \"\"\"The ticket of an order made at this minute, or -1.\"\"\"\n    lo = 0\n    hi = len(orders) - 1\n    while lo &lt;= hi:\n        mid = (lo + hi) // 2\n        if orders[mid][\"minute\"] &lt; minute:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    if lo &lt; len(orders) and orders[lo][\"minute\"] == minute:\n        return lo\n    return -1</pre>",
     "options": [
      "find_order_at 的二分查找",
      "merge_tills 归并两条表",
      "came_back 扫今天订单",
      "spent_by_name 累加"
     ],
     "answerIndex": 0,
     "hint": "每次把搜索范围砍一半的才是对数。",
     "sol": "<p><b>例子</b>：n = 100,000。</p><table class=\"tbl\"><thead><tr><th>操作</th><th>复杂度</th></tr></thead><tbody><tr><td>find_order_at</td><td>O(log n) ≈ 17 次</td></tr><tr><td>merge_tills</td><td>O(n+m)</td></tr><tr><td>came_back</td><td>O(n+m)</td></tr><tr><td>spent_by_name</td><td>O(n)</td></tr></tbody></table><p><b>规则</b>：只有二分是「每步砍半」；归并、扫描都是线性。</p>"
    },
    {
     "id": "10.5-08",
     "level": 2,
     "type": "mcq",
     "q": "run_counter_two 与只有一台机器的 run_counter 相比，复杂度是：<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter(orders):\n    \"\"\"The minute each ticket is ready.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)          # ready[t]: the minute ticket t is ready\n    queue = deque()                    # the tickets of the people waiting\n    next_ticket = 0                    # the next customer to arrive\n    free_at = 0                        # the barista is free from this minute\n    minute = orders[0][\"minute\"]       # the clock starts at the first order\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        # 1. Everyone who arrives at this minute joins the back of the queue.\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        # 2. If the barista is free and someone waits, serve the front ticket.\n        if len(queue) &gt; 0 and free_at &lt;= minute:\n            ticket = queue.popleft()\n            if free_at &lt; minute:\n                free_at = minute\n            ready[ticket] = free_at + make_time(orders[ticket])\n            free_at = ready[ticket]\n        # 3. One minute passes.\n        minute = minute + 1\n    return ready\n\ndef run_counter_two(orders: list[dict]) -&gt; list[int]:\n    \"\"\"The minute each ticket is ready, with two baristas.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)\n    queue = deque()\n    next_ticket = 0\n    free = [0, 0]\n    minute = orders[0][\"minute\"]\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        while len(queue) &gt; 0:\n            if free[0] &lt;= free[1] and free[0] &lt;= minute:\n                barista = 0\n            elif free[1] &lt;= minute:\n                barista = 1\n            else:\n                break\n            ticket = queue.popleft()\n            if free[barista] &lt; minute:\n                free[barista] = minute\n            ready[ticket] = free[barista] + make_time(orders[ticket])\n            free[barista] = ready[ticket]\n        minute = minute + 1\n    return ready</pre>",
     "options": [
      "同阶：都约 O(n + 时间跨度)",
      "快一倍：O(n)",
      "变成 O(log n)",
      "从平方级降到线性"
     ],
     "answerIndex": 0,
     "hint": "多一台机器只改「选谁」，不改每分钟推进的循环结构。",
     "sol": "<p><b>例子</b>：n 张票，每张入队、出队各一次；时间从第一单走到最后出杯。</p><table class=\"tbl\"><thead><tr><th>组成部分</th><th>代价</th></tr></thead><tbody><tr><td>票据进出队</td><td>O(n)</td></tr><tr><td>分钟推进</td><td>O(时间跨度)</td></tr><tr><td>每单选机器</td><td>O(1)</td></tr></tbody></table><p><b>规则</b>：加一台机器只省等待，不改变量级；单机器和双机器都是 O(n + 时间跨度)。</p>"
    },
    {
     "id": "10.5-09",
     "level": 3,
     "type": "mcq",
     "q": "订单非空时，find_order_at 的 lo 在什么情况下会等于 len(orders)？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def find_order_at(orders: list[dict], minute: int) -&gt; int:\n    \"\"\"The ticket of an order made at this minute, or -1.\"\"\"\n    lo = 0\n    hi = len(orders) - 1\n    while lo &lt;= hi:\n        mid = (lo + hi) // 2\n        if orders[mid][\"minute\"] &lt; minute:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    if lo &lt; len(orders) and orders[lo][\"minute\"] == minute:\n        return lo\n    return -1</pre>",
     "options": [
      "目标分钟比所有订单的 minute 都大",
      "目标分钟等于第一单的 minute",
      "目标分钟在中间",
      "只要订单是偶数条就会"
     ],
     "answerIndex": 0,
     "hint": "lo 是第一个 minute >= 目标 的位置。",
     "sol": "<p><b>例子</b>：orders 的 minute = 485、487、490、530、600，找 500。每轮 mid 的值都 < 500，lo 一路加 1，最后 lo = 5 = len(orders)。</p><table class=\"tbl\"><thead><tr><th>lo,hi</th><th>mid</th><th>动作</th></tr></thead><tbody><tr><td>0,4</td><td>2</td><td>490 &lt; 500 → lo=3</td></tr><tr><td>3,4</td><td>3</td><td>530 &gt; 500 → hi=2</td></tr><tr><td>3,2</td><td>—</td><td>停止，lo=5=len</td></tr></tbody></table><p><b>规则</b>：lo 可能等于 len(orders)，取 orders[lo] 前必须先判 lo &lt; len(orders)，再判相等；否则返回 -1。</p>"
    }
   ]
  },
  {
   "id": "10.6",
   "title": "全项目：选结构、复杂度与验收",
   "goal": "看到需求能选对结构（栈/队列/双指针/字典/集合/二分），说清每个函数的复杂度与满星验收标准。",
   "brief": "同一个项目的十四个函数，背后是六种结构：栈、队列、双指针、字典、集合、二分。这一节把选型、复杂度、边界与验收标准收成一张表。",
   "points": [
    "选型：撤销 → 栈；先到先做 → 队列；两条有序表合并 → 双指针；按名字累计/计数 → dict；来过没来过 → set；有序表上找值 → 二分。",
    "复杂度：Part 1 每个函数按字段/加料 O(1)~O(k)；merge_tills O(n+m)；run_counter O(n+时间跨度)；Part 3 全 O(n)，came_back O(n+m)；find_order_at O(log n)。",
    "题目禁用 sorted/.sort()/max() 时要自己写计数、集合与三轮选择；归并也不能靠排序。",
    "边界清单：空栈 UNDO 跳过；空表返回 []；同分钟 A 柜在前；longest_wait 并列保留小票号；top_three 并列保留 spent 里先出现的人；free 对齐 minute；双指针一侧走完把另一侧整段接上。",
    "验收：评测显示 Core 12/12（Part 1–3 全部通过）＋ Bonus 2/2 = Tea Master；星级看隐藏测试，不只看小例子。"
   ],
   "examples": [
    {
     "q": "「撤销最近一行」用栈还是队列？",
     "a": "栈（后进先出）：正常行 push，遇 UNDO pop 最后一行。"
    },
    {
     "q": "merge_tills 处理 2000 + 3000 条订单，最多比较几次？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def merge_tills(till_a, till_b):\n    \"\"\"All the orders of the two tills, in time order.\"\"\"\n    orders = []\n    i = 0\n    j = 0\n    while i &lt; len(till_a) and j &lt; len(till_b):\n        if till_a[i][\"minute\"] &lt;= till_b[j][\"minute\"]:\n            orders.append(till_a[i])\n            i = i + 1\n        else:\n            orders.append(till_b[j])\n            j = j + 1\n    while i &lt; len(till_a):\n        orders.append(till_a[i])\n        i = i + 1\n    while j &lt; len(till_b):\n        orders.append(till_b[j])\n        j = j + 1\n    return orders</pre>",
     "a": "最多约 4999 次（n+m−1）：每比较一次就取走一条，最后剩下的一段直接接上。"
    },
    {
     "q": "评测显示 Core 12/12、Bonus 2/2，说明什么？",
     "a": "Part 1–3 全部通过 + Bonus 两题通过，拿到 Tea Master 满星。"
    }
   ],
   "problems": [
    {
     "id": "10.6-01",
     "level": 1,
     "type": "mcq",
     "q": "「撤销最近一行」最适合用哪种结构？",
     "options": [
      "栈：后进先出，撤销就弹最后一项",
      "队列：先进先出，撤销就取队头",
      "字典：按名字撤销",
      "二分查找：找到最后一行"
     ],
     "answerIndex": 0,
     "hint": "最后进来的最先被撤销。",
     "sol": "<p><b>例子</b>：依次来 a、b、c，UNDO 撤 c，再来 UNDO 撤 b。</p><table class=\"tbl\"><thead><tr><th>行</th><th>kept</th></tr></thead><tbody><tr><td>a</td><td>[a]</td></tr><tr><td>b</td><td>[a, b]</td></tr><tr><td>UNDO</td><td>[a]</td></tr></tbody></table><p><b>规则</b>：最后进来的最先撤销 → 栈；队列是先来先走，撤销会撤错。</p>"
    },
    {
     "id": "10.6-02",
     "level": 1,
     "type": "mcq",
     "q": "按名字累计每位顾客花了多少钱，最合适的是：",
     "options": [
      "栈",
      "队列",
      "字典",
      "双指针"
     ],
     "answerIndex": 2,
     "hint": "名字当键，金额当值。",
     "sol": "<p><b>例子</b>：Ana 付 20、Omar 付 12、Ana 再付 20 → Ana 40、Omar 12。</p><table class=\"tbl\"><thead><tr><th>订单</th><th>spent</th></tr></thead><tbody><tr><td>Ana 20</td><td>{Ana: 20}</td></tr><tr><td>Omar 12</td><td>{Ana: 20, Omar: 12}</td></tr><tr><td>Ana 20</td><td>{Ana: 40, Omar: 12}</td></tr></tbody></table><p><b>规则</b>：按名字查/存 → 字典；每次 spent[name] = spent.get(name, 0) + 价格。</p>"
    },
    {
     "id": "10.6-03",
     "level": 1,
     "type": "mcq",
     "q": "把 A、B 两条各自按时间排好的订单表并成一条时间序，最合适的是：",
     "options": [
      "双指针各扫一遍",
      "二分查找",
      "栈",
      "集合"
     ],
     "answerIndex": 0,
     "hint": "两边都已经有序。",
     "sol": "<p><b>例子</b>：A = 600、700；B = 650 → 600、650、700。</p><table class=\"tbl\"><thead><tr><th>比较</th><th>取</th></tr></thead><tbody><tr><td>600 &lt;= 650</td><td>A 的 600</td></tr><tr><td>700 &gt; 650</td><td>B 的 650</td></tr><tr><td>A 还有剩余</td><td>接上 700</td></tr></tbody></table><p><b>规则</b>：两条有序表合并 → 双指针，O(n+m)，不用重新排序。</p>"
    },
    {
     "id": "10.6-04",
     "level": 2,
     "type": "mcq",
     "q": "merge_tills 合并 n 条和 m 条订单，时间复杂度是：<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def merge_tills(till_a, till_b):\n    \"\"\"All the orders of the two tills, in time order.\"\"\"\n    orders = []\n    i = 0\n    j = 0\n    while i &lt; len(till_a) and j &lt; len(till_b):\n        if till_a[i][\"minute\"] &lt;= till_b[j][\"minute\"]:\n            orders.append(till_a[i])\n            i = i + 1\n        else:\n            orders.append(till_b[j])\n            j = j + 1\n    while i &lt; len(till_a):\n        orders.append(till_a[i])\n        i = i + 1\n    while j &lt; len(till_b):\n        orders.append(till_b[j])\n        j = j + 1\n    return orders</pre>",
     "options": [
      "O(n + m)",
      "O(n × m)",
      "O((n+m) log(n+m))",
      "O(log n)"
     ],
     "answerIndex": 0,
     "hint": "每条订单只被取走一次。",
     "sol": "<p><b>例子</b>：n = 3、m = 2，最多比较 n+m−1 = 4 次。</p><table class=\"tbl\"><thead><tr><th>量</th><th>次数</th></tr></thead><tbody><tr><td>比较</td><td>最多 n+m−1</td></tr><tr><td>每条订单</td><td>取走一次</td></tr><tr><td>结果列表</td><td>n+m</td></tr></tbody></table><p><b>规则</b>：O(n+m) 时间、O(n+m) 输出；比排序的 O((n+m)log(n+m)) 更快。</p>"
    },
    {
     "id": "10.6-05",
     "level": 1,
     "type": "fill",
     "q": "run_counter 收到 n 张票，返回的 ready 列表长度是多少？（用 n 表示）<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def make_time(order):\n    \"\"\"The minutes the barista needs to make this order.  GIVEN: never change.\"\"\"\n    minutes = 2\n    if order[\"size\"] == \"L\":\n        minutes = minutes + 1\n    minutes = minutes + len(order[\"toppings\"])\n    return minutes\n\ndef run_counter(orders):\n    \"\"\"The minute each ticket is ready.\"\"\"\n    if len(orders) == 0:\n        return []\n    ready = [0] * len(orders)          # ready[t]: the minute ticket t is ready\n    queue = deque()                    # the tickets of the people waiting\n    next_ticket = 0                    # the next customer to arrive\n    free_at = 0                        # the barista is free from this minute\n    minute = orders[0][\"minute\"]       # the clock starts at the first order\n    while next_ticket &lt; len(orders) or len(queue) &gt; 0:\n        # 1. Everyone who arrives at this minute joins the back of the queue.\n        while next_ticket &lt; len(orders) and orders[next_ticket][\"minute\"] == minute:\n            queue.append(next_ticket)\n            next_ticket = next_ticket + 1\n        # 2. If the barista is free and someone waits, serve the front ticket.\n        if len(queue) &gt; 0 and free_at &lt;= minute:\n            ticket = queue.popleft()\n            if free_at &lt; minute:\n                free_at = minute\n            ready[ticket] = free_at + make_time(orders[ticket])\n            free_at = ready[ticket]\n        # 3. One minute passes.\n        minute = minute + 1\n    return ready</pre>",
     "answerAny": [
      "n"
     ],
     "hint": "每张票一个出杯时刻。",
     "sol": "<p><b>例子</b>：3 张票 → [602, 604, 606] 共 3 个；空表 → []。</p><table class=\"tbl\"><thead><tr><th>票数</th><th>ready 长度</th></tr></thead><tbody><tr><td>n</td><td>n</td></tr><tr><td>0</td><td>0</td></tr></tbody></table><p><b>规则</b>：ready 与 orders 等长，票号就是下标。</p>"
    },
    {
     "id": "10.6-06",
     "level": 2,
     "type": "mcq",
     "q": "find_order_at 的二分能成立，前提是订单满足：<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def find_order_at(orders: list[dict], minute: int) -&gt; int:\n    \"\"\"The ticket of an order made at this minute, or -1.\"\"\"\n    lo = 0\n    hi = len(orders) - 1\n    while lo &lt;= hi:\n        mid = (lo + hi) // 2\n        if orders[mid][\"minute\"] &lt; minute:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    if lo &lt; len(orders) and orders[lo][\"minute\"] == minute:\n        return lo\n    return -1</pre>",
     "options": [
      "按 minute 排好序",
      "按 name 排好序",
      "金额都很大",
      "票号就是分钟"
     ],
     "answerIndex": 0,
     "hint": "只有有序，比较 mid 才能砍掉一半。",
     "sol": "<p><b>例子</b>：minute = 485、487、490、530、600 找 490，mid = 490 一次命中。</p><table class=\"tbl\"><thead><tr><th>位置</th><th>mid 的值</th><th>砍哪半</th></tr></thead><tbody><tr><td>0–4</td><td>490</td><td>命中返回 2</td></tr></tbody></table><p><b>规则</b>：有序 + 每次砍一半 → O(log n)；无序时 mid 的比较推不出另一半，必须回到线性扫描。</p>"
    },
    {
     "id": "10.6-07",
     "level": 2,
     "type": "mcq",
     "q": "longest_wait 遇到两名顾客等待时间一样长，返回谁？<p class=\"muted\"><b>参考代码</b></p><pre class=\"code\">def longest_wait(orders, ready):\n    \"\"\"The ticket of the customer who waited the longest.\"\"\"\n    if len(orders) == 0:\n        return -1\n    best_ticket = 0\n    best_wait = ready[0] - orders[0][\"minute\"]\n    for t in range(1, len(orders)):\n        wait = ready[t] - orders[t][\"minute\"]\n        if wait &gt; best_wait:               # strict: the smaller ticket wins a tie\n            best_wait = wait\n            best_ticket = t\n    return best_ticket</pre>",
     "options": [
      "票号更小的那位",
      "票号更大的那位",
      "金额更高的人",
      "最后一位顾客"
     ],
     "answerIndex": 0,
     "hint": "用严格大于才替换。",
     "sol": "<p><b>例子</b>：wait = [5, 5, 8] → 从票 0 开始扫，8 才替换，票 0 和票 1 的 5 不换。</p><table class=\"tbl\"><thead><tr><th>票</th><th>wait</th><th>best</th></tr></thead><tbody><tr><td>0</td><td>5</td><td>票 0</td></tr><tr><td>1</td><td>5</td><td>不替换</td></tr><tr><td>2</td><td>8</td><td>票 2</td></tr></tbody></table><p><b>规则</b>：wait &gt; best 才换；并列保留先扫到的小票号。</p>"
    },
    {
     "id": "10.6-08",
     "level": 2,
     "type": "mcq",
     "q": "评测面板要显示 Tea Master，需要满足：",
     "options": [
      "Core 12/12（Part 1–3 全部通过）＋ Bonus 2/2",
      "只做完 Part 1",
      "Bonus 2/2 就行",
      "Core 12/12，Bonus 可以不做"
     ],
     "answerIndex": 0,
     "hint": "Core 和 Bonus 都要。",
     "sol": "<p><b>例子</b>：面板上 Part 1–3 共 12 颗核心星，Bonus 2 颗星。</p><table class=\"tbl\"><thead><tr><th>部分</th><th>星</th></tr></thead><tbody><tr><td>Core</td><td>12 / 12</td></tr><tr><td>Bonus</td><td>2 / 2</td></tr><tr><td>总计</td><td>Tea Master</td></tr></tbody></table><p><b>规则</b>：Core 12 是必做，Bonus 2 是加分；全绿才是满星。</p>"
    }
   ]
  }
 ]
};
