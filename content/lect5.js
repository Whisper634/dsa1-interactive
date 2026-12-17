window.HS = window.HS || {};

window.HS.lect5 = {
  "id": "lect5",
  "title": "第五章 双指针",
  "sections": [
    {
      "id": "5.1",
      "num": "5.1",
      "title": "两端向中间：一个指针不够就放两个",
      "oneLine": "两个下标相向走，每轮排除一个候选；回文、反转、有序配对都是它。",
      "body": "<h3>一、本节代码解决什么问题</h3><p>三个函数：原地反转（<code>reverse_in_place</code>）、忽略标点与大小写的回文判断（<code>is_real_palindrome</code>）、有序表里的配对查找（<code>find_pair_sum</code>）。后两个是 L07 作业里错过的地方，这段代码把它们一次写对。</p><h3>二、完整代码</h3><pre class=\"code\">def reverse_in_place(a):\n    \"\"\"原地反转列表，按讲义约定返回 None。\"\"\"\n    left, right = 0, len(a) - 1\n    while left &lt; right:\n        a[left], a[right] = a[right], a[left]\n        left += 1\n        right -= 1\n\n\ndef is_real_palindrome(text):\n    \"\"\"忽略大小写和非字母数字，判断是否回文。\"\"\"\n    left, right = 0, len(text) - 1\n    while left &lt; right:\n        if not text[left].isalnum():\n            left += 1\n        elif not text[right].isalnum():\n            right -= 1\n        else:\n            if text[left].lower() != text[right].lower():\n                return False\n            left += 1\n            right -= 1\n    return True\n\n\ndef find_pair_sum(numbers, target):\n    \"\"\"返回和等于 target 的一对值；没有返回 None。\"\"\"\n    ordered = sorted(numbers)\n    left, right = 0, len(ordered) - 1\n    while left &lt; right:\n        total = ordered[left] + ordered[right]\n        if total == target:\n            return ordered[left], ordered[right]\n        elif total &lt; target:\n            left += 1\n        else:\n            right -= 1\n    return None</pre><h3>三、按代码逐行讲解</h3><p><b>① <code>reverse_in_place</code>：交换一对，各收一格。</b></p><ul><li><code>left, right = 0, len(a) - 1</code>：两个指针指向待交换的两端。</li><li><code>while left &lt; right</code>：相等时是正中间的元素，换不换都一样，所以不等号。</li><li>一行交换 <code>a[left], a[right] = a[right], a[left]</code>：Python 先算右边再赋值，不需要临时变量。</li><li><code>left += 1</code>、<code>right -= 1</code>：换过的位置不再参与。</li><li>没有 <code>return</code>：原地修改按约定返回 <code>None</code>，调用方直接用原列表。</li></ul><p><b>② <code>is_real_palindrome</code>：跳过与比较必须互斥。</b></p><ul><li>三段 <code>if / elif / else</code>：一轮只走一条路，跳字符时<b>不做比较</b>。</li><li><code>not text[left].isalnum()</code>：左指针指到空格、逗号、问号就跳过。</li><li><code>text[left].lower() != text[right].lower()</code>：比的是<b>字符值</b>，不是下标；统一小写再比。</li><li>相等就两边各收一格；一旦不等立刻 <code>return False</code>。</li><li>循环正常结束（<code>left &gt;= right</code>）才 <code>return True</code>。</li></ul><p><b>③ <code>find_pair_sum</code>：先排序，再按和的大小淘汰一端。</b></p><ul><li><code>ordered = sorted(numbers)</code>：不修改原表；代价 $O(n\\log n)$ 只付一次。</li><li><code>total = ordered[left] + ordered[right]</code>：当前最大和。</li><li>和偏小 → <code>left += 1</code>：最小的数配最大的都不够，它和任何数都到不了 target，整段淘汰。</li><li>和偏大 → <code>right -= 1</code>：最大的数配最小的都超了，它也淘汰。</li><li>找不到返回 <code>None</code>：这里的返回值可以包含 -1，不能用 -1 当哨兵。</li></ul><h3>四、代价与边界</h3><table class=\"t\"><tr><th>函数</th><th>时间</th><th>额外空间</th><th>前提</th></tr><tr><td>原地反转</td><td>$O(n)$</td><td>$O(1)$</td><td>可交换</td></tr><tr><td>回文判断</td><td>$O(n)$</td><td>$O(1)$</td><td>字符串</td></tr><tr><td>有序配对</td><td>$O(n\\log n)$（含排序）</td><td>$O(n)$（sorted 副本）</td><td>可排序</td></tr></table><p>边界：空列表、单元素列表都直接不进循环；全标点字符串（<code>\"?!\"</code>）会被两个指针一路跳过，最后返回 True。</p><h3>五、易错点</h3><div class=\"warn\"><b>① 用 <code>left &lt;= right</code>。</b>中间元素会被多比一次、反转多换一次。<br><b>② 跳字符和比较写成两个并列 if。</b>跳过之后立刻比较，下标还会越界。<br><b>③ 比下标不比字符。</b><code>if left != right: return False</code> 恒成立，第一轮就错。<br><b>④ 配对时两个指针一起动。</b>一轮只能淘汰一个候选，动两个会跳过答案。<br><b>⑤ 无序数组直接用两端法。</b>不排序时「和偏小抬左」不成立。</div>",
      "selfcheck": [
        "为什么 <code>left == right</code> 时不用再比较？",
        "跳字符和比较为什么必须写成 <code>if / elif / else</code> 三段互斥？",
        "有序配对里，和偏小时为什么可以整体淘汰 <code>left</code> 那个数？",
        "无序数组直接两端配对会出什么问题？",
        "<code>\"?!\"</code> 这种全标点输入，回文函数返回什么？为什么？"
      ],
      "answers": [
        "<code>left == right</code> 是同一个字符，自己与自己必然相等，不用比；而且这时已经到中间，循环该结束。",
        "跳字符和比较是两个互斥动作，同一轮只能做一件。写成并列的 if，会在一轮里既跳又比，指针错位或重复计数。",
        "有序时若 <code>a[left]+a[right]</code> 偏小，那么 <code>a[left]</code> 加上任何不大于 <code>a[right]</code> 的数都更小，它不可能再参与答案，可以整列淘汰。",
        "无序时“和偏小就把 left 右移”的依据（右边是最大）不成立，可能把正确的配对错过，最后返回 None 而答案其实存在。",
        "返回 True。两个内层 while 会把所有标点跳过，i 与 j 相遇后退出；有效字符为空，按定义算回文。"
      ]
    },
    {
      "id": "5.2",
      "num": "5.2",
      "title": "慢快指针：读一个、写一个",
      "oneLine": "快指针读、慢指针写；原地删除/去重返回长度，合并两表一轮取一个。",
      "body": "<h3>一、本节代码解决什么问题</h3><p>三个函数：原地去零（<code>remove_zeros</code>）、有序表原地去重（<code>dedup_sorted</code>）、合并两个有序表（<code>merge_sorted</code>）。前两个演示「慢指针当写入口」，第三个演示「两个读指针 + 互斥分支」。</p><h3>二、完整代码</h3><pre class=\"code\">def remove_zeros(numbers):\n    \"\"\"原地把非零元素前移，返回保留长度。\"\"\"\n    slow = 0\n    for fast in range(len(numbers)):\n        if numbers[fast] != 0:\n            numbers[slow] = numbers[fast]\n            slow += 1\n    return slow\n\n\ndef dedup_sorted(numbers):\n    \"\"\"有序列表原地去重，返回保留长度。\"\"\"\n    if not numbers:\n        return 0\n    slow = 1\n    for fast in range(1, len(numbers)):\n        if numbers[fast] != numbers[slow - 1]:\n            numbers[slow] = numbers[fast]\n            slow += 1\n    return slow\n\n\ndef merge_sorted(first, second):\n    \"\"\"合并两个有序列表，返回新列表。\"\"\"\n    i = j = 0\n    result = []\n    while i &lt; len(first) and j &lt; len(second):\n        if first[i] &lt;= second[j]:\n            result.append(first[i])\n            i += 1\n        else:\n            result.append(second[j])\n            j += 1\n    while i &lt; len(first):\n        result.append(first[i])\n        i += 1\n    while j &lt; len(second):\n        result.append(second[j])\n        j += 1\n    return result</pre><h3>三、按代码逐行讲解</h3><p><b>① <code>remove_zeros</code>：慢指针是写入口。</b></p><ul><li><code>slow = 0</code>：第一个可写位置。</li><li><code>for fast in range(len(numbers))</code>：快指针负责<b>读</b>每个元素。</li><li><code>if numbers[fast] != 0</code>：只保留非零。</li><li><code>numbers[slow] = numbers[fast]</code>：写到慢指针位置；写的时候 fast 一定 ≥ slow，不会覆盖没读的元素。</li><li><code>slow += 1</code>：写入口右移。</li><li><code>return slow</code>：slow 同时是「写了几个」，调用方用 <code>numbers[:slow]</code> 取有效段。</li></ul><p><b>② <code>dedup_sorted</code>：和前一个保留值比。</b></p><ul><li><code>if not numbers: return 0</code>：空表先挡掉，否则后面 <code>slow - 1</code> 会取到 -1。</li><li><code>slow = 1</code>：第一个元素一定保留，写入口从 1 开始。</li><li><code>numbers[fast] != numbers[slow - 1]</code>：与<b>已保留的最后一个</b>比较；比完已保留段仍是去重的。</li><li>只有新的值才写、才 <code>slow += 1</code>；重复的跳过。</li></ul><p><b>③ <code>merge_sorted</code>：一轮只取一个。</b></p><ul><li><code>i = j = 0</code>：两个读指针。</li><li><code>while i &lt; len(first) and j &lt; len(second)</code>：两边都有货才比较。</li><li><code>if first[i] &lt;= second[j]</code> 取小的；<b><code>else</code></b> 取另一边的——必须互斥，否则 i 自增后还可能再比较一次，越界。</li><li><code>&lt;=</code> 保证相等时先取 first，属于稳定合并。</li><li>两个尾巴 <code>while</code>：一边先用完时，另一边剩下的整段接上。</li></ul><h3>四、代价与边界</h3><table class=\"t\"><tr><th>函数</th><th>时间</th><th>额外空间</th><th>返回</th></tr><tr><td>remove_zeros</td><td>$O(n)$</td><td>$O(1)$</td><td>保留长度</td></tr><tr><td>dedup_sorted</td><td>$O(n)$</td><td>$O(1)$</td><td>保留长度</td></tr><tr><td>merge_sorted</td><td>$O(n+m)$</td><td>$O(n+m)$</td><td>新列表</td></tr></table><p>边界：空表返回 0（去重）、新列表为空时直接补另一边的 while；全零表返回 0，列表内容不变。</p><h3>五、易错点</h3><div class=\"warn\"><b>① 以为慢指针是「删除计数」。</b>它是下一个写入位置，写一个才 +1。<br><b>② 删除后 <code>len(numbers)</code> 变小。</b>原地法不改长度，尾部旧值还在，只有前 slow 个有效。<br><b>③ 去重时和 <code>numbers[fast-1]</code> 比。</b>应和 <code>numbers[slow-1]</code>（已保留的最后一个）比。<br><b>④ 合并用两个并列 if。</b>第一个分支自增后第二个分支越界，必须 <code>else</code>。<br><b>⑤ 忘了补尾巴。</b>一边先用完，剩下的一整段没接上。</div>",
      "selfcheck": [
        "<code>slow</code> 和「删掉了几个」有什么区别？",
        "为什么 <code>remove_zeros</code> 的循环体不能提前 <code>break</code>？",
        "去重时和 <code>numbers[slow-1]</code> 比、不和 <code>numbers[fast-1]</code> 比，差别在哪？",
        "合并两表为什么必须用 <code>if / else</code>？",
        "一边先用完时，为什么剩下的元素可以直接整段接上？"
      ],
      "answers": [
        "<code>slow</code> 是“下一个写入位置”的下标，不是删除计数；循环结束时它同时等于保留下来的元素个数。",
        "提前 break 会漏掉后面的非零元素，例如 <code>[0,1,0,0,2]</code> 只会保留到 1。",
        "和 <code>numbers[slow-1]</code> 比是“与最后一个保留下来的元素”比，能去掉所有重复；和 <code>fast-1</code> 比只能去掉相邻重复，<code>[1,2,1]</code> 里的两个 1 会留下。",
        "两个表都可能先到头，<code>if/else</code> 保证每轮只推进一个指针，循环条件不会漏元素或越界。",
        "另一表剩下的部分本来有序，而且都大于已合并的部分，直接整段接上即可，不用再比较。"
      ]
    }
  ]
};
