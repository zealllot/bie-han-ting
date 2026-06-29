#!/usr/bin/env python3
"""
gen_sprites.py — Generate game sprites via Doubao Seedream 5 API.

v2 prompts (2026-05-28): 提升精度——参考 Hades / Octopath Traveler / Eastward
的现代 indie 游戏像素插画美学，加强轮廓、色彩对比、市井气质。
分辨率从 2K 提升到 4K。

Reads token from .secrets/doubao_token (gitignored).
Outputs PNGs to assets/sprites/.

Usage:
  ./tools/gen_sprites.py                              # 生成所有还不存在的精灵
  ./tools/gen_sprites.py --force                      # 重新生成所有（消耗每日额度！）
  ./tools/gen_sprites.py --force dayuye scene_wheel   # 重新生成指定精灵
  ./tools/gen_sprites.py --list                       # 列出所有精灵名
  ./tools/gen_sprites.py --dry-run                    # 不调 API，只显示会做什么
"""

import json
import pathlib
import sys
import time
import urllib.error
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
TOKEN_FILE = ROOT / ".secrets" / "doubao_token"
OUT_DIR = ROOT / "assets" / "sprites"
ENDPOINT = "https://ark.cn-beijing.volces.com/api/v3/images/generations"
MODEL = "doubao-seedream-5-0-260128"
DEFAULT_SIZE = "4K"  # v2: 4K 分辨率（约 4096x4096），最小要求 3,686,400 px

# ────────────────────────────────────────────────────────────────────────────
# v2 Prompt 模板共用前缀（确保每张图风格一致）
# 关键修改 vs v1:
#   - 加 indie 游戏参考（Octopath Traveler / Eastward / Hades）
#   - "现代精致像素艺术" 取代 "16-bit"——拉高精度门槛
#   - "市井" "硬朗" "江湖气" 取代 chibi / 萌
#   - "明确轮廓 + 强对比" 防 AI 平均化的糊脸
#   - "限制色板 + 柔和光影" 给画面质感
# ────────────────────────────────────────────────────────────────────────────

STYLE_PREFIX = (
    "精致像素艺术游戏角色立绘，参考 Octopath Traveler 和 Eastward 的 HD-2D 美学，"
    "现代 indie 游戏精品质感，色彩饱和度适中、明确的色块轮廓、"
    "限制调色板（约 32 色）、柔和的环境光与高光、强烈的角色性格，"
    "全身像素角色立绘，3/4 侧身朝向，"
)

STYLE_SUFFIX = (
    "，纯白色背景（用于后期透明处理），"
    "干净专业的像素边缘，每个像素都有意义，"
    "**严格避免**：chibi / 萌系 / 卡通圆脸 / 腮红 / 无神大眼 / AI 平均化的糊脸"
)

