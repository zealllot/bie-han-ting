// 精灵图加载 + 缓存 + 白底转透明处理

const cache = new Map<string, any>();
const loading = new Map<string, Promise<any>>();

const WHITE_THRESHOLD = 235; // RGB 高于这个值的像素视为"白底" 设为透明

function loadRawImage(path: string): Promise<any> {
  return new Promise((resolve, reject) => {
    const img: any = wx.createImage();
    img.onload = () => resolve(img);
    img.onerror = (err: any) => reject(err);
    img.src = path;
  });
}

// 把白底转透明：用一个离屏 canvas 重画 + 修改 alpha
function processWhiteToTransparent(img: any): any {
  const w = img.width;
  const h = img.height;
  const off: any = wx.createCanvas();
  off.width = w;
  off.height = h;
  const ctx: any = off.getContext('2d');
  ctx.drawImage(img, 0, 0, w, h);
  try {
    const data = ctx.getImageData(0, 0, w, h);
    const d = data.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i] > WHITE_THRESHOLD && d[i + 1] > WHITE_THRESHOLD && d[i + 2] > WHITE_THRESHOLD) {
        d[i + 3] = 0;
      }
    }
    ctx.putImageData(data, 0, 0);
  } catch (e) {
    console.warn('[sprites] getImageData failed, keep original bg:', e);
  }
  return off;
}

export function loadSprite(path: string): Promise<any> {
  if (cache.has(path)) return Promise.resolve(cache.get(path));
  if (loading.has(path)) return loading.get(path)!;

  const p = (async () => {
    try {
      const raw = await loadRawImage(path);
      // 场景背景图（scene_wheel）保留原始白底/夜景，不做透明处理
      const processed = path.indexOf('scene_') >= 0 ? raw : processWhiteToTransparent(raw);
      cache.set(path, processed);
      return processed;
    } finally {
      loading.delete(path);
    }
  })();
  loading.set(path, p);
  return p;
}

export async function preloadAll(paths: string[]): Promise<void> {
  await Promise.all(paths.map(p => loadSprite(p).catch(e => console.warn('[sprites] preload fail', p, e))));
}
