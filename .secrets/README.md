# Secrets

API tokens 和凭据。**这个目录里除了本 README 都不入 git**（见 `.gitignore`）。

## Doubao API token

`tools/gen_sprites.py` 用这个调豆包 Seedream API 生图。

1. 去 VolcEngine ARK 控制台拿 API Key：
   https://console.volcengine.com/ark/region:ark+cn-beijing/apiKey

2. 把它存为 `.secrets/doubao_token`：

   ```bash
   echo 'YOUR_TOKEN_HERE' > .secrets/doubao_token
   ```

3. 文件里**只放 token 字符串**——不要带 `Bearer`、不要引号、不要换行。

### 免费额度
50 张/天，每次调用 = 1 张。
