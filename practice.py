from pathlib import Path

ROOT = Path(__file__).parent

# Curated comparison by learning goal, in the same order as notes.json.
KEYS = {
    "p": ("spotlight-vs-magnet", "比较指针靠近与离开时，响应位置是否跟随，离开后是否恢复。"),
    "m": ("mask-vs-fade", "停在中间帧，指出变化发生在可见边界还是整个画面的透明度。"),
    "s": ("shared", "打开再关闭详情，跟踪主体的位置、尺寸和返回落点。"),
    "f": ("feedback-states", "模拟保存，分别指出等待、完成与失败时用户能做什么。"),
    "e": ("easing", "在进度 0%、50%、100% 记录位置，说明起止速度有何差别。"),
    "b": ("spring-vs-easeout", "暂停在接近终点处，辨认有无越界，并说明最终如何停稳。"),
    "t": ("stagger-vs-together", "逐帧比对第一项与最后一项出现时间，核对阅读顺序。"),
    "r": ("scroll", "前进、暂停、后退各一次，确认变化是否跟随输入反向恢复。"),
    "a": ("parallax-vs-uniform", "固定一个参照点，比较前后层位移和最终遮挡关系。"),
    "d": ("dolly-zoom-comparison", "分别停在起点、中段和结束，比较主体大小与远景比例。"),
    "h": ("truck-pan", "对齐首尾构图，比较近处与远处标志的相对位移，说明机位是否改变。"),
    "c": ("match-action", "在动作衔接点前后暂停，核对方向、节奏与观众视线是否连贯。"),
    "o": ("rack-focus", "指出开始与结束时最清楚的主体，检查中间帧是否分散注意力。"),
    "x": ("cut-dissolve", "停在转场中间，说明交界处是否同时看见两个镜头。"),
}
MAP = ["pmp pppp pmmps sss ffefs sffmfs", "ebmttmmmtmtt rrarrarr r",
       "ddddhhh hhchxaac hhhho", "hddhd dooc"]


def extra(name):
    return (ROOT / ("practice." + name)).read_text(encoding="utf8")


def enhance(html):
    anchor = '<section class="section" id="catalog"'
    assert anchor in html
    return (html.replace(anchor, extra("html") + anchor, 1)
            .replace("</head>", "<style>" + extra("css") + "</style></head>", 1)
            .replace("</body>", "<script>" + extra("js") + "</script></body>", 1))
