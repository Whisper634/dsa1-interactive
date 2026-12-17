window.HS = window.HS || {};

window.HS.ch5 = {
  "id": "ch5",
  "title": "第五章 双指针",
  "sections": [
    {
      "id": "5.1",
      "title": "两端向中间：回文、反转与有序配对",
      "goal": "会写两端指针，说清循环条件与每轮只动一个指针的理由",
      "brief": "<p><strong>本节定位</strong>：L07 的查找是「一个指针从头扫到尾」，今天把第二个指针放到末尾——两个指针相向走，很多 $O(n^2)$ 的枚举就变成 $O(n)$。</p><p>两端法的共同点：<b>每轮只淘汰一个候选</b>。回文淘汰一对，反转交换一对，有序配对按和的大小淘汰一端。写成三段互斥（<code>if / elif / else</code>），一轮只走一条路。</p>",
      "points": [
        "<code>left = 0</code>、<code>right = len(a) - 1</code>；循环 <code>while left &lt; right</code>，相等时只剩中间元素，不用再比。",
        "回文跳过非字母数字：<code>not text[left].isalnum()</code> 就 <code>left += 1</code>；比较前统一 <code>.lower()</code>。",
        "原地反转：<code>a[left], a[right] = a[right], a[left]</code>，交换后两边各收一格；函数按讲义约定返回 <code>None</code>。",
        "有序配对：和偏小抬 <code>left</code>（这个数配剩下最大的都不够，整体淘汰），和偏大降 <code>right</code>，相等返回。",
        "无序数组先 <code>sorted()</code>：排序 $O(n\\log n)$ 付一次，配对本身 $O(n)$、额外空间 $O(1)$。",
        "每轮至少动一个指针，两个指针合计最多跨 $n$ 个位置，所以循环 $\\le n$ 次，总代价 $O(n)$。"
      ],
      "examples": [
        {
          "q": "<code>[1, 2, 3, 2, 1]</code> 是回文吗？指针怎么走？",
          "a": "是回文。left/right 从 0/4 出发，4 轮比较全部相等；最后 <code>left = right = 2</code>，循环结束返回 True。"
        },
        {
          "q": "<code>[5, 12, 3, 8]</code> 里找和等于 20 的一对。",
          "a": "先排序 <code>[3,5,8,12]</code>；3+12=15&lt;20 抬 left；5+12=17&lt;20 再抬；8+12=20 → 返回 (8, 12)。"
        }
      ],
      "problems": [
        {
          "id": "5.1-01",
          "level": 1,
          "type": "num",
          "q": "长度 5 的字符串做回文判断，全部匹配时循环共执行几轮？",
          "answer": 2,
          "tol": 0,
          "hint": "每轮两边各收一格，中间那个字符不用比。",
          "sol": "2 轮。left/right 从 0/4 收到 1/3 再收到 2/2，此时 <code>left &lt; right</code> 为假，结束。"
        },
        {
          "id": "5.1-02",
          "level": 1,
          "type": "mcq",
          "q": "两端指针为什么用 <code>while left &lt; right</code> 而不是 <code>&lt;=</code>？",
          "options": [
            "相等时两指针在同一字符上，自己和自己比较没有信息，反转还会多交换一次中间元素",
            "因为 Python 不允许 ==",
            "因为 <= 会慢一倍",
            "因为下标不能相等"
          ],
          "answerIndex": 0,
          "hint": "想想 left == right 时比的是什么。",
          "sol": "相等时两个指针压在同一个字符上，比较恒为真、没有信息量；反转时还会把中间元素再交换一次。"
        },
        {
          "id": "5.1-03",
          "level": 1,
          "type": "num",
          "q": "<code>[1, 2, 3, 4]</code> 原地反转后 <code>a[0]</code> 是多少？",
          "answer": 4,
          "tol": 0,
          "hint": "反转后原来的最后一个到了最前面。",
          "sol": "4。交换后列表为 <code>[4,3,2,1]</code>，第一个元素是 4。"
        },
        {
          "id": "5.1-04",
          "level": 1,
          "type": "mcq",
          "q": "回文判断跳过空格、标点，用哪个方法判断一个字符是字母或数字？",
          "options": [
            "<code>isalpha()</code>",
            "<code>isalnum()</code>",
            "<code>isdigit()</code>",
            "<code>isspace()</code>"
          ],
          "answerIndex": 1,
          "hint": "要同时包含字母和数字。",
          "sol": "<code>isalnum()</code>：字母或数字都返回 True；<code>isalpha()</code> 只认字母，<code>isdigit()</code> 只认数字。"
        },
        {
          "id": "5.1-05",
          "level": 2,
          "type": "num",
          "q": "有序列表 <code>[2, 4, 7, 9]</code> 找和为 13 的一对，第一轮之后 <code>left</code> 是多少？",
          "answer": 1,
          "tol": 0,
          "hint": "2 + 9 = 11，比 13 小，该动哪边？",
          "sol": "left = 1。2+9=11&lt;13，9 已经是剩下最大的数，2 配谁都到不了 13，整段淘汰 2。"
        },
        {
          "id": "5.1-06",
          "level": 1,
          "type": "mcq",
          "q": "无序数组 <code>find_pair_sum</code> 第一步应该做什么？",
          "options": [
            "先 <code>sorted()</code> 排序",
            "直接把 left/right 放两端",
            "先算总和",
            "先检查长度是否为偶数"
          ],
          "answerIndex": 0,
          "hint": "两端法靠「和偏小就抬 left」排除，这需要有序。",
          "sol": "必须先排序：无序时「和偏小该抬左」不成立，淘汰不了任何一端。排序 $O(n\\log n)$，配对本身 $O(n)$。"
        },
        {
          "id": "5.1-07",
          "level": 1,
          "type": "num",
          "q": "长度 8 的列表用两端指针原地反转，一共交换几次？",
          "answer": 4,
          "tol": 0,
          "hint": "每轮交换一对，交换后两边各收一格。",
          "sol": "4 次。rounds = $\\lfloor n/2 \\rfloor = 4$。"
        },
        {
          "id": "5.1-08",
          "level": 2,
          "type": "mcq",
          "q": "两端法能降到 $O(n)$ 的关键是？",
          "options": [
            "每轮至少排除一个候选，总共只走 n 步",
            "用了更快的硬件",
            "把两个循环合并成一个函数",
            "Python 的循环更快"
          ],
          "answerIndex": 0,
          "hint": "对比暴力双层枚举：$n^2$ 次里有多少是重复的？",
          "sol": "每轮至少有个指针移动，两个指针合计最多跨 $n$ 个位置；暴力枚举则要比较 $n(n-1)/2$ 对。"
        }
      ]
    },
    {
      "id": "5.2",
      "title": "慢快指针：原地删除、去重与合并",
      "goal": "会写慢快指针，说清 slow 的含义与为什么返回长度",
      "brief": "<p><strong>本节定位</strong>：L03 的 <code>remove</code> 每删一个都要把后面整体前移，删 $k$ 个就是 $O(kn)$；今天用「快指针读、慢指针写」只扫一遍，$O(n)$ 全部搞定——代价是列表长度不变，尾部留着旧值。</p><p>慢指针不是「删掉了几个」，而是<b>下一个该写入的位置</b>。这个区别决定了返回值是 <code>slow</code>，也是考试最常挖的坑。</p>",
      "points": [
        "<code>slow</code> = 下一个写入位置，<code>fast</code> = 读位置；两者都从 0 出发。",
        "满足保留条件才写：<code>numbers[slow] = numbers[fast]</code>，然后 <code>slow += 1</code>。",
        "返回 <code>slow</code>（保留长度）；列表长度不变，尾部旧值是垃圾，调用方只看前 slow 个。",
        "去重：与已保留的最后一个不同才写，即 <code>numbers[fast] != numbers[slow - 1]</code>。",
        "合并两个有序表：两个读指针 + <code>if / else</code> 互斥，一轮只取一个；尾巴各补一个 <code>while</code>。",
        "时间 $O(n)$（合并是 $O(n+m)$），额外空间 $O(1)$（合并写新列表则 $O(n+m)$）。"
      ],
      "examples": [
        {
          "q": "<code>[0, 4, 0, 0, 7]</code> 去掉 0，返回几？前几个元素是什么？",
          "a": "返回 2；前两个元素是 <code>[4, 7]</code>。列表实际仍是 <code>[4,7,0,0,7]</code>，长度没变。"
        },
        {
          "q": "<code>[1, 4, 7]</code> 与 <code>[2, 3, 9]</code> 合并。",
          "a": "i/j 比较取小：1,2,3,4,7，之后 j 用完，补 9 → <code>[1,2,3,4,7,9]</code>。"
        }
      ],
      "problems": [
        {
          "id": "5.2-01",
          "level": 1,
          "type": "num",
          "q": "<code>[0, 4, 0, 0, 7]</code> 用慢快指针去掉 0，函数返回几？",
          "answer": 2,
          "tol": 0,
          "hint": "返回保留长度，不是列表。",
          "sol": "2。只保留 4 和 7，写入位置走了 2 步。"
        },
        {
          "id": "5.2-02",
          "level": 1,
          "type": "num",
          "q": "上题执行完后 <code>numbers[1]</code> 的值是多少？",
          "answer": 7,
          "tol": 0,
          "hint": "4 写到 0，7 写到 1。",
          "sol": "7。写入顺序是 4 → 0、7 → 1，前两个是 <code>[4, 7]</code>。"
        },
        {
          "id": "5.2-03",
          "level": 1,
          "type": "mcq",
          "q": "慢快指针里 <code>slow</code> 的含义是？",
          "options": [
            "已经删掉的元素个数",
            "下一个该写入的位置",
            "当前读到的位置",
            "列表原来的长度"
          ],
          "answerIndex": 1,
          "hint": "它同时是「保留元素个数」和「下一个写入口」。",
          "sol": "<code>slow</code> 是下一个写入位置：写进去一个就 +1，所以它的值也正好等于保留长度。"
        },
        {
          "id": "5.2-04",
          "level": 2,
          "type": "mcq",
          "q": "为什么原地删除的函数返回长度，而不是返回列表？",
          "options": [
            "讲义约定原地修改返回 None 或长度，列表本身长度不变，调用方按返回值截取",
            "因为 Python 不能返回列表",
            "返回列表会报内存错误",
            "返回长度更快"
          ],
          "answerIndex": 0,
          "hint": "看 L03 的 remove_all_in_place 返回什么。",
          "sol": "原地修改不改长度，返回值告诉调用方「有效部分到哪」；讲义里原地函数返回 None，而这题约定返回长度，调用方用 <code>numbers[:k]</code> 取有效段。"
        },
        {
          "id": "5.2-05",
          "level": 1,
          "type": "num",
          "q": "有序列表 <code>[1, 1, 2]</code> 原地去重后返回长度几？",
          "answer": 2,
          "tol": 0,
          "hint": "重复的相邻元素只留一个。",
          "sol": "2。保留 <code>[1, 2]</code>；遇到与 <code>numbers[slow-1]</code> 相同的就跳过。"
        },
        {
          "id": "5.2-06",
          "level": 2,
          "type": "mcq",
          "q": "合并两个有序列表，主循环结束后还要做什么？",
          "options": [
            "直接返回，剩下的元素不要了",
            "两边各补一个 while，把剩余元素接上",
            "重新排序一次",
            "把剩余元素插到最前面"
          ],
          "answerIndex": 1,
          "hint": "一个列表先用完时，另一个还剩一截。",
          "sol": "一个列表先用完时，另一个剩下的元素全部比已合并的大，直接接上：<code>while i &lt; len(first)</code> 与 <code>while j &lt; len(second)</code>。"
        },
        {
          "id": "5.2-07",
          "level": 1,
          "type": "num",
          "q": "<code>remove_zeros</code> 处理长度 10 的列表，循环体一共执行几次？",
          "answer": 10,
          "tol": 0,
          "hint": "快指针扫一遍，不能提前结束。",
          "sol": "10 次。快指针必须看每个元素，即使已经保留下足够多的非零元素。"
        },
        {
          "id": "5.2-08",
          "level": 2,
          "type": "mcq",
          "q": "慢快指针原地删除的额外空间是？",
          "options": [
            "$O(1)$",
            "$O(n)$",
            "$O(\\log n)$",
            "$O(n^2)$"
          ],
          "answerIndex": 0,
          "hint": "只用了两个下标变量。",
          "sol": "$O(1)$：slow/fast 两个整数，没有开新列表；时间 $O(n)$。"
        }
      ]
    }
  ]
};