PROMPTS = {
    # ── 反派阵营 ──
    "dayuye": {
        "filename": "01_dayuye.png",
        "prompt": STYLE_PREFIX + (
            "中年男性街边骗术商贩，约 50 岁，市井老滑头气质，**江湖老炮儿**；"
            "戴深棕色旧雷锋帽（耳护展开），藏蓝色厚棉袄（旧的、有褶皱），"
            "围深灰色厚针织围巾；方正粗犷的脸型，**眯成一条缝的细长狡黠眼**，"
            "嘴角带老练的奸笑（不是傻笑），脸上几根灰白胡渣，"
            "嘴里隐约露出一颗**金牙**，"
            "蹲坐姿势，双手摆弄膝上一块木板（上有零碎小物件）"
        ) + STYLE_SUFFIX,
    },
    "luren": {
        "filename": "07_luren.png",
        "prompt": STYLE_PREFIX + (
            "中年男性吃瓜围观者，约 40 岁，反派阵营的市井群众；"
            "戴深灰色鸭舌帽（与大爷的雷锋帽显著区分），墨绿色翻领夹克，"
            "蓝色牛仔裤；瘦削尖下巴脸型，**眯眼看戏的幸灾乐祸表情**，"
            "嘴角斜咧带嘲讽笑意，双手插裤兜，"
            "懒散站姿，肩膀略向前耸"
        ) + STYLE_SUFFIX,
    },
    "weizhuang_dayuye": {
        "filename": "08_weizhuang_dayuye.png",
        "prompt": STYLE_PREFIX + (
            "**核心：还是大爷的脸**——圆胖中年脸型、眯成缝的狡黠眼、嘴里露出金牙、"
            "下巴几根明显胡渣；"
            "但身上强行套了**小学生的服饰**——亮黄色卫衣（连帽戴上）、亮黄色短裤、"
            "肩上背一个橙色双肩书包；"
            "整体视觉是'**中年大爷强行 cosplay 小学生**'的违和强烈反差感，"
            "**关键识别特征不能被遮挡**：胡渣 + 金牙 + 圆胖脸都要清晰可见"
        ) + STYLE_SUFFIX,
    },

    # ── 玩家阵营 ──
    "xiaoxuesheng": {
        "filename": "02_xiaoxuesheng.png",
        "prompt": STYLE_PREFIX + (
            "天津小学生男孩（约 9-10 岁），玩家阵营主角，**外表无害内心机灵**；"
            "蘑菇头黑发，亮黄色连帽卫衣 + 亮黄色短裤，"
            "背一个橙色双肩书包（带子明显）；"
            "圆乎乎的脸（但不是 chibi 萌的圆，是真实小孩的圆），"
            "**眉头微皱嘴角下撇的委屈表情**，眼神里却带一丝小狡黠；"
            "双手紧紧攥着书包带子，正面站立"
        ) + STYLE_SUFFIX,
    },
    "huimao": {
        "filename": "03_huimao.png",
        "prompt": STYLE_PREFIX + (
            "拟人化直立的灰色斑纹猫，玩家阵营·暴脾气二哥，**街头老炮儿气质**；"
            "穿黑色皮夹克（明显皮革质感、肩部有铆钉细节），"
            "**嘴里斜叼一根牙签**，"
            "眯眼不爽瞪人的表情（不是萌猫），眉间有几道斑纹形成怒纹，"
            "双手叉腰、肩膀微耸"
        ) + STYLE_SUFFIX,
    },
    "huanggou": {
        "filename": "04_huanggou.png",
        "prompt": STYLE_PREFIX + (
            "拟人化直立的金色大型犬（柴犬血统、壮硕成年），玩家阵营·终局大哥，"
            "**Doge meme 既视感但更精致**；"
            "穿合身黑色西装外套（领带可有可无），戴黑色墨镜挡眼，"
            "肌肉感强壮的身躯，露齿咧嘴笑（牙齿明显），"
            "右手大拇指竖起做 OK 手势，双脚稳稳叉立"
        ) + STYLE_SUFFIX,
    },

    # ── 场景与道具 ──
    "scene_wheel": {
        "filename": "05_scene_wheel.png",
        "prompt": (
            "精致像素艺术游戏场景背景，参考 Octopath Traveler 的 HD-2D 城镇美学，"
            "**1990 年代天津老街角的深夜骗局摊位**："
            "斑驳的灰砖墙（有裂缝、海报残留）、坑洼的水泥地面（反光积水）、"
            "**画面正中央木板上一个圆形 6 等分的转盘**——每格画着小奖品图标"
            "（卡通手机、卡通钞票、汽车钥匙、金条、问号、空白），"
            "转盘上方挂着昏黄发光的手写招牌（招牌上字暂时不要写汉字以免出错），"
            "旁边一只小木凳；"
            "**夜晚气氛，单一昏黄路灯从右上打光**，地面光斑明显，"
            "周围墙角有少量市井杂物（纸箱、空瓶），"
            "整体色调暗黄+灰青，**电影感的光影对比**，俯视 3/4 视角，"
            "限制调色板，干净的像素边缘，"
            "**严格避免**：明亮卡通 / chibi 风 / 白天 / 整洁城市感"
        ),
    },
    "items": {
        "filename": "06_items.png",
        "prompt": (
            "精致像素艺术游戏道具图标集，参考 Octopath Traveler 的精品道具图美学，"
            "4 个独立物品横向并排，**每个物品细节清晰、轮廓分明、有金属/塑料/纸质对应质感**：\n"
            "1. **一把华丽的银色汽车钥匙**，钥匙柄挂着金色圆形挂坠，挂坠上有一个抽象三角形虚构 logo；\n"
            "2. **一根金色长方形金条**，表面凸字 GOLD 999，**一角微微翘起露出底下棕色巧克力的横切面**（重要细节，要让人一眼看出'其实是巧克力'）；\n"
            "3. **一沓彩色卡通纸钞**，纸钞上印着大写 FUN MONEY 字样和一个卡通笑脸图案，粉黄绿色饱和度高；\n"
            "4. **一部老式深灰色翻盖手机**，屏幕亮着显示一个简单卡通笑脸图标。\n"
            "每个物品独立、等距横向排列，"
            "**每个物品都带有柔和的环境光遮蔽和高光**，材质质感明显（金属反光 / 巧克力磨砂 / 纸张哑光 / 塑料光泽），"
            "纯白色背景，限制调色板，干净专业的像素边缘，"
            "**严格避免**：模糊 / 平涂 / 没有材质区分 / chibi 萌系"
        ),
    },
}


