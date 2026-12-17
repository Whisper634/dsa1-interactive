window.HS = window.HS || {};

window.HS.ch2 = {
  id: "ch2",
  title: "第二章 列表与字符串",
  sections: [

  /* ======================= 2.1 ======================= */
  {
    id: "2.1",
    title: "列表：索引、切片与代价",
    goal: "索引切片零失误，说得出每个操作 O 几，分清别名与复制",
    brief:
      "<p><b>本节定位</b>：列表是后面所有算法的工作台。这一节要练到：看到一行列表操作，能立刻说出它花多少时间、改的是原列表还是新列表。</p>" +
      "<p><b>为什么索引是 $O(1)$</b>：列表在内存里是一段<b>连续</b>空间，第 $i$ 个元素的地址是 $\\text{base}+i\\times\\text{sizeof}$。取 $a[i]$ 只要一次乘法一次加法，不用从头数——这就是“随机访问”。</p>" +
      "<p><b>为什么 pop(0) 是 $O(n)$</b>：删掉第一个元素后，后面每个元素都要往前挪一格，挪 $n-1$ 次。而 <code>pop()</code> 删最后一个不用挪，$O(1)$。</p>",
    points: [
      "<b>负索引</b>：$a[-1]$ 是最后一个，$a[-n]$ 是第一个；越界（$|i|&gt;n$）报 <code>IndexError</code>。",
      "<b>切片</b>：$a[i:j]$ 含头不含尾，返回<b>新列表</b>，代价 $O(k)$；$a[:]$ 是复制，$a[::-1]$ 是反转。",
      "<b>三种遍历</b>：<code>for x in a</code>（要值）、<code>for i in range(len(a))</code>（要下标）、<code>for i, x in enumerate(a)</code>（都要）。",
      "<b>增删代价</b>：<code>append</code> 摊销 $O(1)$；<code>insert(0,x)</code>、<code>pop(0)</code>、<code>remove(x)</code>、<code>x in a</code> 都是 $O(n)$。",
      "<b>别名 vs 复制</b>：<code>b = a</code> 只是多了一个名字，改 $b$ 就是改 $a$；<code>b = a[:]</code> / <code>list(a)</code> 才真正复制。",
      "<b>倒着删</b>：边遍历边删要倒着来 <code>range(len(a)-1,-1,-1)</code>，正着删会跳过元素、还会越界。"
    ],
    examples: [
      { q: "$a=[10,20,30,40,50]$，求 $a[-2]$、$a[1:4]$、$a[::-1]$。", a: "$a[-2]=40$；$a[1:4]=[20,30,40]$（含 1 不含 4）；$a[::-1]=[50,40,30,20,10]$。" },
      { q: "把列表中所有等于 1 的元素删掉，为什么必须倒着删？", a: "正着删：删掉 $a[0]$ 后，原 $a[1]$ 挪到下标 0，而循环已经走到下标 1，会<b>跳过</b>这个元素；长度还在变，末尾容易越界。倒着删时后面元素的下标不受前面删除影响。" }
    ],
    problems: [
      { id: "2.1-01", level: 1, type: "num",
        q: "$a=[10,20,30,40,50]$，$a[-2]$ 是多少？",
        answer: 40, tol: 0,
        hint: "$-1$ 是最后一个。",
        sol: "<p><b>例子</b>：$a=[10,20,30,40,50]$，从末尾倒着数：</p><table class=\"tbl\"><tr><th>写法</th><th>正向下标</th><th>值</th></tr><tr><td>$a[-1]$</td><td>4</td><td>50</td></tr><tr><td>$a[-2]$</td><td>3</td><td>40</td></tr></table><p><b>规则</b>：$a[-k]=a[\\text{len}(a)-k]$，负索引只是从尾部倒数的写法。</p>"},

      { id: "2.1-02", level: 1, type: "num",
        q: "$[1,2,3,4,5][1:4]$ 有几个元素？",
        answer: 3, tol: 0,
        hint: "切片含头不含尾。",
        sol: "<p><b>例子</b>：$[1,2,3,4,5][1:4]$ 取的是下标 $1,2,3$：</p><table class=\"tbl\"><tr><th>下标</th><th>值</th></tr><tr><td>1</td><td>2</td></tr><tr><td>2</td><td>3</td></tr><tr><td>3</td><td>4</td></tr><tr><td>4（不含）</td><td>—</td></tr></table><p><b>规则</b>：切片含头不含尾，元素个数 $=4-1=3$，结果 $[2,3,4]$。</p>"},

      { id: "2.1-03", level: 1, type: "mcq",
        q: "对长度 $n$ 的列表执行 <code>a.pop(0)</code>，复杂度是：",
        options: ["$O(1)$", "$O(\\log n)$", "$O(n)$", "$O(n^2)$"],
        answerIndex: 2,
        hint: "删第一个之后，后面的元素要不要动？",
        sol: "<p><b>例子</b>：$a=[10,20,30,40]$，执行 <code>a.pop(0)</code>：</p><table class=\"tbl\"><tr><th>步骤</th><th>列表状态</th></tr><tr><td>初始</td><td>$[10,20,30,40]$</td></tr><tr><td>拿走下标 0（返回 10）</td><td>$[20,30,40]$ 前移 3 次</td></tr></table><p><b>规则</b>：删头部要挪动后面 $n-1$ 个元素 → $O(n)$；<code>pop()</code> 删尾部不用挪，才是 $O(1)$。</p>"},

      { id: "2.1-04", level: 1, type: "num",
        q: "$a=[1,2,1,3,1]$，用倒着删的办法删掉所有 1，结果列表长度是多少？",
        answer: 2, tol: 0,
        hint: "剩下的元素是 2 和 3。",
        sol: "<p><b>例子</b>：$a=[1,2,1,3,1]$，倒着删（$i$ 从 4 到 0）：</p><table class=\"tbl\"><tr><th>$i$</th><th>动作</th><th>列表</th></tr><tr><td>4</td><td>是 1，删</td><td>$[1,2,1,3]$</td></tr><tr><td>2</td><td>是 1，删</td><td>$[1,2,3]$</td></tr><tr><td>0</td><td>是 1，删</td><td>$[2,3]$</td></tr></table><p><b>规则</b>：倒着删不会跳过元素，长度 2；正着删会漏（删掉下标 0 后，原下标 1 的 2 被跳过）。</p>"},

      { id: "2.1-05", level: 2, type: "mcq",
        q: "<code>a=[1,2,3]; b=a; b.append(4)</code> 之后，$a$ 是什么？",
        options: ["$[1,2,3]$", "$[1,2,3,4]$", "报错", "$[4]$"],
        answerIndex: 1,
        hint: "<code>b = a</code> 复制的是“名字”还是“盒子”？",
        sol: "<p><b>例子</b>：<code>a=[1,2,3]; b=a; b.append(4)</code>：</p><table class=\"tbl\"><tr><th>语句</th><th>$a$</th><th>$b$</th></tr><tr><td><code>b=a</code>（别名）</td><td>同一个对象</td><td>同一个对象</td></tr><tr><td><code>b.append(4)</code></td><td>$[1,2,3,4]$</td><td>$[1,2,3,4]$</td></tr></table><p><b>规则</b>：赋值只复制名字不复制数据；要独立副本写 <code>b=a[:]</code> 或 <code>list(a)</code>。</p>"},

      { id: "2.1-06", level: 2, type: "fill",
        q: "写出把列表 $a$ 浅复制一份的标准写法（用切片，填代码）：$b =$ ?",
        answerAny: ["a[:]", "a[:] ", "a [ : ]"],
        hint: "切片不写起止就是整个列表。",
        sol: "<p><b>例子</b>：<code>a=[1,2]; b=a[:]; b.append(3)</code>：</p><table class=\"tbl\"><tr><th>语句</th><th>$a$</th><th>$b$</th></tr><tr><td><code>b=a[:]</code></td><td>$[1,2]$</td><td>$[1,2]$（新列表）</td></tr><tr><td><code>b.append(3)</code></td><td>$[1,2]$ 不变</td><td>$[1,2,3]$</td></tr></table><p><b>规则</b>：<code>b = a[:]</code> 建新列表、元素逐个复制；<code>list(a)</code>、<code>a.copy()</code> 等价。</p>"},

      { id: "2.1-07", level: 2, type: "num",
        q: "往空列表 <code>append</code> 元素 $n$ 次（每次一个），总操作次数约为多少？（用 $n$ 表示时填系数，这里问 $n=500$ 时大约多少次“元素写入”，按 $n$ 计）",
        answer: 500, tol: 0,
        hint: "摊销 $O(1)$：扩容只在少数几次发生，长期平均仍是每次常数。",
        sol: "<p><b>例子</b>：连续 append 8 次，容量按 1、2、4、8 翻倍：</p><table class=\"tbl\"><tr><th>第几次</th><th>是否扩容</th><th>搬移元素数</th></tr><tr><td>1</td><td>新建容量 1</td><td>0</td></tr><tr><td>2</td><td>1→2</td><td>1</td></tr><tr><td>4</td><td>2→4</td><td>2</td></tr><tr><td>8</td><td>4→8</td><td>4</td></tr><tr><td>其余 4 次</td><td>否</td><td>0</td></tr></table><p><b>规则</b>：8 次共搬 $0+1+2+4=7$ 次，平均 &lt;1 → 摊销 $O(1)$；所以 $n=500$ 时约 <b>500</b> 次元素写入。</p>"},

      { id: "2.1-08", level: 3, type: "mcq",
        q: "下面哪个操作<b>不会</b>修改原列表？",
        options: ["<code>a.append(3)</code>", "<code>a.sort()</code>", "<code>a[0] = 9</code>", "<code>sorted(a)</code>"],
        answerIndex: 3,
        hint: "看返回值：返回新列表还是 None。",
        sol: "<p><b>例子</b>：$a=[3,1,2]$ 分别执行四种操作：</p><table class=\"tbl\"><tr><th>操作</th><th>返回值</th><th>$a$ 变化</th></tr><tr><td><code>a.append(3)</code></td><td><code>None</code></td><td>$[3,1,2,3]$ 被改</td></tr><tr><td><code>a.sort()</code></td><td><code>None</code></td><td>$[1,2,3]$ 被改</td></tr><tr><td><code>a[0]=9</code></td><td>—</td><td>$[9,1,2]$ 被改</td></tr><tr><td><code>sorted(a)</code></td><td>新列表</td><td>原列表不动</td></tr></table><p><b>规则</b>：带返回值的 <code>sorted()</code> 是新表，方法型 <code>sort()</code> 原地改并返回 <code>None</code>。</p>"},

      { id: "2.1-09", level: 3, type: "num",
        q: "$a=[1,2,3,4,5,6]$，执行 <code>a[1:4] = [9,9]</code> 后 $a$ 的长度是多少？",
        answer: 5, tol: 0,
        hint: "切片赋值的长度可以变。",
        sol: "<p><b>例子</b>：$a=[1,2,3,4,5,6]$，执行 <code>a[1:4]=[9,9]</code>：</p><table class=\"tbl\"><tr><th>步骤</th><th>列表</th></tr><tr><td>初始</td><td>$[1,2,3,4,5,6]$</td></tr><tr><td>下标 1–3 换成两个 9</td><td>$[1,9,9,5,6]$</td></tr></table><p><b>规则</b>：切片赋值可改长度：$6-3+2=5$ 个元素；普通下标赋值不能改长度。</p>"}
    ]
  },

  /* ======================= 2.2 ======================= */
  {
    id: "2.2",
    title: "字符串：不可变与拼接",
    goal: "记住字符串不可变，会用 join/split，能解释拼串的二次代价",
    brief:
      "<p><b>本节定位</b>：字符串用起来和列表很像（索引、切片、循环都一样），但有一处根本不同：<b>不可变</b>。所有“看起来在改字符串”的操作，实际都是造一个新串。</p>" +
      "<p>所以 <code>s = s + c</code> 在循环里会这样：第 1 次复制 1 个字符，第 2 次复制 2 个……第 $n$ 次复制 $n$ 个，总复制 $1+2+\\cdots+n=\\frac{n(n+1)}{2}$，即 $O(n^2)$。</p>" +
      "<p>正确写法：先把碎片收进列表，最后 <code>\"\".join(parts)</code> 一次拼完——先数总长、一次写满，$O(n)$。</p>",
    points: [
      "<b>不可变</b>：$s[0]=\\text{'x'}$ 报 <code>TypeError: 'str' object does not support item assignment</code>；想改只能造新串。",
      "<b>代价</b>：<code>+=</code> 每次复制整串 → 循环里拼串 $O(n^2)$；<code>join</code> 为 $O(n)$。",
      "<b>常用方法都返回新串</b>：<code>strip</code>、<code>replace</code>、<code>upper</code>、<code>split</code>；原串不动，<code>append</code> 返回 <code>None</code> 是列表的特点。",
      "<b>find 找不到返回 $-1$</b>：<code>if s.find(x):</code> 在找不到时也成立（$-1$ 为真），要写 <code>if s.find(x) != -1:</code> 或直接用 <code>x in s</code>。",
      "<b>split / join</b>：<code>\"a,b\".split(\",\") → ['a','b']</code>；<code>\"-\".join(['a','b']) → 'a-b'</code>；两者互逆。",
      "<b>字符判断</b>：<code>isalpha</code> / <code>isdigit</code> / <code>isalnum</code> / <code>isspace</code> 对每个字符判断；<code>ord</code> 字符→编号，<code>chr</code> 编号→字符。"
    ],
    examples: [
      { q: "把句子里的每个单词倒序（不改变单词顺序）：<code>\"hello world\"</code> → <code>\"olleh dlrow\"</code>。", a: "<code>\" \".join(w[::-1] for w in s.split())</code>：split 拆词 $O(n)$，每个词切片反转总和 $O(n)$，join 拼回 $O(n)$ → 整体 $O(n)$。" },
      { q: "为什么在循环里 <code>s += c</code>（$n$ 次）是 $O(n^2)$？", a: "字符串不可变，每次 <code>+=</code> 都要新建一个更长的串并复制旧内容：$1+2+\\cdots+n=\\frac{n(n+1)}{2}$。改成 list + join 就是 $O(n)$。" }
    ],
    problems: [
      { id: "2.2-01", level: 1, type: "mcq",
        q: "<code>s = \"hello\"; s[0] = \"H\"</code> 会怎样？",
        options: ["$s$ 变成 “Hello”", "静默失败，$s$ 不变", "抛出 <code>TypeError</code>", "抛出 <code>IndexError</code>"],
        answerIndex: 2,
        hint: "字符串不可变，不支持下标赋值。",
        sol: "<p><b>例子</b>：<code>s=\"hello\"; s[0]=\"H\"</code>：</p><table class=\"tbl\"><tr><th>写法</th><th>结果</th></tr><tr><td><code>s[0]=\"H\"</code></td><td><code>TypeError: &apos;str&apos; object does not support item assignment</code></td></tr><tr><td><code>\"H\"+s[1:]</code></td><td>$\"Hello\"$，新串</td></tr></table><p><b>规则</b>：字符串不可变，任何“修改”都得造新串。</p>"},

      { id: "2.2-02", level: 2, type: "num",
        q: "用循环 <code>s += c</code> 逐字符拼出一个 1000 字符的串，总共复制了多少个字符？",
        answer: 500500, tol: 0,
        hint: "$1+2+\\cdots+1000$。",
        sol: "<p><b>例子</b>：每加一个字符就把旧串整段复制一次。$n=4$ 时：</p><table class=\"tbl\"><tr><th>第几步</th><th>复制的字符数</th></tr><tr><td>1</td><td>1</td></tr><tr><td>2</td><td>2</td></tr><tr><td>3</td><td>3</td></tr><tr><td>4</td><td>4</td></tr><tr><td>合计</td><td>$10=\\frac{4\\times5}{2}$</td></tr></table><p><b>规则</b>：$1+2+\\cdots+n=\\frac{n(n+1)}{2}$，$n=1000$ 时 $500500$；所以 <code>s+=c</code> 是 $O(n^2)$。</p>"},

      { id: "2.2-03", level: 1, type: "mcq",
        q: "<code>\"hello\".find(\"z\")</code> 返回什么？",
        options: ["<code>None</code>", "<code>-1</code>", "报错", "<code>0</code>"],
        answerIndex: 1,
        hint: "Python 的 find 找不到时用 -1 表示。",
        sol: "<p><b>例子</b>：</p><table class=\"tbl\"><tr><th>表达式</th><th>返回</th></tr><tr><td><code>\"hello\".find(\"l\")</code></td><td>2（找到，返回下标）</td></tr><tr><td><code>\"hello\".find(\"z\")</code></td><td>-1（没找到）</td></tr></table><p><b>规则</b>：找不到返回 <code>-1</code>；而 <code>if s.find(x):</code> 会因 $-1$ 为真而误入分支，要写 <code>!= -1</code> 或 <code>x in s</code>。</p>"},

      { id: "2.2-04", level: 1, type: "num",
        q: "<code>len(\"abc\".replace(\"b\", \"xy\"))</code> 等于多少？",
        answer: 4, tol: 0,
        hint: "替换后是 a + xy + c。",
        sol: "<p><b>例子</b>：<code>\"abc\".replace(\"b\",\"xy\")</code>：</p><table class=\"tbl\"><tr><th>阶段</th><th>字符串</th><th>长度</th></tr><tr><td>原串</td><td>abc</td><td>3</td></tr><tr><td>b 换成 xy</td><td>axyc</td><td>4</td></tr></table><p><b>规则</b>：长度 $=3-1+2=4$；replace 返回新串，原串不变。</p>"},

      { id: "2.2-05", level: 1, type: "fill",
        q: "把列表 <code>[\"a\",\"b\",\"c\"]</code> 拼成字符串 <code>\"a-b-c\"</code>，写出表达式：",
        answerAny: ["\"-\".join([\"a\", \"b\", \"c\"])", "'-'.join(['a', 'b', 'c'])"],
        hint: "分隔符在前，join 的参数是列表。",
        sol: "<p><b>例子</b>：<code>\"-\".join([\"a\",\"b\",\"c\"])</code> → <code>\"a-b-c\"</code>。</p><table class=\"tbl\"><tr><th>元素</th><th>拼接结果</th></tr><tr><td>a</td><td>a</td></tr><tr><td>+ b</td><td>a-b</td></tr><tr><td>+ c</td><td>a-b-c</td></tr></table><p><b>规则</b>：分隔符在前、列表在后；元素必须是字符串，有数字先 <code>str()</code>。</p>"},

      { id: "2.2-06", level: 2, type: "mcq",
        q: "判断字符串 <code>s</code> 是否为回文，下面写法<b>正确且高效</b>的是：",
        options: [
          "<code>s == s[::-1]</code>",
          "<code>for i in range(len(s)): if s[i] != s[len(s)-i]: return False</code>",
          "<code>s == s.reverse()</code>",
          "<code>while s: if s[0] != s[-1]: return False; s = s[1:-1]</code>"
        ],
        answerIndex: 0,
        hint: "注意下标是否越界、reverse 是否存在。",
        sol: "<p><b>例子</b>：$s=\"abba\"$ 按 B 的写法走：</p><table class=\"tbl\"><tr><th>$i$</th><th>访问</th><th>结果</th></tr><tr><td>0</td><td><code>s[0]</code> vs <code>s[4]</code></td><td>下标 4 越界 → <code>IndexError</code></td></tr></table><p><b>规则</b>：应写 <code>s[len(s)-1-i]</code>，或直接用 <code>s == s[::-1]</code>（$O(n)$）；C 的 <code>reverse</code> 字符串没有，D 每次切片 $O(n^2)$。</p>"},

      { id: "2.2-07", level: 2, type: "num",
        q: "把 <code>\"aaabbc\"</code> 按“字符 + 出现次数”压缩，结果是 <code>\"a3b2c1\"</code>，长度是多少？",
        answer: 6, tol: 0,
        hint: "数一数字符。",
        sol: "<p><b>例子</b>：<code>\"aaabbc\"</code> 逐字符：</p><table class=\"tbl\"><tr><th>字符</th><th>状态</th><th>输出</th></tr><tr><td>a</td><td>cur=a, cnt=1</td><td></td></tr><tr><td>a</td><td>cnt=2</td><td></td></tr><tr><td>a</td><td>cnt=3</td><td></td></tr><tr><td>b</td><td>写出 a3；cur=b, cnt=1</td><td>a3</td></tr><tr><td>b</td><td>cnt=2</td><td></td></tr><tr><td>c</td><td>写出 b2；cur=c, cnt=1</td><td>a3b2</td></tr><tr><td>结束</td><td>写出 c1</td><td>a3b2c1</td></tr></table><p><b>规则</b>：结果 <code>\"a3b2c1\"</code> 共 <b>6</b> 个字符；靠“当前字符 + 计数”两个状态。</p>"},

      { id: "2.2-08", level: 3, type: "mcq",
        q: "下面哪种写法在循环里是 $O(n^2)$？",
        options: [
          "<code>parts.append(c)</code> 之后 <code>\"\".join(parts)</code>",
          "<code>for c in s: if c in \"aeiou\": ...</code>",
          "<code>s = s + c</code>",
          "<code>for w in s.split(): ...</code>"
        ],
        answerIndex: 2,
        hint: "不可变的字符串每次“加一个字符”都要复制整串。",
        sol: "<p><b>例子</b>：<code>s = s + c</code> 拼 5 个字符：</p><table class=\"tbl\"><tr><th>第几步</th><th>复制字符数</th></tr><tr><td>1</td><td>1</td></tr><tr><td>2</td><td>2</td></tr><tr><td>3</td><td>3</td></tr><tr><td>4</td><td>4</td></tr><tr><td>5</td><td>5</td></tr><tr><td>合计</td><td>15</td></tr></table><p><b>规则</b>：$1+\\cdots+n=O(n^2)$；<code>append</code> 到列表再 <code>join</code> 是 $O(n)$。</p>"},

      { id: "2.2-09", level: 3, type: "fill",
        q: "判断字符 <code>c</code> 是不是字母或数字，写出调用（填方法名带括号，如 <code>c.xxx()</code>）：",
        answerAny: ["c.isalnum()", "isalnum()", "c.isalnum"],
        hint: "alpha + numeric。",
        sol: "<p><b>例子</b>：三种字符分别测：</p><table class=\"tbl\"><tr><th>$c$</th><th><code>isalnum</code></th><th><code>isalpha</code></th><th><code>isdigit</code></th></tr><tr><td>\"7\"</td><td>True</td><td>False</td><td>True</td></tr><tr><td>\"a\"</td><td>True</td><td>True</td><td>False</td></tr><tr><td>\"-\"</td><td>False</td><td>False</td><td>False</td></tr></table><p><b>规则</b>：字母或数字 → <code>c.isalnum()</code>；只判字母用 <code>isalpha()</code>，只判数字用 <code>isdigit()</code>。</p>"}
    ]
  }
  ]
};
