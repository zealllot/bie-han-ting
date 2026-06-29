# tools/

构建 & 资产生成脚本。

## gen_sprites.py — 用豆包 Seedream 5 API 生成游戏精灵

### Setup（一次性）

1. 去 VolcEngine ARK 控制台开通豆包视觉生成模型并拿 API Key：
   https://console.volcengine.com/ark
2. 把 token 存进 `.secrets/doubao_token`：
   ```bash
   echo 'YOUR_TOKEN' > .secrets/doubao_token
   ```

### 使用

```bash
# 列出所有可生成的精灵
./tools/gen_sprites.py --list

# 先空跑一遍看 prompt（不消耗额度）
./tools/gen_sprites.py --dry-run

# 生成所有还不存在的精灵
./tools/gen_sprites.py

# 重新生成指定精灵（覆盖现有，消耗额度！）
./tools/gen_sprites.py --force dayuye scene_wheel

# 重新生成所有（一次性烧 6 张额度，确认风格定稿后再用）
./tools/gen_sprites.py --force
```

### 输出

生成的 PNG 落在 `assets/sprites/`：

| 精灵名 | 文件 | 内容 |
|---|---|---|
| `dayuye` | `01_dayuye.png` | 大爷（核心反派） |
| `xiaoxuesheng` | `02_xiaoxuesheng.png` | 小学生（主角） |
| `huimao` | `03_huimao.png` | 灰猫（动物帮·二哥） |
| `huanggou` | `04_huanggou.png` | 黄狗（小学生的"哥"·终局 reveal） |
| `scene_wheel` | `05_scene_wheel.png` | 转盘骗局场景 |
| `items` | `06_items.png` | 4 个奖品道具（光鲜版） |

### 额度

豆包免费额度 **50 张/天**，每次调用 = 1 张。  
脚本自带"跳过已存在文件"逻辑，**默认不会重复消耗**。需要重出某张时用 `--force <name>`。

### 改 prompt

直接编辑 `gen_sprites.py` 顶部的 `PROMPTS` 字典。  
注意几条勿踩雷线：

- ❌ 真实品牌名（奔驰、苹果、华为）→ ✅ "虚构品牌"或抽象 logo
- ❌ 真实货币（人民币、美元、RMB）→ ✅ "FUN MONEY"、"卡通纸钞"
- ❌ "假""伪""欺骗" 等否定/欺诈词 → ✅ "卡通""玩具""装饰"等正向中性词

详见脚本里的注释。
