#!/usr/bin/env python3
"""把课程站打包成单文件 HTML（KaTeX 字体 base64 内联，无外部依赖）。

用法：cd 到课程目录（含 index.html），python3 tools/build_single.py
产物：dist/dsa1-interactive-course.html
"""
import base64, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "dist" / "dsa1-interactive-course.html"
CONTENTS = ["meta", "ch1", "ch2", "ch3", "ch4", "ch5", "ch6", "ch7", "ch8", "ch9", "ch10", "ch11", "ch12", "ch13", "sprint", "sprint2", "cheatmulti", "review", "review2", "mistakes", "mockmulti", "exams", "exam0", "exam_mcq1", "exam_sprint", "exam_sprint2", "bootcamp", "lect1", "lect2", "lect3", "lect4", "lect5", "lect6", "lect7", "lect8", "lect9", "lect10", "lect11", "lect12", "lect13"]

def read(p):
    return (ROOT / p).read_text(encoding="utf-8")

def main():
    katex_css = read("assets/katex/katex.min.css")
    def inline_font(m):
        name = m.group(1)
        data = base64.b64encode((ROOT / "assets/katex/fonts" / name).read_bytes()).decode()
        return 'src:url(data:font/woff2;base64,%s) format("woff2")' % data
    katex_css, n = re.subn(
        r'src:url\(fonts/([^)]+\.woff2)\) format\("woff2"\),url\(fonts/[^)]+\.woff\) format\("woff"\),url\(fonts/[^)]+\.ttf\) format\("truetype"\)',
        inline_font, katex_css)
    print("fonts inlined:", n)

    app_css = read("assets/app.css")
    app_js = read("assets/app.js")
    html = read("index.html")
    # 去掉缓存版本号，便于按固定路径内联
    html = re.sub(r'\?v=[^"]*"', '"', html)
    html = html.replace('<link rel="stylesheet" href="assets/katex/katex.min.css">',
                        "<style>\n/* KaTeX（字体已内嵌） */\n" + katex_css + "\n</style>")
    html = html.replace('<link rel="stylesheet" href="assets/app.css">',
                        "<style>\n" + app_css + "\n</style>")
    html = html.replace('<script src="assets/katex/katex.min.js"></script>',
                        "<script>\n" + read("assets/katex/katex.min.js") + "\n</script>")
    html = html.replace('<script src="assets/katex/contrib/auto-render.min.js"></script>',
                        "<script>\n" + read("assets/katex/contrib/auto-render.min.js") + "\n</script>")
    for c in CONTENTS:
        html = html.replace('<script src="content/%s.js"></script>' % c,
                            "<script>\n" + read("content/%s.js" % c) + "\n</script>")
    html = html.replace('<script src="assets/app.js"></script>',
                        "<script>\n" + app_js + "\n</script>")
    if 'src="content/' in html or 'src="assets/' in html:
        sys.exit("build failed: some external references were not inlined")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(html, encoding="utf-8")
    print("written:", OUT, round(OUT.stat().st_size / 1024, 1), "KB")

if __name__ == "__main__":
    main()
