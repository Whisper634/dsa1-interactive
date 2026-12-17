window.HS = window.HS || {};

window.HS.lect6 = {
  "id": "lect6",
  "title": "第六章 栈",
  "sections": [
    {
      "id": "6.1",
      "num": "6.1",
      "title": "栈：只在一端增删的列表",
      "oneLine": "push / pop / peek 全在列表末尾，五个操作 $O(1)$；代价全押在「栈顶放末尾」这条纪律上。",
      "body": `<h3>一、本节代码解决什么问题</h3><p>五个操作各写一个函数，再把一个空栈从有到空走一遍。函数只是为了把「哪个操作对应列表的哪个方法」讲清楚；真实代码里直接写 <code>items.append(x)</code> 就够了，不用包一层。</p><h3>二、完整代码</h3><pre class="code">def push(items, value):
    """Put value on the top of the stack."""
    items.append(value)


def pop(items):
    """Remove the top value and give it back."""
    return items.pop()


def peek(items):
    """Look at the top value. Leave it on the stack."""
    return items[-1]


def is_empty(items):
    """True when there is nothing on the stack."""
    return len(items) == 0


def size(items):
    """How many values are on the stack."""
    return len(items)


plates = []
push(plates, "blue")              # ['blue']
push(plates, "red")               # ['blue', 'red']
push(plates, "green")             # ['blue', 'red', 'green']
print(peek(plates))               # green; the stack is unchanged
print(pop(plates))                # green; now ['blue', 'red']
print(size(plates))               # 2
print(is_empty(plates))           # False
print(pop(plates))                # red
print(pop(plates))                # blue
print(is_empty(plates))           # True
print(pop(plates))                # IndexError: pop from empty list</pre><h3>三、按代码逐行讲解</h3><p><b>① 五个函数只是给列表方法改名。</b></p><ul><li><code>items.append(value)</code>：写在末尾，只改长度 → push。</li><li><code>return items.pop()</code>：去掉末尾并把它交回来 → pop。</li><li><code>return items[-1]</code>：只读末尾，不动列表 → peek。</li><li><code>len(items) == 0</code>、<code>len(items)</code>：读存好的长度，$O(1)$ → is_empty / size。</li><li>代码里没有 <code>insert(0, value)</code>，也没有 <code>items[i]</code>：<b>「只碰末尾」这条纪律由你自己守</b>，Python 不会拦你。</li></ul><p><b>② 演示段：栈把顺序反过来。</b></p><ul><li>放进去 blue → red → green；<code>peek</code> 看到 green，列表还是三个元素。</li><li><code>pop</code> 依次交出 green、red、blue：<b>后进先出</b>。凡是要按相反顺序取回，就用栈。</li><li>最后一行对空栈 pop，抛 <code>IndexError: pop from empty list</code>，程序停在这一行。</li></ul><p><b>③ 空栈的两种问法。</b></p><ul><li><code>pop()</code> 空栈：<code>IndexError: pop from empty list</code>。</li><li>peek（即 <code>items[-1]</code>）空栈：<code>IndexError: list index out of range</code>。</li><li>可能为空时先问一句 <code>len(items) &gt; 0</code>，这就是 is_empty 的用处。</li></ul><h3>四、代价与边界</h3><table class="t"><tr><th>操作</th><th>写法</th><th>代价</th><th>说明</th></tr><tr><td>push</td><td><code>items.append(x)</code></td><td>$O(1)$（摊销）</td><td>撞扩容那次仍 $O(n)$</td></tr><tr><td>pop</td><td><code>items.pop()</code></td><td>$O(1)$</td><td>只改长度</td></tr><tr><td>peek</td><td><code>items[-1]</code></td><td>$O(1)$</td><td>空栈抛 IndexError</td></tr><tr><td>is_empty / size</td><td><code>len(items)</code></td><td>$O(1)$</td><td>读存好的长度</td></tr><tr><td>0 号位当栈顶</td><td><code>insert(0, x)</code> / <code>pop(0)</code></td><td>$O(n)$</td><td>答案对，代价错</td></tr></table><p>边界：空栈 pop 与 peek 都抛 <code>IndexError</code>；栈占的内存就是列表本身，$O(n)$。末尾为什么便宜：列表是连续内存加预留容量，<code>append</code> 只把长度加一，满了才整体搬一次。</p><h3>五、易错点</h3><div class="warn"><b>① 用 <code>insert(0, x)</code> / <code>pop(0)</code> 当栈。</b>顺序照样对，每步 $O(n)$，测试抓不到。<br><b>② 该 peek 写成 pop。</b>静默少一个元素，不报错。<br><b>③ 空栈直接 pop。</b>该回答 False 的地方变成 IndexError。<br><b>④ 以为 <code>pop()</code> 不返回值。</b>它返回被拿走的元素；<code>del items[-1]</code> 才什么都不返回。<br><b>⑤ 以为 push 是严格 $O(1)$。</b>撞扩容那次是 $O(n)$，「摊销」二字不能省。</div>`,
      "selfcheck": [
        "<code>pop</code> 与 <code>peek</code> 只差什么？各动列表的哪一部分？",
        "为什么栈顶放在列表末尾，比放在 0 号位快？慢多少？",
        "空栈 <code>pop()</code> 为什么该抛异常，而不是返回 <code>None</code>？",
        "push 为什么说「摊销」$O(1)$？哪一次不是？",
        "用 <code>insert(0, x)</code> 当 push，结果会错吗？错在哪里？"
      ],
      "answers": [
        "只差“拿不拿走”：<code>pop()</code> 删掉并返回栈顶，<code>peek()</code> 只读 <code>items[-1]</code>，不动列表。",
        "末尾 <code>append</code> / <code>pop()</code> 只改长度 O(1)；0 号位 <code>insert(0,x)</code> / <code>pop(0)</code> 要让 n-1 个元素整体移动，O(n)。n 次操作从 O(n) 变 O(n²)，慢一个 n 的量级。",
        "空栈没有值可取；返回 None 会与“栈里真的存了 None”混淆，调用方无法判断。抛 IndexError 让错误立刻暴露。",
        "扩容那次要把旧元素整体搬到更大的块，是 O(n)；但容量按倍数增长，n 次 push 的总搬移小于 2n，平均仍是常数。",
        "顺序不错（最后进的仍在 0 号位、<code>pop(0)</code> 取它），但每步 O(n)，n 次操作变 O(n²)；另外真正的 <code>pop()</code> 取的是末尾，会取错元素。"
      ]
    },
    {
      "id": "6.2",
      "num": "6.2",
      "title": "栈的应用：括号、撤销与调用栈",
      "oneLine": "左括号入栈、右括号出栈并核对伙伴；撤销与退格都是历史栈；traceback 就是调用栈，从下往上读。",
      "body": `<h3>一、本节代码解决什么问题</h3><p>四个函数覆盖三种「按相反顺序取回」的场景：圆括号匹配（<code>round_balanced</code>）、三种括号匹配（<code>all_balanced</code>）、撤销（<code>undo</code>）与退格（<code>typing</code>）。前两个演示「配对」，后两个演示「历史」；调用栈本身不用写代码，靠读 traceback 练。</p><h3>二、完整代码</h3><pre class="code">def round_balanced(text):
    """True if every ( is closed by a ) after it, in order."""
    stack = []
    for character in text:
        if character == "(":
            stack.append(character)        # an opener: push it
        elif len(stack) == 0:
            return False                   # a ) with nothing to close
        else:
            stack.pop()                    # this ) closes the last (
    return len(stack) == 0                 # True only if nothing is left open


PARTNER = {")": "(", "]": "[", "}": "{"}


def all_balanced(text):
    """Same check for (), [] and {}; other characters are ignored."""
    stack = []
    for character in text:
        if character in "([{":
            stack.append(character)
        elif character in PARTNER:
            if len(stack) == 0:
                return False               # nothing to close
            if stack.pop() != PARTNER[character]:
                return False               # wrong partner
    return len(stack) == 0


def undo(history, times):
    """Return a new list after undoing times actions."""
    stack = list(history)                  # copy: do not change the input
    for _ in range(times):
        if len(stack) == 0:
            break                          # nothing left to undo
        stack.pop()
    return stack


def typing(text):
    """Apply the backspace key and return the letters left, as a list."""
    stack = []
    for character in text:
        if character == "#":
            if len(stack) > 0:
                stack.pop()                # nothing before it: delete nothing
        else:
            stack.append(character)
    return stack


print(round_balanced("(())"))              # True
print(round_balanced("())"))               # False
print(round_balanced("(()"))               # False
print(all_balanced("a(b[c]d)e"))           # True
print(all_balanced("([)]"))                # False
print(undo(["open", "type", "paste"], 2))  # ['open']
print(typing("ab#c"))                      # ['a', 'c']
print(typing("abc##"))                     # ['a']</pre><h3>三、按代码逐行讲解</h3><p><b>① <code>round_balanced</code>：栈里只剩没关上的左括号。</b></p><ul><li>遇到 <code>(</code>：<code>stack.append</code> 压进去。</li><li>遇到 <code>)</code>：先问 <code>len(stack) == 0</code>，是就 <code>return False</code>——<b>判空在 pop 之前</b>，所以永远不会空栈 pop。</li><li>否则 <code>stack.pop()</code>：这个 <code>)</code> 关掉最近那个 <code>(</code>。</li><li>循环结束后 <code>return len(stack) == 0</code>：栈空才说明每个左括号都关上了；<code>"(()"</code> 就死在这一行。</li></ul><p><b>② <code>all_balanced</code>：多了「伙伴对不对」。</b></p><ul><li><code>character in "([{"</code>：左括号入栈。</li><li><code>character in PARTNER</code>：右括号，查字典拿到它应有的伙伴。</li><li><code>stack.pop() != PARTNER[character]</code>：弹出来的必须正好是伙伴；<code>"([)]"</code> 在这里返回 False。</li><li>只有右括号才查字典；字母等其它字符两个条件都不满足，被忽略。</li></ul><p><b>③ <code>undo</code>：先复制，再按次数 pop。</b></p><ul><li><code>stack = list(history)</code>：复制一份，<b>不改调用方的列表</b>（题目要求返回新列表）。</li><li><code>for _ in range(times)</code>：撤销几次就循环几次。</li><li><code>if len(stack) == 0: break</code>：撤销次数超过历史长度是正常情况，不能报错；<code>break</code> 与「空栈跳过」等价，结果都是空列表。</li><li><code>stack.pop()</code>：撤掉最近一个动作，也就是栈顶。</li></ul><p><b>④ <code>typing</code>：字母 push，<code>#</code> pop。</b></p><ul><li><code>#</code> 分支先判 <code>len(stack) &gt; 0</code>：<code>"#a"</code> 的第一个 <code>#</code> 什么都不删。</li><li>其它字符直接 push；最后 <code>return stack</code> 就是剩下的字母，顺序天然正确。</li></ul><h3>四、应用对照与代价</h3><table class="t"><tr><th>场景</th><th>栈里存什么</th><th>push 的时机</th><th>pop 的时机</th><th>时间 / 空间</th></tr><tr><td>括号匹配</td><td>没配对的左括号</td><td>读到左括号</td><td>读到右括号，先判空再核对伙伴</td><td>$O(n)$ / $O(n)$</td></tr><tr><td>撤销</td><td>做过的动作</td><td>每做一个动作</td><td>撤销一次</td><td>$O(\\text{times})$ / $O(n)$</td></tr><tr><td>退格</td><td>还在的字母</td><td>读到普通字符</td><td>读到 <code>#</code></td><td>$O(n)$ / $O(n)$</td></tr><tr><td>调用栈</td><td>没返回的 frame</td><td>调用函数</td><td>函数返回</td><td>占 $O(\\text{深度})$</td></tr></table><p>关键不变式：每个元素至多入栈一次、出栈一次，所以整段扫描的总代价与字符数成正比，$O(n)$。</p><h3>五、易错点</h3><div class="warn"><b>① 只在循环里判空，忘了收尾检查。</b><code>"(("</code> 一个 <code>)</code> 都没有，却一路通过；最后必须 <code>return len(stack) == 0</code>。<br><b>② 只在收尾检查，循环里不判空。</b><code>")"</code> 直接空栈 pop，IndexError 代替了 False。<br><b>③ 三种括号只比数量。</b><code>"([)]"</code> 数量全对；必须核对 pop 出来的伙伴。<br><b>④ 撤销时原地改入参。</b>题目要新列表，就先 <code>list(history)</code> 复制。<br><b>⑤ 撤销/退格次数超长就崩。</b>空栈时跳过或 break，这是正常输入。<br><b>⑥ 从 traceback 最上面读。</b>最上面是入口，最下面才是出事的那一行。</div>`,
      "selfcheck": [
        "<code>\"(()\"</code> 在哪一行返回 False？<code>\")()\"</code> 又在哪一行返回 False？",
        "为什么 <code>\"([)]\"</code> 必须返回 False？当时栈顶是什么？",
        "撤销函数为什么先写 <code>list(history)</code>？不复制会怎样？",
        "<code>\"#a\"</code> 的第一个 <code>#</code> 会发生什么？代码靠哪一行挡住？",
        "traceback 的最上面一行与最下面一行，各是什么？"
      ],
      "answers": [
        "<code>(()</code> 在收尾 <code>return len(stack) == 0</code> 返回 False（扫完还剩一个左括号）；<code>)(</code> 在 <code>elif len(stack) == 0: return False</code> 返回（第一个字符就是右括号）。",
        "栈里先压 <code>(</code> 再压 <code>[</code>，遇到 <code>)</code> 时栈顶是 <code>[</code>，与 <code>PARTNER[')']</code>（左圆括号）不相等，返回 False。",
        "题目要求返回新列表、不改入参；<code>list(history)</code> 先复制，后面 pop 才不影响调用方的历史。",
        "第一个 <code>#</code> 时栈是空的，靠 <code>if len(stack) &gt; 0:</code> 挡住，什么都不删，继续看下一个字符。",
        "最上面是程序入口（最早发起调用的那一行），最下面是出错那一刻（最近一次调用）。读 traceback 从最下面往上看。"
      ]
    }
  ]
};
