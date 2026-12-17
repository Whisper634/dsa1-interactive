window.HS = window.HS || {};

window.HS.exams = window.HS.exams || [];
window.HS.exams.push({
  id: "0",
  name: "模拟卷 0 · 基础摸底",
  scope: "第 1 章（算法定义、复杂度、大 O）",
  minutes: 25,
  problems: [
    { id: "Z-01", type: "mcq", q: "算法必须满足的四条里，不含哪一条？",
      options: ["步骤精确", "有限步结束", "对所有合法输入正确", "必须用 Python 实现"],
      answerIndex: 3, sol: "语言实现不属于算法定义；伪代码、C、Python 都可以。" },
    { id: "Z-02", type: "num", q: "猜数 1–1000，每次回答大小，最坏几次？",
      answer: 10, tol: 0, sol: "$\\lceil\\log_2 1000\\rceil=10$。" },
    { id: "Z-03", type: "mcq", q: "二分查找的前提是：",
      options: ["数据有序", "数据是整数", "数据无重复", "数据量小于 1000"],
      answerIndex: 0, sol: "有序才能用比较结果排除一半。" },
    { id: "Z-04", type: "mcq", q: "<code>for i in range(n): for j in range(n): ...</code> 的复杂度：",
      options: ["$O(n)$", "$O(n\\log n)$", "$O(n^2)$", "$O(2n)$"],
      answerIndex: 2, sol: "嵌套相乘 → $n^2$。" },
    { id: "Z-05", type: "fill", q: "$O(3n^2+5n+7)=$ ?",
      answerAny: ["o(n^2)", "O(n^2)", "n^2", "O(n²)"], sol: "去常数、留最大项 → $O(n^2)$。" },
    { id: "Z-06", type: "num", q: "每轮规模减半，从 256 降到 1 要几轮？",
      answer: 8, tol: 0, sol: "$\\log_2 256=8$。" },
    { id: "Z-07", type: "mcq", q: "某算法 $T(n)=n^2+100n$，$n$ 很大时主导项是：",
      options: ["常数", "$n$", "$n^2$", "两者相同"],
      answerIndex: 2, sol: "二次项增长最快 → $O(n^2)$。" },
    { id: "Z-08", type: "mcq", q: "没特别说明时，算法复杂度按什么情况算？",
      options: ["最好", "最坏", "平均", "随机"],
      answerIndex: 1, sol: "默认最坏，因为它给出保证。" },
    { id: "Z-09", type: "num", q: "线性查找在 200 个元素里找不存在的值，最多比较几次？",
      answer: 200, tol: 0, sol: "要确认每个都不是 → 200 次。" },
    { id: "Z-10", type: "mcq", q: "先做 $O(n)$ 扫描再做 $O(n^2)$ 排序，整体：",
      options: ["$O(n)$", "$O(n^2)$", "$O(n^3)$", "$O(n\\log n)$"],
      answerIndex: 1, sol: "顺序相加取大 → $O(n^2)$。" }
  ]
});