def load_token() -> str:
    if not TOKEN_FILE.exists():
        rel = TOKEN_FILE.relative_to(ROOT)
        sys.stderr.write(
            f"❌ Token file not found: {rel}\n"
            f"   Create it:\n"
            f"     echo 'YOUR_DOUBAO_TOKEN' > {rel}\n"
        )
        sys.exit(1)
    return TOKEN_FILE.read_text().strip()


def call_api(prompt: str, size: str, token: str) -> str:
    body = json.dumps(
        {
            "model": MODEL,
            "prompt": prompt,
            "sequential_image_generation": "disabled",
            "response_format": "url",
            "size": size,
            "stream": False,
            "watermark": False,
        },
        ensure_ascii=False,
    ).encode("utf-8")

    req = urllib.request.Request(
        ENDPOINT,
        data=body,
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {token}",
        },
        method="POST",
    )
    resp = urllib.request.urlopen(req, timeout=180)
    data = json.loads(resp.read())

    if "data" not in data or not data["data"]:
        raise RuntimeError(
            f"Unexpected response: {json.dumps(data, ensure_ascii=False)[:300]}"
        )
    return data["data"][0]["url"]


def download(url: str, dest: pathlib.Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    with urllib.request.urlopen(url, timeout=120) as resp, open(dest, "wb") as out:
        out.write(resp.read())


def generate(name: str, spec: dict, token: str, force: bool, dry_run: bool) -> bool:
    out = OUT_DIR / spec["filename"]
    size = spec.get("size", DEFAULT_SIZE)

    if out.exists() and not force:
        print(
            f"⊘ {name}: 已存在 ({out.relative_to(ROOT)})，跳过 — 用 --force 重新生成"
        )
        return False

    if dry_run:
        print(f"→ {name}: WOULD generate at {size} → {out.relative_to(ROOT)}")
        print(f"   prompt: {spec['prompt'][:80]}...")
        return False

    print(f"→ {name}: requesting at {size}...")
    try:
        url = call_api(spec["prompt"], size, token)
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")[:500]
        print(f"❌ {name}: HTTP {e.code} — {body}")
        return False
    except Exception as e:
        print(f"❌ {name}: {type(e).__name__}: {e}")
        return False

    print(f"  url: {url[:90]}...")
    try:
        download(url, out)
    except Exception as e:
        print(f"❌ {name}: 下载失败: {e}")
        return False

    kb = out.stat().st_size // 1024
    print(f"✓ {name}: saved → {out.relative_to(ROOT)} ({kb} KB)")
    return True


def main() -> int:
    args = sys.argv[1:]

    if "--help" in args or "-h" in args:
        print(__doc__)
        return 0

    if "--list" in args:
        for name, spec in PROMPTS.items():
            print(f"  {name:<20} → {spec['filename']}")
        return 0

    force = "--force" in args
    dry_run = "--dry-run" in args
    names = [a for a in args if not a.startswith("--")]
    targets = names if names else list(PROMPTS.keys())

    unknown = [n for n in targets if n not in PROMPTS]
    if unknown:
        sys.stderr.write(f"❌ Unknown sprite(s): {', '.join(unknown)}\n")
        sys.stderr.write(f"   Available: {', '.join(PROMPTS.keys())}\n")
        return 1

    token = "DRY_RUN" if dry_run else load_token()

    generated = 0
    for i, name in enumerate(targets):
        if generate(name, PROMPTS[name], token, force=force, dry_run=dry_run):
            generated += 1
        if i < len(targets) - 1 and not dry_run:
            time.sleep(1)

    print(f"\n{generated} 张图已生成。")
    if generated > 0 and not dry_run:
        print(f"豆包每日免费额度 50 张，本次消耗 {generated} 张。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
